// 老哥问答 — 输入情况 → 匹配知识库 → 输出建议
window.renderAgentView = function() {
  document.getElementById('agentView').innerHTML = `
    <div class="agent-panel">
      <div class="agent-header">
        <h2>老哥问答</h2>
        <p>描述你的情况，老哥给你点一句。</p>
      </div>
      <div class="agent-input-row">
        <textarea id="agentInput" rows="3" placeholder="例如：昨天加了一个女生的微信，第一句话发什么？&#10;例如：她回消息越来越慢了，什么情况？&#10;例如：我总是不自觉讨好她，怎么办？"></textarea>
        <button class="primary" id="agentAskBtn">问老哥</button>
      </div>
      <div id="agentOutput" class="agent-output"></div>
      <div class="agent-hints">
        <p>试试这些问题：</p>
        <button class="hint-btn">刚加了微信第一句发什么</button>
        <button class="hint-btn">她不回消息了怎么办</button>
        <button class="hint-btn">第一次约会去哪好</button>
        <button class="hint-btn">我总想讨好她怎么改</button>
      </div>
    </div>
  `;

  document.getElementById('agentAskBtn')?.addEventListener('click', askAgent);
  document.getElementById('agentInput')?.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.ctrlKey) askAgent();
  });
  document.querySelectorAll('.hint-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.getElementById('agentInput').value = this.textContent;
      askAgent();
    });
  });
};

function askAgent() {
  const input = document.getElementById('agentInput').value.trim();
  if (!input) return;

  const all = window.getAllKnowledge();
  const query = input.toLowerCase();

  // 关键词匹配
  const keywords = {
    '刚加微信': ['刚加', '第一句', '第一句话', '加了微信', '刚认识'],
    '她不回消息': ['不回', '不回复', '断了', '不理', '消失'],
    '好人卡': ['好人', '做朋友', '没感觉'],
    '第一次约会': ['约会', '约出来', '见面'],
    '表白': ['表白', '确认关系', '在一起'],
    '讨好': ['讨好', '舔狗', '跪舔', '忍不住', '不自觉'],
    '需求感': ['需求感', '太喜欢', '太在乎'],
    '聊天': ['话题', '聊什么', '怎么聊', '没话说', '尴尬'],
    '搭讪': ['搭讪', '认识', '要微信', '加微信'],
    '止损': ['放弃', '止损', '没戏', '该不该继续'],
    '外形': ['外形', '穿搭', '发型', '形象', '改造'],
    '线上': ['探探', 'tinder', '软件', 'app', '匹配']
  };

  // 找到命中的场景
  let matchedTag = null;
  let maxScore = 0;
  for (const [tag, kws] of Object.entries(keywords)) {
    const score = kws.filter(kw => query.includes(kw)).length;
    if (score > maxScore) { maxScore = score; matchedTag = tag; }
  }

  // 匹配知识条目
  let matchedItems = all.filter(item => {
    const text = (item.title + item.summary + item.tag).toLowerCase();
    return text.includes(query.slice(0, 4));
  });

  // 如有场景匹配，优先场景
  if (matchedTag) {
    const tagMatch = all.filter(item => item.tag === matchedTag || item.title.includes(matchedTag));
    if (tagMatch.length) matchedItems = tagMatch;
  }

  // 保底
  if (!matchedItems.length) matchedItems = all.filter(item => item.tag === 'FAQ');

  const item = matchedItems[0];
  if (!item) {
    document.getElementById('agentOutput').innerHTML = `<div class="agent-reply"><p>老哥暂时没覆盖这个问题。试试换个说法？</p></div>`;
    return;
  }

  // 构建老哥回复
  let reply = `<div class="agent-reply">`;
  reply += `<div class="agent-avatar">👴</div><div class="agent-bubble">`;

  // 开头一句点破
  if (item.tag === '反舔狗') {
    reply += `<p class="agent-stinger">兄弟，你这是舔狗症状发作了。<br>${item.quotes ? item.quotes[0] : '先别急，看下面：'}</p>`;
  } else if (item.tag === '场景') {
    reply += `<p class="agent-stinger">这题我熟。说几个点你记一下：</p>`;
  } else {
    reply += `<p class="agent-stinger">说个实话：</p>`;
  }

  // 内容
  if (item.sections && item.sections.length) {
    item.sections.slice(0, 2).forEach(sec => {
      reply += `<div class="agent-section"><strong>${sec.heading || ''}</strong><p>${sec.body.replace(/\n/g, '<br>')}</p></div>`;
    });
  }

  // 金句收尾
  if (item.quotes && item.quotes.length) {
    reply += `<blockquote>${item.quotes[0]}</blockquote>`;
  }

  reply += `<p class="agent-gtfo">行了，去干你的事吧。</p>`;
  reply += `</div></div>`;
  document.getElementById('agentOutput').innerHTML = reply;
}
