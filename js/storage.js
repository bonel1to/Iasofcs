/**
 * Модуль работы с localStorage
 * Предоставляет CRUD-операции для привычек и настройки темы
 */
const HabitStorage = {
    STORAGE_KEY: 'habitTracker_habits',
    THEME_KEY: 'habitTracker_theme',

    /**
     * Получить все привычки из хранилища
     * @returns {Array} массив объектов привычек
     */
    getAll() {
        const data = localStorage.getItem(this.STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    },

    /**
     * Сохранить массив привычек в хранилище
     * @param {Array} habits - массив привычек
     */
    save(habits) {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(habits));
    },

    /**
     * Добавить новую привычку
     * @param {Object} habit - объект привычки
     * @returns {Array} обновлённый массив привычек
     */
    add(habit) {
        const habits = this.getAll();
        habits.push(habit);
        this.save(habits);
        return habits;
    },

    /**
     * Удалить привычку по ID
     * @param {string} id - идентификатор привычки
     * @returns {Array} обновлённый массив привычек
     */
    remove(id) {
        let habits = this.getAll();
        habits = habits.filter(h => h.id !== id);
        this.save(habits);
        return habits;
    },

    /**
     * Переключить отметку дня для привычки
     * @param {string} id - идентификатор привычки
     * @param {number} dayIndex - индекс дня (0-6)
     * @returns {Array} обновлённый массив привычек
     */
    toggleDay(id, dayIndex) {
        const habits = this.getAll();
        const habit = habits.find(h => h.id === id);
        if (habit) {
            habit.days[dayIndex] = !habit.days[dayIndex];
            this.save(habits);
        }
        return habits;
    },

    /**
     * Получить текущую тему
     * @returns {string} 'dark' или 'light'
     */
    getTheme() {
        return localStorage.getItem(this.THEME_KEY) || 'dark';
    },

    /**
     * Установить тему
     * @param {string} theme - 'dark' или 'light'
     */
    setTheme(theme) {
        localStorage.setItem(this.THEME_KEY, theme);
    }
};
