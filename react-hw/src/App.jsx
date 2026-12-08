/*
Отримання та відображення завдання з API:
Редагувати App компонент, 
який виконує запит до API https://jsonplaceholder.typicode.com/todos/1
і відображає дані завдання.

Вимоги:
- Використати useEffect для виконання запиту при першому рендері компонента.
- Створити три стани за допомогою useState:
    - task — для збереження отриманого завдання;
    - error — для обробки помилок при запиті;
    - loading — для індикації завантаження даних.
- Відобразити:
    - повідомлення про завантаження, коли loading === true;
    - повідомлення про помилку, якщо error не порожній;
    - інформацію про завдання, коли task успішно отриманий.
- Використати fetch для запиту до API.
*/

import React from 'react'
import './App.css'

function App() {
  const [task, setTask] = React.useState(null);
  const [error, setError] = React.useState('');
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchTask = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await fetch('https://jsonplaceholder.typicode.com/todos/1');

        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();
        setTask(data);
      } catch (err) {
        setError(err.message || 'Failed to load task');
        setTask(null);
      } finally {
        setLoading(false);
      }
    };

    fetchTask();
  }, []);

  return (
    <div className='container'>
      <h1>React Homework</h1>
      {loading && <p>Loading...</p>}
      {!loading && error && <p>Error: {error}</p>}
      {!loading && !error && task && (
        <div>
          <p>ID: {task.id}</p>
          <p>User ID: {task.userId}</p>
          <p>Title: {task.title}</p>
          <p>Completed: {String(task.completed)}</p>
        </div>
      )}
    </div>
  )
}

export default App;
