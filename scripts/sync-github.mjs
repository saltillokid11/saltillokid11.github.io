#!/usr/bin/env node
/**
 * Syncs public GitHub repositories, recent activity, and "what I'm working on"
 * snapshots into `github-activity.json` and merges repo updates into `data.json`
 * without overwriting hand-curated titles, descriptions, or categories.
 *
 * Zero external dependencies — requires Node.js 20+ (native fetch).
 */

import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const DATA_PATH = path.join(ROOT_DIR, "data.json");
const ACTIVITY_PATH = path.join(ROOT_DIR, "github-activity.json");

const ACCENTS = ["coral", "sky", "teal", "amber", "violet"];
const IGNORED_REPOS = new Set(); // populated with username & username.github.io

function buildHeaders() {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "saltillokid11-portfolio-sync",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: buildHeaders() });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`GitHub API ${res.status} for ${url}: ${body.slice(0, 200)}`);
  }
  return res.json();
}

function humanizeRepoName(name) {
  if (!name) return "Untitled Project";
  // Keep CamelCase / PascalCase names like ChokePoint or DirectoryCompare readable
  if (/^[A-Z][a-zA-Z0-9]+$/.test(name) && /[a-z][A-Z]/.test(name)) {
    return name;
  }
  return name
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function inferCategory(repo) {
  const hay = [
    repo.name || "",
    repo.description || "",
    repo.language || "",
    ...(repo.topics || []),
  ]
    .join(" ")
    .toLowerCase();

  if (/(playwright|selenium|qa|test|automation|specflow|cypress)/.test(hay)) {
    return "Automation";
  }
  if (/(cli|tool|dotfile|bash|shell|proxy|network|pcap|raspberry|utility)/.test(hay)) {
    return "CLI & Tools";
  }
  return "Experiments";
}

function inferStatus(pushedAt) {
  if (!pushedAt) return "Shipped";
  const daysAgo = (Date.now() - new Date(pushedAt).getTime()) / (1000 * 60 * 60 * 24);
  if (daysAgo <= 45) return "Active";
  if (daysAgo <= 180) return "In Progress";
  return "Shipped";
}

function formatMonthYear(dateInput) {
  const d = new Date(dateInput);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
}

function pickAccent(index) {
  return ACCENTS[index % ACCENTS.length];
}

function summarizeEvent(event) {
  const repoFull = event.repo?.name || "";
  const repoShort = repoFull.includes("/") ? repoFull.split("/")[1] : repoFull;
  const repoUrl = repoFull ? `https://github.com/${repoFull}` : "https://github.com";

  switch (event.type) {
    case "PushEvent": {
      const commits = event.payload?.commits || [];
      const count = event.payload?.size || commits.length || 1;
      const latestMsg = commits.length
        ? commits[commits.length - 1].message.split("\n")[0].trim()
        : "";
      const summary = latestMsg
        ? `Pushed: ${latestMsg}`
        : `Pushed ${count} commit${count === 1 ? "" : "s"}`;
      return {
        type: "Push",
        repo: repoShort,
        fullRepo: repoFull,
        summary,
        url: repoUrl,
        createdAt: event.created_at,
      };
    }
    case "CreateEvent": {
      const refType = event.payload?.ref_type || "repository";
      const ref = event.payload?.ref ? ` (${event.payload.ref})` : "";
      return {
        type: "Create",
        repo: repoShort,
        fullRepo: repoFull,
        summary: `Created ${refType}${ref}`,
        url: repoUrl,
        createdAt: event.created_at,
      };
    }
    case "PullRequestEvent": {
      const action = event.payload?.action || "updated";
      const title = event.payload?.pull_request?.title || "pull request";
      return {
        type: "PR",
        repo: repoShort,
        fullRepo: repoFull,
        summary: `${action[0].toUpperCase()}${action.slice(1)} PR: ${title}`,
        url: event.payload?.pull_request?.html_url || repoUrl,
        createdAt: event.created_at,
      };
    }
    case "ReleaseEvent": {
      const tag = event.payload?.release?.tag_name || "new release";
      return {
        type: "Release",
        repo: repoShort,
        fullRepo: repoFull,
        summary: `Published release ${tag}`,
        url: event.payload?.release?.html_url || repoUrl,
        createdAt: event.created_at,
      };
    }
    case "PublicEvent": {
      return {
        type: "Open Source",
        repo: repoShort,
        fullRepo: repoFull,
        summary: `Open-sourced ${repoShort}`,
        url: repoUrl,
        createdAt: event.created_at,
      };
    }
    case "IssuesEvent": {
      const action = event.payload?.action || "updated";
      const title = event.payload?.issue?.title || "an issue";
      return {
        type: "Issue",
        repo: repoShort,
        fullRepo: repoFull,
        summary: `${action[0].toUpperCase()}${action.slice(1)} issue: ${title}`,
        url: event.payload?.issue?.html_url || repoUrl,
        createdAt: event.created_at,
      };
    }
    default:
      return null;
  }
}

async function fetchLatestCommit(username, repoName, defaultBranch = "main") {
  try {
    const commits = await fetchJson(
      `https://api.github.com/repos/${encodeURIComponent(username)}/${encodeURIComponent(
        repoName
      )}/commits?sha=${encodeURIComponent(defaultBranch)}&per_page=1`
    );
    if (Array.isArray(commits) && commits.length > 0) {
      const c = commits[0];
      return {
        sha: c.sha?.slice(0, 7) || "",
        message: (c.commit?.message || "").split("\n")[0].trim(),
        date: c.commit?.author?.date || c.commit?.committer?.date || "",
        url: c.html_url || "",
      };
    }
  } catch {
    // Empty repo or inaccessible default branch — skip gracefully
  }
  return null;
}

async function main() {
  const rawData = await readFile(DATA_PATH, "utf8");
  const siteData = JSON.parse(rawData);

  const username = process.env.GITHUB_USERNAME || siteData.meta?.githubUsername;
  if (!username) {
    throw new Error("Missing GitHub username in GITHUB_USERNAME env or data.json meta.githubUsername");
  }

  IGNORED_REPOS.add(username.toLowerCase());
  IGNORED_REPOS.add(`${username.toLowerCase()}.github.io`);

  console.log(`Syncing GitHub data for @${username}...`);

  const [userProfile, allRepos, publicEvents] = await Promise.all([
    fetchJson(`https://api.github.com/users/${encodeURIComponent(username)}`),
    fetchJson(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?type=public&sort=pushed&per_page=100`
    ),
    fetchJson(
      `https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=30`
    ).catch(() => []),
  ]);

  const publicRepos = (Array.isArray(allRepos) ? allRepos : [])
    .filter((r) => !r.private && !r.fork && !r.archived)
    .sort((a, b) => new Date(b.pushed_at || 0) - new Date(a.pushed_at || 0));

  const projectRepos = publicRepos.filter((r) => !IGNORED_REPOS.has(r.name.toLowerCase()));

  // Build map of existing curated projects in data.json
  const existingProjects = Array.isArray(siteData.projects) ? siteData.projects : [];
  const byName = new Map(existingProjects.map((p) => [(p.name || "").toLowerCase(), p]));

  let addedCount = 0;
  let updatedCount = 0;

  for (const repo of projectRepos) {
    const key = repo.name.toLowerCase();
    const pushedYear = repo.pushed_at ? String(new Date(repo.pushed_at).getUTCFullYear()) : "";
    const existing = byName.get(key);

    if (existing) {
      // Preserve hand-written fields; only refresh live GitHub metadata
      existing.repoUrl = existing.repoUrl || repo.html_url;
      if (!existing.demoUrl && repo.homepage) {
        existing.demoUrl = repo.homepage;
      }
      if (pushedYear && (!existing.year || Number(pushedYear) > Number(existing.year))) {
        existing.year = pushedYear;
      }
      if (existing.status !== "Evergreen") {
        const inferred = inferStatus(repo.pushed_at);
        if (inferred === "Active") existing.status = "Active";
      }
      existing.pushedAt = repo.pushed_at || existing.pushedAt || "";
      existing.stars = repo.stargazers_count || 0;
      if (repo.language) existing.language = repo.language;
      updatedCount++;
    } else {
      const tags = [repo.language, ...(repo.topics || []).slice(0, 3)].filter(Boolean);
      const newProject = {
        name: repo.name,
        title: humanizeRepoName(repo.name),
        category: inferCategory(repo),
        status: inferStatus(repo.pushed_at),
        year: pushedYear || String(new Date().getUTCFullYear()),
        featured: false,
        accent: pickAccent(existingProjects.length),
        description:
          repo.description ||
          `Public ${repo.language ? `${repo.language} ` : ""}repository on GitHub.`,
        tags: tags.length > 0 ? tags : ["GitHub"],
        repoUrl: repo.html_url,
        demoUrl: repo.homepage || "",
        pushedAt: repo.pushed_at || "",
        stars: repo.stargazers_count || 0,
        language: repo.language || "",
        syncedFromGitHub: true,
      };
      existingProjects.push(newProject);
      byName.set(key, newProject);
      addedCount++;
    }
  }

  // Sort projects: featured first, then most recently pushed / newest year
  existingProjects.sort((a, b) => {
    if (Boolean(a.featured) !== Boolean(b.featured)) {
      return a.featured ? -1 : 1;
    }
    const timeA = a.pushedAt ? new Date(a.pushedAt).getTime() : Number(a.year || 0) * 1e10;
    const timeB = b.pushedAt ? new Date(b.pushedAt).getTime() : Number(b.year || 0) * 1e10;
    return timeB - timeA;
  });

  siteData.projects = existingProjects;

  // Update "Right Now" timestamp gently while preserving custom items
  if (siteData.about?.now) {
    const latestPush = publicRepos[0]?.pushed_at || new Date().toISOString();
    siteData.about.now.updated = `Updated ${formatMonthYear(latestPush)}`;
  }

  // Fetch latest commit details for the top 4 most recently pushed repos
  const topWorkingRepos = projectRepos.slice(0, 4);
  const currentlyWorkingOn = await Promise.all(
    topWorkingRepos.map(async (repo) => {
      const latestCommit = await fetchLatestCommit(username, repo.name, repo.default_branch);
      const curated = byName.get(repo.name.toLowerCase());
      return {
        name: repo.name,
        title: curated?.title || humanizeRepoName(repo.name),
        description: repo.description || curated?.description || "",
        language: repo.language || "",
        stars: repo.stargazers_count || 0,
        pushedAt: repo.pushed_at,
        htmlUrl: repo.html_url,
        homepage: repo.homepage || "",
        topics: repo.topics || [],
        latestCommit,
      };
    })
  );

  // Build recent updates timeline from public events
  const seenKeys = new Set();
  const recentUpdates = [];
  for (const ev of Array.isArray(publicEvents) ? publicEvents : []) {
    const item = summarizeEvent(ev);
    if (!item) continue;
    const dedupeKey = `${item.type}:${item.fullRepo}:${item.summary}`;
    if (seenKeys.has(dedupeKey)) continue;
    seenKeys.add(dedupeKey);
    recentUpdates.push(item);
    if (recentUpdates.length >= 8) break;
  }

  const activityPayload = {
    syncedAt: new Date().toISOString(),
    username,
    profile: {
      name: userProfile.name || siteData.profile?.name || username,
      publicRepos: userProfile.public_repos ?? publicRepos.length,
      followers: userProfile.followers ?? 0,
      htmlUrl: userProfile.html_url || `https://github.com/${username}`,
    },
    currentlyWorkingOn,
    recentUpdates,
    repos: projectRepos.map((r) => ({
      name: r.name,
      description: r.description || "",
      language: r.language || "",
      stars: r.stargazers_count || 0,
      forks: r.forks_count || 0,
      pushedAt: r.pushed_at,
      htmlUrl: r.html_url,
      homepage: r.homepage || "",
      topics: r.topics || [],
    })),
  };

  await writeFile(DATA_PATH, `${JSON.stringify(siteData, null, 2)}\n`, "utf8");
  await writeFile(ACTIVITY_PATH, `${JSON.stringify(activityPayload, null, 2)}\n`, "utf8");

  console.log(
    `Done! Updated ${updatedCount} existing project(s), added ${addedCount} new repo(s), wrote ${currentlyWorkingOn.length} active repo(s) and ${recentUpdates.length} recent update(s).`
  );
}

main().catch((err) => {
  console.error("Sync failed:", err);
  process.exit(1);
});
