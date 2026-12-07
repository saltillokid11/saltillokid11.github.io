(() => {
  "use strict";

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function highlightCSharp(code) {
    const tokenRegex =
      /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(@?"(?:\\.|[^"\\])*")|(\b(?:public|private|protected|static|void|var|string|int|bool|dynamic|return|if|else|for|foreach|try|catch|new|in|null|true|false|using|namespace|class)\b)|(\b(?:Dictionary|DataSet|Exception|String|Assert|TestCore|Common|By|IWebElement|WebDriverWait|ExpectedConditions|TimeSpan|DateTime|JObject|JArray|HttpStatusCode|IJavaScriptExecutor|LogType|TestOutcome)\b)|(\b[A-Z][A-Za-z0-9_]*(?=\s*\())|(\b\d+(?:\.\d+)?\b)/g;

    let out = "";
    let lastIndex = 0;
    let match;

    while ((match = tokenRegex.exec(code)) !== null) {
      if (match.index > lastIndex) {
        out += escapeHtml(code.slice(lastIndex, match.index));
      }

      const [full, comment, str, kw, type, func, num] = match;
      if (comment) {
        out += `<span class="tok-comment">${escapeHtml(comment)}</span>`;
      } else if (str) {
        // Highlight SQL keywords subtly inside SQL query strings
        const escapedStr = escapeHtml(str).replace(
          /\b(SELECT|FROM|WHERE|INSERT INTO|VALUES)\b/g,
          '<span class="tok-sql">$1</span>'
        );
        out += `<span class="tok-string">${escapedStr}</span>`;
      } else if (kw) {
        out += `<span class="tok-keyword">${escapeHtml(kw)}</span>`;
      } else if (type) {
        out += `<span class="tok-type">${escapeHtml(type)}</span>`;
      } else if (func) {
        out += `<span class="tok-func">${escapeHtml(func)}</span>`;
      } else if (num) {
        out += `<span class="tok-number">${escapeHtml(num)}</span>`;
      } else {
        out += escapeHtml(full);
      }

      lastIndex = tokenRegex.lastIndex;
    }

    if (lastIndex < code.length) {
      out += escapeHtml(code.slice(lastIndex));
    }
    return out;
  }

  function highlightGherkin(code) {
    return code
      .split("\n")
      .map((line) => {
        const trimmed = line.trim();
        if (trimmed.startsWith("#")) {
          return `<span class="tok-comment">${escapeHtml(line)}</span>`;
        }
        if (trimmed.startsWith("|")) {
          return escapeHtml(line).replace(
            /\|/g,
            '<span class="tok-table">|</span>'
          );
        }
        return escapeHtml(line)
          .replace(
            /^(\s*)(Feature:|Scenario:|Scenario Outline:|Background:|Examples:)/,
            '$1<span class="tok-keyword">$2</span>'
          )
          .replace(
            /^(\s*)(Given|When|Then|And|But)\b/,
            '$1<span class="tok-gherkin">$2</span>'
          )
          .replace(/\b(\d+)\b/g, '<span class="tok-number">$1</span>');
      })
      .join("\n");
  }

  function highlightBlippBasic(code) {
    const tokenRegex =
      /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*")|(\b(?:blipp|scene|include|function|model|animation|class|var|variables|if|else|switch|case|while|for|end|AND|OR)\b)|(\b(?:peel|peelParams|trackerCloseMode|type|start|stop|speed|scaleFactor|location|groups|texture|textures|imageIndex|hotspot|clickable|minimumVersion|title|shortTitle|icon)\b)|(\b(?:set|hide|show|call|stopCall|telemetry|bindAnimation|camera|share|uiVisible|createTexture|drawRect|drawText|saveAsset|setTexture|loadCommands|playSound|stopSound|playVideo|stopVideo|sizeof|rand|screenLog)\b)|(\b(?:system|marker)\.[A-Za-z_][A-Za-z0-9_]*\b)|(\b\d+(?:\.\d+)?\b)/g;

    let out = "";
    let lastIndex = 0;
    let match;

    while ((match = tokenRegex.exec(code)) !== null) {
      if (match.index > lastIndex) {
        out += escapeHtml(code.slice(lastIndex, match.index));
      }

      const [full, comment, str, kw, prop, func, sysRef, num] = match;
      if (comment) {
        out += `<span class="tok-comment">${escapeHtml(comment)}</span>`;
      } else if (str) {
        out += `<span class="tok-string">${escapeHtml(str)}</span>`;
      } else if (kw) {
        out += `<span class="tok-keyword">${escapeHtml(kw)}</span>`;
      } else if (prop) {
        out += `<span class="tok-prop">${escapeHtml(prop)}</span>`;
      } else if (func) {
        out += `<span class="tok-func">${escapeHtml(func)}</span>`;
      } else if (sysRef) {
        out += `<span class="tok-type">${escapeHtml(sysRef)}</span>`;
      } else if (num) {
        out += `<span class="tok-number">${escapeHtml(num)}</span>`;
      } else {
        out += escapeHtml(full);
      }

      lastIndex = tokenRegex.lastIndex;
    }

    if (lastIndex < code.length) {
      out += escapeHtml(code.slice(lastIndex));
    }
    return out;
  }

  function highlightJavaScript(code) {
    const tokenRegex =
      /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*")|(\b(?:var|let|const|function|return|if|else|switch|case|break|for|while|new|true|false|null|undefined|exports|require|this)\b)|(\b(?:Math|JSON|Array|Object|blipp|scene|ANIM_LIB|COLLISION_LIB|TIMER|UI|PROFILES|VIEWS)\b)|(\b[a-zA-Z_$][A-Za-z0-9_$]*(?=\s*\())|(\b\d+(?:\.\d+)?\b)/g;

    let out = "";
    let lastIndex = 0;
    let match;

    while ((match = tokenRegex.exec(code)) !== null) {
      if (match.index > lastIndex) {
        out += escapeHtml(code.slice(lastIndex, match.index));
      }

      const [full, comment, str, kw, type, func, num] = match;
      if (comment) {
        out += `<span class="tok-comment">${escapeHtml(comment)}</span>`;
      } else if (str) {
        out += `<span class="tok-string">${escapeHtml(str)}</span>`;
      } else if (kw) {
        out += `<span class="tok-keyword">${escapeHtml(kw)}</span>`;
      } else if (type) {
        out += `<span class="tok-type">${escapeHtml(type)}</span>`;
      } else if (func) {
        out += `<span class="tok-func">${escapeHtml(func)}</span>`;
      } else if (num) {
        out += `<span class="tok-number">${escapeHtml(num)}</span>`;
      } else {
        out += escapeHtml(full);
      }

      lastIndex = tokenRegex.lastIndex;
    }

    if (lastIndex < code.length) {
      out += escapeHtml(code.slice(lastIndex));
    }
    return out;
  }

  function highlightXml(code) {
    const tokenRegex =
      /(<!--[\s\S]*?-->)|(<\?[\s\S]*?\?>)|(<\/?[A-Za-z_][A-Za-z0-9_:-]*)|(\/?>)|(\b[A-Za-z_][A-Za-z0-9_:-]*(?=\s*=))|("[^"]*")/g;

    let out = "";
    let lastIndex = 0;
    let match;

    while ((match = tokenRegex.exec(code)) !== null) {
      if (match.index > lastIndex) {
        out += escapeHtml(code.slice(lastIndex, match.index));
      }

      const [full, comment, pi, tag, closeTag, attr, val] = match;
      if (comment || pi) {
        out += `<span class="tok-comment">${escapeHtml(full)}</span>`;
      } else if (tag || closeTag) {
        out += `<span class="tok-keyword">${escapeHtml(full)}</span>`;
      } else if (attr) {
        out += `<span class="tok-func">${escapeHtml(attr)}</span>`;
      } else if (val) {
        out += `<span class="tok-string">${escapeHtml(val)}</span>`;
      } else {
        out += escapeHtml(full);
      }

      lastIndex = tokenRegex.lastIndex;
    }

    if (lastIndex < code.length) {
      out += escapeHtml(code.slice(lastIndex));
    }
    return out;
  }

  function highlightAll() {
    document.querySelectorAll("code[data-lang]").forEach((codeEl) => {
      if (codeEl.dataset.highlighted === "true") return;
      const lang = (codeEl.getAttribute("data-lang") || "").toLowerCase();
      const raw = codeEl.textContent || "";

      if (lang === "csharp" || lang === "c#") {
        codeEl.innerHTML = highlightCSharp(raw);
      } else if (lang === "gherkin") {
        codeEl.innerHTML = highlightGherkin(raw);
      } else if (lang === "blippbasic" || lang === "blp") {
        codeEl.innerHTML = highlightBlippBasic(raw);
      } else if (lang === "js" || lang === "javascript") {
        codeEl.innerHTML = highlightJavaScript(raw);
      } else if (lang === "xml") {
        codeEl.innerHTML = highlightXml(raw);
      }
      codeEl.dataset.highlighted = "true";
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", highlightAll);
  } else {
    highlightAll();
  }
})();
