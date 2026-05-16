/**
 * Codebuff 全機能テストシナリオ - インタラクティブガイドアプリ
 * Interactive Scenario Guide - Main Application
 */

document.addEventListener('DOMContentLoaded', () => {
  // ===== State =====
  const state = {
    currentCategory: null,
    completedScenarios: new Set(),
    sidebarOpen: false,
  };

  // Load progress from localStorage
  try {
    const saved = JSON.parse(localStorage.getItem('codebuff-scenario-progress') || '[]');
    saved.forEach(id => state.completedScenarios.add(id));
  } catch(e) {}

  // ===== DOM References =====
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  const sidebar = $('#sidebar');
  const categoryList = $('#category-list');
  const categoryGrid = $('#category-grid');
  const welcomeView = $('#welcome-view');
  const categoryView = $('#category-view');
  const categoryHeader = $('#category-header');
  const categoryIcon = $('#category-icon');
  const categoryTitle = $('#category-title');
  const categoryDesc = $('#category-desc');
  const scenarioList = $('#scenario-list');
  const progressBar = $('#progress-bar');
  const progressText = $('#progress-text');
  const btnBackHome = $('#btn-back-to-home');
  const modalOverlay = $('#modal-overlay');
  const modalClose = $('#modal-close');
  const modalBadge = $('#modal-badge');
  const modalTitle = $('#modal-title');
  const modalBody = $('#modal-body');

  // ===== Navigation (Sidebar) =====
  function renderSidebar() {
    categoryList.innerHTML = SCENARIOS_DATA.map(cat => {
      const completed = cat.scenarios.every(s => state.completedScenarios.has(s.id));
      const total = cat.scenarios.length;
      const done = cat.scenarios.filter(s => state.completedScenarios.has(s.id)).length;
      return `
        <button class="nav-item${state.currentCategory === cat.id ? ' active' : ''}" data-category="${cat.id}">
          <span class="nav-icon">${cat.icon}</span>
          <span class="nav-label">${cat.title}</span>
          <span class="nav-badge">${done}/${total}</span>
        </button>
      `;
    }).join('');

    categoryList.querySelectorAll('.nav-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = parseInt(btn.dataset.category);
        showCategory(id);
        if (window.innerWidth <= 768) closeSidebar();
      });
    });
  }

  // ===== Category Grid (Welcome) =====
  function renderCategoryGrid() {
    categoryGrid.innerHTML = SCENARIOS_DATA.map(cat => {
      const total = cat.scenarios.length;
      const done = cat.scenarios.filter(s => state.completedScenarios.has(s.id)).length;
      return `
        <div class="category-grid-item" data-category="${cat.id}">
          <span class="grid-icon">${cat.icon}</span>
          <div class="grid-title">${cat.title}</div>
          <div class="grid-count">${done}/${total} 完了</div>
        </div>
      `;
    }).join('');

    categoryGrid.querySelectorAll('.category-grid-item').forEach(item => {
      item.addEventListener('click', () => {
        showCategory(parseInt(item.dataset.category));
      });
    });
  }

  // ===== Show Category =====
  function showCategory(categoryId) {
    const cat = SCENARIOS_DATA.find(c => c.id === categoryId);
    if (!cat) return;

    state.currentCategory = categoryId;
    welcomeView.classList.remove('active');
    categoryView.classList.add('active');

    // Update header
    categoryIcon.textContent = cat.icon;
    categoryTitle.textContent = cat.title;
    categoryTitle.style.color = cat.color;
    categoryDesc.textContent = cat.description;

    // Update sidebar
    renderSidebar();

    // Render scenarios
    renderScenarios(cat);

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Update URL hash
    history.replaceState(null, '', `#${categoryId}`);
  }

  // ===== Render Scenarios =====
  function renderScenarios(cat) {
    const total = cat.scenarios.length;
    const done = cat.scenarios.filter(s => state.completedScenarios.has(s.id)).length;
    const pct = total > 0 ? (done / total) * 100 : 0;

    progressBar.style.setProperty('--progress', `${pct}%`);
    progressBar.querySelector('::after') || (progressBar.style.setProperty('--progress', `${pct}%`));
    // Since we can't style ::after via inline, we use a hack: set width via inline style directly
    if (!progressBar.querySelector('.progress-fill')) {
      const fill = document.createElement('div');
      fill.className = 'progress-fill';
      fill.style.cssText = 'position:absolute;top:0;left:0;height:100%;background:linear-gradient(90deg,var(--primary),var(--success));border-radius:2px;transition:width 0.5s ease;';
      progressBar.appendChild(fill);
    }
    progressBar.querySelector('.progress-fill').style.width = `${pct}%`;
    progressText.textContent = `${done}/${total} 完了`;

    scenarioList.innerHTML = cat.scenarios.map(scenario => `
      <div class="scenario-card${state.completedScenarios.has(scenario.id) ? ' completed' : ''}" data-scenario="${scenario.id}">
        <div class="scenario-header" data-expand="${scenario.id}">
          <span class="scenario-id">${scenario.id}</span>
          <span class="scenario-title">${scenario.title}</span>
          <span class="scenario-expand-icon">▼</span>
        </div>
        <div class="scenario-body">
          <p>${scenario.description}</p>
          <div class="prompt-box">
            <div class="prompt-box-header">
              <span class="prompt-lang">📋 プロンプト</span>
              <button class="copy-btn" data-copy="${scenario.id}">コピー</button>
            </div>
            <div class="prompt-box-content">${escapeHtml(scenario.prompt)}</div>
          </div>
          <div class="demo-area">
            <div class="demo-header">
              <span>🎮 インタラクティブデモ</span>
            </div>
            <div class="demo-body" id="demo-${scenario.id}">
              ${renderInteractiveDemo(scenario)}
            </div>
          </div>
          <div class="expected-output">
            <div class="expected-output-label">🎯 確認ポイント</div>
            <div>${scenario.expectedOutput}</div>
          </div>
        </div>
      </div>
    `).join('');

    // Attach event listeners
    scenarioList.querySelectorAll('.scenario-header').forEach(header => {
      header.addEventListener('click', () => {
        const card = header.closest('.scenario-card');
        card.classList.toggle('expanded');
      });
    });

    // Copy buttons
    scenarioList.querySelectorAll('.copy-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.copy;
        const scenario = cat.scenarios.find(s => s.id === id);
        if (scenario) {
          navigator.clipboard.writeText(scenario.prompt).then(() => {
            btn.textContent = '✅ コピー完了!';
            btn.classList.add('copied');
            setTimeout(() => { btn.textContent = 'コピー'; btn.classList.remove('copied'); }, 2000);
          });
        }
      });
    });

    // Initialize interactive demos
    cat.scenarios.forEach(scenario => {
      initInteractiveDemo(scenario);
    });

    // Mark complete on first expand
    scenarioList.querySelectorAll('.scenario-card').forEach(card => {
      const id = card.dataset.scenario;
      if (!state.completedScenarios.has(id)) {
        card.querySelector('.scenario-header').addEventListener('click', () => {
          if (!card.classList.contains('expanded')) return;
          state.completedScenarios.add(id);
          card.classList.add('completed');
          saveProgress();
          renderSidebar();
          const done = cat.scenarios.filter(s => state.completedScenarios.has(s.id)).length;
          const total = cat.scenarios.length;
          const pct = total > 0 ? (done / total) * 100 : 0;
          progressBar.querySelector('.progress-fill').style.width = `${pct}%`;
          progressText.textContent = `${done}/${total} 完了`;
        }, { once: true });
      }
    });
  }

  // ===== Interactive Demo Renderers =====
  function renderInteractiveDemo(scenario) {
    switch (scenario.type) {
      case 'file-reader':
        return renderFileTree(scenario);
      case 'file-reader-multi':
        return renderFileTree(scenario);
      case 'code-search':
        return renderCodeSearch(scenario);
      case 'terminal':
        return renderTerminal(scenario);
      case 'diff-view':
        return renderDiffView(scenario);
      case 'code-review':
        return renderCodeReview(scenario);
      case 'code-gen':
        return renderCodeGen(scenario);
      case 'simulated-output':
        return `<div class="simulated-output">${escapeHtml(scenario.simulatedOutput)}</div>`;
      case 'modal-question':
        return renderModalQuestion(scenario);
      case 'followups':
        return renderFollowups(scenario);
      case 'todo-plan':
        return renderTodoPlan(scenario);
      case 'step-guide':
        return renderStepGuide(scenario);
      case 'browser-test':
        return renderBrowserSteps(scenario);
      case 'web-research':
        return renderResearchResult(scenario);
      case 'tree-view':
        return renderTreeView();
      default:
        return `<div class="simulated-output">インタラクティブデモを準備中...</div>`;
    }
  }

  // ===== File Tree Renderer =====
  function renderFileTree(scenario) {
    const files = scenario.demoFiles || ['src/calculator.js', 'src/greeting.js', 'src/data-fetcher.js', 'app.js', 'index.html', 'style.css'];
    return `
      <div class="file-tree">
        <div class="file-tree-item" data-path="codebuff-demo" style="font-weight:600;color:var(--primary-light)">
          <span class="tree-icon">📁</span>
          <span class="tree-name">codebuff-demo/</span>
        </div>
        <div class="file-children">
          ${renderFileTreeItems(files)}
        </div>
        <div id="file-viewer-${scenario.id}" class="file-viewer" style="display:none">
          <div class="file-viewer-header" id="file-viewer-header-${scenario.id}"></div>
          <div class="file-viewer-content" id="file-viewer-content-${scenario.id}"></div>
        </div>
      </div>
    `;
  }

  function renderFileTreeItems(files) {
    const dirs = {};
    const topFiles = [];

    files.forEach(f => {
      const parts = f.split('/');
      if (parts.length === 1) {
        topFiles.push(f);
      } else {
        const dir = parts[0];
        const file = parts.slice(1).join('/');
        if (!dirs[dir]) dirs[dir] = [];
        dirs[dir].push(file);
      }
    });

    let html = '';
    Object.entries(dirs).forEach(([dir, dirFiles]) => {
      html += `<div class="file-tree-item" style="color:var(--text-muted);font-size:0.8rem"><span class="tree-icon">📁</span><span class="tree-name">${dir}/</span></div>`;
      html += `<div class="file-children">`;
      dirFiles.forEach(f => {
        html += `<div class="file-tree-item" data-path="${dir}/${f}"><span class="tree-icon">📄</span><span class="tree-name">${f}</span></div>`;
      });
      html += `</div>`;
    });

    topFiles.forEach(f => {
      html += `<div class="file-tree-item" data-path="${f}"><span class="tree-icon">📄</span><span class="tree-name">${f}</span></div>`;
    });

    return html;
  }

  // ===== Code Search =====
  function renderCodeSearch(scenario) {
    return `
      <div class="search-demo-input">
        <input type="text" id="search-input-${scenario.id}" placeholder="検索語を入力..." value="${scenario.searchTerm || ''}" />
      </div>
      <div class="search-results" id="search-results-${scenario.id}">
        <div class="search-empty">🔍 検索語を入力してください</div>
      </div>
    `;
  }

  // ===== Terminal =====
  function renderTerminal(scenario) {
    return `
      <div class="terminal-demo">
        <div class="terminal-titlebar">
          <div class="terminal-dots">
            <span class="terminal-dot red"></span>
            <span class="terminal-dot yellow"></span>
            <span class="terminal-dot green"></span>
          </div>
          <div class="terminal-title">$ ${escapeHtml(scenario.command)}</div>
        </div>
        <div class="terminal-output" id="terminal-${scenario.id}">
          <span style="color:var(--text-dim)">▶ 実行待機中...</span>
        </div>
        <button class="terminal-run-btn" data-terminal="${scenario.id}">▶ コマンドを実行</button>
      </div>
    `;
  }

  // ===== Diff Viewer =====
  function renderDiffView(scenario) {
    return `
      <div class="diff-container">
        <div class="diff-pane">
          <div class="diff-pane-header before">🔴 修正前</div>
          <div class="diff-pane-content">${escapeHtml(scenario.beforeCode)}</div>
        </div>
        <div class="diff-pane">
          <div class="diff-pane-header after">🟢 修正後</div>
          <div class="diff-pane-content">${escapeHtml(scenario.afterCode)}</div>
        </div>
      </div>
    `;
  }

  // ===== Code Review =====
  function renderCodeReview(scenario) {
    return `
      <div class="file-viewer" style="margin-bottom: 0.75rem;">
        <div class="file-viewer-header">📄 ${scenario.codeFile}</div>
        <div class="file-viewer-content">${escapeHtml(PROJECT_FILES[scenario.codeFile] || '// ファイル読み込み中...')}</div>
      </div>
      <div class="review-comments">
        ${scenario.reviewComments.map(c => `
          <div class="review-comment ${c.type}">
            <span class="comment-icon">
              ${c.type === 'info' ? 'ℹ️' : c.type === 'warning' ? '⚠️' : '💡'}
            </span>
            <span class="comment-text">${c.text}</span>
          </div>
        `).join('')}
      </div>
    `;
  }

  // ===== Code Generation =====
  function renderCodeGen(scenario) {
    return `
      <div class="simulated-output" style="color:var(--success)">
        ✅ ファイルが正常に作成されました！
      </div>
      <div class="code-gen-output">
        <div class="code-gen-output-header">📄 生成されたコード</div>
        <div class="code-gen-output-content">${escapeHtml(scenario.generatedCode)}</div>
      </div>
    `;
  }

  // ===== Modal Question =====
  function renderModalQuestion(scenario) {
    return `
      <div class="modal-demo">
        <div class="modal-demo-question">💬 ${escapeHtml(scenario.question)}</div>
        <div class="modal-demo-options">
          ${scenario.options.map((opt, i) => `
            <button class="modal-demo-option" data-question="${scenario.id}" data-index="${i}">${escapeHtml(opt)}</button>
          `).join('')}
        </div>
        <div class="modal-demo-response" id="question-response-${scenario.id}">
          👆 選択肢をクリックして、Codebuff の反応を確認
        </div>
      </div>
    `;
  }

  // ===== Followups =====
  function renderFollowups(scenario) {
    return `
      <div class="followups-demo">
        ${scenario.suggestions.map(s => `
          <div class="followup-item">
            <span class="followup-icon">💡</span>
            <span class="followup-text">${escapeHtml(s)}</span>
            <span class="followup-arrow">→</span>
          </div>
        `).join('')}
      </div>
    `;
  }

  // ===== Todo Plan =====
  function renderTodoPlan(scenario) {
    return `
      <div class="todo-plan-list">
        ${scenario.todoSteps.map((step, i) => `
          <div class="todo-plan-item" data-step="${i}">
            <div class="todo-check">✓</div>
            <span class="todo-text">${escapeHtml(step)}</span>
          </div>
        `).join('')}
      </div>
    `;
  }

  // ===== Step Guide =====
  function renderStepGuide(scenario) {
    return `
      <div class="step-guide">
        ${scenario.steps.map(step => `
          <div class="step-item">
            <div class="step-icon">${step.icon}</div>
            <div class="step-content">
              <div class="step-title">${step.title}</div>
              <div class="step-desc">${step.desc}</div>
              <div class="step-detail">${step.detail}</div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  // ===== Browser Steps =====
  function renderBrowserSteps(scenario) {
    return `
      <div class="browser-steps">
        ${scenario.steps.map(step => `
          <div class="browser-step">
            <span class="step-icon">${step.icon}</span>
            <span class="step-text">${escapeHtml(step.text)}</span>
          </div>
        `).join('')}
      </div>
    `;
  }

  // ===== Research Result =====
  function renderResearchResult(scenario) {
    return `
      <div class="simulated-output research-result">${escapeHtml(scenario.researchResult)}</div>
    `;
  }

  // ===== Tree View =====
  function renderTreeView() {
    function renderTree(node, depth) {
      const indent = depth * 20;
      const icon = node.type === 'dir' ? '📁' : '📄';
      let html = `<div class="file-tree-item" style="padding-left:${indent}px;${depth === 0 ? 'font-weight:600;color:var(--primary-light)' : ''}">`;
      html += `<span class="tree-icon">${icon}</span>`;
      html += `<span class="tree-name">${node.name}</span>`;
      if (node.type === 'dir' && node.children) {
        html += `</div><div class="file-children">`;
        html += node.children.map(child => renderTree(child, depth + 1)).join('');
        html += `</div>`;
      } else {
        html += `</div>`;
      }
      return html;
    }
    return `<div class="file-tree">${renderTree(PROJECT_TREE, 0)}</div>`;
  }

  // ===== Interactive Demo Initializers =====
  function initInteractiveDemo(scenario) {
    switch (scenario.type) {
      case 'file-reader':
      case 'file-reader-multi':
        initFileReader(scenario);
        break;
      case 'code-search':
        initCodeSearch(scenario);
        break;
      case 'terminal':
        initTerminal(scenario);
        break;
      case 'modal-question':
        initModalQuestion(scenario);
        break;
      case 'followups':
        initFollowups(scenario);
        break;
      case 'todo-plan':
        initTodoPlan(scenario);
        break;
    }
  }

  // ===== File Reader =====
  function initFileReader(scenario) {
    const demo = document.getElementById(`demo-${scenario.id}`);
    if (!demo) return;
    const viewer = demo.querySelector(`#file-viewer-${scenario.id}`);
    const header = demo.querySelector(`#file-viewer-header-${scenario.id}`);
    const content = demo.querySelector(`#file-viewer-content-${scenario.id}`);

    demo.querySelectorAll('.file-tree-item[data-path]').forEach(item => {
      item.addEventListener('click', () => {
        const path = item.dataset.path;
        const fileContent = PROJECT_FILES[path];
        if (fileContent) {
          demo.querySelectorAll('.file-tree-item.selected').forEach(el => el.classList.remove('selected'));
          item.classList.add('selected');
          viewer.style.display = 'block';
          header.textContent = `📄 ${path}`;
          content.textContent = fileContent.substring(0, 2000) + (fileContent.length > 2000 ? '\n... (続きは省略)' : '');
        }
      });
    });
  }

  // ===== Code Search =====
  function initCodeSearch(scenario) {
    const input = document.getElementById(`search-input-${scenario.id}`);
    const results = document.getElementById(`search-results-${scenario.id}`);
    if (!input || !results) return;

    function performSearch(query) {
      if (!query.trim()) {
        results.innerHTML = `<div class="search-empty">🔍 検索語を入力してください</div>`;
        return;
      }

      const lowerQuery = query.toLowerCase();
      const matches = [];

      Object.entries(PROJECT_FILES).forEach(([path, content]) => {
        const lines = content.split('\n');
        lines.forEach((line, i) => {
          if (line.toLowerCase().includes(lowerQuery)) {
            const idx = line.toLowerCase().indexOf(lowerQuery);
            const before = line.substring(0, idx);
            const match = line.substring(idx, idx + query.length);
            const after = line.substring(idx + query.length);
            matches.push({
              file: path,
              lineNum: i + 1,
              before,
              match,
              after
            });
          }
        });
      });

      if (matches.length === 0) {
        results.innerHTML = `<div class="search-empty">🔍 「${escapeHtml(query)}」に一致する結果は見つかりませんでした</div>`;
        return;
      }

      results.innerHTML = matches.slice(0, 30).map(m => `
        <div class="search-result-item">
          <span class="result-file">${escapeHtml(m.file)}</span>
          <span class="result-line">:${m.lineNum}</span>
          <br>
          <span>${escapeHtml(m.before)}</span><span class="result-match">${escapeHtml(m.match)}</span><span>${escapeHtml(m.after)}</span>
        </div>
      `).join('');

      if (matches.length > 30) {
        results.innerHTML += `<div class="search-empty" style="padding:0.5rem">...他 ${matches.length - 30} 件</div>`;
      }
    }

    // Initial search with default term
    if (input.value) performSearch(input.value);

    input.addEventListener('input', () => performSearch(input.value));
  }

  // ===== Terminal =====
  function initTerminal(scenario) {
    const runBtn = document.querySelector(`[data-terminal="${scenario.id}"]`);
    const output = document.getElementById(`terminal-${scenario.id}`);
    if (!runBtn || !output) return;

    runBtn.addEventListener('click', () => {
      runBtn.disabled = true;
      runBtn.textContent = '⏳ 実行中...';
      output.innerHTML = '';

      const lines = scenario.terminalOutput.split('\n');
      let lineIndex = 0;

      function typeLine() {
        if (lineIndex < lines.length) {
          const line = lines[lineIndex];
          const span = document.createElement('div');
          span.textContent = line;
          span.style.opacity = '0';
          span.style.transition = 'opacity 0.1s ease';
          output.appendChild(span);

          requestAnimationFrame(() => { span.style.opacity = '1'; });

          lineIndex++;
          const delay = line.trim() ? 50 : 20;
          setTimeout(typeLine, delay);
        } else {
          runBtn.disabled = false;
          runBtn.textContent = '▶ コマンドを実行';

          // Mark scenario as completable
          const card = runBtn.closest('.scenario-card');
          if (card) {
            const id = card.dataset.scenario;
            state.completedScenarios.add(id);
            card.classList.add('completed');
            saveProgress();
            renderSidebar();
          }
        }
      }

      typeLine();
    });
  }

  // ===== Modal Question =====
  function initModalQuestion(scenario) {
    const demo = document.getElementById(`demo-${scenario.id}`);
    if (!demo) return;
    const response = demo.querySelector(`#question-response-${scenario.id}`);

    demo.querySelectorAll('.modal-demo-option').forEach(btn => {
      btn.addEventListener('click', () => {
        demo.querySelectorAll('.modal-demo-option.selected').forEach(el => el.classList.remove('selected'));
        btn.classList.add('selected');
        const text = btn.textContent;
        response.innerHTML = `✅ 「${escapeHtml(text)}」を選択しました！<br><span style="color:var(--text-muted);font-size:0.85rem">実際の Codebuff では、この回答に基づいて次のアクションを実行します。</span>`;

        // Mark progress
        const card = btn.closest('.scenario-card');
        if (card) {
          const id = card.dataset.scenario;
          state.completedScenarios.add(id);
          card.classList.add('completed');
          saveProgress();
          renderSidebar();
        }
      });
    });
  }

  // ===== Followups =====
  function initFollowups(scenario) {
    const demo = document.getElementById(`demo-${scenario.id}`);
    if (!demo) return;

    demo.querySelectorAll('.followup-item').forEach(item => {
      item.addEventListener('click', function() {
        this.style.borderColor = 'var(--success)';
        this.style.background = 'rgba(0,184,148,0.1)';
        const text = this.querySelector('.followup-text').textContent;
        showModal('🚀 フォローアップ', 'フォローアップ選択', `「${escapeHtml(text)}」を選択しました！<br><br>実際の Codebuff では、このプロンプトが自動的に送信され、タスクを実行します。`);
      });
    });
  }

  // ===== Todo Plan =====
  function initTodoPlan(scenario) {
    const demo = document.getElementById(`demo-${scenario.id}`);
    if (!demo) return;

    demo.querySelectorAll('.todo-plan-item').forEach(item => {
      item.addEventListener('click', function() {
        this.classList.toggle('done');
        const allDone = demo.querySelectorAll('.todo-plan-item.done').length === demo.querySelectorAll('.todo-plan-item').length;
        if (allDone) {
          const card = this.closest('.scenario-card');
          if (card) {
            const id = card.dataset.scenario;
            state.completedScenarios.add(id);
            card.classList.add('completed');
            saveProgress();
            renderSidebar();
          }
        }
      });
    });
  }

  // ===== Modal =====
  function showModal(badge, title, body) {
    modalBadge.textContent = badge;
    modalTitle.textContent = title;
    modalBody.innerHTML = body;
    modalOverlay.classList.add('active');
  }

  function hideModal() {
    modalOverlay.classList.remove('active');
  }

  modalClose.addEventListener('click', hideModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) hideModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hideModal();
  });

  // ===== Back Button =====
  btnBackHome.addEventListener('click', () => {
    state.currentCategory = null;
    categoryView.classList.remove('active');
    welcomeView.classList.add('active');
    history.replaceState(null, '', '#');
  });

  // ===== Sidebar Toggle (Mobile) =====
  // Add mobile menu button
  const menuBtn = document.createElement('button');
  menuBtn.className = 'mobile-menu-btn';
  menuBtn.textContent = '☰';
  menuBtn.addEventListener('click', () => toggleSidebar());
  document.body.prepend(menuBtn);

  function toggleSidebar() {
    state.sidebarOpen = !state.sidebarOpen;
    sidebar.classList.toggle('open', state.sidebarOpen);
    menuBtn.textContent = state.sidebarOpen ? '✕' : '☰';
  }

  function closeSidebar() {
    state.sidebarOpen = false;
    sidebar.classList.remove('open');
    menuBtn.textContent = '☰';
  }

  // ===== Progress Persistence =====
  function saveProgress() {
    try {
      localStorage.setItem('codebuff-scenario-progress', JSON.stringify([...state.completedScenarios]));
    } catch(e) {}
  }

  // ===== URL Hash Navigation =====
  function handleHash() {
    const hash = window.location.hash.slice(1);
    if (hash) {
      const id = parseInt(hash);
      const cat = SCENARIOS_DATA.find(c => c.id === id);
      if (cat) showCategory(id);
    }
  }

  // ===== Helper: escapeHtml =====
  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  // ===== Init =====
  renderSidebar();
  renderCategoryGrid();
  handleHash();
  window.addEventListener('hashchange', handleHash);
});
