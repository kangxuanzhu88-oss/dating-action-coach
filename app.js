const stagePlaybook = {
  初识: {
    goal: "让她记得你，同时把压力降到最低。",
    moves: ["开场只解释来意，不连续追问。", "用现场细节建立真实感。", "给她退出空间，比如“方便的话”。"],
    template: "刚才见到你气质挺干净的，怕错过所以冒昧来打个招呼。方便的话加个微信，不方便也完全没关系。"
  },
  破冰: {
    goal: "把陌生关系变成轻松可回的对话。",
    moves: ["第一句带回共同场景。", "问题要轻，不做审问。", "先交换一点自己的信息。"],
    template: "刚刚在{scene}认识的，我是{me}。你刚才那个状态还挺松弛的，平时也这么不慌吗？"
  },
  互相了解: {
    goal: "找到她的兴趣、节奏、价值观，不急着表白。",
    moves: ["围绕她主动提到的关键词展开。", "用“感受+追问”代替查户口。", "适当分享自己的生活切片。"],
    template: "你说你喜欢{keyword}，我有点好奇，是因为它让你放松，还是因为你喜欢把一件事慢慢做深？"
  },
  升温: {
    goal: "从信息交换进入情绪连接。",
    moves: ["多回应她的情绪，不只回应事实。", "制造小小的专属感。", "观察她是否也主动延展话题。"],
    template: "听起来你今天其实挺累的，但还把这事讲得这么轻松。你这种能量感还挺少见。"
  },
  邀约: {
    goal: "给出低压力、具体、可拒绝的邀约。",
    moves: ["邀约要具体到时间和场景。", "选择和她兴趣相关的低成本活动。", "被拒一次就收住，不连续施压。"],
    template: "你之前说喜欢{keyword}，这周六下午我知道一家不错的地方。要不要一起去坐一小时？不方便的话我们下次再说。"
  },
  约会后: {
    goal: "确认体验，轻轻推进，不急着索取承诺。",
    moves: ["当天或次日表达具体感受。", "提一个她在约会中出现过的细节。", "如果反馈好，再铺下一次见面。"],
    template: "今天和你聊天挺舒服的，尤其你讲到{keyword}那段我印象很深。回去路上注意安全。"
  }
};

const library = [
  {
    tag: "原则",
    title: "追求不是攻克，是共同筛选",
    body: "你的任务不是让每个女生喜欢你，而是快速识别双方是否舒服、是否有兴趣继续。高质量推进来自真实、稳定、尊重边界。"
  },
  {
    tag: "搭讪",
    title: "路上加微信的三句话结构",
    body: "一句说明观察，一句说明来意，一句给退出空间。不要拦路、尾随、评价身材，也不要在她明显赶时间或害怕时继续。"
  },
  {
    tag: "破冰",
    title: "微信第一句不要像群发",
    body: "带入共同场景和具体细节，比“在吗”“美女你好”更自然。她回得短，你也短一点；她展开，你再接住。"
  },
  {
    tag: "聊天",
    title: "开放式问题更容易有内容",
    body: "少问“是不是、有没有、吃了吗”，多问“你怎么会喜欢这个、那一刻是什么感觉、你通常怎么选”。"
  },
  {
    tag: "倾听",
    title: "先回应情绪，再回应事实",
    body: "女生说“今天好累”，不要立刻解决问题。可以说“感觉你今天被消耗得挺多”，再问她想吐槽还是想放空。"
  },
  {
    tag: "展示",
    title: "吸引来自生活质感",
    body: "朋友圈和聊天里展示运动、审美、朋友、工作投入、稳定情绪，比炫富、装忙、强行神秘更长期有效。"
  },
  {
    tag: "升温",
    title: "暧昧要看回馈",
    body: "轻微夸奖、玩笑、专属称呼都需要她有正向反馈。她回避、转移或变冷，就回到普通朋友节奏。"
  },
  {
    tag: "邀约",
    title: "邀约要小而具体",
    body: "“有空出来玩”太空。“周六下午喝杯咖啡，坐一小时”更容易答应，也更尊重对方安排。"
  },
  {
    tag: "拒绝",
    title: "被拒绝时的体面回复",
    body: "可以说“明白，认识你很开心，也祝你顺利”。不要追问原因、讨价还价、阴阳怪气或继续制造压力。"
  },
  {
    tag: "复盘",
    title: "判断投入的四个信号",
    body: "她是否主动提问、是否解释自己的状态、是否接你的梗、是否愿意给出替代时间。没有这些信号就放慢。"
  },
  {
    tag: "数量",
    title: "500 个微信不是目的",
    body: "大量认识人的正确用法是练习社交和扩大样本，不是把人当 KPI。每次接触都要合法、礼貌、可退出。"
  },
  {
    tag: "长期",
    title: "真正决定关系的是一致性",
    body: "短期话术能打开门，长期靠稳定情绪、兑现承诺、互相尊重和可持续的生活方式。"
  }
];

