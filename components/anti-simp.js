// 反舔狗模块 — 自测 + 文章
window.renderAntiSimpView = function() {
  const articles = window.KNOWLEDGE.antiSimp || [];

  // 自测
  let html = `<div class="anti-header">
    <h2>反舔狗自测</h2>
    <p>看看你中了几条</p>
    <div class="simp-check">
      <label><input type="checkbox" class="simp-item"> 她发消息我秒回</label>
      <label><input type="checkbox" class="simp-item"> 她没回我会再发一条</label>
      <label><input type="checkbox" class="simp-item"> 她说什么我都顺着</label>
      <label><input type="checkbox" class="simp-item"> 我不敢表达不同意见</label>
      <label><input type="checkbox" class="simp-item"> 我随时准备为她改变计划</label>
      <label><input type="checkbox" class="simp-item"> 她对我冷一点我就慌了</label>
      <label><input type="checkbox" class="simp-item"> 我把她的事排在我的前面</label>
      <label><input type="checkbox" class="simp-item"> 我怕惹她不高兴所以不敢说实话</label>
      <button class="primary" id="simpScoreBtn">算分</button>
      <div id="simpScore" class="simp-score"></div>
    </div>
  </div>`;

  // 文章
  html += `<div class="anti-articles"><h3>反舔狗必修课</h3>`;
  articles.forEach(a => {
    html += `<article class="anti-card" data-id="${a.id}">
      <h4>${a.title}</h4>
      <p>${a.summary}</p>
      <button class="card-expand" data-expand="anti-${a.id}">展开</button>
      <div class="card-body hidden" id="anti-body-${a.id}">
        ${a.sections.map(s => `<div class="card-section"><strong>${s.heading}</strong><p>${s.body.replace(/\n/g, '<br>')}</p></div>`).join('')}
        ${a.quotes ? a.quotes.map(q => `<blockquote>${q}</blockquote>`).join('') : ''}
      </div>
    </article>`;
  });
  html += `</div>`;
  document.getElementById('antiSimpView').innerHTML = html;

  // 算分
  document.getElementById('simpScoreBtn')?.addEventListener('click', () => {
    const checked = document.querySelectorAll('.simp-item:checked').length;
    const el = document.getElementById('simpScore');
    if (checked <= 2) el.innerHTML = `<span class="score-ok">${checked}/8 — 还行，有点警觉性。</span>`;
    else if (checked <= 4) el.innerHTML = `<span class="score-warn">${checked}/8 — 有讨好倾向，建议把反舔狗模块读完。</span>`;
    else if (checked <= 6) el.innerHTML = `<span class="score-bad">${checked}/8 — 已经是舔狗了。现在开始改还来得及。</span>`;
    else el.innerHTML = `<span class="score-danger">${checked}/8 — 兄弟，你需要把这个模块全部读完，立刻马上。</span>`;
  });

  // 展开
  document.querySelectorAll('.anti-card .card-expand').forEach(btn => {
    btn.addEventListener('click', function() {
      const body = document.getElementById(this.dataset.expand);
      body.classList.toggle('hidden');
      this.textContent = body.classList.contains('hidden') ? '展开' : '收起';
    });
  });
};
