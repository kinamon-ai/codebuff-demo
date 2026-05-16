/**
 * Calculator モジュールのユニットテスト
 * Codebuff デモ用テスト
 */

// calculator.js を読み込み
const { Calculator } = require('../src/calculator.js');

// 簡易テストフレームワーク
class TestRunner {
  constructor() {
    this.tests = [];
    this.passed = 0;
    this.failed = 0;
  }

  test(name, fn) {
    this.tests.push({ name, fn });
  }

  async run() {
    console.log('🧪 Calculator テスト実行中...\n');
    for (const { name, fn } of this.tests) {
      try {
        await fn();
        console.log(`  ✅ ${name}`);
        this.passed++;
      } catch (err) {
        console.log(`  ❌ ${name}: ${err.message}`);
        this.failed++;
      }
    }
    console.log(`\n📊 結果: ${this.passed} passed, ${this.failed} failed`);
    return this.failed === 0;
  }
}

function assertEqual(actual, expected, msg) {
  if (actual !== expected) {
    throw new Error(`${msg || ''} expected ${expected}, got ${actual}`);
  }
}

// テストスイート
async function runTests() {
  const runner = new TestRunner();

  runner.test('初期表示は0', () => {
    const calc = new Calculator();
    assertEqual(calc.getDisplay(), '0', '初期表示');
  });

  runner.test('数字の追加', () => {
    const calc = new Calculator();
    calc.appendNumber('5');
    assertEqual(calc.getDisplay(), '5', '5を追加');
    calc.appendNumber('3');
    assertEqual(calc.getDisplay(), '53', '53を追加');
  });

  runner.test('足し算', () => {
    const calc = new Calculator();
    calc.appendNumber('3');
    calc.chooseOperation('+');
    calc.appendNumber('7');
    calc.compute();
    assertEqual(calc.getDisplay(), '10', '3 + 7 = 10');
  });

  runner.test('引き算', () => {
    const calc = new Calculator();
    calc.appendNumber('10');
    calc.chooseOperation('-');
    calc.appendNumber('4');
    calc.compute();
    assertEqual(calc.getDisplay(), '6', '10 - 4 = 6');
  });

  runner.test('掛け算', () => {
    const calc = new Calculator();
    calc.appendNumber('6');
    calc.chooseOperation('*');
    calc.appendNumber('7');
    calc.compute();
    assertEqual(calc.getDisplay(), '42', '6 × 7 = 42');
  });

  runner.test('割り算', () => {
    const calc = new Calculator();
    calc.appendNumber('20');
    calc.chooseOperation('/');
    calc.appendNumber('5');
    calc.compute();
    assertEqual(calc.getDisplay(), '4', '20 ÷ 5 = 4');
  });

  runner.test('ゼロ割はエラー', () => {
    const calc = new Calculator();
    calc.appendNumber('5');
    calc.chooseOperation('/');
    calc.appendNumber('0');
    calc.compute();
    assertEqual(calc.getDisplay(), 'Error', '5 ÷ 0 = Error');
  });

  runner.test('クリア機能', () => {
    const calc = new Calculator();
    calc.appendNumber('42');
    calc.clear();
    assertEqual(calc.getDisplay(), '0', 'クリア後は0');
  });

  runner.test('小数点の扱い', () => {
    const calc = new Calculator();
    calc.appendNumber('3');
    calc.appendNumber('.');
    calc.appendNumber('14');
    assertEqual(calc.getDisplay(), '3.14', '3.14');
  });

  runner.test('小数点は一度だけ', () => {
    const calc = new Calculator();
    calc.appendNumber('2');
    calc.appendNumber('.');
    calc.appendNumber('5');
    calc.appendNumber('.');
    assertEqual(calc.getDisplay(), '2.5', '2.5 (2つ目の.は無視)');
  });

  const success = await runner.run();
  process.exit(success ? 0 : 1);
}

runTests().catch(err => {
  console.error('テスト実行エラー:', err);
  process.exit(1);
});
