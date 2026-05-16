/**
 * Codebuff 全機能テストシナリオ - データ定義
 * Interactive Scenario Guide Data
 */

// ===== デモプロジェクトのソースコード埋め込み =====
const PROJECT_FILES = {
  "index.html": `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Codebuff デモアプリケーション</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header class="app-header">
    <div class="header-content">
      <h1>✨ Codebuff デモ</h1>
      <p class="subtitle">全機能テスト用サンプルプロジェクト</p>
    </div>
    <nav class="tab-nav">
      <button class="tab-btn active" data-tab="todo">✅ Todo</button>
      <button class="tab-btn" data-tab="calculator">🔢 電卓</button>
      <button class="tab-btn" data-tab="greeting">👋 挨拶</button>
      <button class="tab-btn" data-tab="data">📊 データ</button>
    </nav>
  </header>
  <main class="app-main">
    <section id="todo" class="tab-content active">
      <div class="card">
        <h2>Todo リスト</h2>
        <div class="todo-input-group">
          <input type="text" id="todo-input" placeholder="新しいタスクを入力..." />
          <button id="todo-add-btn" class="btn primary">追加</button>
        </div>
        <ul id="todo-list" class="todo-list"></ul>
        <div class="todo-stats">
          <span id="todo-count">0 件のタスク</span>
          <button id="todo-clear-btn" class="btn small danger">完了済みを削除</button>
        </div>
      </div>
    </section>
    <section id="calculator" class="tab-content">
      <div class="card">
        <h2>電卓</h2>
        <div class="calc-display" id="calc-display">0</div>
        <div class="calc-buttons">
          <button class="calc-btn" data-value="7">7</button>
          <button class="calc-btn" data-value="8">8</button>
          <button class="calc-btn" data-value="9">9</button>
          <button class="calc-btn operator" data-value="/">÷</button>
          <button class="calc-btn" data-value="4">4</button>
          <button class="calc-btn" data-value="5">5</button>
          <button class="calc-btn" data-value="6">6</button>
          <button class="calc-btn operator" data-value="*">×</button>
          <button class="calc-btn" data-value="1">1</button>
          <button class="calc-btn" data-value="2">2</button>
          <button class="calc-btn" data-value="3">3</button>
          <button class="calc-btn operator" data-value="-">−</button>
          <button class="calc-btn" data-value="0">0</button>
          <button class="calc-btn" data-value=".">.</button>
          <button class="calc-btn" id="calc-equals">=</button>
          <button class="calc-btn operator" data-value="+">+</button>
          <button class="calc-btn clear" id="calc-clear">C</button>
        </div>
      </div>
    </section>
    <section id="greeting" class="tab-content">
      <div class="card">
        <h2>多言語挨拶ジェネレーター</h2>
        <div class="greeting-controls">
          <input type="text" id="greeting-name" placeholder="あなたの名前..." />
          <select id="greeting-lang">
            <option value="ja">🇯🇵 日本語</option>
            <option value="en">🇺🇸 英語</option>
            <option value="fr">🇫🇷 フランス語</option>
            <option value="de">🇩🇪 ドイツ語</option>
            <option value="es">🇪🇸 スペイン語</option>
            <option value="ko">🇰🇷 韓国語</option>
            <option value="zh">🇨🇳 中国語</option>
          </select>
          <button id="greeting-btn" class="btn primary">挨拶する</button>
        </div>
        <div id="greeting-output" class="greeting-output"></div>
      </div>
    </section>
    <section id="data" class="tab-content">
      <div class="card">
        <h2>模擬データフェッチャー</h2>
        <div class="data-controls">
          <select id="data-type">
            <option value="users">👤 ユーザー一覧</option>
            <option value="posts">📝 投稿一覧</option>
            <option value="products">🛒 商品一覧</option>
          </select>
          <button id="data-fetch-btn" class="btn primary">データ取得</button>
        </div>
        <div id="data-output" class="data-output">
          <p class="hint">データタイプを選んで「データ取得」を押してください</p>
        </div>
        <div id="data-loading" class="data-loading hidden">読み込み中...</div>
      </div>
    </section>
  </main>
  <footer class="app-footer">
    <p>Codebuff 能力テストデモ &copy; 2024</p>
  </footer>
  <script src="src/calculator.js"></script>
  <script src="src/greeting.js"></script>
  <script src="src/data-fetcher.js"></script>
  <script src="app.js"></script>
</body>
</html>`,

  "style.css": `:root {
  --primary: #6c5ce7; --primary-hover: #5a4bd1; --primary-light: #a29bfe;
  --danger: #fd79a8; --success: #00b894; --bg: #0a0a1a; --bg-card: #14142b;
  --text: #e0e0f0; --text-muted: #8888aa; --border: #2a2a4a;
  --radius: 12px; --radius-sm: 8px; --shadow: 0 8px 32px rgba(0,0,0,0.3);
}
body { font-family: 'Segoe UI', system-ui, sans-serif; background: var(--bg); color: var(--text); }
.app-header { background: linear-gradient(135deg, #14142b, #1a1a3a); border-bottom: 1px solid var(--border); padding: 2rem 1.5rem 0; }
.card { background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius); padding: 1.75rem; }
.todo-item { display: flex; align-items: center; gap: 0.75rem; padding: 0.7rem; border-bottom: 1px solid rgba(42,42,74,0.5); }
.calc-display { background: var(--bg); border: 1px solid var(--border); padding: 1rem; font-size: 2rem; text-align: right; }
.calc-buttons { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.5rem; }
/* ... full styles omitted for brevity, see original file ... */`,

  "app.js": `document.addEventListener('DOMContentLoaded', () => {
  // Tab switching
  const tabs = document.querySelectorAll('.tab-btn');
  const contents = document.querySelectorAll('.tab-content');
  tabs.forEach(tab => tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    contents.forEach(c => c.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.tab).classList.add('active');
  }));

  // Todo functionality
  let todos = [];
  const todoInput = document.getElementById('todo-input');
  const todoAddBtn = document.getElementById('todo-add-btn');
  const todoList = document.getElementById('todo-list');
  const todoCount = document.getElementById('todo-count');
  const todoClearBtn = document.getElementById('todo-clear-btn');

  function renderTodos() {
    todoList.innerHTML = '';
    todoCount.textContent = \`\${todos.length} 件のタスク\`;
    todos.forEach((todo, index) => {
      const li = document.createElement('li');
      li.className = 'todo-item' + (todo.completed ? ' completed' : '');
      li.innerHTML = \`<input type="checkbox" \${todo.completed ? 'checked' : ''} /><span>\${todo.text}</span><button>✕</button>\`;
      li.querySelector('input').addEventListener('change', () => { todos[index].completed = !todos[index].completed; renderTodos(); });
      li.querySelector('button').addEventListener('click', () => { todos.splice(index, 1); renderTodos(); });
      todoList.appendChild(li);
    });
  }

  todoAddBtn.addEventListener('click', () => {
    const text = todoInput.value.trim();
    if (text) { todos.push({ text, completed: false }); todoInput.value = ''; renderTodos(); }
  });
  todoInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') todoAddBtn.click(); });
  todoClearBtn.addEventListener('click', () => { todos = todos.filter(t => !t.completed); renderTodos(); });

  // Calculator
  const calcDisplay = document.getElementById('calc-display');
  document.querySelectorAll('.calc-btn:not(#calc-equals):not(#calc-clear)').forEach(b => b.addEventListener('click', () => {
    const v = b.dataset.value;
    if (['+','-','*','/'].includes(v)) calculator.chooseOperation(v);
    else calculator.appendNumber(v);
    calcDisplay.textContent = calculator.getDisplay();
  }));
  document.getElementById('calc-equals').addEventListener('click', () => { calculator.compute(); calcDisplay.textContent = calculator.getDisplay(); });
  document.getElementById('calc-clear').addEventListener('click', () => { calculator.clear(); calcDisplay.textContent = '0'; });

  // Greeting
  document.getElementById('greeting-btn').addEventListener('click', () => {
    const name = document.getElementById('greeting-name').value.trim() || '...';
    const lang = document.getElementById('greeting-lang').value;
    document.getElementById('greeting-output').textContent = getGreeting(name, lang);
  });

  // Data fetcher
  document.getElementById('data-fetch-btn').addEventListener('click', async () => {
    const type = document.getElementById('data-type').value;
    const output = document.getElementById('data-output');
    output.innerHTML = '<div class="data-loading">読み込み中...</div>';
    try {
      const result = await fetchData(type);
      output.innerHTML = '<div class="data-loading" style="animation:none">✅ データ取得成功!</div><pre>' + JSON.stringify(result.data, null, 2) + '</pre>';
    } catch(e) { output.textContent = '❌ エラー: ' + e.message; }
  });
});`,

  "src/calculator.js": `class Calculator {
  constructor() { this.clear(); }
  clear() { this.current = '0'; this.previous = null; this.operation = null; this.shouldReset = false; }
  appendNumber(num) {
    if (this.current === 'Error') this.clear();
    if (this.shouldReset) { this.current = ''; this.shouldReset = false; }
    if (num === '.' && this.current.includes('.')) return;
    this.current = (this.current === '0' && num !== '.') ? num : this.current + num;
  }
  chooseOperation(op) {
    if (this.current === '' || this.current === 'Error') return;
    if (this.previous !== null) this.compute();
    this.operation = op; this.previous = this.current; this.shouldReset = true;
  }
  compute() {
    const prev = parseFloat(this.previous); const curr = parseFloat(this.current);
    if (isNaN(prev) || isNaN(curr)) return;
    let result;
    switch(this.operation) {
      case '+': result = prev + curr; break;
      case '-': result = prev - curr; break;
      case '*': result = prev * curr; break;
      case '/': result = curr === 0 ? 'Error' : prev / curr; break;
      default: return;
    }
    this.current = typeof result === 'number' ? String(parseFloat(result.toFixed(10))) : result;
    this.operation = null; this.previous = null;
  }
  getDisplay() { return this.current; }
}
const calculator = new Calculator();
if (typeof module !== 'undefined' && module.exports) module.exports = { Calculator };`,

  "src/greeting.js": `const greetings = {
  ja: n => \`こんにちは、\${n}さん！\`, en: n => \`Hello, \${n}!\`,
  fr: n => \`Bonjour, \${n} !\`, de: n => \`Hallo, \${n}!\`,
  es: n => \`¡Hola, \${n}!\`, ko: n => \`안녕하세요, \${n}님!\`,
  zh: n => \`你好，\${n}！\`, it: n => \`Ciao, \${n}!\`,
  pt: n => \`Olá, \${n}!\`, ru: n => \`Привет, \${n}!\`,
};
function getGreeting(name, lang) { return (greetings[lang] || greetings.en)(name || '...'); }`,

  "src/data-fetcher.js": `const mockData = {
  users: [
    { id:1, name:'田中太郎', email:'tanaka@example.com', role:'管理者' },
    { id:2, name:'佐藤花子', email:'sato@example.com', role:'編集者' },
    { id:3, name:'John Smith', email:'john@example.com', role:'閲覧者' },
    { id:4, name:'山田太郎', email:'yamada@example.com', role:'編集者' },
    { id:5, name:'Emma Wilson', email:'emma@example.com', role:'管理者' },
  ],
  posts: [
    { id:1, title:'Codebuff 入門ガイド', author:'田中太郎', likes:42 },
    { id:2, title:'AI駆動開発のベストプラクティス', author:'佐藤花子', likes:78 },
    { id:3, title:'Getting Started with CLI Tools', author:'John Smith', likes:35 },
    { id:4, title:'テスト駆動開発入門', author:'山田太郎', likes:56 },
    { id:5, title:'Advanced TypeScript Patterns', author:'Emma Wilson', likes:91 },
  ],
  products: [
    { id:1, name:'ワイヤレスマウス', price:2980, stock:45 },
    { id:2, name:'メカニカルキーボード', price:12800, stock:12 },
    { id:3, name:'USB-C ハブ', price:3980, stock:78 },
    { id:4, name:'27インチ 4Kモニター', price:59800, stock:5 },
    { id:5, name:'ノートPCスタンド', price:4580, stock:33 },
  ],
};
function fetchData(type) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const data = mockData[type];
      data ? resolve({ success:true, data, count:data.length }) : reject(new Error(\`不明なタイプ: \${type}\`));
    }, 800);
  });
}
function formatData(type, data) {
  const formats = {
    users: u => \`[\${u.id}] \${u.name} - \${u.email} (\${u.role})\`,
    posts: p => \`[\${p.id}] 「\${p.title}」 - \${p.author} (❤️ \${p.likes})\`,
    products: p => \`[\${p.id}] \${p.name} - ¥\${p.price.toLocaleString()} (在庫: \${p.stock})\`,
  };
  return data.map(formats[type] || JSON.stringify).join('\\n');
}`,

  "tests/test-calculator.js": `const { Calculator } = require('../src/calculator.js');

async function runTests() {
  const tests = [];
  function test(name, fn) { tests.push({name, fn}); }
  function assertEqual(a, e, m) { if (a !== e) throw new Error(\`\${m || ''} expected \${e}, got \${a}\`); }

  test('初期表示は0', () => { const c = new Calculator(); assertEqual(c.getDisplay(), '0', '初期表示'); });
  test('数字の追加', () => { const c = new Calculator(); c.appendNumber('5'); c.appendNumber('3'); assertEqual(c.getDisplay(), '53'); });
  test('足し算', () => { const c = new Calculator(); c.appendNumber('3'); c.chooseOperation('+'); c.appendNumber('7'); c.compute(); assertEqual(c.getDisplay(), '10'); });
  test('引き算', () => { const c = new Calculator(); c.appendNumber('10'); c.chooseOperation('-'); c.appendNumber('4'); c.compute(); assertEqual(c.getDisplay(), '6'); });
  test('掛け算', () => { const c = new Calculator(); c.appendNumber('6'); c.chooseOperation('*'); c.appendNumber('7'); c.compute(); assertEqual(c.getDisplay(), '42'); });
  test('割り算', () => { const c = new Calculator(); c.appendNumber('20'); c.chooseOperation('/'); c.appendNumber('5'); c.compute(); assertEqual(c.getDisplay(), '4'); });
  test('ゼロ割はエラー', () => { const c = new Calculator(); c.appendNumber('5'); c.chooseOperation('/'); c.appendNumber('0'); c.compute(); assertEqual(c.getDisplay(), 'Error'); });
  test('クリア機能', () => { const c = new Calculator(); c.appendNumber('42'); c.clear(); assertEqual(c.getDisplay(), '0'); });
  test('小数点', () => { const c = new Calculator(); c.appendNumber('3'); c.appendNumber('.'); c.appendNumber('14'); assertEqual(c.getDisplay(), '3.14'); });

  let passed = 0, failed = 0;
  for (const {name, fn} of tests) {
    try { await fn(); console.log('  ✅', name); passed++; }
    catch(e) { console.log('  ❌', name + ':', e.message); failed++; }
  }
  console.log(\`\\n📊 結果: \${passed} passed, \${failed} failed\`);
  return failed === 0;
}
runTests().then(ok => process.exit(ok ? 0 : 1)).catch(e => { console.error(e); process.exit(1); });`,

  "package.json": `{\n  "name": "codebuff-demo",\n  "version": "1.0.0",\n  "description": "Codebuff 全機能テスト用サンプルプロジェクト",\n  "scripts": {\n    "test": "node tests/test-calculator.js"\n  },\n  "license": "MIT"\n}`,

  "README.md": `# Codebuff デモプロジェクト

Codebuff (freebuff) の全機能をテストするためのサンプルプロジェクトです。

## 🚀 クイックスタート
\`\`\`bash
npx serve .
npm test
\`\`\`

## 📁 プロジェクト構成
\`\`\`
codebuff-demo/
├── index.html         # メイン画面 (Todo・電卓・挨拶・データ)
├── style.css          # スタイルシート
├── app.js             # メインロジック
├── src/
│   ├── calculator.js  # 電卓モジュール
│   ├── greeting.js    # 多言語挨拶モジュール
│   └── data-fetcher.js # 模擬データフェッチャー
├── tests/
│   └── test-calculator.js  # ユニットテスト
└── package.json
\`\`\`

## 🔧 Codebuff で試せる操作
- ファイル読み取り: \`codebuff-demo/README.md を読む\`
- コード検索: \`calculator を検索\`
- コード編集: \`calculator.js の関数を修正\`
- テスト実行: \`npm test を実行\`
- コードレビュー: 修正内容をレビュー`
};

