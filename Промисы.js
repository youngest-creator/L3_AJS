// --- Получение JSON через Promise ---
function fetchJsonPromise(endpoint) {
  return fetch(`${BASE_URL}${endpoint}`).then((response) => {
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} for ${endpoint}`);
    }
    return response.json();
  });
}

// --- Чистые функции трансформации ---
function pickUserFields(users) {
  return users.map(({ id, name, username, email, phone }) => ({
    id,
    name,
    username,
    email,
    phone,
  }));
}

function filterIncompleteTodos(todos) {
  return todos.filter((todo) => !todo.completed);
}

// --- Функции-сценарии ---
function getFilteredUsersPromise() {
  return fetchJsonPromise('/users').then(pickUserFields);
}

function getIncompleteTodosPromise() {
  return fetchJsonPromise('/todos').then(filterIncompleteTodos);
}

// Пример вызова
getFilteredUsersPromise()
  .then((users) => console.log('Users:', users))
  .catch(console.error);

getIncompleteTodosPromise()
  .then((todos) => console.log('Incomplete todos count:', todos.length))
  .catch(console.error);