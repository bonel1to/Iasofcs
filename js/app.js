/**
 * Основная логика приложения Habit Tracker
 * Инициализация, обработка событий, управление состоянием
 */
document.addEventListener('DOMContentLoaded', () => {
    // Инициализация темы
    UI.initTheme();

    // Загрузка привычек из хранилища
    let habits = HabitStorage.getAll();
    UI.renderHabits(habits);

    // --- Добавление новой привычки ---
    const form = document.getElementById('habitForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameInput = document.getElementById('habitName');
        const categorySelect = document.getElementById('habitCategory');
        const name = nameInput.value.trim();
        const category = categorySelect.value;

        if (!name) return;

        const habit = {
            id: Date.now().toString(),
            name,
            category,
            days: [false, false, false, false, false, false, false],
            createdAt: new Date().toISOString()
        };

        habits = HabitStorage.add(habit);
        UI.renderHabits(habits);
        form.reset();
        nameInput.focus();
    });

    // --- Обработка кликов в списке привычек ---
    document.getElementById('habitsList').addEventListener('click', (e) => {
        // Переключение дня
        if (e.target.type === 'checkbox') {
            const id = e.target.dataset.id;
            const day = parseInt(e.target.dataset.day);
            habits = HabitStorage.toggleDay(id, day);
            UI.renderHabits(habits);
        }

        // Удаление привычки
        if (e.target.classList.contains('btn-delete')) {
            const id = e.target.dataset.id;
            habits = HabitStorage.remove(id);
            UI.renderHabits(habits);
        }
    });

    // --- Переключение темы ---
    document.getElementById('themeToggle').addEventListener('click', () => {
        UI.toggleTheme();
    });
});
