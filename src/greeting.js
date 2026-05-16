/**
 * 多言語挨拶モジュール - Greeting Module
 * Codebuff デモ用
 */

const greetings = {
  ja: (name) => `こんにちは、${name}さん！`,
  en: (name) => `Hello, ${name}!`,
  fr: (name) => `Bonjour, ${name} !`,
  de: (name) => `Hallo, ${name}!`,
  es: (name) => `¡Hola, ${name}!`,
  ko: (name) => `안녕하세요, ${name}님!`,
  zh: (name) => `你好，${name}！`,
  it: (name) => `Ciao, ${name}!`,
  pt: (name) => `Olá, ${name}!`,
  ru: (name) => `Привет, ${name}!`,
};

const languageNames = {
  ja: '日本語',
  en: 'English',
  fr: 'Français',
  de: 'Deutsch',
  es: 'Español',
  ko: '한국어',
  zh: '中文',
  it: 'Italiano',
  pt: 'Português',
  ru: 'Русский',
};

function getGreeting(name, lang) {
  const greeter = greetings[lang] || greetings.en;
  return greeter(name || '...');
}

function getSupportedLanguages() {
  return Object.keys(greetings).map(code => ({
    code,
    name: languageNames[code] || code,
  }));
}