const plan = [
  {
    range: "第 1-2 周",
    title: "基础建设",
    tasks: ["整理形象：发型、穿搭、照片、朋友圈。", "每天练 3 次自然开场，不强求加微信。", "建立复盘表：场景、开场、对方反馈、自己感受。"]
  },
  {
    range: "第 3-4 周",
    title: "低压认识",
    tasks: ["优先选择活动、社群、朋友局等低防备场景。", "每周参加 2-3 个真实兴趣活动。", "学习判断不适信号，及时停止。"]
  },
  {
    range: "第 5-8 周",
    title: "聊天质量",
    tasks: ["用开放式问题和情绪回应提升聊天深度。", "每个联系人只保留一个清晰下一步。", "减少无意义早安晚安，增加真实生活切片。"]
  },
  {
    range: "第 9-12 周",
    title: "邀约与筛选",
    tasks: ["对有互相投入的人发出具体邀约。", "约会后复盘舒适度、价值观和继续意愿。", "对冷淡和拒绝体面退出，把精力放回自己。"]
  }
];

const contactsKey = "dating-coach-contacts";

function $(selector) {
  return document.querySelector(selector);
}

function all(selector) {
  return Array.from(document.querySelectorAll(selector));
}

function saveContacts(contacts) {
  localStorage.setItem(contactsKey, JSON.stringify(contacts));
}

function loadContacts() {
  try {
    return JSON.parse(localStorage.getItem(contactsKey)) || [];
  } catch {
    return [];
  }
}

function renderAdvice(data) {
  const stage = data.get("stage");
  const name = data.get("name") || "她";
  const scene = data.get("scene");
  const keyword = data.get("keywords")?.split(/[，,、\s]/).filter(Boolean)[0] || "你们聊过的兴趣";
  const item = stagePlaybook[stage];
  $("#stageBadge").textContent = stage;
  $("#coachOutput").innerHTML = `
    <h3>${name} · ${stage}</h3>
    <p>${item.goal}</p>
    <ul class="advice-list">
      ${item.moves.map((move) => `<li>${move}</li>`).join("")}
    </ul>
    <div class="copy-box">${item.template
      .replace("{scene}", scene)
      .replace("{keyword}", keyword)
      .replace("{me}", "我")}</div>
  `;
}

function analyzeChat() {
  const log = $("#chatLog").value.trim();
  const tone = $("#replyTone").value;
  if (!log) {
    $("#chatOutput").innerHTML = "<h3>复盘结果</h3><p>先粘贴一段聊天记录，我再帮你拆解。</p>";
    return;
  }

  const lines = log.split(/\n+/).filter(Boolean);
  const questionCount = (log.match(/[?？]/g) || []).length;
  const youLines = lines.filter((line) => /^你[:：]/.test(line)).length;
  const herLines = lines.filter((line) => /^她[:：]/.test(line)).length;
  const risk = questionCount > Math.max(2, herLines + 1) ? "问题偏多，容易像面试。下一轮先回应她已经给出的信息。" : "提问密度还可以，继续保持轻松来回。";
  const balance = youLines > herLines + 2 ? "你输出明显更多，建议缩短消息，留空间给她接。" : "双方消息量相对平衡。";
  const reply = makeReply(tone);

  $("#chatOutput").innerHTML = `
    <h3>复盘结果</h3>
    <ul class="advice-list">
      <li>${risk}</li>
      <li>${balance}</li>
      <li>下一步优先做一件事：接住她的情绪或兴趣，再轻轻推进一个小话题。</li>
    </ul>
    <h3>可发下一句</h3>
    <div class="copy-box">${reply}</div>
  `;
}

