// Проверяем URL на наличие reset
if (window.location.search.includes('reset=true')) {
    localStorage.clear();
    alert("Прогресс сброшен!");
    // Убираем параметр из URL
    window.history.replaceState({}, document.title, window.location.pathname);
}

document.addEventListener('DOMContentLoaded', function() {
    const nicknameSelect = document.getElementById('nickname-select');
    const startButton = document.getElementById('start-quest-button');
    const errorMessage = document.getElementById('error-message');

    startButton.addEventListener('click', function() {
        const selectedNickname = nicknameSelect.value;
        
        if (selectedNickname) {
            localStorage.setItem('userNickname', selectedNickname);
            window.location.href = 'quest.html';
        } else {
            errorMessage.textContent = 'Пожалуйста, выберите ваш ник из списка';
            errorMessage.classList.remove('hidden');
            nicknameSelect.focus();
        }
    });

    nicknameSelect.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            startButton.click();
        }
    });
});