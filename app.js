// ===== 恋爱行动教练 — 主逻辑 =====

// 阶段剧本
const stagePlaybook = {
  初识: {
    goal: '让她记得你，同时把压力降到最低。',
    moves: ['开场只解释来意，不连续追问。', '用现场细节建立真实感。', '给她退出空间，比如"方便的话"。'],
    template: '刚才见到你气质挺干净的，怕错过所以冒昧来打个招呼。方便的话加个微信，不方便也完全没关系。'
  },
  破冰: {
    goal: '把陌生关系变成轻松可回的对话。',
    moves: ['第一句带回共同场景。', '问题要轻，不做审问。', '先交换一点自己的信息。'],
    template: '刚刚在{scene}认识的，我是{me}。你刚才那个状态还挺松弛的，平时也这么不慌吗？'
  },
  互相了解: {
    goal: '找到她的兴趣、节奏、价值观，不急着表白。',
    moves: ['围绕她主动提到的关键词展开。', '用"感受+追问"代替查户口。', '适当分享自己的生活切片。'],
    template: '你说你喜欢{keyword}，我有点好奇，是因为它让你放松，还是因为你喜欢把一件事慢慢做深？'
  },
  升温: {
    goal: '从信息交换进入情绪连接。',
    moves: ['多回应她的情绪，不只回应事实。', '制造小小的专属感。', '观察她是否也主动延展话题。'],
    template: '听起来你今天其实挺累的，但还把这事讲得这么轻松。你这种能量感还挺少见。'
  },
  邀约: {
    goal: '给出低压力、具体、可拒绝的邀约。',
    moves: ['邀约要具体到时间和场景。', '选择和她兴趣相关的低成本活动。', '被拒一次就收住，不连续施压。'],
    template: '你之前说喜欢{keyword}，这周六下午我知道一家不错的地方。要不要一起去坐一小时？不方便的话我们下次再说。'
  },
  约会后: {
    goal: '确认体验，轻轻推进，不急着索取承诺。',
    moves: ['当天或次日表达具体感受。', '提一个她在约会中出现过的细节。', '如果反馈好，再铺下一次见面。'],
    template: '今天和你聊天挺舒服的，尤其你讲到{keyword}那段我印象很深。回去路上注意安全。'
  }
};

// 90天计划
const plan = [
  { range: '第 1-2 周', title: '基础建设', tasks: ['整理形象：发型、穿搭、照片、朋友圈。', '每天练 3 次自然开场，不强求加微信。', '建立复盘表：场景、开场、对方反馈、自己感受。'] },
  { range: '第 3-4 周', title: '低压认识', tasks: ['优先选择活动、社群、朋友局等低防备场景。', '每周参加 2-3 个真实兴趣活动。', '学习判断不适信号，及时停止。'] },
  { range: '第 5-8 周', title: '聊天质量', tasks: ['用开放式问题和情绪回应提升聊天深度。', '每个联系人只保留一个清晰下一步。', '减少无意义早安晚安，增加真实生活切片。'] },
  { range: '第 9-12 周', title: '邀约与筛选', tasks: ['对有互相投入的人发出具体邀约。', '约会后复盘舒适度、价值观和继续意愿。', '对冷淡和拒绝体面退出，把精力放回自己。'] }
];

// 联系人看板 — localStorage
const contactsKey = 'dating-coach-contacts';
function $(s) { return document.querySelector(s); }
function all(s) { return Array.from(document.querySelectorAll(s)); }
function saveContacts(c) { localStorage.setItem(contactsKey, JSON.stringify(c)); }
function loadContacts() { try { return JSON.parse(localStorage.getItem(contactsKey)) || []; } catch { return []; } }

// ===== 教练 =====
function renderAdvice(data) {
  const stage = data.get('stage');
  const name = data.get('name') || '她';
  const scene = data.get('scene');
  const keyword = data.get('keywords')?.split(/[，,、\s]/).filter(Boolean)[0] || '你们聊过的兴趣';
  const item = stagePlaybook[stage];
  $('#stageBadge').textContent = stage;
  $('#coachOutput').innerHTML = `
    <h3>${name} · ${stage}</h3>
    <p style="margin:0 0 12px">${item.goal}</p>
    <ul class="advice-list">${item.moves.map(m => `<li>${m}</li>`).join('')}</ul>
    <div class="copy-box">${item.template.replace('{scene}', scene).replace('{keyword}', keyword).replace('{me}', '我')}</div>
    <p style="margin-top:12px;font-size:13px;color:var(--muted)">参考宝典：${stage === '初识' ? '场景→刚加微信' : stage === '破冰' ? '聊天→第一句话发什么' : stage === '互相了解' ? '聊天→话题怎么聊不枯' : stage === '升温' ? '聊天→深度聊天' : '约会→约会策划'}</p>`;
}

