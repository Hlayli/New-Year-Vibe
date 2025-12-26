// Получаем сохраненный ник
const userNickname = localStorage.getItem('userNickname') || 'Гость';

// Показываем ник серым шрифтом сверху
const nicknameDisplay = document.getElementById('nickname-display');
nicknameDisplay.textContent = `Игрок: ${userNickname}`;

// 7 ОБЩИХ вопросов для всех
const commonTasks = [
    {
    type: "info",
    content: "Начнем с простеньких вопросов, ну или не очень, просто чтобы проверить работу викторины",
    buttonText: "Продолжить"
    },
    {
        type: "text",
        content: "Сколько нужно добыть алмазов, чтобы скрафтить полный комплект алмазной брони и алмазный меч?",
        answer: "26"
    },
    {
        type: "text",
        content: "Сколько в 5 гта главных героев",
        answer: "3"
    },
    {
        type: "text",
        content: "Самый дорогой предмет для сдачи в Летал Компани?",
        answer: "золотой слиток"
    },
    {
        type: "text",
        content: "Сколько разных локаций в пик на данный момент",
        answer: "8"
    },
    {
        type: "text",
        content: "Сколько стоит скар в кс",
        answer: "5000"
    },
    {
    type: "info",
    content: "С этого момента свой экран нельзя показывать другим (похорошему) чтобы было чутка сложнее проходить",
    buttonText: "Продолжить"
    },

];

