/* 小学英语知识图谱 - 交互逻辑 */
(() => {
  const DATA = KNOWLEDGE;
  const CAT_COLORS = {
    phonetics: '#3182ce', vocab: '#38a169', grammar: '#d69e2e', tenses: '#e53e3e',
    sentences: '#805ad5', comm: '#dd6b20', topics: '#319795', rw: '#d53f8c', culture: '#718096',
  };
  const nodeMap = {};
  DATA.nodes.forEach(n => (nodeMap[n.id] = n));
  /* 合并词汇表到节点 */
  if (typeof VOCAB !== 'undefined') {
    DATA.nodes.forEach(n => { n.words = VOCAB[n.id] || []; });
  }

  /* ---------- 图例与分类 ---------- */
  const legendBox = document.getElementById('legendBox');
  legendBox.innerHTML = DATA.categories.map(c =>
    `<span class="legend-item"><span class="legend-dot" style="background:${CAT_COLORS[c.id]}"></span>${c.name}</span>`
  ).join('');

  const catList = document.getElementById('catList');
  catList.innerHTML = '<li class="active" data-cat="all">全部</li>' +
    DATA.categories.map(c => `<li data-cat="${c.id}">${c.name}</li>`).join('');
  catList.addEventListener('click', e => {
    const li = e.target.closest('li');
    if (!li) return;
    catList.querySelectorAll('li').forEach(x => x.classList.remove('active'));
    li.classList.add('active');
    const cat = li.dataset.cat;
    renderGraph(cat);
    mobileCats.querySelectorAll('.mcat').forEach(chip => chip.classList.toggle('active', chip.dataset.cat === cat));
  });

  /* 移动端分类横向标签 */
  const mobileCats = document.getElementById('mobileCats');
  DATA.categories.forEach(c => {
    const chip = document.createElement('span');
    chip.className = 'mcat'; chip.dataset.cat = c.id; chip.textContent = c.name;
    chip.onclick = () => {
      mobileCats.querySelectorAll('.mcat').forEach(x => x.classList.remove('active'));
      chip.classList.add('active');
      renderGraph(c.id);
      closeMobileDetail();
    };
    mobileCats.appendChild(chip);
  });
  const isMobile = () => window.matchMedia('(max-width: 900px)').matches;
  const syncMobileCats = () => mobileCats.classList.toggle('hidden', !isMobile());
  window.addEventListener('resize', syncMobileCats);
  syncMobileCats();

  const closeMobileDetail = () => {
    const panel = document.getElementById('detailPanel');
    panel.classList.remove('open');
  };

  /* ---------- 图谱渲染 ---------- */
  const graphEl = document.getElementById('graph');
  let chart = null;
  const showDetail = node => {
    const panel = document.getElementById('detailPanel');
    const d = node.details || { points: [], examples: [], pitfalls: [] };
    const catName = (DATA.categories.find(c => c.id === node.cat) || {}).name || '';
    const wordsHtml = (node.words && node.words.length)
      ? `<h3>📖 词汇（${node.words.length}个）</h3>
         <div class="word-grid">${node.words.map(([en, zh]) => `<div class="word"><b>${en}</b><span>${zh}</span></div>`).join('')}</div>`
      : '';
    panel.innerHTML = `
      <h2>${node.name}</h2>
      <span class="cat-tag" style="background:${CAT_COLORS[node.cat]}22;color:${CAT_COLORS[node.cat]}">${catName}</span>
      <p class="desc">${node.desc || ''}</p>
      ${(d.points || []).length ? `<h3>📌 考点</h3><ul>${d.points.map(p => `<li>${p}</li>`).join('')}</ul>` : ''}
      ${(d.examples || []).length ? `<h3>✏️ 例句</h3>${d.examples.map(e => `<div class="ex">${e}</div>`).join('')}` : ''}
      ${(d.pitfalls || []).length ? `<h3>⚠️ 易错点</h3>${d.pitfalls.map(p => `<div class="pit">${p}</div>`).join('')}` : ''}
      ${wordsHtml}
    `;
    panel.scrollTop = 0;
    /* 移动端：抽屉打开 + 关闭按钮 */
    if (isMobile()) {
      if (!panel.querySelector('.close-btn')) {
        const close = document.createElement('button');
        close.className = 'close-btn'; close.textContent = '✕';
        close.onclick = closeMobileDetail;
        const bar = document.createElement('div'); bar.className = 'drag-bar';
        panel.prepend(close, bar);
      }
      panel.classList.add('open');
    }
  };

  const renderGraph = (catFilter = 'all', highlightId = null) => {
    const nodes = DATA.nodes
      .filter(n => catFilter === 'all' || n.cat === catFilter)
      .map(n => ({
        id: n.id, name: n.name, value: n.id, symbolSize: n.level === 1 ? 46 : 30,
        itemStyle: { color: CAT_COLORS[n.cat] },
        label: { fontSize: n.level === 1 ? 14 : 11, color: '#2d3748' },
        ...(highlightId === n.id ? { itemStyle: { color: '#f6ad55', borderColor: '#dd6b20', borderWidth: 3 } } : {}),
      }));
    const ids = new Set(nodes.map(n => n.id));
    const edges = DATA.edges
      .filter(([s, t]) => ids.has(s) && ids.has(t))
      .map(([s, t]) => ({ source: s, target: t, lineStyle: { color: '#a0aec0', width: 1, curveness: 0.08 } }));

    if (!chart) chart = echarts.init(graphEl);
    chart.setOption({
      tooltip: { formatter: p => (p.dataType === 'node' ? `${p.data.name}<br/><span style="color:#888">${(nodeMap[p.data.id]||{}).desc||''}</span>` : '') },
      series: [{
        type: 'graph', layout: 'force', roam: true, draggable: true,
        force: { repulsion: 260, edgeLength: [60, 130], gravity: 0.12 },
        data: nodes, links: edges,
        emphasis: { focus: 'adjacency', label: { fontSize: 14 } },
        label: { show: true, position: 'bottom' },
        lineStyle: { opacity: 0.6 },
      }],
    }, true);
    chart.off('click');
    chart.on('click', p => { if (p.dataType === 'node') showDetail(nodeMap[p.data.id]); else closeMobileDetail(); });
    chart.resize();
  };

  window.addEventListener('resize', () => chart && chart.resize());
  renderGraph();

  /* ---------- 清单视图 ---------- */
  const listView = document.getElementById('listView');
  const renderList = (filter = '') => {
    const kw = filter.toLowerCase();
    listView.innerHTML = '<h2>📋 知识点清单</h2>';
    DATA.categories.forEach(cat => {
      const items = DATA.nodes.filter(n => n.cat === cat.id && n.level === 2)
        .filter(n => !kw || n.name.toLowerCase().includes(kw) || (n.desc || '').toLowerCase().includes(kw)
          || (n.details.points || []).some(p => p.toLowerCase().includes(kw)));
      if (!items.length) return;
      listView.innerHTML += `
        <div class="cat-block"><h3>${cat.name}</h3>
        ${items.map(n => `<div class="node-card" data-id="${n.id}"><h4>${n.name}</h4><p>${n.desc || ''}</p></div>`).join('')}
        </div>`;
    });
    listView.querySelectorAll('.node-card').forEach(card => card.addEventListener('click', () => {
      showDetail(nodeMap[card.dataset.id]);
      const panel = document.getElementById('detailPanel');
      panel.scrollTop = 0;
      panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }));
  };
  renderList();

  /* ---------- 词汇表视图 ---------- */
  const vocabView = document.getElementById('vocabView');
  const vocabBody = document.getElementById('vocabBody');
  const vocabCount = document.getElementById('vocabCount');
  const CAT_ORDER = ['voc-number','voc-color','voc-animal','voc-food','voc-body','voc-family','voc-job','voc-school','voc-time','voc-clothes','voc-transport','voc-verb','voc-adj','voc-wh','voc-pronoun','voc-place'];
  const renderVocab = (filter = '') => {
    const kw = filter.toLowerCase();
    let total = 0, shown = 0;
    vocabBody.innerHTML = '';
    CAT_ORDER.forEach(cid => {
      const node = nodeMap[cid];
      if (!node || !node.words || !node.words.length) return;
      total += node.words.length;
      const list = node.words.filter(([en, zh]) =>
        !kw || en.toLowerCase().includes(kw) || zh.includes(kw));
      shown += list.length;
      if (!list.length) return;
      const block = document.createElement('div');
      block.className = 'cat-block';
      block.innerHTML = `<h3>${node.name}（${list.length}词）</h3>
        <div class="word-table">${list.map(([en, zh]) => `<div class="word"><b>${en}</b><span>${zh}</span></div>`).join('')}</div>`;
      vocabBody.appendChild(block);
    });
    vocabCount.textContent = filter ? `匹配 ${shown} / 共 ${total} 词` : `共 ${total} 词（依据2022课标二级词汇表整理）`;
  };
  renderVocab();
  document.getElementById('vocabSearch').addEventListener('input', e => renderVocab(e.target.value.trim()));

  /* ---------- Tab 切换 ---------- */
  const tabGraph = document.getElementById('tabGraph'), tabList = document.getElementById('tabList'), tabAbout = document.getElementById('tabAbout'), tabVocab = document.getElementById('tabVocab');
  const graphView = document.getElementById('graphView'), aboutView = document.getElementById('aboutView');
  const switchTab = (which) => {
    [tabGraph, tabList, tabAbout, tabVocab].forEach(t => t && t.classList.remove('active'));
    graphView.classList.add('hidden'); listView.classList.add('hidden'); aboutView.classList.add('hidden'); vocabView.classList.add('hidden');
    if (which === 'graph') { tabGraph.classList.add('active'); graphView.classList.remove('hidden'); setTimeout(() => chart && chart.resize(), 50); }
    if (which === 'list') { tabList.classList.add('active'); listView.classList.remove('hidden'); }
    if (which === 'vocab') { tabVocab.classList.add('active'); vocabView.classList.remove('hidden'); }
    if (which === 'about') { tabAbout.classList.add('active'); aboutView.classList.remove('hidden'); }
  };
  tabGraph.onclick = () => switchTab('graph');
  tabList.onclick = () => switchTab('list');
  tabVocab.onclick = () => switchTab('vocab');
  tabAbout.onclick = () => switchTab('about');

  /* ---------- 搜索 ---------- */
  const doSearch = () => {
    const kw = document.getElementById('searchInput').value.trim();
    if (!kw) return;
    const lower = kw.toLowerCase();
    // 1) 先查词汇表（单词/中文/分类）
    if (typeof VOCAB !== 'undefined') {
      for (const [cid, list] of Object.entries(VOCAB)) {
        if (list.some(([en, zh]) => en.toLowerCase().includes(lower) || zh.includes(lower))) {
          document.getElementById('vocabSearch').value = kw;
          renderVocab(kw);
          switchTab('vocab');
          return;
        }
      }
    }
    // 2) 再查图谱知识点
    const hit = DATA.nodes.find(n =>
      n.name.toLowerCase().includes(lower) || (n.desc || '').toLowerCase().includes(lower)
      || (n.details.points || []).some(p => p.toLowerCase().includes(lower)));
    if (hit) {
      switchTab('graph');
      renderGraph('all', hit.id);
      showDetail(hit);
    } else {
      switchTab('list');
      renderList(kw);
    }
  };
  document.getElementById('searchBtn').onclick = doSearch;
  document.getElementById('searchInput').addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(); });
})();
