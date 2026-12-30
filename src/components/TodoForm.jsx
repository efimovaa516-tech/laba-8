// Форма добавления новой задачи. Текст введённой задачи хранится внутри самой формы,
// а в родителя (App) передаётся только готовая строка через onAdd.

import { useState } from 'react';

export default function TodoForm({ onAdd }) { // onAdd — функция из App, которая создаёт задачу
  // Текущий текст из поля ввода. Пустая строка — начальное значение
  const [text, setText] = useState('');

  // Обработчик отправки формы (нажатие Enter или кнопки «Добавить»)
  const handleSubmit = (e) => {
    e.preventDefault();          // отменяем перезагрузку страницы, которую браузер делает по умолчанию при submit
    if (!text.trim()) return;    // пустую или состоящую из пробелов строку не добавляем
    onAdd(text.trim());          // передаём в App текст без пробелов по краям
    setText('');                 // очищаем поле после добавления
  };

  return (
    // onSubmit срабатывает и на Enter в поле ввода, и на кнопку type="submit"
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Что нужно сделать?"   // подсказка в пустом поле
        value={text}                       // поле показывает значение из state
        onChange={(e) => setText(e.target.value)}  // при каждом вводе символа обновляем state
      />
      {/* type="submit" — кнопка запускает onSubmit формы */}
      <button type="submit">Добавить</button>
    </form>
  );
}