// УНИКАЛЬНЫЕ задания для каждого игрока (разные подсказки/фото, но ОДИН ответ)
const uniqueTasks = {
    "ZLOY": [
    {
    type: "info",
    content: "Первым заданием будут ассоциации, у тебя будет картинка которая как то будет осылать на загаданное слово",
    buttonText: "Продолжить"
    },
    {
        type: "image",
        content: "Ассоциации/Подарок/Бумага.png",
        answer: "подарок"
    },
    {
        type: "image",
        content: "Ассоциации/Феерверк/Звезды.png",
        answer: "фейерверк"
    },
    {
        type: "colorNumber",  // Новый тип
        number: "8",          // Цифра
        color: "#0ea5ebff",   // Цвет
        content: " ",
        buttonText: "Что это?"      // Текст на кнопке
    },
    {
    type: "info",
    content: "Просто ветер, не обращай внимание, продолжим",
    buttonText: "Продолжить"
    },
    {
        type: "image",
        content: "Ассоциации/Снежинка/Маленькое.png",
        answer: "снежинка"
    },
    {
    type: "info",
    content: "Молодцы, теперь поиграем в шпиона, у одного из вас будет отличаться картинка и нужно понять у кого",
    buttonText: "Продолжить"
    },
    {
            type: "spy",
            id: "spy_game_1",
            image: "Шпион/1/Обычка.png",
            spyImage: "Шпион/1/Шпион.png",
            spyPlayer: "nmk", // Кто шпион (одинаково для всех!)
            content: " ",
            buttonText: "Выбрать"
        },
        {
            type: "spy",
            id: "spy_game_2",
            image: "Шпион/2/Обычка.png",
            spyImage: "Шпион/2/Шпион.png",
            spyPlayer: "Bodya", // Кто шпион (одинаково для всех!)
            content: " ",
            buttonText: "Выбрать"
        },
        {
            type: "spy",
            id: "spy_game_3",
            image: "Шпион/3/Обычка.png",
            spyImage: "Шпион/3/Шпион.png",
            spyPlayer: "DFGXM", // Кто шпион (одинаково для всех!)
            content: " ",
            buttonText: "Выбрать"
        },
        {
    type: "info",
    content: "Хорошо, остался последний рывок к завершению викторины, тут будут задания требующие совместной работы и просьба не смотреть в телефоны друг друга",
    buttonText: "Продолжить"
    },
    {
        type: "image",
        content: "Запись/Подсказка 1.png",
        answer: "друзья"
    },
    {
        type: "image",
        content: "Лабиринт/Часть 5.jpg",
        answer: "обещание"
    },
     {
        type: "text",
        content: "Вы же запомнили откуда дул ветер?(🟪×🟦−🟨−🟥−🟩)^🟩+🟧",
        answer: "2026"
    },
     ],
    "F1ng3R": [
        {
    type: "info",
    content: "Первым заданием будут ассоциации, у тебя будет картинка которая как то будет осылать на загаданное слово",
    buttonText: "Продолжить"
    },
    {
        type: "image",
        content: "Ассоциации/Подарок/Деньги.png",
        answer: "подарок"
    },
    {
        type: "image",
        content: "Ассоциации/Феерверк/Искра.jpg",
        answer: "фейерверк"
    },
    {
        type: "colorNumber",  // Новый тип
        number: "4",          // Цифра
        color: "#eb0e0eff",   // Цвет
        content: " ",
        buttonText: "Что это?"      // Текст на кнопке
    },
    {
    type: "info",
    content: "Просто ветер, не обращай внимание, продолжим",
    buttonText: "Продолжить"
    },
    {
        type: "image",
        content: "Ассоциации/Снежинка/Вода.png",
        answer: "снежинка"
    },
    {
    type: "info",
    content: "Молодцы, теперь поиграем в шпиона, у одного из вас будет отличаться картинка и нужно понять у кого",
    buttonText: "Продолжить"
    },
   {
            type: "spy",
            id: "spy_game_1",
            image: "Шпион/1/Обычка.png",
            spyImage: "Шпион/1/Шпион.png",
            spyPlayer: "nmk", // Кто шпион (одинаково для всех!)
            content: " ",
            buttonText: "Выбрать"
        },
        {
            type: "spy",
            id: "spy_game_2",
            image: "Шпион/2/Обычка.png",
            spyImage: "Шпион/2/Шпион.png",
            spyPlayer: "Bodya", // Кто шпион (одинаково для всех!)
            content: " ",
            buttonText: "Выбрать"
        },
        {
            type: "spy",
            id: "spy_game_3",
            image: "Шпион/3/Обычка.png",
            spyImage: "Шпион/3/Шпион.png",
            spyPlayer: "DFGXM", // Кто шпион (одинаково для всех!)
            content: " ",
            buttonText: "Выбрать"
        },
        {
    type: "info",
    content: "Хорошо, остался последний рывок к завершению викторины, тут будут задания требующие совместной работы и просьба не смотреть в телефоны друг друга",
    buttonText: "Продолжить"
    },
    {
        type: "image",
        content: "Запись/Часть 1.png",
        answer: "друзья"
    },
        {
        type: "image", 
        content: "Лабиринт/Часть 1.jpg",
        answer: "обещание"
    },
    {
        type: "text",
        content: "Вы же запомнили откуда дул ветер?(🟪×🟦−🟨−🟥−🟩)^🟩+🟧",
        answer: "2026"
    },
    ],
    "nmk": [
        {
    type: "info",
    content: "Первым заданием будут ассоциации, у тебя будет картинка которая как то будет осылать на загаданное слово",
    buttonText: "Продолжить"
    },
    {
        type: "image",
        content: "Ассоциации/Подарок/Лента.png",
        answer: "подарок"
    },
    {
        type: "image",
        content: "Ассоциации/Феерверк/Камера.png",
        answer: "фейерверк"
    },
    {
        type: "colorNumber",  // Новый тип
        number: "2",          // Цифра
        color: "#0eeb50ff",   // Цвет
        content: " ",
        buttonText: "Что это?"      // Текст на кнопке
    },
    {
    type: "info",
    content: "Просто ветер, не обращай внимание, продолжим",
    buttonText: "Продолжить"
    },
    {
        type: "image",
        content: "Ассоциации/Снежинка/хрупко.png",
        answer: "снежинка"
    },
    {
    type: "info",
    content: "Молодцы, теперь поиграем в шпиона, у одного из вас будет отличаться картинка и нужно понять у кого",
    buttonText: "Продолжить"
    },
   {
            type: "spy",
            id: "spy_game_1",
            image: "Шпион/1/Обычка.png",
            spyImage: "Шпион/1/Шпион.png",
            spyPlayer: "nmk", // Кто шпион (одинаково для всех!)
            content: " ",
            buttonText: "Выбрать"
        },
        {
            type: "spy",
            id: "spy_game_2",
            image: "Шпион/2/Обычка.png",
            spyImage: "Шпион/2/Шпион.png",
            spyPlayer: "Bodya", // Кто шпион (одинаково для всех!)
            content: " ",
            buttonText: "Выбрать"
        },
        {
            type: "spy",
            id: "spy_game_3",
            image: "Шпион/3/Обычка.png",
            spyImage: "Шпион/3/Шпион.png",
            spyPlayer: "DFGXM", // Кто шпион (одинаково для всех!)
            content: " ",
            buttonText: "Выбрать"
        },
        {
    type: "info",
    content: "Хорошо, остался последний рывок к завершению викторины, тут будут задания требующие совместной работы и просьба не смотреть в телефоны друг друга",
    buttonText: "Продолжить"
    },
    {
        type: "image",
        content: "Запись/Подсказка 2.png",
        answer: "друзья"
    },
    {
        type: "image",
        content: "Лабиринт/Часть 3.jpg",
        answer: "обещание"
    },
    {
        type: "text",
        content: "Вы же запомнили откуда дул ветер?(🟪×🟦−🟨−🟥−🟩)^🟩+🟧",
        answer: "2026"
    },
    ],
    "Speedy": [
        {
    type: "info",
    content: "Первым заданием будут ассоциации, у тебя будет картинка которая как то будет осылать на загаданное слово",
    buttonText: "Продолжить"
    },
    {
        type: "image",
        content: "Ассоциации/Подарок/Рука.png",
        answer: "подарок"
    },
    {
        type: "image",
        content: "Ассоциации/Феерверк/Палитра.png",
        answer: "фейерверк"
    },
    {
        type: "colorNumber",  // Новый тип
        number: "7",          // Цифра
        color: "#a50eebff",   // Цвет
        content: " ",
        buttonText: "Что это?"      // Текст на кнопке
    },
    {
    type: "info",
    content: "Просто ветер, не обращай внимание, продолжим",
    buttonText: "Продолжить"
    },
    {
        type: "image",
        content: "Ассоциации/Снежинка/одинаковость.png",
        answer: "снежинка"
    },
    {
    type: "info",
    content: "Молодцы, теперь поиграем в шпиона, у одного из вас будет отличаться картинка и нужно понять у кого",
    buttonText: "Продолжить"
    },
    {
            type: "spy",
            id: "spy_game_1",
            image: "Шпион/1/Обычка.png",
            spyImage: "Шпион/1/Шпион.png",
            spyPlayer: "nmk", // Кто шпион (одинаково для всех!)
            content: " ",
            buttonText: "Выбрать"
        },
        {
            type: "spy",
            id: "spy_game_2",
            image: "Шпион/2/Обычка.png",
            spyImage: "Шпион/2/Шпион.png",
            spyPlayer: "Bodya", // Кто шпион (одинаково для всех!)
            content: " ",
            buttonText: "Выбрать"
        },
        {
            type: "spy",
            id: "spy_game_3",
            image: "Шпион/3/Обычка.png",
            spyImage: "Шпион/3/Шпион.png",
            spyPlayer: "DFGXM", // Кто шпион (одинаково для всех!)
            content: " ",
            buttonText: "Выбрать"
        },
        {
    type: "info",
    content: "Хорошо, остался последний рывок к завершению викторины, тут будут задания требующие совместной работы и просьба не смотреть в телефоны друг друга",
    buttonText: "Продолжить"
    },
    {
        type: "image",
        content: "Запись/Подсказка 3.png",
        answer: "друзья"
    },
        {
        type: "image",
        content: "Лабиринт/Часть 2.jpg",
        answer: "обещание"
    },
    {
        type: "text",
        content: "Вы же запомнили откуда дул ветер?(🟪×🟦−🟨−🟥−🟩)^🟩+🟧",
        answer: "2026"
    },
    ],
    "DFGXM": [
        {
    type: "info",
    content: "Первым заданием будут ассоциации, у тебя будет картинка которая как то будет осылать на загаданное слово",
    buttonText: "Продолжить"
    },
    {
        type: "image",
        content: "Ассоциации/Подарок/Лаки блок.png",
        answer: "подарок"
    },
    {
        type: "image",
        content: "Ассоциации/Феерверк/Пробирка.png",
        answer: "фейерверк"
    },
    {
        type: "colorNumber",  // Новый тип
        number: "1",          // Цифра
        color: "#eb8b0eff",   // Цвет
        content: " ",
        buttonText: "Что это?"      // Текст на кнопке
    },
    {
    type: "info",
    content: "Просто ветер, не обращай внимание, продолжим",
    buttonText: "Продолжить"
    },
    {
        type: "image",
        content: "Ассоциации/Снежинка/холодно.png",
        answer: "снежинка"
    },
    {
    type: "info",
    content: "Молодцы, теперь поиграем в шпиона, у одного из вас будет отличаться картинка и нужно понять у кого",
    buttonText: "Продолжить"
    },
   {
            type: "spy",
            id: "spy_game_1",
            image: "Шпион/1/Обычка.png",
            spyImage: "Шпион/1/Шпион.png",
            spyPlayer: "nmk", // Кто шпион (одинаково для всех!)
            content: " ",
            buttonText: "Выбрать"
        },
        {
            type: "spy",
            id: "spy_game_2",
            image: "Шпион/2/Обычка.png",
            spyImage: "Шпион/2/Шпион.png",
            spyPlayer: "Bodya", // Кто шпион (одинаково для всех!)
            content: " ",
            buttonText: "Выбрать"
        },
        {
            type: "spy",
            id: "spy_game_3",
            image: "Шпион/3/Обычка.png",
            spyImage: "Шпион/3/Шпион.png",
            spyPlayer: "DFGXM", // Кто шпион (одинаково для всех!)
            content: " ",
            buttonText: "Выбрать"
        },
        {
    type: "info",
    content: "Хорошо, остался последний рывок к завершению викторины, тут будут задания требующие совместной работы и просьба не смотреть в телефоны друг друга",
    buttonText: "Продолжить"
    },
    {
        type: "image",
        content: "Запись/Часть 2.png",
        answer: "друзья"
    },
        {
        type: "image",
        content: "Лабиринт/Часть 6.jpg",
        answer: "обещание"
    },
    {
        type: "text",
        content: "Вы же запомнили откуда дул ветер?(🟪×🟦−🟨−🟥−🟩)^🟩+🟧",
        answer: "2026"
    },
    ],
    "Bodya": [
        {
    type: "info",
    content: "Первым заданием будут ассоциации, у тебя будет картинка которая как то будет осылать на загаданное слово",
    buttonText: "Продолжить"
    },
    {
        type: "image",
        content: "Ассоциации/Подарок/Ножницы.png",
        answer: "подарок"
    },
    {
        type: "image",
        content: "Ассоциации/Феерверк/Песочные часы.png",
        answer: "фейерверк"
    },
    {
        type: "colorNumber",  // Новый тип
        number: "5",          // Цифра
        color: "#f0ec20ff",   // Цвет
        content: " ",
        buttonText: "Что это?"      // Текст на кнопке
    },
    {
    type: "info",
    content: "Просто ветер, не обращай внимание, продолжим",
    buttonText: "Продолжить"
    },
    {
        type: "image",
        content: "Ассоциации/Снежинка/Бютифулл.png",
        answer: "снежинка"
    },
    {
    type: "info",
    content: "Молодцы, теперь поиграем в шпиона, у одного из вас будет отличаться картинка и нужно понять у кого",
    buttonText: "Продолжить"
    },
   {
            type: "spy",
            id: "spy_game_1",
            image: "Шпион/1/Обычка.png",
            spyImage: "Шпион/1/Шпион.png",
            spyPlayer: "nmk", // Кто шпион (одинаково для всех!)
            content: " ",
            buttonText: "Выбрать"
        },
        {
            type: "spy",
            id: "spy_game_2",
            image: "Шпион/2/Обычка.png",
            spyImage: "Шпион/2/Шпион.png",
            spyPlayer: "Bodya", // Кто шпион (одинаково для всех!)
            content: " ",
            buttonText: "Выбрать"
        },
        {
            type: "spy",
            id: "spy_game_3",
            image: "Шпион/3/Обычка.png",
            spyImage: "Шпион/3/Шпион.png",
            spyPlayer: "DFGXM", // Кто шпион (одинаково для всех!)
            content: " ",
            buttonText: "Выбрать"
        },
        {
    type: "info",
    content: "Хорошо, остался последний рывок к завершению викторины, тут будут задания требующие совместной работы и просьба не смотреть в телефоны друг друга",
    buttonText: "Продолжить"
    },
    {
        type: "image",
        content: "Запись/Часть 3.png",
        answer: "друзья"
    },
        {
        type: "image",
        content: "Лабиринт/Часть 4.jpg",
        answer: "обещание"
    },
    {
        type: "text",
        content: "Вы же запомнили откуда дул ветер?(🟪×🟦−🟨−🟥−🟩)^🟩+🟧",
        answer: "2026"
    },
    ],
};

