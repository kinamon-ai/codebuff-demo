/**
 * 電卓モジュール - Calculator Module
 * Codebuff デモ用
 */

class Calculator {
  constructor() {
    this.clear();
  }

  clear() {
    this.current = '0';
    this.previous = null;
    this.operation = null;
    this.shouldReset = false;
  }

  appendNumber(num) {
    if (this.current === 'Error') {
      this.clear();
    }
    if (this.shouldReset) {
      this.current = '';
      this.shouldReset = false;
    }
    if (num === '.' && this.current.includes('.')) return;
    if (this.current === '0' && num !== '.') {
      this.current = num;
    } else {
      this.current += num;
    }
  }

  chooseOperation(op) {
    if (this.current === '' || this.current === 'Error') return;
    if (this.previous !== null) {
      this.compute();
    }
    this.operation = op;
    this.previous = this.current;
    this.shouldReset = true;
  }

  compute() {
    let result;
    const prev = parseFloat(this.previous);
    const curr = parseFloat(this.current);
    if (isNaN(prev) || isNaN(curr)) return;

    switch (this.operation) {
      case '+':
        result = prev + curr;
        break;
      case '-':
        result = prev - curr;
        break;
      case '*':
        result = prev * curr;
        break;
      case '/':
        result = curr === 0 ? 'Error' : prev / curr;
        break;
      default:
        return;
    }

    this.current = typeof result === 'number'
      ? String(parseFloat(result.toFixed(10)))
      : result;
    this.operation = null;
    this.previous = null;
  }

  getDisplay() {
    return this.current;
  }
}

// グローバルインスタンス
const calculator = new Calculator();

// Node.js エクスポート (テスト用)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { Calculator };
}