// ===== 复盘 =====
function analyzeChat() {
  const log = $('#chatLog').value.trim();
  const tone = $('#replyTone').value;
  if (!log) {
    $('#chatOutput').innerHTML = '<h3>复盘结果</h3><p>先粘贴一段聊天记录，我再帮你拆解。</p>';
    return;
  }
  const lines = log.split(/\n+/).filter(Boolean);
  const questionCount = (log.match(/[?？]/g) || []).length;
  const youLines = lines.filter(l => /^你[:：]/.test(l)).length;
  const herLines = lines.filter(l => /^她[:：]/.test(l)).length;
  const risk = questionCount > Math.max(2, herLines + 1) ? '问题偏多，容易像面试。下一轮先回应她已经给出的信息。' : '提问密度还可以，继续保持轻松来回。';
  const balance = youLines > herLines + 2 ? '你输出明显更多，建议缩短消息，留空间给她接。' : '双方消息量相对平衡。';
  const replies = { 自然: '听你这么说还挺有画面感的。你一般是喜欢提前计划，还是看当天心情走？', 轻松幽默: '你这个说法有点可爱，感觉你是那种嘴上很淡定、心里已经写完小剧场的人。', 稳重真诚: '我能理解你说的那个点。感觉你不是随便做选择的人，这点还挺难得的。', 邀约推进: '这个话题感觉当面聊会更有意思。周末找个舒服的咖啡店坐一会儿？一小时就好。' };
  $('#chatOutput').innerHTML = `
    <h3>复盘结果</h3>
    <ul class="advice-list">
      <li>${risk}</li>
      <li>${balance}</li>
      <li>下一步优先做一件事：接住她的情绪或兴趣，再轻轻推进一个小话题。</li>
    </ul>
    <h3 style="margin-top:16px">可发下一句</h3>
    <div class="copy-box">${replies[tone]}</div>`;
}

// ===== 90天计划 =====
function renderPlan() {
  $('#planList').innerHTML = plan.map(p => `
    <article class="timeline-item">
      <strong>${p.range}</strong>
      <div><h3>${p.title}</h3><ul>${p.tasks.map(t => `<li>${t}</li>`).join('')}</ul></div>
    </article>`).join('');
}

// ===== 看板 =====
function renderContacts() {
  const contacts = loadContacts();
  if (!contacts.length) { $('#contactBoard').innerHTML = '<article class="contact"><h3>还没有记录</h3><p>添加一个认识对象后，这里会按阶段跟进。</p></article>'; return; }
  $('#contactBoard').innerHTML = contacts.map((c, i) => `
    <article class="contact">
      <header><h3>${c.name}</h3><button data-remove="${i}" aria-label="删除">×</button></header>
      <p><strong>${c.stage}</strong></p>
      <p>${c.note || '暂无备注'}</p>
    </article>`).join('');
}
function exportData() {
  const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), contacts: loadContacts() }, null, 2)], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'dating-coach-data.json'; a.click();
}

// ===== 导航 =====
all('.nav-item').forEach(btn => {
  btn.addEventListener('click', () => {
    all('.nav-item').forEach(i => i.classList.remove('active'));
    all('.view').forEach(v => v.classList.remove('active'));
    btn.classList.add('active');
    const viewId = btn.dataset.view;
    $(`#${viewId}`).classList.add('active');

    // 懒渲染
    if (viewId === 'library') renderLibrary();
    if (viewId === 'scenarios') renderScenarioView();
    if (viewId === 'antiSimp') renderAntiSimpView();
    if (viewId === 'agent') renderAgentView();
    if (viewId === 'plan') renderPlan();
    if (viewId === 'crm') renderContacts();
  });
});

// ===== 事件绑定 =====
// 教练表单
$('#profileForm').addEventListener('submit', e => { e.preventDefault(); renderAdvice(new FormData(e.currentTarget)); });
$('#stageSelect').addEventListener('change', e => { $('#stageBadge').textContent = e.target.value; });
// 复盘
$('#analyzeBtn').addEventListener('click', analyzeChat);
// 宝典搜索
$('#librarySearch')?.addEventListener('input', e => renderLibrary(e.target.value));
// 看板
$('#contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  const contacts = loadContacts();
  contacts.push({ name: data.get('name'), stage: data.get('stage'), note: data.get('note') });
  saveContacts(contacts);
  e.currentTarget.reset();
  renderContacts();
});
$('#contactBoard').addEventListener('click', e => {
  const idx = e.target.dataset.remove;
  if (idx === undefined) return;
  const contacts = loadContacts();
  contacts.splice(Number(idx), 1);
  saveContacts(contacts);
  renderContacts();
});
// 导出 / 重置
$('#exportBtn').addEventListener('click', exportData);
$('#resetBtn').addEventListener('click', () => { if (confirm('确定清空本地联系人记录吗？')) { saveContacts([]); renderContacts(); } });

// ===== 初始化 =====
renderLibrary();
renderPlan();
renderContacts();