// Объединяем все задания: сначала 7 общих, потом ВСЕ уникальные для игрока
const allTasks = [...commonTasks];

// Добавляем ВСЕ уникальные задания для текущего игрока
if (uniqueTasks[userNickname]) {
    allTasks.push(...uniqueTasks[userNickname]); // ... spread operator добавляет все элементы массива
}

// Текущий индекс задания
let currentTaskIndex = 0;

// Элементы страницы
const taskWindow = document.getElementById('task-window');
const answerInput = document.getElementById('answer-input');
const submitButton = document.getElementById('submit-button');

function showCurrentTask() {
    const task = allTasks[currentTaskIndex];
    
    taskWindow.innerHTML = '';
    
      // Удаляем старый select если есть
    const oldSelect = document.getElementById('spy-select');
    if (oldSelect) {
        oldSelect.remove();
    }
    
    // Восстанавливаем текстовое поле
    answerInput.style.display = 'block';
    answerInput.placeholder = 'Ваш ответ';
    submitButton.textContent = 'Проверить';

    // Получаем элемент input-section
    const inputSection = document.querySelector('.input-section');
    
    if (task.type === "text") {
        const textElement = document.createElement('p');
        textElement.textContent = task.content;
        textElement.style.padding = '20px';
        textElement.style.fontSize = '18px';
        textElement.style.textAlign = 'center';
        taskWindow.appendChild(textElement);
        
        // ПОКАЗЫВАЕМ поле ввода для текстовых заданий
        inputSection.style.display = 'flex';
        answerInput.style.display = 'block';
        submitButton.textContent = 'Проверить';
        
    } else if (task.type === "image") {
        const imgElement = document.createElement('img');
        imgElement.src = task.content;
        imgElement.alt = "Изображение загадки";
        imgElement.style.maxWidth = '100%';
        imgElement.style.maxHeight = '100%';
        imgElement.style.width = 'auto';
        imgElement.style.height = 'auto';
        imgElement.style.objectFit = 'contain';
        taskWindow.appendChild(imgElement);
        
        // ПОКАЗЫВАЕМ поле ввода для заданий с картинками
        inputSection.style.display = 'flex';
        answerInput.style.display = 'block';
        submitButton.textContent = 'Проверить';
        
    } else if (task.type === "info") {
        // Информационный экран
        const infoElement = document.createElement('div');
        infoElement.style.padding = '40px';
        infoElement.style.textAlign = 'center';
        infoElement.style.fontSize = '18px';
        infoElement.style.color = '#1a237e';
        infoElement.style.lineHeight = '1.6';
        infoElement.innerHTML = `<p>${task.content}</p>`;
        taskWindow.appendChild(infoElement);
        
        // Меняем текст кнопки
        submitButton.textContent = task.buttonText || 'Продолжить';
        
        // СКРЫВАЕМ поле ввода для информационных экранов
        inputSection.style.display = 'flex';
        answerInput.style.display = 'none'; // Прячем поле ввода
        submitButton.style.flexGrow = '1'; // Кнопка занимает все место

    } else if (task.type === "colorNumber") {  // НОВЫЙ БЛОК
        const container = document.createElement('div');
        container.style.cssText = 'width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 40px; box-sizing: border-box;';
        
        // Большая цифра
        const numberElement = document.createElement('div');
        numberElement.textContent = task.number;
        numberElement.style.cssText = `font-size: 120px; font-weight: bold; color: ${task.color}; margin-bottom: 30px; text-shadow: 0 0 20px ${task.color}80;`;
        
        // Текст под цифрой
        const textElement = document.createElement('div');
        textElement.textContent = task.content || 'Запомни эту цифру!';
        textElement.style.cssText = 'font-size: 18px; color: #1a237e; text-align: center; line-height: 1.5;';
        
        container.appendChild(numberElement);
        container.appendChild(textElement);
        taskWindow.appendChild(container);
        
        // Настраиваем кнопку
        submitButton.textContent = task.buttonText || 'Продолжить';
        inputSection.style.display = 'flex';
        answerInput.style.display = 'none';
        submitButton.style.flexGrow = '1';
    } else if (task.type === "spy") {
    // Используем ID задания как часть ключа
    const storageKey = 'spy_' + task.id + '_' + userNickname;
    const savedGuess = localStorage.getItem(storageKey);
    
    if (savedGuess) {
        // Уже выбирал для ЭТОГО задания - показываем результат
        const guessData = JSON.parse(savedGuess);
        const isCorrect = guessData.guess.toLowerCase() === task.spyPlayer.toLowerCase();
        
        const resultDiv = document.createElement('div');
        resultDiv.style.cssText = 'width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 20px; text-align: center;';
        
        if (isCorrect) {
            resultDiv.innerHTML = `
                <div style="font-size: 100px; margin-bottom: 20px;">🎯</div>
                <div style="font-size: 24px; color: #1a237e; margin-bottom: 10px;">Правильно!</div>
                <div style="font-size: 18px; color: #1a237e;">Шпион был ${task.spyPlayer}</div>
            `;
        } else {
            resultDiv.innerHTML = `
                <div style="font-size: 100px; margin-bottom: 20px;">😔</div>
                <div style="font-size: 24px; color: #1a237e; margin-bottom: 10px;">Не угадал</div>
                <div style="font-size: 18px; color: #1a237e;">Шпион был ${task.spyPlayer}</div>
                <div style="font-size: 16px; color: #666; margin-top: 10px;">Ты выбрал ${guessData.guess}</div>
            `;
        }
        
        taskWindow.appendChild(resultDiv);
        
        submitButton.textContent = "Продолжить";
        answerInput.style.display = 'none';
        
    } else {
        // Еще не выбирал - показываем картинку и select
        
        // Создаем контейнер для картинки
        const container = document.createElement('div');
        container.style.cssText = 'width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 20px; box-sizing: border-box;';
        
        // Показываем картинку
        const imgElement = document.createElement('img');
        
        // Если текущий игрок - шпион, показываем spyImage
        if (userNickname === task.spyPlayer) {
            imgElement.src = task.spyImage;
            imgElement.alt = "Секретная картинка";
        } else {
            // Иначе обычную картинку
            imgElement.src = task.image;
            imgElement.alt = "Обычная картинка";
        }
        
        imgElement.style.cssText = 'max-width: 90%; max-height: 60%; object-fit: contain; margin-bottom: 20px;';
        container.appendChild(imgElement);
        
        // Текст описания
        const textElement = document.createElement('div');
        textElement.textContent = task.content;
        textElement.style.cssText = 'font-size: 18px; color: #1a237e; text-align: center; margin-bottom: 30px; line-height: 1.5;';
        container.appendChild(textElement);
        
        taskWindow.appendChild(container);
        
        // ЗАМЕНЯЕМ ПОЛЕ ВВОДА НА ВЫПАДАЮЩИЙ СПИСОК
        answerInput.style.display = 'none';
        
        // Создаем выпадающий список
        const selectElement = document.createElement('select');
        selectElement.id = 'spy-select';
        selectElement.style.cssText = `
            width: 100%;
            padding: 15px;
            border: 2px solid #a0b8ff;
            border-radius: 14px;
            font-size: 17px;
            background: linear-gradient(145deg, #ffffff, #f5fbff);
            color: #1a237e;
            box-shadow: 0 4px 12px rgba(26, 35, 126, 0.1);
            margin-bottom: 15px;
            box-sizing: border-box;
        `;
        
        // Добавляем опции (можно выбрать любого, включая себя)
        const players = ["ZLOY", "F1ng3R", "nmk", "Speedy", "DFGXM", "Bodya"];
        
        const defaultOption = document.createElement('option');
        defaultOption.value = "";
        defaultOption.textContent = "Выберите, кто шпион";
        defaultOption.disabled = true;
        defaultOption.selected = true;
        selectElement.appendChild(defaultOption);
        
        players.forEach(player => {
            const option = document.createElement('option');
            option.value = player;
            option.textContent = player;
            selectElement.appendChild(option);
        });
        
        // Вставляем select перед кнопкой
        const inputSection = document.querySelector('.input-section');
        inputSection.insertBefore(selectElement, submitButton);
        
        // Настраиваем кнопку
        submitButton.textContent = task.buttonText || 'Выбрать';
    }
    
    answerInput.placeholder = '';
}
    
    answerInput.value = '';
    answerInput.placeholder = task.type === 'info' ? '' : 'Ваш ответ';
}

