/**
 * Модуль отрисовки пользовательского интерфейса
 * Отвечает за рендеринг привычек и управление темой
 */
const UI = {
    dayNames: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],

    categoryLabels: {
        health: '🏥 Здоровье',
        study: '📚 Учёба',
        sport: '🏋️ Спорт',
        other: '📌 Другое'
    },

    /**
     * Получить индекс текущего дня недели (0=Пн, 6=Вс)
     */
    getCurrentDayIndex() {
        const day = new Date().getDay();
        return day === 0 ? 6 : day - 1;
    },

    /**
     * Отрисовать список привычек
     * @param {Array} habits - массив привычек для отображения
     */
    renderHabits(habits) {
        const list = document.getElementById('habitsList');
        const emptyState = document.getElementById('emptyState');

        if (habits.length === 0) {
            list.innerHTML = '';
            list.appendChild(emptyState);
            emptyState.style.display = 'block';
            return;
        }

        emptyState.style.display = 'none';
        list.innerHTML = '';

        habits.forEach(habit => {
            const card = this.createHabitCard(habit);
            list.appendChild(card);
        });
    },

    /**
     * Создать карточку привычки
     * @param {Object} habit - объект привычки
     * @returns {HTMLElement} DOM-элемент карточки
     */
    createHabitCard(habit) {
        const card = document.createElement('div');
        card.className = 'habit-card';
        card.dataset.category = habit.category;

        const completedDays = habit.days.filter(Boolean).length;
        const progress = Math.round((completedDays / 7) * 100);

        card.innerHTML = `
            <div class="habit-header">
                <div class="habit-info">
                    <h3 class="habit-title">${this.escapeHtml(habit.name)}</h3>
                    <span class="habit-category category-${habit.category}">
                        ${this.categoryLabels[habit.category]}
                    </span>
                </div>
                <button class="btn-delete" data-id="${habit.id}" title="Удалить привычку">✕</button>
            </div>
            <div class="habit-days">
                ${this.dayNames.map((day, i) => `
                    <label class="day-checkbox ${habit.days[i] ? 'checked' : ''} ${i === this.getCurrentDayIndex() ? 'today' : ''}">
                        <input type="checkbox" ${habit.days[i] ? 'checked' : ''} 
                               data-id="${habit.id}" data-day="${i}">
                        <span class="day-name">${day}</span>
                        <span class="day-check">${habit.days[i] ? '✓' : ''}</span>
                    </label>
                `).join('')}
            </div>
            <div class="habit-progress">
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${progress}%"></div>
                </div>
                <span class="progress-text">${progress}%</span>
            </div>
        `;

        return card;
    },

    /**
     * Экранирование HTML для защиты от XSS
     * @param {string} text - исходный текст
     * @returns {string} экранированный текст
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    },

    /**
     * Обновить блок статистики
     * @param {Array} habits - массив всех привычек
     */
    updateStats(habits) {
        const todayIndex = this.getCurrentDayIndex();
        const total = habits.length;
        const completedToday = habits.filter(h => h.days[todayIndex]).length;
        
        let totalChecks = 0;
        let totalPossible = habits.length * 7;
        habits.forEach(h => {
            totalChecks += h.days.filter(Boolean).length;
        });
        const weeklyPercent = totalPossible > 0 
            ? Math.round((totalChecks / totalPossible) * 100) 
            : 0;

        document.getElementById('totalHabits').textContent = total;
        document.getElementById('completedToday').textContent = completedToday;
        document.getElementById('weeklyProgress').textContent = weeklyPercent + '%';
    },

    /**
     * Инициализировать тему при загрузке
     */
    initTheme() {
        const theme = HabitStorage.getTheme();
        document.body.setAttribute('data-theme', theme);
        this.updateThemeIcon(theme);
    },

    /**
     * Переключить тему
     */
    toggleTheme() {
        const current = HabitStorage.getTheme();
        const next = current === 'dark' ? 'light' : 'dark';
        HabitStorage.setTheme(next);
        document.body.setAttribute('data-theme', next);
        this.updateThemeIcon(next);
    },

    /**
     * Обновить иконку темы
     * @param {string} theme - текущая тема
     */
    updateThemeIcon(theme) {
        const icon = document.querySelector('.theme-icon');
        icon.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
};
