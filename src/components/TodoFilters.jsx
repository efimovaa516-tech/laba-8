// Панель фильтров, счётчик активных задач и очистка через выпадающее меню
import { useState, useEffect, useRef } from 'react';

// Режимы фильтрации вынесены в константу, чтобы не дублировать разметку кнопок
const FILTERS = [
  { value: 'all', label: 'Все' },
  { value: 'active', label: 'Активные' },
  { value: 'completed', label: 'Выполненные' },
];

// Варианты очистки: подписи для пунктов выпадающего меню
const CLEAR_OPTIONS = [
  { value: 'completed', label: 'Выполненные' },
  { value: 'active', label: 'Активные' },
  { value: 'all', label: 'Все' },
];

export default function TodoFilters({
  filter,
  onChangeFilter,
  activeCount,
  completedCount,
  totalCount,
  onClear,
}) {
  // Открыто ли выпадающее меню очистки
  const [menuOpen, setMenuOpen] = useState(false);
  // Ссылка на блок очистки: нужна, чтобы понять, был ли клик внутри меню
  const clearRef = useRef(null);

  // Сколько задач попадёт под очистку для каждого пункта меню
  const counts = {
    completed: completedCount,
    active: activeCount,
    all: totalCount,
  };

  // Закрываем меню по клику вне блока и по клавише Escape
  useEffect(() => {
    if (!menuOpen) return;

    const handlePointerDown = (e) => {
      if (clearRef.current && !clearRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  // Если задач не осталось, блок очистки исчезает — меню тоже нужно закрыть
  useEffect(() => {
    if (totalCount === 0) setMenuOpen(false);
  }, [totalCount]);

  // Выбор пункта меню: сначала закрываем меню, затем очищаем
  const handleChoose = (scope) => {
    setMenuOpen(false);
    // Удаление всего необратимо, поэтому спрашиваем подтверждение
    if (scope === 'all' && !window.confirm('Удалить все задачи?')) return;
    onClear(scope);
  };

  return (
    <div className="todo-filters">
      <div className="filter-buttons">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            type="button"
            // Активная кнопка получает класс active для визуального выделения
            className={filter === f.value ? 'active' : ''}
            onClick={() => onChangeFilter(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <span className="counter">Осталось: {activeCount}</span>

      {/* Блок очистки показываем только если задачи вообще есть */}
      {totalCount > 0 && (
        <div className="clear-box" ref={clearRef}>
          {/* Кнопка открывает и закрывает меню выбора */}
          <button
            type="button"
            className="clear"
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            Очистить ▾
          </button>

          {menuOpen && (
            <ul className="clear-menu" role="menu">
              {CLEAR_OPTIONS.map((o) => (
                <li key={o.value} role="none">
                  {/* Пункт неактивен, если под него не попадает ни одна задача */}
                  <button
                    type="button"
                    role="menuitem"
                    disabled={counts[o.value] === 0}
                    onClick={() => handleChoose(o.value)}
                  >
                    {o.label} ({counts[o.value]})
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}