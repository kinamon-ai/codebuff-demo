/**
 * 模擬データフェッチャー - Mock Data Fetcher
 * Codebuff デモ用
 */

const mockData = {
  users: [
    { id: 1, name: '田中太郎', email: 'tanaka@example.com', role: '管理者' },
    { id: 2, name: '佐藤花子', email: 'sato@example.com', role: '編集者' },
    { id: 3, name: 'John Smith', email: 'john@example.com', role: '閲覧者' },
    { id: 4, name: '山田太郎', email: 'yamada@example.com', role: '編集者' },
    { id: 5, name: 'Emma Wilson', email: 'emma@example.com', role: '管理者' },
  ],
  posts: [
    { id: 1, title: 'Codebuff 入門ガイド', author: '田中太郎', likes: 42 },
    { id: 2, title: 'AI駆動開発のベストプラクティス', author: '佐藤花子', likes: 78 },
    { id: 3, title: 'Getting Started with CLI Tools', author: 'John Smith', likes: 35 },
    { id: 4, title: 'テスト駆動開発入門', author: '山田太郎', likes: 56 },
    { id: 5, title: 'Advanced TypeScript Patterns', author: 'Emma Wilson', likes: 91 },
  ],
  products: [
    { id: 1, name: 'ワイヤレスマウス', price: 2980, stock: 45 },
    { id: 2, name: 'メカニカルキーボード', price: 12800, stock: 12 },
    { id: 3, name: 'USB-C ハブ', price: 3980, stock: 78 },
    { id: 4, name: '27インチ 4K モニター', price: 59800, stock: 5 },
    { id: 5, name: 'ノートPCスタンド', price: 4580, stock: 33 },
  ],
};

/**
 * データを非同期で取得する (模擬)
 */
function fetchData(type) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const data = mockData[type];
      if (data) {
        resolve({ success: true, data, count: data.length });
      } else {
        reject(new Error(`不明なデータタイプ: ${type}`));
      }
    }, 800); // 800ms の遅延
  });
}

function formatUser(user) {
  return `[${user.id}] ${user.name} - ${user.email} (${user.role})`;
}

function formatPost(post) {
  return `[${post.id}] 「${post.title}」 - ${post.author} (❤️ ${post.likes})`;
}

function formatProduct(product) {
  return `[${product.id}] ${product.name} - ¥${product.price.toLocaleString()} (在庫: ${product.stock})`;
}

function formatData(type, data) {
  switch (type) {
    case 'users':
      return data.map(formatUser).join('\n');
    case 'posts':
      return data.map(formatPost).join('\n');
    case 'products':
      return data.map(formatProduct).join('\n');
    default:
      return JSON.stringify(data, null, 2);
  }
}
