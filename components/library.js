// 知识库视图 — 分类浏览 + 搜索
window.renderLibrary = function(term) {
  const all = window.getAllKnowledge();
  const normalized = (term || '').trim().toLowerCase();
  const items = normalized
    ? all.filter(i => (i.title + i.summary + (i.quotes || []).join('')).toLowerCase().includes(normalized))
    : all;

  const moduleTags = ['认知', '自我升级', '认识渠道', '聊天', '约会', '场景', '高阶', '反舔狗', 'FAQ'];
  const grouped = {};
  moduleTags.forEach(tag => {
    const tagged = items.filter(i => i.tag === tag);
    if (tagged.length) grouped[tag] = tagged;
  });

  let html = '';
  for (const [tag, entries] of Object.entries(grouped)) {
    const tagClass = tag === '反舔狗' ? 'tag tag-danger' : 'tag';
    html += `<div class="lib-group"><h3 class="lib-group-title">${tag}</h3>`;
    entries.forEach(item => {
      html += `<article class="card" data-id="${item.id}">
        <span class="${tagClass}">${item.tag}</span>
        <h4>${item.title}</h4>
        ${item.summary ? `<p class="card-summary">${item.summary}</p>` : ''}
        ${item.quotes ? item.quotes.map(q => `<blockquote>${q}</blockquote>`).join('') : ''}
        <button class="card-expand" data-expand="${item.id}">展开全文</button>
        <div class="card-body hidden" id="body-${item.id}">
          ${item.sections.map(s => `<div class="card-section"><strong>${s.heading}</strong><p>${s.body.replace(/\n/g, '<br>')}</p></div>`).join('')}
          ${item.refs && item.refs.length ? `<div class="card-refs">参考：${item.refs.join(' · ')}</div>` : ''}
        </div>
      </article>`;
    });
    html += `</div>`;
  }

  if (!html) html = '<p class="empty">没有匹配的内容。换个关键词试试。</p>';
  document.getElementById('libraryView').innerHTML = html;

  // 绑定展开按钮
  document.querySelectorAll('.card-expand').forEach(btn => {
    btn.addEventListener('click', function() {
      const body = document.getElementById('body-' + this.dataset.expand);
      body.classList.toggle('hidden');
      this.textContent = body.classList.contains('hidden') ? '展开全文' : '收起';
    });
  });
};
