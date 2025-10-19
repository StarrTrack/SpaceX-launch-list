import '@testing-library/jest-dom'; // Импортируем расширения jest-dom для дополнительных матчеров

// Мокаем window.matchMedia который используется Mantine
Object.defineProperty(window, 'matchMedia', {
  writable: true, // Сделаем свойство перезаписываемым
  value: vi.fn().mockImplementation((query) => ({
    // Используем vi.fn() для создания mock функции
    matches: false, // По умолчанию не совпадает
    media: query, // Сохраняем медиа-запрос
    onchange: null, // Колбэк при изменении
    addListener: vi.fn(), // Мок функции addListener (устаревшее)
    removeListener: vi.fn(), // Мок функции removeListener (устаревшее)
    addEventListener: vi.fn(), // Мок функции addEventListener
    removeEventListener: vi.fn(), // Мок функции removeEventListener
    dispatchEvent: vi.fn(), // Мок функции dispatchEvent
  })),
});
