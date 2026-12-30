// Корневой компонент: здесь хранится общий список задач (подъём состояния)
import { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm.jsx';
import TodoFilters from './components/TodoFilters.jsx';
import TodoList from './components/TodoList.jsx';
import { loadTodos, saveTodos } from './utils/storage.js';

export default function App() {
  // Загрузка при первом рендере. useState(loadTodos) передаёт функцию,
  // поэтому она выполняется один раз. Без скобок, иначе будет вызов при каждом рендере
  const [initial] = useState(loadTodos);
  const [todos, setTodos] = useState(initial.todos);
  const [loadError] = useState(initial.error);

  // Ошибка последнего сохранения: null означает, что запись прошла успешно
  const [saveError, setSaveError] = useState(null);

  // Текущий режим фильтрации: 'all' | 'active' | 'completed'
  const [filter, setFilter] = useState('all');

  // При каждом изменении списка сохраняем его и записываем результат в saveError
  useEffect(() => {
    setSaveError(saveTodos(todos));
  }, [todos]);
  
  const toggleTodo = (id) =>
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );

  // Удаление задачи по id: оставляем все, кроме нужной
  const deleteTodo = (id) => setTodos((prev) => prev.filter((t) => t.id !== id));

  // Объект, который получат все потребители контекста
  const value = { todos, addTodo, toggleTodo, deleteTodo };

  // Раздаём value всем вложенным компонентам
  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}

// Хук для компонентов: достаёт значение контекста и проверяет, что провайдер есть выше по дереву
export function useTodos() {
  const ctx = useContext(TodoContext);  // получаем value из ближайшего TodoProvider
  if (!ctx) throw new Error('useTodos нужно вызывать внутри <TodoProvider>');  // провайдера нет — понятная ошибка
  return ctx;                           // отдаём компоненту todos и функции
}
