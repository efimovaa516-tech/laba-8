// Корневой компонент приложения. Здесь хранится весь список задач и состояние фильтра.
// Дочерние компоненты только отображают данные и вызывают функции, которые описаны здесь.

import { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm.jsx';
import TodoFilters from './components/TodoFilters.jsx';
import TodoList from './components/TodoList.jsx';

// Ключ, под которым список хранится в localStorage. Вынесен в константу, чтобы не опечататься
const STORAGE_KEY = 'todos';

export default function App() {
  // Основной список задач. Функция-инициализатор читает localStorage один раз при первом рендере
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);  // строка JSON или null
      return saved ? JSON.parse(saved) : [];            // при наличии данных превращаем строку в массив
    } catch {
      return [];  // битый JSON или недоступное хранилище: стартуем с пустого списка
    }
  });

  // Текущий режим фильтрации: 'all' | 'active' | 'completed'
  const [filter, setFilter] = useState('all');

  // Сохраняем список в localStorage при каждом изменении todos
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  // Добавление задачи: новый объект с уникальным id (по времени) и completed = false
  const addTodo = (text) => {
    setTodos((prev) => [...prev, { id: Date.now(), text, completed: false }]);
  };

  // Переключение статуса выполнено / не выполнено. Остальные задачи не меняем
  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  // Удаление одной задачи по id
  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  // Редактирование текста задачи
  const editTodo = (id, newText) => {
    const trimmed = newText.trim();  // убираем пробелы по краям
    if (!trimmed) {                  // если после редактирования текст пустой, считаем это удалением
      deleteTodo(id);
      return;                        // дальше не идём, иначе запишем пустую задачу
    }
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text: trimmed } : t))
    );
  };

  // Удаление всех выполненных задач. Невыполненные оставляем
    // Очистка по выбранной области (доп. задание 3):
  // 'completed' — удалить выполненные, оставив невыполненные
  // 'active'    — удалить невыполненные, оставив выполненные
  // 'all'       — удалить всё
  const clearTodos = (scope) => {
    setTodos((prev) => {
      if (scope === 'completed') return prev.filter((t) => !t.completed);
      if (scope === 'active') return prev.filter((t) => t.completed);
      return []; // scope === 'all'
    });
  };

  // Счётчики для строки «Осталось» и для подписей в выпадающем списке очистки
  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.length - activeCount;
  const totalCount = todos.length;
  // Список, который видит пользователь, с учётом выбранного фильтра.
  // Сам массив todos не меняется, фильтруется только копия для вывода
  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;     // показываем только невыполненные
    if (filter === 'completed') return todo.completed;   // показываем только выполненные
    return true;                                         // режим 'all': показываем всё
  });

  return (
    <div className="app">
      <h1>Список задач</h1>

      {/* Форма добавления. Передаём функцию, которая создаёт задачу */}
      <TodoForm onAdd={addTodo} />

      {/* Панель фильтров. setFilter передаём напрямую: он принимает новое значение режима */}
        <TodoFilters
        filter={filter}
        onChangeFilter={setFilter}
        activeCount={activeCount}
        completedCount={completedCount}
        totalCount={totalCount}
        onClear={clearTodos}
      />

      {/* Список выводим из отфильтрованного массива, а не из полного */}
      <TodoList
        todos={filteredTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
      />
    </div>
  );
}