// 场景实战视图 — 选场景看指南
window.renderScenarioView = function() {
  const scenes = window.KNOWLEDGE.scenarios || [];
  let html = `<div class="scene-grid">`;
  scenes.forEach(scene => {
    html += `<article class="scene-card" data-scene="${scene.id}">
      <h3>${scene.title}</h3>
      <p>${scene.summary}</p>
      <span class="tag">场景</span>
    </article>`;
  });
  html += `</div><div id="sceneDetail"></div>`;
  document.getElementById('scenariosView').innerHTML = html;

  // 绑定点击
  document.querySelectorAll('.scene-card').forEach(card => {
    card.addEventListener('click', function() {
      const id = this.dataset.scene;
      const scene = scenes.find(s => s.id === id);
      if (!scene) return;

      let detail = `<article class="scene-detail">
        <button class="back-btn" id="sceneBack">← 返回</button>
        <h2>${scene.title}</h2>
        <p class="scene-summary">${scene.summary}</p>`;

      scene.sections.forEach(sec => {
        detail += `<div class="scene-section">
          ${sec.heading ? `<h3>${sec.heading}</h3>` : ''}
          <p>${sec.body.replace(/\n/g, '<br>')}</p>
        </div>`;
      });

      if (scene.quotes && scene.quotes.length) {
        detail += `<div class="scene-quotes">${scene.quotes.map(q => `<blockquote>${q}</blockquote>`).join('')}</div>`;
      }
      if (scene.refs && scene.refs.length) {
        detail += `<div class="scene-refs">参考：${scene.refs.join(' · ')}</div>`;
      }
      detail += `</article>`;

      document.getElementById('sceneDetail').innerHTML = detail;
      document.getElementById('sceneBack')?.addEventListener('click', () => {
        document.getElementById('sceneDetail').innerHTML = '';
        document.querySelectorAll('.scene-card').forEach(c => c.style.display = '');
      });
      document.querySelectorAll('.scene-card').forEach(c => c.style.display = 'none');
    });
  });
};
