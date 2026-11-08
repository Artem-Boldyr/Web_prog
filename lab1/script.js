// Перемикання сторінок без перезавантаження (Single Page Navigation)
function switchPage(pageId) {
    // Ховаємо всі розділи сторінок
    const pages = document.querySelectorAll('.page-content');
    pages.forEach(page => page.classList.remove('active'));

    // Знімаємо активний клас з усіх кнопок навігації
    const buttons = document.querySelectorAll('.nav-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    // Активуємо потрібну сторінку та кнопку
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }

    const targetBtn = document.querySelector(`.nav-btn[data-page="${pageId}"]`);
    if (targetBtn) {
        targetBtn.classList.add('active');
    }

    // Прокрутка до початку сторінки
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Додаємо обробники подій на кнопки навігації
document.addEventListener('DOMContentLoaded', () => {
    const navButtons = document.querySelectorAll('.nav-btn');

    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            const pageId = button.getAttribute('data-page');
            switchPage(pageId);
        });
    });

    // Обробка відправки форми
    const form = document.getElementById('cityForm');
    const formStatus = document.getElementById('formStatus');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const cityName = document.getElementById('city_name').value;
            formStatus.textContent = `Дякуємо! Вашу пропозицію щодо міста "${cityName}" успішно відправлено.`;
            
            form.reset();
        });
    }
});