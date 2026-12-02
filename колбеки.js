const BASE_URL = 'https://jsonplaceholder.typicode.com';

// --- Логика получения через коллбэк (XMLHttpRequest) ---
function fetchWithCallback(endpoint, callback) {
  const xhr = new XMLHttpRequest();
  xhr.open('GET', `${BASE_URL}${endpoint}`);
  xhr.responseType = 'json';

  xhr.onload = () => {
    if (xhr.status >= 200 && xhr.status < 300) {
      callback(null, xhr.response);
    } else {
      callback(new Error(`HTTP ${xhr.status} for ${endpoint}`), null);
    }
  };

  xhr.onerror = () => callback(new Error(`Network error for ${endpoint}`), null);
  xhr.send();
}

// --- Чистые функции трансформации ---
function sortPostsByTitleLengthDesc(posts) {
  return [...posts].sort((a, b) => b.title.length - a.title.length);
}

function sortCommentsByAuthorName(comments) {
  return [...comments].sort((a, b) => a.name.localeCompare(b.name));
}

// --- Функции-сценарии ---
function getSortedPostsCallback(onResult) {
  fetchWithCallback('/posts', (err, posts) => {
    if (err) return onResult(err, null);
    onResult(null, sortPostsByTitleLengthDesc(posts));
  });
}

function getSortedCommentsCallback(onResult) {
  fetchWithCallback('/comments', (err, comments) => {
    if (err) return onResult(err, null);
    onResult(null, sortCommentsByAuthorName(comments));
  });
}

// Пример вызова
getSortedPostsCallback((err, data) => {
  if (err) return console.error(err);
  console.log('Posts (desc title length):', data.slice(0, 3));
});

getSortedCommentsCallback((err, data) => {
  if (err) return console.error(err);
  console.log('Comments (sorted by name):', data.slice(0, 3));
});