async function fetchJsonAsync(endpoint) {
  const response = await fetch(`${BASE_URL}${endpoint}`);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} for ${endpoint}`);
  }
  return response.json();
}

async function getSortedPostsAsync() {
  const posts = await fetchJsonAsync('/posts');
  return sortPostsByTitleLengthDesc(posts);
}

async function getSortedCommentsAsync() {
  const comments = await fetchJsonAsync('/comments');
  return sortCommentsByAuthorName(comments);
}

async function getFilteredUsersAsync() {
  const users = await fetchJsonAsync('/users');
  return pickUserFields(users);
}

async function getIncompleteTodosAsync() {
  const todos = await fetchJsonAsync('/todos');
  return filterIncompleteTodos(todos);
}

// Запуск всех операций с обработкой ошибок
async function runAllAsyncTasks() {
  try {
    const [posts, comments, users, todos] = await Promise.all([
      getSortedPostsAsync(),
      getSortedCommentsAsync(),
      getFilteredUsersAsync(),
      getIncompleteTodosAsync(),
    ]);

    console.log('Async posts top 1:', posts[0]);
    console.log('Async comments top 1:', comments[0]);
    console.log('Async users:', users);
    console.log('Async incomplete todos:', todos.slice(0, 3));
  } catch (err) {
    console.error('Ошибка выполнения:', err);
  }
}

runAllAsyncTasks();