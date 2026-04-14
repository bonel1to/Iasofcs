/**
 * Основная логика приложения Habit Tracker
 * Инициализация, обработка событий, управление состоянием
 */
document.addEventListener('DOMContentLoaded', () => {
    // Инициализация темы
    UI.initTheme();

    // Загрузка привычек из хранилища
    let habits = HabitStorage.getAll();
    let currentFilter = 'all';

    /**
     * Отрисовать привычки с учётом текущего фильтра и обновить статистику
     */
    function render() {
        const filtered = currentFilter === 'all'
            ? habits
            : habits.filter(h => h.category === currentFilter);
        UI.renderHabits(filtered);
        UI.updateStats(habits);
    }

    render();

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
        render();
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
            render();
        }

        // Удаление привычки
        if (e.target.classList.contains('btn-delete')) {
            const id = e.target.dataset.id;
            habits = HabitStorage.remove(id);
            render();
        }
    });

    // --- Фильтрация по категориям ---
    document.getElementById('filterSection').addEventListener('click', (e) => {
        if (e.target.classList.contains('filter-btn')) {
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
            currentFilter = e.target.dataset.filter;
            render();
        }
    });

    // --- Переключение темы ---
    document.getElementById('themeToggle').addEventListener('click', () => {
        UI.toggleTheme();
    });
});