// Для мобильных - скрываем клавиатуру после ответа
function hideKeyboard() {
    document.activeElement.blur();
}

function checkAnswer() {
    const task = allTasks[currentTaskIndex];
    
    if (task.type === "info" || task.type === "colorNumber" || task.type === "spy") {

       if (task.type === "spy") {
    const spySelect = document.getElementById('spy-select');
    
    if (spySelect && spySelect.value) {
        const userGuess = spySelect.value;
        
        // Используем тот же ключ с ID
        const storageKey = 'spy_' + task.id + '_' + userNickname;
        
        localStorage.setItem(storageKey, JSON.stringify({
            guess: userGuess,
            timestamp: new Date().toISOString()
        }));
        
        spySelect.remove();
        
        // Показываем результат
        showCurrentTask();
        return;
    
}
}
        // Для информационных экранов просто переходим дальше
        currentTaskIndex++;
        if (currentTaskIndex < allTasks.length) {
            showCurrentTask();
        } else {
            window.location.href = "final.html";
        }
        return;
    }
    
    // Остальной код для text/image типов остается без изменений
    const userAnswer = answerInput.value.trim().toLowerCase();
    const correctAnswer = task.answer.toLowerCase();
    
    if (userAnswer === correctAnswer) {
        currentTaskIndex++;
        
        if (currentTaskIndex < allTasks.length) {
            showCurrentTask();
        } else {
            window.location.href = "final.html";
        }
        hideKeyboard();
    } else {
        answerInput.value = '';
        answerInput.placeholder = 'Неверно, попробуйте еще...';
        answerInput.style.borderColor = '#ff6b6b';
        answerInput.style.backgroundColor = '#fff5f5';
        
        answerInput.classList.add('shake');
        
        setTimeout(() => {
            answerInput.placeholder = 'Ваш ответ';
            answerInput.style.borderColor = '#4a69bd';
            answerInput.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
            answerInput.classList.remove('shake');
        }, 2000);
        hideKeyboard();
    }
}
    
    // Добавляем анимацию тряски
    answerInput.classList.add('shake');
    
    setTimeout(() => {
        answerInput.placeholder = 'Ваш ответ';
        answerInput.style.borderColor = '#4a69bd';
        answerInput.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
        answerInput.classList.remove('shake');
    }, 2000);


// Назначаем обработчики
submitButton.addEventListener('click', checkAnswer);
answerInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        checkAnswer();
    }
});

// Показываем первое задание
showCurrentTask();