function makeReply(tone) {
  const replies = {
    自然: "听你这么说还挺有画面感的。你一般是喜欢提前计划，还是看当天心情走？",
    轻松幽默: "你这个说法有点可爱，感觉你是那种嘴上很淡定、心里已经写完小剧场的人。",
    稳重真诚: "我能理解你说的那个点。感觉你不是随便做选择的人，这点还挺难得的。",
    邀约推进: "这个话题感觉当面聊会更有意思。周末找个舒服的咖啡店坐一会儿？一小时就好。"
  };
  return replies[tone];
}

function renderLibrary(term = "") {
  const normalized = term.trim().toLowerCase();
  const items = library.filter((item) => `${item.tag}${item.title}${item.body}`.toLowerCase().includes(normalized));
  $("#libraryCards").innerHTML = items.map((item) => `
    <article class="card">
      <span class="tag">${item.tag}</span>
      <h3>${item.title}</h3>
      <p>${item.body}</p>
    </article>
  `).join("");
}

function renderPlan() {
  $("#planList").innerHTML = plan.map((item) => `
    <article class="timeline-item">
      <strong>${item.range}</strong>
      <div>
        <h3>${item.title}</h3>
        <ul>${item.tasks.map((task) => `<li>${task}</li>`).join("")}</ul>
      </div>
    </article>
  `).join("");
}

function renderContacts() {
  const contacts = loadContacts();
  if (!contacts.length) {
    $("#contactBoard").innerHTML = `<article class="contact"><h3>还没有记录</h3><p>添加一个认识对象后，这里会按阶段跟进。</p></article>`;
    return;
  }
  $("#contactBoard").innerHTML = contacts.map((contact, index) => `
    <article class="contact">
      <header>
        <h3>${contact.name}</h3>
        <button data-remove="${index}" aria-label="删除 ${contact.name}">×</button>
      </header>
      <p><strong>${contact.stage}</strong></p>
      <p>${contact.note || "暂无备注"}</p>
    </article>
  `).join("");
}

function exportData() {
  const payload = {
    exportedAt: new Date().toISOString(),
    contacts: loadContacts()
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "dating-coach-data.json";
  a.click();
  URL.revokeObjectURL(url);
}

all(".nav-item").forEach((button) => {
  button.addEventListener("click", () => {
    all(".nav-item").forEach((item) => item.classList.remove("active"));
    all(".view").forEach((view) => view.classList.remove("active"));
    button.classList.add("active");
    $(`#${button.dataset.view}`).classList.add("active");
  });
});

$("#profileForm").addEventListener("submit", (event) => {
  event.preventDefault();
  renderAdvice(new FormData(event.currentTarget));
});

$("#stageSelect").addEventListener("change", (event) => {
  $("#stageBadge").textContent = event.target.value;
});

$("#analyzeBtn").addEventListener("click", analyzeChat);
$("#librarySearch").addEventListener("input", (event) => renderLibrary(event.target.value));
$("#exportBtn").addEventListener("click", exportData);
$("#resetBtn").addEventListener("click", () => {
  if (confirm("确定清空本地联系人记录吗？")) {
    saveContacts([]);
    renderContacts();
  }
});

$("#contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const contacts = loadContacts();
  contacts.push({
    name: data.get("name"),
    stage: data.get("stage"),
    note: data.get("note")
  });
  saveContacts(contacts);
  event.currentTarget.reset();
  renderContacts();
});

$("#contactBoard").addEventListener("click", (event) => {
  const index = event.target.dataset.remove;
  if (index === undefined) return;
  const contacts = loadContacts();
  contacts.splice(Number(index), 1);
  saveContacts(contacts);
  renderContacts();
});

renderLibrary();
renderPlan();
renderContacts();