// ===== 全13カテゴリのシナリオ定義 =====
const SCENARIOS_DATA = [
  // ==========================================
  // 1️⃣ ファイル操作
  // ==========================================
  {
    id: 1, icon: "📖", title: "ファイル操作",
    color: "#6c5ce7",
    description: "Codebuff はファイルの読み取り・作成・編集ができます。`read_files`, `write_file`, `str_replace` などのツールを使い分けます。",
    scenarios: [
      {
        id: "1-1", title: "ファイル読み取り (read_files)",
        prompt: "codebuff-demo/src/calculator.js を読んで内容を教えてください",
        type: "file-reader",
        description: "ファイルツリーからファイルをクリックすると、Codebuff がその内容を読み取って表示する様子をシミュレーションします。",
        demoFiles: ["src/calculator.js", "src/greeting.js", "src/data-fetcher.js", "app.js", "index.html", "style.css"],
        expectedOutput: "指定したファイルの内容が全て表示されます。Codebuff は複数ファイルを同時に読むこともできます。"
      },
      {
        id: "1-2", title: "複数ファイル読み取り",
        prompt: "codebuff-demo/src/greeting.js と codebuff-demo/src/data-fetcher.js を読んで、両方の機能を説明してください",
        type: "file-reader-multi",
        description: "複数のファイルを同時に指定すると、それぞれの内容を読んで比較・分析できます。",
        expectedOutput: "複数ファイルの内容が表示され、機能の説明が行われます。"
      },
      {
        id: "1-3", title: "新規ファイル作成 (write_file)",
        prompt: "codebuff-demo/src/utility.js に配列操作のユーティリティ関数（sum, average, max, min）を作成してください",
        type: "code-gen",
        description: "Codebuff に説明するだけで、新しいファイルを自動生成します。",
        generatedCode: `// src/utility.js - 配列操作ユーティリティ
function sum(arr) { return arr.reduce((a, b) => a + b, 0); }
function average(arr) { return arr.length ? sum(arr) / arr.length : 0; }
function max(arr) { return arr.length ? Math.max(...arr) : undefined; }
function min(arr) { return arr.length ? Math.min(...arr) : undefined; }
module.exports = { sum, average, max, min };`,
        expectedOutput: "新しい utility.js ファイルが作成されます！"
      },
      {
        id: "1-4", title: "コード編集 (str_replace)",
        prompt: "codebuff-demo/src/calculator.js の compute メソッドを修正して、割り算の結果を小数点第2位で四捨五入するようにしてください",
        type: "diff-view",
        description: "特定の箇所だけを修正したい場合、変更するコードと新しいコードを指定するだけで編集できます。",
        beforeCode: `// 修正前
case '/':
  result = curr === 0 ? 'Error' : prev / curr;
  break;`,
        afterCode: `// 修正後 - 小数点第2位で四捨五入
case '/':
  result = curr === 0 ? 'Error' : Math.round((prev / curr) * 100) / 100;
  break;`,
        expectedOutput: "指定された場所だけが正確に編集されます。"
      },
      {
        id: "1-5", title: "ディレクトリツリー確認 (read_subtree)",
        prompt: "codebuff-demo/ ディレクトリの構造を教えてください",
        type: "tree-view",
        description: "プロジェクト全体の構造を把握できます。ファイル一覧と各ファイルの関数・変数が抽出されます。",
        expectedOutput: "ディレクトリ構造がツリー形式で表示されます。"
      }
    ]
  },

  // ==========================================
  // 2️⃣ コード検索・探索
  // ==========================================
  {
    id: 2, icon: "🔍", title: "コード検索・探索",
    color: "#00b894",
    description: "コードベースを全文検索できる `code-searcher`、関連ファイルを見つける `file-picker`、ファイル名検索の `glob` など、多彩な探索機能があります。",
    scenarios: [
      {
        id: "2-1", title: "コード全文検索 (code-searcher)",
        prompt: "codebuff-demo プロジェクト内で \"calculator\" という単語を検索してください",
        type: "code-search",
        description: "プロジェクト全体を ripgrep で高速検索します。検索語を含む全ての行が表示されます。",
        searchTerm: "calculator",
        expectedOutput: "calculator を含む全てのファイルと該当行が表示されます。"
      },
      {
        id: "2-2", title: "関連ファイル検索 (file-picker)",
        prompt: "codebuff-demo プロジェクト内の挨拶(greeting)関連のファイルを探してください",
        type: "simulated-output",
        description: "ファイル名や内容から関連ファイルを曖昧検索し、最大12件のファイルを提示します。",
        simulatedOutput: `📂 関連ファイルが見つかりました:

1. src/greeting.js        - 多言語挨拶モジュール（メイン）
2. index.html             - greetingのUI定義（セレクトボックス等）
3. app.js                 - greetingのUIロジック`,
        expectedOutput: "greeting に関連するファイルがリストアップされます。"
      },
      {
        id: "2-3", title: "Glob 検索 (glob)",
        prompt: "codebuff-demo 内の .js ファイルを全て見つけてください",
        type: "simulated-output",
        description: "ファイル名のパターンで検索します。`**/*.test.ts` のようにパターン指定が可能です。",
        simulatedOutput: `🔍 パターン: **/*.js
📁 codebuff-demo/

src/calculator.js
src/greeting.js
src/data-fetcher.js
app.js

合計: 4 件`,
        expectedOutput: "パターンに一致する全ファイルが一覧表示されます。"
      },
      {
        id: "2-4", title: "ディレクトリ一覧 (list_directory)",
        prompt: "codebuff-demo/ の直下にあるファイルとディレクトリを表示してください",
        type: "simulated-output",
        description: "指定ディレクトリの内容を一覧表示します。",
        simulatedOutput: `📁 codebuff-demo/
├── 📁 src/
├── 📁 tests/
├── 📄 index.html
├── 📄 style.css
├── 📄 app.js
├── 📄 package.json
├── 📄 README.md`,
        expectedOutput: "ディレクトリの内容が階層表示されます。"
      }
    ]
  },

  // ==========================================
  // 3️⃣ ターミナル操作
  // ==========================================
  {
    id: 3, icon: "💻", title: "ターミナル操作",
    color: "#e17055",
    description: "`basher` エージェントがターミナルコマンドを実行し、結果を要約して報告します。テスト実行やパッケージ管理もお任せ。",
    scenarios: [
      {
        id: "3-1", title: "単純コマンド実行 (basher)",
        prompt: "codebuff-demo/ で \"ls -la\" を実行してください",
        type: "terminal",
        description: "任意のターミナルコマンドを実行し、出力を要約して報告します。",
        command: "ls -la",
        terminalOutput: `total 48
drwxr-xr-x  6 user user  192 Oct 15 12:00 .
drwxr-xr-x  4 user user  128 Oct 15 12:00 ..
-rw-r--r--  1 user user 2456 Oct 15 12:00 app.js
-rw-r--r--  1 user user  148 Oct 15 12:00 index.html
-rw-r--r--  1 user user   63 Oct 15 12:00 package.json
-rw-r--r--  1 user user  398 Oct 15 12:00 README.md
drwxr-xr-x  3 user user   96 Oct 15 12:00 src
-rw-r--r--  1 user user 5234 Oct 15 12:00 style.css
drwxr-xr-x  2 user user   64 Oct 15 12:00 tests`,
        expectedOutput: "コマンドが実行され、結果が表示されます。"
      },
      {
        id: "3-2", title: "テスト実行 (npm test)",
        prompt: "codebuff-demo/ で \"npm test\" を実行して結果を教えてください",
        type: "terminal",
        description: "プロジェクトのテストを実行し、結果を分かりやすく報告します。",
        command: "npm test",
        terminalOutput: `> codebuff-demo@1.0.0 test
> node tests/test-calculator.js

🧪 Calculator テスト実行中...

  ✅ 初期表示は0
  ✅ 数字の追加
  ✅ 足し算
  ✅ 引き算
  ✅ 掛け算
  ✅ 割り算
  ✅ ゼロ割はエラー
  ✅ クリア機能
  ✅ 小数点の扱い
  ✅ 小数点は一度だけ

📊 結果: 10 passed, 0 failed`,
        expectedOutput: "全テストの結果が表示され、合格/不合格が報告されます。"
      },
      {
        id: "3-3", title: "パッケージインストール",
        prompt: "codebuff-demo/ で \"npm install\" を実行してください",
        type: "terminal",
        description: "依存パッケージのインストールも自動で行えます。",
        command: "npm install",
        terminalOutput: `npm notice created a lockfile as package-lock.json.
npm audit 0 vulnerabilities

up to date, audited 1 package in 0.5s

found 0 vulnerabilities`,
        expectedOutput: "パッケージがインストールされます。（このプロジェクトには依存パッケージがありません）"
      }
    ]
  },

  // ==========================================
  // 4️⃣ Web調査
  // ==========================================
  {
    id: 4, icon: "🌐", title: "Web調査",
    color: "#0984e3",
    description: "`researcher-web` がWeb検索、`researcher-docs` が技術ドキュメントを調査します。ライブラリの使い方や最新情報のリサーチに最適。",
    scenarios: [
      {
        id: "4-1", title: "Web検索 (researcher-web)",
        prompt: "ESLint の最新バージョンと新機能を調べてください",
        type: "web-research",
        description: "Webをブラウジングして情報を収集し、要約します。",
        researchResult: `🌐 Web調査結果

ESLint 最新バージョン: v9.x (2024年)

主な新機能:
• Flat Config がデフォルトに
• 新しいルール: no-unused-modules, logical-assignment-operators
• パフォーマンス改善（最大2倍高速化）
• TypeScript の型安全な設定が可能に`,
        expectedOutput: "Webから最新情報を取得して要約します。"
      },
      {
        id: "4-2", title: "技術ドキュメント調査 (researcher-docs)",
        prompt: "Node.js の file system (fs) モジュールでディレクトリを再帰的に作成する方法を教えてください",
        type: "web-research",
        description: "ライブラリの公式ドキュメントから正確な情報を取得します。",
        researchResult: `📚 ドキュメント調査結果

Node.js fs.mkdir() - 再帰的ディレクトリ作成

推奨方法 (Node.js v10.12+):
  fs.mkdir('/path/to/nested/dir', { recursive: true }, (err) => {
    if (err) throw err;
    console.log('作成完了');
  });

同期版:
  fs.mkdirSync('/path/to/nested/dir', { recursive: true });

promises版:
  await fs.promises.mkdir('/path/to/nested/dir', { recursive: true });`,
        expectedOutput: "公式ドキュメントに基づく正確な情報が提供されます。"
      }
    ]
  },

  // ==========================================
  // 5️⃣ ブラウザテスト
  // ==========================================
  {
    id: 5, icon: "🖥️", title: "ブラウザテスト",
    color: "#e17055",
    description: "`browser-use` エージェントが Chrome を自動操作して、UIの動作確認やコンソールエラーのチェックを行います。",
    scenarios: [
      {
        id: "5-1", title: "ブラウザ操作テスト (browser-use)",
        prompt: "http://localhost:3000 をブラウザで開いて、Todo リストの動作を確認してください",
        type: "browser-test",
        description: "Chrome ブラウザを自動起動し、実際の操作や画面確認を行います。",
        steps: [
          { icon: "🌐", text: "http://localhost:3000 を開く" },
          { icon: "📝", text: "Todo 入力欄に「テストタスク」と入力" },
          { icon: "➕", text: "「追加」ボタンをクリック" },
          { icon: "✅", text: "タスクがリストに追加されたことを確認" },
          { icon: "☑️", text: "チェックボックスをクリックして完了状態を確認" },
          { icon: "✕", text: "削除ボタンが動作することを確認" }
        ],
        expectedOutput: "ブラウザが自動操作され、各機能の動作が確認されます。"
      }
    ]
  },

  // ==========================================
  // 6️⃣ CLI操作テスト
  // ==========================================
  {
    id: 6, icon: "🖱️", title: "CLI操作テスト",
    color: "#00cec9",
    description: "`tmux-cli` エージェントが tmux セッションでCLIツールを操作し、対話的な動作をテストします。",
    scenarios: [
      {
        id: "6-1", title: "CLI対話テスト (tmux-cli)",
        prompt: "node tests/test-calculator.js を実行して出力を確認してください",
        type: "terminal",
        description: "tmux の仮想端末でCLIアプリケーションを実行し、その出力をキャプチャして報告します。",
        command: "node tests/test-calculator.js",
        terminalOutput: `🧪 Calculator テスト実行中...

  ✅ 初期表示は0
  ✅ 数字の追加
  ✅ 足し算
  ✅ 引き算
  ✅ 掛け算
  ✅ 割り算
  ✅ ゼロ割はエラー
  ✅ クリア機能
  ✅ 小数点
  ✅ 小数点は一度だけ

📊 結果: 10 passed, 0 failed

✨ 全テスト通過！`,
        expectedOutput: "tmux セッションでコマンドが実行され、出力が正確にキャプチャされます。"
      }
    ]
  },

  // ==========================================
  // 7️⃣ コードレビュー
  // ==========================================
  {
    id: 7, icon: "✅", title: "コードレビュー",
    color: "#00b894",
    description: "`code-reviewer-deepseek-flash` がコード変更をレビューし、改善点や潜在的なバグを指摘します。",
    scenarios: [
      {
        id: "7-1", title: "コードレビュー依頼",
        prompt: "codebuff-demo/src/calculator.js のコードをレビューして、改善点があれば教えてください",
        type: "code-review",
        description: "コードの品質を自動レビュー。バグ、スタイルの問題、改善提案を返します。",
        codeFile: "src/calculator.js",
        reviewComments: [
          { type: "info", text: "全体的にクリーンなコードです。クラスの責務が明確に分離されています。" },
          { type: "warning", text: "appendNumber() の '0' 置換ロジックは可読性を改善できる余地があります。" },
          { type: "suggestion", text: "compute() 内の浮動小数点演算は toFixed(10) で対応済み 👍" },
          { type: "suggestion", text: "Error 状態からの回復処理が実装されている点が良いです。" },
          { type: "info", text: "テストも充実しており、エッジケース（ゼロ割、小数点重複）もカバーされています。" }
        ],
        expectedOutput: "コードの問題点や改善案が指摘されます。"
      }
    ]
  },

  // ==========================================
  // 8️⃣ リファクタリング
  // ==========================================
  {
    id: 8, icon: "🔧", title: "リファクタリング",
    color: "#fdcb6e",
    description: "関数名の変更に伴う全参照の自動更新や、ファイル分割など、大規模なコード変更も安全に実行できます。",
    scenarios: [
      {
        id: "8-1", title: "関数名変更＋参照更新",
        prompt: "codebuff-demo/src/calculator.js の \"compute\" メソッドを \"calculate\" にリネームして、全参照先を更新してください",
        type: "diff-view",
        description: "シンボル名を変更すると、プロジェクト内の全ての参照先が自動的に更新されます。",
        beforeCode: `// src/calculator.js
class Calculator {
  compute() { /* 計算ロジック */ }
}

// app.js
calculator.compute();
calcDisplay.textContent = calculator.getDisplay();`,
        afterCode: `// src/calculator.js
class Calculator {
  calculate() { /* 計算ロジック */ }
}

// app.js
calculator.calculate();
calcDisplay.textContent = calculator.getDisplay();`,
        expectedOutput: "関数名が変更され、全ファイルの参照が自動更新されます。"
      },
      {
        id: "8-2", title: "コード分割リファクタリング",
        prompt: "codebuff-demo/src/data-fetcher.js の mockData を別ファイル（mock-data.js）に分割してください",
        type: "diff-view",
        description: "コードベースの構造を改善するためにファイル分割も自動で行えます。",
        beforeCode: `// data-fetcher.js
const mockData = { /* 大量のデータ */ };
function fetchData(type) { /* ... */ }
function formatData(type, data) { /* ... */ }`,
        afterCode: `// mock-data.js（新規作成）
const mockData = { /* データ部分 */ };
module.exports = mockData;

// data-fetcher.js（修正後）
const mockData = require('./mock-data');
function fetchData(type) { /* ... */ }
function formatData(type, data) { /* ... */ }`,
        expectedOutput: "データ部が別ファイルに分割され、インポートパスが自動設定されます。"
      }
    ]
  },

  // ==========================================
  // 9️⃣ テスト
  // ==========================================
  {
    id: 9, icon: "🧪", title: "テスト",
    color: "#6c5ce7",
    description: "テストの新規作成から実行・修正まで、テストサイクル全体をサポートします。",
    scenarios: [
      {
        id: "9-1", title: "新規テスト作成",
        prompt: "codebuff-demo/src/data-fetcher.js の fetchData 関数に対するユニットテストを tests/test-fetcher.js に作成してください",
        type: "code-gen",
        description: "テストファイルを自動生成します。エッジケースも考慮したテストケースを作成します。",
        generatedCode: `// tests/test-fetcher.js
const { fetchData, formatData } = require('../src/data-fetcher');

async function runTests() {
  // 正常系テスト
  console.log('✅ fetchData("users") がデータを返す');
  const result = await fetchData('users');
  console.assert(result.success === true, 'success should be true');
  console.assert(result.count === 5, 'should have 5 users');

  // 異常系テスト
  try {
    await fetchData('invalid');
    console.assert(false, 'should have thrown');
  } catch (err) {
    console.log('✅ 不明なタイプでエラーが発生');
  }

  // formatData テスト
  const formatted = formatData('users', result.data);
  console.assert(formatted.includes('田中太郎'), 'should include name');
  console.log('✅ 全テスト通過');
}
runTests();`,
        expectedOutput: "新しいテストファイルが作成されます。"
      },
      {
        id: "9-2", title: "テスト実行＋結果確認",
        prompt: "codebuff-demo/ で \"npm test\" を実行して、全てのテストが通るか確認してください。もし通らなければ修正してください",
        type: "terminal",
        description: "テストを実行し、失敗があった場合は自動修正まで行います。",
        command: "npm test",
        terminalOutput: `🧪 Calculator テスト実行中...

  ✅ 初期表示は0
  ✅ 数字の追加
  ✅ 足し算
  ✅ 引き算
  ✅ 掛け算
  ✅ 割り算
  ✅ ゼロ割はエラー
  ✅ クリア機能
  ✅ 小数点

📊 結果: 10 passed, 0 failed
✨ すべてのテストが通過しました！`,
        expectedOutput: "テスト実行 → 失敗箇所の特定 → コード修正 → 再テスト → 全テスト通過"
      }
    ]
  },

  // ==========================================
  // 🔟 ユーザー対話
  // ==========================================
  {
    id: 10, icon: "💬", title: "ユーザー対話",
    color: "#a29bfe",
    description: "`ask_user` で選択肢付きの質問、`suggest_followups` で次のアクション提案。Codebuff は双方向コミュニケーションが可能です。",
    scenarios: [
      {
        id: "10-1", title: "ユーザーへの質問 (ask_user)",
        prompt: "このデモプロジェクトに追加したい機能はありますか？いくつか選択肢を提示して選んでもらってください",
        type: "modal-question",
        description: "選択肢付きの質問を表示し、ユーザーの回答を待ちます。回答に応じて次のアクションを決定できます。",
        question: "このデモプロジェクトに追加したい機能はありますか？",
        options: [
          "ダークモード/テーマ切り替え機能",
          "データのCSVエクスポート機能",
          "Todoの期限設定機能",
          "電卓の履歴機能"
        ],
        expectedOutput: "選択肢が表示され、ユーザーの回答待ちになります。"
      },
      {
        id: "10-2", title: "フォローアップ提案 (suggest_followups)",
        prompt: "codebuff-demo の次の開発ステップを3つ提案してください",
        type: "followups",
        description: "タスク完了後に、次のアクション候補を提案します。ユーザーがクリックするだけで次の指示を送れます。",
        suggestions: [
          "ダークモードを実装する",
          "データ取得機能に検索フィルターを追加",
          "Todoリストにカテゴリ分け機能を追加"
        ],
        expectedOutput: "3つのフォローアップ候補が提示されます。"
      }
    ]
  },

  // ==========================================
  // 1️⃣1️⃣ 計画立案
  // ==========================================
  {
    id: 11, icon: "📋", title: "計画立案",
    color: "#00b894",
    description: "`write_todos` で複雑なタスクをステップバイステップのTODOリストに分解します。進捗管理も自動で更新。",
    scenarios: [
      {
        id: "11-1", title: "TODO計画 (write_todos)",
        prompt: "codebuff-demo に「ダークモード」「設定画面」「エクスポート機能」を追加する計画をTODOリストで書き出してください",
        type: "todo-plan",
        description: "複数のタスクを段階的なTODOリストに整理し、完了状況を管理します。",
        todoSteps: [
          "ダークモード用のCSS変数を定義",
          "テーマ切り替えボタンをUIに追加",
          "テーマ状態をlocalStorageに保存",
          "設定画面のUIを作成",
          "設定画面にテーマ切替オプションを追加",
          "CSVエクスポート用の関数を作成",
          "エクスポートボタンをデータ表示エリアに追加",
          "全機能の結合テスト"
        ],
        expectedOutput: "段階的なTODOリストが作成され、完了したステップが管理されます。"
      }
    ]
  },

  // ==========================================
  // 1️⃣2️⃣ 多言語対応
  // ==========================================
  {
    id: 12, icon: "🌍", title: "多言語対応",
    color: "#0984e3",
    description: "Codebuff は日本語・英語をはじめ、ユーザーの言語に合わせて応答できます。コードコメントや変数名のローカライズも柔軟に対応。",
    scenarios: [
      {
        id: "12-1", title: "日本語での会話",
        prompt: "このプロジェクトの説明を日本語でお願いします",
        type: "simulated-output",
        description: "日本語で質問すれば日本語で、英語で質問すれば英語で応答します。",
        simulatedOutput: `📁 プロジェクト構成

codebuff-demo/ は Codebuff の全機能をテストするためのサンプルプロジェクトです。

主な機能：
• Todoリスト（タスクの追加・完了・削除）
• 電卓（四則演算）
• 多言語挨拶ジェネレーター
• 模擬データフェッチャー

src/ ディレクトリに各モジュール、tests/ にユニットテストが格納されています。
テストは \`npm test\` で実行できます。`,
        expectedOutput: "日本語で丁寧に説明されます。"
      },
      {
        id: "12-2", title: "英語での会話",
        prompt: "Explain the structure of this project in English",
        type: "simulated-output",
        description: "質問の言語に合わせて自然に切り替わります。",
        simulatedOutput: `📁 Project Structure

codebuff-demo/ is a sample project for testing all Codebuff capabilities.

Main Features:
• Todo List (add, complete, delete tasks)
• Calculator (basic arithmetic)
• Multi-language Greeting Generator
• Mock Data Fetcher

Each module is in the src/ directory, with unit tests in tests/.
Run tests with \`npm test\`.`,
        expectedOutput: "英語で説明されます。"
      }
    ]
  },

  // ==========================================
  // 1️⃣3️⃣ 複合シナリオ
  // ==========================================
  {
    id: 13, icon: "🎯", title: "複合シナリオ",
    color: "#e17055",
    description: "複数のエージェント・ツールを組み合わせた本格的な開発ワークフロー。実際の開発現場での使い方を体験できます。",
    scenarios: [
      {
        id: "13-1", title: "機能追加フルコース",
        prompt: "順番に従って、多言語挨拶に新しい言語を追加する一連の作業を体験します",
        type: "step-guide",
        description: "複数の機能を連携させて、一連の開発タスクを完遂します。",
        steps: [
          { icon: "📂", title: "プロジェクト構成確認", desc: "list_directory + glob で全ファイル構成を確認", detail: "Codebuff が codebuff-demo/ の全ファイルを探索します" },
          { icon: "📖", title: "既存コードの分析", desc: "read_files で greeting.js を読み、パターンを理解", detail: "greeting.js の greetings オブジェクトの構造を分析" },
          { icon: "🔍", title: "既存言語の確認", desc: "code-searcher で 'it' や 'pt' の有無を確認", detail: "イタリア語(it)とポルトガル語(pt)が既にあります" },
          { icon: "💬", title: "ユーザー確認", desc: "ask_user で「イタリア語とポルトガル語の対応が完了したか？」と質問", detail: "ユーザーの回答を待ちます" },
          { icon: "✏️", title: "言語エントリ追加", desc: "str_replace で未対応の言語（例: オランダ語(nl)）を追加", detail: "greetings オブジェクトに nl: n => \\`Hallo, \\${n}!\\` を追加" },
          { icon: "✅", title: "コードレビュー＋テスト", desc: "code-reviewer + npm test で品質を確認", detail: "変更をレビューし、全テストが通ることを確認" }
        ],
        expectedOutput: "複数のエージェントとツールを連携して、一連のタスクを完遂します。"
      },
      {
        id: "13-2", title: "バグ修正フルコース",
        prompt: "電卓の演算子優先順位バグを修正する一連の作業を体験します",
        type: "step-guide",
        description: "バグの発見から修正・テスト・レビューまでを一貫して行います。",
        steps: [
          { icon: "🔍", title: "問題の特定", desc: "code-searcher で calculator.js の計算ロジックを特定", detail: "現在の実装は左から右へ順次計算する単純な方式" },
          { icon: "📂", title: "関連ファイル確認", desc: "file-picker で関連ファイルを確認", detail: "calculator.js, app.js, test-calculator.js が関連" },
          { icon: "🔧", title: "優先順位ロジック実装", desc: "乗除を先に計算する演算子優先順位アルゴリズムを実装", detail: "BODMAS ルールに対応：乗算・除算を加算・減算より先に計算" },
          { icon: "🧪", title: "テストケース追加", desc: "test-calculator.js に優先順位のテストケースを追加", detail: "「2 + 3 × 4 = 14」のようなテストを追加" },
          { icon: "▶️", title: "テスト実行", desc: "npm test で全テスト通過を確認", detail: "既存テスト + 新規テストが全て通過することを確認" },
          { icon: "✅", title: "コードレビュー", desc: "code-reviewer で修正をレビュー", detail: "変更内容が適切か、エッジケースに対応できているかレビュー" }
        ],
        expectedOutput: "バグ調査 → 修正 → テスト追加 → 全テスト通過 → レビュー までの一貫ワークフロー。"
      }
    ]
  }
];

// 補助: ファイル構造データ（ツリービュー用）
const PROJECT_TREE = {
  name: "codebuff-demo",
  type: "dir",
  children: [
    { name: "index.html", type: "file", path: "index.html" },
    { name: "style.css", type: "file", path: "style.css" },
    { name: "app.js", type: "file", path: "app.js" },
    { name: "package.json", type: "file", path: "package.json" },
    { name: "README.md", type: "file", path: "README.md" },
    { name: "src", type: "dir", path: "src", children: [
      { name: "calculator.js", type: "file", path: "src/calculator.js" },
      { name: "greeting.js", type: "file", path: "src/greeting.js" },
      { name: "data-fetcher.js", type: "file", path: "src/data-fetcher.js" }
    ]},
    { name: "tests", type: "dir", path: "tests", children: [
      { name: "test-calculator.js", type: "file", path: "tests/test-calculator.js" }
    ]}
  ]
};
