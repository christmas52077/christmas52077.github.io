/* 历史助手兼容资源，当前首页不加载。 */
(function () {
  "use strict";

  var API_ENDPOINT = "/api/chat";
  var OFFICIAL_LINK_ORIGINS = [
    "https://christmas52077.com",
    "https://es.christmas52077.com",
    "https://christmas52077.gumroad.com",
    "https://afdian.com",
    "https://youtube.com",
    "https://www.youtube.com"
  ];
  var MAX_CHARS = 200;
  var MAX_HISTORY_ITEMS = 8; // 最近 4 轮对话
  var QUICK_QA = [
    {
      question: "免费听打和付费词包有什么区别？",
      answer: [
        "[免费听打](https://es.christmas52077.com/) 基于开源项目免费免注册；[完整词包](https://christmas52077.gumroad.com/l/wvvxw) / [爱发电](https://afdian.com/item/92d76816ed2c11f1afff52540025c377) 付费：",
        "1. 免费：核心 100 词、拉美实战 50 句、50 条精选试读、墨西哥圣诞实战 32 词、10 课 60 句情景点读。",
        "2. 付费：核心 5,113 词，拉美实战 478 条（含 358 条实战 + 120 条一线实景增补），$9.9/¥68，合购 $14.9/¥98。"
      ].join("\n")
    },
    {
      question: "手机和电脑怎么输入西语重音？",
      answer: [
        "[打开免费听打](https://es.christmas52077.com/) 无需切换西语输入法，页面自带重音支持：",
        "1. 虚拟键盘：答题框下方有 á、é、í、ó、ú、ü、ñ 按键，手机电脑点按即输入。",
        "2. 手机长按：系统键盘长按 a、e、i、o、u、n 字母即可滑选重音字符。",
        "3. 重音开关：默认严格校验，新手可在软件设置练习选项中切为忽略重音。"
      ].join("\n")
    },
    {
      question: "买了词包怎么导入听打工具？",
      answer: [
        "电子词包无需转码，可在 [打开免费听打](https://es.christmas52077.com/) 直接导入离线练：",
        "1. 导入工具：点顶部「词库」→「导入词包」，选中原始电子词包文件即可练习。",
        "2. Excel 防乱码：新建空白工作簿，「数据」→「从文本导入」，编码选 UTF-8。",
        "3. 异常协助：如打不开或报错，凭订单号找 [去 X 私信站长 (@christmas52077)](https://x.com/christmas52077)。"
      ].join("\n")
    },
    {
      question: "墨西哥口音和西班牙口音怎么选？",
      answer: [
        "词包不含真人录音文件，[打开免费听打](https://es.christmas52077.com/) 已内置 5 国 6 种 AI 合成音色，听打默认西班牙口音（es-ES）：",
        "1. 墨西哥或拉美日常/做生意：优先选墨西哥口音，贴近当地听感。",
        "2. 偏重欧洲西语或通用考试：可选西班牙口音。",
        "3. 软件设置一键切音色；无预录音频时自动回退系统语音，已缓存内容可离线练。"
      ].join("\n")
    },
    {
      question: "怎么联系站长或反馈问题？",
      answer: [
        "本站不公开私人邮箱、电话和住址，官方邮箱 hello@christmas52077.com 或 [去 X 私信站长 (@christmas52077)](https://x.com/christmas52077)：",
        "1. 词包售后：文件损坏或导入异常，凭订单号发邮件或 X 私信免费补发。",
        "2. 合作与回执：也可回复订单邮件，合作见 [商务赞助 / 推广合作](https://transformer.gg/c/christmas52077)。"
      ].join("\n")
    }
  ];
  var QUICK_QUESTIONS = QUICK_QA.map(function (item) {
    return item.question;
  });
  var WELCOME_TEXT =
    "你好，我是破局助手。你可以直接点下方常见问题立刻查看解答，或手动输入关于《破局西语》词包、听打工具与语音设置的问题。";
  var PRIVACY_NOTICE = "发送后，问题和最近对话会交给云端助手处理，请勿输入隐私信息";

  function getLocalQuickAnswer(questionText) {
    var key = String(questionText || "").trim();
    for (var i = 0; i < QUICK_QA.length; i++) {
      if (QUICK_QA[i].question === key) {
        return QUICK_QA[i].answer;
      }
    }
    return null;
  }

  var GREETING_REPLY = [
    "你好！我是《破局西语》站内助手「破局助手」，可以直接点上方常见快捷问题，或直接问我：",
    "1. [打开免费听打](https://es.christmas52077.com/) 的使用、口音、重音与导入步骤。",
    "2. [查看完整词包](https://christmas52077.gumroad.com/l/wvvxw) / [国内购买（微信 / 支付宝 · 爱发电）](https://afdian.com/item/92d76816ed2c11f1afff52540025c377) 的版本区别与发货说明。",
    "3. 如需订单售后，请直接去 X 私信站长 (@christmas52077)。"
  ].join("\n");

  function getLocalGreetingAnswer(rawText) {
    var text = String(rawText || "").trim();
    if (!text) return null;
    if (/^(?:你好|您好|在吗|在不在|在么|有人吗|哈喽|哈罗|嗨|hi|hello|hey|hola)(?:[呀啊呢吗嘛啦哦噢\s!！?？。.,，~～]*)$/i.test(text)) {
      return GREETING_REPLY;
    }
    return null;
  }

  function countCodePoints(str) {
    return Array.from(String(str || "")).length;
  }

  function clampCodePoints(str, limit) {
    var chars = Array.from(String(str || ""));
    if (chars.length <= limit) return String(str || "");
    return chars.slice(0, limit).join("");
  }

  function stripTrailingUrlPunct(rawUrl) {
    var cleanUrl = String(rawUrl || "").replace(/[),.;:!?'"\]]+$/, "");
    return {
      url: cleanUrl,
      trailing: String(rawUrl || "").slice(cleanUrl.length)
    };
  }

  function tokenizeInline(line) {
    var src = String(line || "");
    var tokenRe =
      /\[([^\]\n]+)\]\((https?:\/\/[A-Za-z0-9._~:/?#[\]@!$&'*+,;=%-]+)\)|\*\*([^*\n]+)\*\*|`([^`\n]+)`|(https?:\/\/[A-Za-z0-9._~:/?#[\]@!$&'()*+,;=%-]+)/g;
    var tokens = [];
    var lastIndex = 0;
    var match;

    while ((match = tokenRe.exec(src)) !== null) {
      if (match.index > lastIndex) {
        var plain = src.slice(lastIndex, match.index).replace(/`/g, "");
        if (plain) tokens.push({ type: "text", text: plain });
      }

      if (match[1] !== undefined && match[2] !== undefined) {
        var mdParsed = stripTrailingUrlPunct(match[2]);
        var label = match[1].replace(/`/g, "").trim() || mdParsed.url;
        if (mdParsed.url) {
          tokens.push({ type: "link", text: label, href: mdParsed.url });
        } else {
          tokens.push({ type: "text", text: label });
        }
        if (mdParsed.trailing) {
          tokens.push({ type: "text", text: mdParsed.trailing });
        }
      } else if (match[3] !== undefined) {
        var boldText = match[3].replace(/`/g, "");
        if (boldText) {
          tokens.push({ type: "strong", text: boldText });
        }
      } else if (match[4] !== undefined) {
        var codeInner = match[4].trim();
        if (/^https?:\/\/[A-Za-z0-9._~:/?#[\]@!$&'()*+,;=%-]+$/.test(codeInner)) {
          var codeUrl = stripTrailingUrlPunct(codeInner);
          if (codeUrl.url) {
            tokens.push({ type: "link", text: codeUrl.url, href: codeUrl.url });
          }
          if (codeUrl.trailing) {
            tokens.push({ type: "text", text: codeUrl.trailing });
          }
        } else if (codeInner) {
          tokens.push({ type: "strong", text: codeInner });
        }
      } else if (match[5] !== undefined) {
        var bareParsed = stripTrailingUrlPunct(match[5]);
        if (bareParsed.url) {
          tokens.push({ type: "link", text: bareParsed.url, href: bareParsed.url });
        }
        if (bareParsed.trailing) {
          tokens.push({ type: "text", text: bareParsed.trailing });
        }
      }

      lastIndex = tokenRe.lastIndex;
    }

    if (lastIndex < src.length) {
      var rest = src.slice(lastIndex).replace(/`/g, "");
      if (rest) tokens.push({ type: "text", text: rest });
    }

    return tokens;
  }

  function appendInlineSegments(parent, line, doc) {
    var d = doc || document;
    var tokens = tokenizeInline(line);
    for (var i = 0; i < tokens.length; i++) {
      var tok = tokens[i];
      if (tok.type === "link") {
        var url = null;
        try { url = new URL(tok.href); } catch (e) {}
        if (!url || url.protocol !== "https:" || OFFICIAL_LINK_ORIGINS.indexOf(url.origin) === -1 || url.username || url.password) {
          var plainLink = tok.text === tok.href ? tok.href : tok.text + "（" + tok.href + "）";
          parent.appendChild(d.createTextNode(plainLink));
          continue;
        }
        var link = d.createElement("a");
        link.href = tok.href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = tok.text;
        parent.appendChild(link);
      } else if (tok.type === "strong") {
        var strong = d.createElement("strong");
        strong.textContent = tok.text;
        parent.appendChild(strong);
      } else {
        parent.appendChild(d.createTextNode(tok.text));
      }
    }
  }

  function renderRichText(container, text, doc) {
    var d = doc || document;
    var lines = String(text || "").split(/\r?\n/);
    var activeList = null;

    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (!line) {
        activeList = null;
        continue;
      }

      var ulMatch = line.match(/^[-*•+]\s+(.+)$/);
      if (ulMatch) {
        if (!activeList || activeList.tagName !== "ul") {
          activeList = d.createElement("ul");
          container.appendChild(activeList);
        }
        var li = d.createElement("li");
        appendInlineSegments(li, ulMatch[1].trim(), d);
        activeList.appendChild(li);
        continue;
      }

      activeList = null;
      var p = d.createElement("p");
      appendInlineSegments(p, line, d);
      container.appendChild(p);
    }

    if (!container.childNodes.length) {
      container.textContent = String(text || "").replace(/`/g, "");
    }
  }

  function formatCounterState(value, maxChars) {
    var limit = typeof maxChars === "number" && maxChars > 0 ? maxChars : MAX_CHARS;
    var len = countCodePoints(value);
    return {
      len: len,
      text: len + "/" + limit,
      isLimit: len >= limit
    };
  }

  function needsContactFallback(text) {
    var src = String(text || "").trim();
    if (!src) return false;
    return /不在本站(?:服务|知识库|咨询|解答|支持|说明)?范围|超出(?:了)?(?:本站|知识库|我的)(?:说明|服务|解答|知识)?范围|无法(?:回答|解答|提供|核实|处理)|暂不支持(?:回答|查询|提供)|暂无相关信息|不在《破局西语》站内|暂未就绪|暂时繁忙|暂时不可达|未能生成合适回复/i.test(
      src
    );
  }

  if (typeof globalThis !== "undefined") {
    globalThis.__pojuAssistant = {
      tokenizeInline: tokenizeInline,
      renderRichText: renderRichText,
      countCodePoints: countCodePoints,
      clampCodePoints: clampCodePoints,
      formatCounterState: formatCounterState,
      needsContactFallback: needsContactFallback,
      getLocalQuickAnswer: getLocalQuickAnswer,
      getLocalGreetingAnswer: getLocalGreetingAnswer,
      PRIVACY_NOTICE: PRIVACY_NOTICE,
      QUICK_QA: QUICK_QA,
      QUICK_QUESTIONS: QUICK_QUESTIONS,
      GREETING_REPLY: GREETING_REPLY,
      WELCOME_TEXT: WELCOME_TEXT
    };
  }

  if (typeof document === "undefined" || !document.body || document.getElementById("pj-chat-fab")) {
    return;
  }

  var history = [];
  var isSending = false;
  var isOpen = false;
  var typingNode = null;

  function createSvgFish(className) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 72 36");
    svg.setAttribute("fill", "none");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("class", className);
    var path = document.createElementNS(ns, "path");
    path.setAttribute(
      "d",
      "M4 18c8-12 26-15 42-6l12-7-8 13 8 13-12-7c-16 9-34 6-42-6z"
    );
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", "2.1");
    path.setAttribute("stroke-linejoin", "round");
    path.setAttribute("stroke-linecap", "round");
    svg.appendChild(path);
    return svg;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  // 构建悬浮触发按钮
  var fab = el("button", "pj-chat-fab");
  fab.id = "pj-chat-fab";
  fab.type = "button";
  fab.setAttribute("aria-label", "问问破局助手");
  fab.setAttribute("aria-haspopup", "dialog");
  fab.setAttribute("aria-expanded", "false");
  fab.setAttribute("aria-controls", "pj-chat-drawer");
  fab.appendChild(createSvgFish("pj-chat-fish"));
  fab.appendChild(el("span", "pj-chat-fab-label", "问问破局助手"));

  // 构建遮罩层与抽屉
  var backdrop = el("div", "pj-chat-backdrop");
  backdrop.hidden = true;

  var drawer = el("section", "pj-chat-drawer");
  drawer.id = "pj-chat-drawer";
  drawer.setAttribute("role", "dialog");
  drawer.setAttribute("aria-modal", "false");
  drawer.setAttribute("aria-label", "破局助手客服窗口");
  drawer.hidden = true;

  drawer.appendChild(el("div", "pj-chat-tri"));

  var head = el("div", "pj-chat-head");
  var titleWrap = el("div", "pj-chat-title-wrap");
  titleWrap.appendChild(createSvgFish("pj-chat-fish"));
  var titleText = el("div", "pj-chat-title-text");
  titleText.appendChild(el("h2", "pj-chat-title", "破局助手"));
  titleText.appendChild(el("p", "pj-chat-sub", "基于站内知识库回答"));
  titleWrap.appendChild(titleText);

  var headActions = el("div", "pj-chat-head-actions");
  var clearBtn = el("button", "pj-chat-btn-clear", "清空");
  clearBtn.type = "button";
  clearBtn.setAttribute("aria-label", "清空当前对话");

  var closeBtn = el("button", "pj-chat-btn-close", "×");
  closeBtn.type = "button";
  closeBtn.setAttribute("aria-label", "关闭破局助手");

  headActions.appendChild(clearBtn);
  headActions.appendChild(closeBtn);
  head.appendChild(titleWrap);
  head.appendChild(headActions);
  drawer.appendChild(head);

  var chipButtons = [];

  var msgList = el("div", "pj-chat-messages");
  msgList.setAttribute("aria-live", "polite");
  drawer.appendChild(msgList);

  var foot = el("div", "pj-chat-foot");
  var form = el("form", "pj-chat-form");
  var composer = el("div", "pj-chat-composer");

  var textarea = el("textarea", "pj-chat-input");
  textarea.rows = 1;
  textarea.placeholder = "输入问题（200 字以内）…";
  textarea.setAttribute("aria-label", "向破局助手提问");

  var sendBtn = el("button", "pj-chat-send", "发送");
  sendBtn.type = "submit";

  composer.appendChild(textarea);
  composer.appendChild(sendBtn);

  var metaRow = el("div", "pj-chat-meta-row");
  metaRow.appendChild(el("span", "pj-chat-hint", PRIVACY_NOTICE));
  var countEl = el("span", "pj-chat-count", "0/" + MAX_CHARS);
  metaRow.appendChild(countEl);

  form.appendChild(composer);
  form.appendChild(metaRow);
  foot.appendChild(form);

  var contactRow = el("p", "pj-chat-contact");
  contactRow.appendChild(el("span", null, "未解决或需要人工协助？"));
  contactRow.appendChild(el("span", null, "去 X 私信站长 (@christmas52077)"));
  foot.appendChild(contactRow);

  drawer.appendChild(foot);

  document.body.appendChild(backdrop);
  document.body.appendChild(drawer);
  document.body.appendChild(fab);

  function scrollToBottom() {
    msgList.scrollTop = msgList.scrollHeight;
  }

  function appendMessage(role, text, options) {
    var cls = role === "user" ? "pj-chat-msg pj-chat-msg-user" : "pj-chat-msg pj-chat-msg-bot";
    var box = el("div", cls);
    if (role === "user") {
      box.textContent = text;
    } else {
      renderRichText(box, text, document);
      var shouldAttach = (options && options.needsContact) || needsContactFallback(text);
      if (shouldAttach && text.indexOf("去 X 私信站长") === -1) {
        box.appendChild(el("p", "pj-chat-handoff", "去 X 私信站长 (@christmas52077)"));
      }
    }
    msgList.appendChild(box);
    scrollToBottom();
    return box;
  }

  function setBusy(busy) {
    isSending = busy;
    sendBtn.disabled = busy;
    for (var i = 0; i < chipButtons.length; i++) {
      chipButtons[i].disabled = busy;
    }
    if (busy) {
      typingNode = el("div", "pj-chat-msg pj-chat-msg-bot pj-chat-msg-typing", "正在查阅站内知识库…");
      msgList.appendChild(typingNode);
      scrollToBottom();
    } else if (typingNode && typingNode.parentNode) {
      typingNode.parentNode.removeChild(typingNode);
      typingNode = null;
    }
  }

  var isImeComposing = false;

  function syncCounterDisplay() {
    var state = formatCounterState(textarea.value, MAX_CHARS);
    countEl.textContent = state.text;
    countEl.classList.toggle("is-limit", state.isLimit);
    textarea.style.height = "auto";
    textarea.style.height = Math.min(textarea.scrollHeight, 96) + "px";
  }

  function updateCounter() {
    if (!isImeComposing && countCodePoints(textarea.value) > MAX_CHARS) {
      textarea.value = clampCodePoints(textarea.value, MAX_CHARS);
    }
    syncCounterDisplay();
  }

  function clearInputAndCounter() {
    isImeComposing = false;
    textarea.value = "";
    syncCounterDisplay();
    setTimeout(syncCounterDisplay, 0);
  }

  function handleQuickChipClick(qText) {
    if (isSending) return;
    var localReply = getLocalQuickAnswer(qText);
    if (!localReply) {
      submitQuestion(qText);
      return;
    }
    appendMessage("user", qText);
    appendMessage("assistant", localReply);
    history.push({ role: "user", text: qText });
    history.push({ role: "assistant", text: localReply });
    if (history.length > MAX_HISTORY_ITEMS) {
      history = history.slice(-MAX_HISTORY_ITEMS);
    }
    syncCounterDisplay();
  }

  function appendWelcomeChips() {
    chipButtons = [];
    var chipsBar = el("div", "pj-chat-welcome-chips");
    chipsBar.setAttribute("role", "group");
    chipsBar.setAttribute("aria-label", "常见快捷提问");
    for (var c = 0; c < QUICK_QUESTIONS.length; c++) {
      (function (qText) {
        var chip = el("button", "pj-chat-chip", qText);
        chip.type = "button";
        chip.addEventListener("click", function () {
          handleQuickChipClick(qText);
        });
        chipsBar.appendChild(chip);
        chipButtons.push(chip);
      })(QUICK_QUESTIONS[c]);
    }
    msgList.appendChild(chipsBar);
    scrollToBottom();
  }

  function resetConversation() {
    history = [];
    msgList.textContent = "";
    appendMessage("assistant", WELCOME_TEXT);
    appendWelcomeChips();
  }

  function openDrawer() {
    var overlay = typeof window !== "undefined" ? window.__POJU_OVERLAY__ : null;
    if (overlay && typeof overlay.closeActiveModal === "function") {
      overlay.closeActiveModal({ restoreFocus: false });
    }
    isOpen = true;
    drawer.hidden = false;
    backdrop.hidden = false;
    fab.hidden = true;
    fab.setAttribute("aria-expanded", "true");
    scrollToBottom();
    if (window.innerWidth > 560) {
      setTimeout(function () {
        try {
          textarea.focus();
        } catch (e) {}
      }, 30);
    }
  }

  function closeDrawer(opts) {
    var shouldRestoreFocus = !(opts && opts.restoreFocus === false);
    isOpen = false;
    drawer.hidden = true;
    backdrop.hidden = true;
    fab.hidden = false;
    fab.setAttribute("aria-expanded", "false");
    if (shouldRestoreFocus) {
      try {
        fab.focus();
      } catch (e) {}
    }
  }

  if (typeof window !== "undefined" && window.__POJU_OVERLAY__ && typeof window.__POJU_OVERLAY__.registerChat === "function") {
    window.__POJU_OVERLAY__.registerChat({
      isOpen: function () { return isOpen; },
      close: closeDrawer
    });
  }

  function submitQuestion(rawText) {
    if (isSending) return;
    var text = String(rawText || "").trim();
    if (!text) return;

    var chars = Array.from(text);
    if (chars.length > MAX_CHARS) {
      appendMessage("assistant", "单条提问请控制在 " + MAX_CHARS + " 字以内，精简后再试试。");
      return;
    }

    var localGreeting = getLocalGreetingAnswer(text);
    if (localGreeting) {
      appendMessage("user", text);
      clearInputAndCounter();
      appendMessage("assistant", localGreeting);
      return;
    }

    var localQuick = getLocalQuickAnswer(text);
    if (localQuick) {
      appendMessage("user", text);
      clearInputAndCounter();
      appendMessage("assistant", localQuick);
      history.push({ role: "user", text: text });
      history.push({ role: "assistant", text: localQuick });
      if (history.length > MAX_HISTORY_ITEMS) {
        history = history.slice(-MAX_HISTORY_ITEMS);
      }
      return;
    }

    var priorHistory = history.slice(-MAX_HISTORY_ITEMS);
    var submittedText = text;
    appendMessage("user", text);
    clearInputAndCounter();
    setBusy(true);

    function restoreInputIfEmpty() {
      if (!String(textarea.value || "").trim()) {
        isImeComposing = false;
        textarea.value = submittedText;
        updateCounter();
      }
    }

    fetch(API_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: text,
        history: priorHistory
      })
    })
      .then(function (res) {
        return res
          .json()
          .catch(function () {
            return null;
          })
          .then(function (data) {
            return { ok: res.ok, status: res.status, data: data };
          });
      })
      .then(function (result) {
        setBusy(false);
        var data = result.data;
        if (result.status === 429 || (data && data.preserveInput)) {
          restoreInputIfEmpty();
        } else {
          syncCounterDisplay();
        }

        if (result.ok && data && data.ok && data.reply) {
          appendMessage("assistant", data.reply, { needsContact: Boolean(data.needsContact) });
          if (!data.guarded) {
            history.push({ role: "user", text: text });
            history.push({ role: "assistant", text: data.reply });
            if (history.length > MAX_HISTORY_ITEMS) {
              history = history.slice(-MAX_HISTORY_ITEMS);
            }
          }
          return;
        }

        if (data && data.reply) {
          appendMessage("assistant", data.reply, { needsContact: Boolean(data.needsContact) });
          return;
        }

        if (data && data.error) {
          appendMessage("assistant", data.error);
          return;
        }

        if (result.status === 429) {
          appendMessage(
            "assistant",
            "当前咨询较频繁，已为你保留输入框中的问题，请稍等 1 分钟后重发。常用入口：[打开免费听打](https://es.christmas52077.com/) · [查看完整词包](https://christmas52077.gumroad.com/l/wvvxw) · [去 X 私信站长 (@christmas52077)](https://x.com/christmas52077)"
          );
          return;
        }

        appendMessage(
          "assistant",
          "云端问答接口暂未就绪（本地静态预览或服务维护中）。常用入口：[打开免费听打](https://es.christmas52077.com/) · [查看完整词包](https://christmas52077.gumroad.com/l/wvvxw) · [去 X 私信站长 (@christmas52077)](https://x.com/christmas52077)"
        );
      })
      .catch(function () {
        setBusy(false);
        syncCounterDisplay();
        appendMessage(
          "assistant",
          "当前网络或云端服务暂时不可达，请稍后再试。常用入口：[打开免费听打](https://es.christmas52077.com/) · [查看完整词包](https://christmas52077.gumroad.com/l/wvvxw) · [去 X 私信站长 (@christmas52077)](https://x.com/christmas52077)"
        );
      });
  }

  resetConversation();

  fab.addEventListener("click", openDrawer);
  closeBtn.addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);
  clearBtn.addEventListener("click", function () {
    if (isSending) return;
    resetConversation();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && isOpen) {
      closeDrawer();
    }
  });

  textarea.addEventListener("compositionstart", function () {
    isImeComposing = true;
  });
  textarea.addEventListener("compositionend", function () {
    isImeComposing = false;
    updateCounter();
  });
  textarea.addEventListener("input", updateCounter);
  textarea.addEventListener("change", syncCounterDisplay);
  textarea.addEventListener("keyup", syncCounterDisplay);
  textarea.addEventListener("blur", syncCounterDisplay);
  textarea.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.shiftKey && !isImeComposing && !e.isComposing && e.keyCode !== 229) {
      e.preventDefault();
      submitQuestion(textarea.value);
    }
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    submitQuestion(textarea.value);
  });
  form.addEventListener("reset", function () {
    setTimeout(syncCounterDisplay, 0);
  });
})();
