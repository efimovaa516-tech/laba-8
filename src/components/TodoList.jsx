// Список задач. Отвечает только за вывод: сам список и сообщение, если задач нет.
// Логику изменения данных не содержит, все обработчики приходят из App через props.

import TodoItem from './TodoItem.jsx';  // компонент одной строки списка

export default function TodoList({ todos, onToggle, onDelete, onEdit }) {
  // Если массив задач пуст, показываем текстовую заглушку и не рисуем пустой <ul>
  if (todos.length === 0) {
    return <p className="empty">Задач пока нет</p>;
  }

  return (
    <ul className="todo-list">
      {/* Превращаем массив задач в массив элементов TodoItem */}
      {todos.map((t) => (
        <TodoItem
          key={t.id}           // уникальный идентификатор задачи. React по нему отличает строки друг от друга
                               // при добавлении, удалении и перестановке. Индекс массива здесь использовать нельзя
          todo={t}             // данные одной задачи: id, text, completed
          onToggle={onToggle}  // передаём функции дальше без изменений, TodoItem вызовет их сам
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}