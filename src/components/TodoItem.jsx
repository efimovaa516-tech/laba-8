// Одна строка списка задач: чекбокс, текст (или поле редактирования) и кнопка удаления.
// Все изменения данных идут через функции из родителя (App), здесь хранится только
// состояние самого редактирования.

import { useState, useRef } from 'react';

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  // Режим редактирования: true — показываем поле ввода, false — обычный текст
  const [isEditing, setIsEditing] = useState(false);

  // Черновик текста во время редактирования. Не трогаем todo.text, пока не нажали Enter или ушли из поля
  const [draft, setDraft] = useState(todo.text);

  // Ref хранит тот же признак редактирования, но меняется сразу, без ожидания перерисовки.
  // Нужен, чтобы не сохранить задачу дважды: по Enter и затем по потере фокуса (onBlur)
  const editingRef = useRef(false);

  // Запуск редактирования по двойному клику на тексте
  const startEditing = () => {
    setDraft(todo.text);           // копируем актуальный текст задачи в черновик
    editingRef.current = true;     // отмечаем, что редактирование идёт
    setIsEditing(true);            // показываем поле ввода
  };

  // Завершение редактирования. save = true — сохранить черновик, false — отменить
  const finishEditing = (save) => {
    if (!editingRef.current) return;  // если редактирование уже завершено, выходим (защита от двойного вызова)
    editingRef.current = false;       // сбрасываем признак
    if (save) onEdit(todo.id, draft); // передаём в App id и новый текст
    setIsEditing(false);              // возвращаемся к обычному отображению
  };

  // Обработка клавиш в поле редактирования
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') finishEditing(true);    // Enter — сохранить
    if (e.key === 'Escape') finishEditing(false);  // Escape — отменить и вернуть прежний текст
  };

  return (
    // Класс done добавляет зачёркивание через CSS, если задача выполнена
    <li className={todo.completed ? 'done' : ''}>
      {/* Чекбокс отражает состояние задачи из App. Клик отправляет id наверх */}
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />

      {isEditing ? (
        // Режим редактирования: поле ввода с автофокусом
        <input
          type="text"
          className="edit-input"
          autoFocus                          // сразу ставим курсор в поле
          value={draft}
          onChange={(e) => setDraft(e.target.value)}  // обновляем черновик на каждый символ
          onBlur={() => finishEditing(true)}          // ушли из поля — сохраняем
          onKeyDown={handleKeyDown}                   // Enter и Escape
        />
      ) : (
        // Обычный режим: текст задачи. Двойной клик включает редактирование
        <span onDoubleClick={startEditing}>{todo.text}</span>
      )}

      {/* Кнопка удаления. Передаём id задачи, а удаляет её App */}
      <button type="button" className="delete" onClick={() => onDelete(todo.id)}>
        Удалить
      </button>
    </li>
  );
}
