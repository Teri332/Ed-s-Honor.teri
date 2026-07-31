/*
  Дожидаться события DOMContentLoaded здесь не обязательно,
  потому что script.js подключён с атрибутом defer.

  defer гарантирует, что JavaScript выполнится
  после обработки HTML-разметки.
*/


/* ==========================================================
   ОТКРЫТИЕ И ЗАКРЫТИЕ ИНФОРМАЦИИ КАРТОЧЕК
   ========================================================== */

/*
  Находим все кнопки с классом info-toggle-btn.

  querySelectorAll возвращает коллекцию элементов.
*/
const infoButtons =
  document.querySelectorAll('.info-toggle-btn');


/*
  Перебираем все найденные кнопки.

  Для каждой кнопки создаётся отдельный
  обработчик события click.
*/
infoButtons.forEach((button) => {
  button.addEventListener('click', () => {
    /*
      closest ищет ближайшего родителя
      с указанным CSS-селектором.
 
      Таким образом мы получаем именно ту карточку,
      внутри которой была нажата кнопка.
    */
    const card =
      button.closest('.category-card');


    /*
      Внутри найденной карточки ищем
      информационный блок.
    */
    const cardInfo =
      card.querySelector('.card-info');


    /*
      Проверяем наличие атрибута hidden.
 
      true - информация сейчас скрыта;
      false - информация сейчас показана.
    */
    const isInformationHidden =
      cardInfo.hasAttribute('hidden');


    if (isInformationHidden) {
      /*
        Если блок был скрыт,
        удаляем атрибут hidden.
      */
      cardInfo.removeAttribute('hidden');


      /*
        Меняем стрелку вниз на стрелку вверх.
      */
      button.textContent = '▲';


      /*
        Обновляем значение для программ экранного доступа.
      */
      button.setAttribute('aria-expanded', 'true');


      /*
        Меняем текстовое описание кнопки.
      */
      button.setAttribute(
        'aria-label',
        'Скрыть информацию',
      );
    } else {
      /*
        Если блок был открыт,
        добавляем атрибут hidden.
      */
      cardInfo.setAttribute('hidden', '');


      /*
        Возвращаем стрелку вниз.
      */
      button.textContent = '▼';


      /*
        Указываем, что содержимое закрыто.
      */
      button.setAttribute('aria-expanded', 'false');


      button.setAttribute(
        'aria-label',
        'Показать информацию',
      );
    }
  });
});


/* ==========================================================
   ПОИСК И ФИЛЬТРАЦИЯ КАРТОЧЕК
   ========================================================== */

/*
  Получаем поле поиска.
*/
const catalogSearch =
  document.querySelector('#catalogSearch');


/*
  Получаем переключатель популярных карточек.
*/
const filterPopular =
  document.querySelector('#filterPopular');


/*
  Получаем все карточки каталога.
*/
const categoryCards =
  document.querySelectorAll('.category-card');


/*
  Функция одновременно проверяет:

  1. Соответствует ли название поисковой строке.
  2. Нужно ли показывать только популярные карточки.
*/
function filterCards() {
  /*
    Получаем значение поля поиска.
 
    trim удаляет пробелы в начале и конце.
    toLowerCase приводит текст к нижнему регистру,
    чтобы поиск не зависел от регистра букв.
  */
  const searchValue =
    catalogSearch.value.trim().toLowerCase();


  /*
    checked содержит true, если checkbox выбран.
  */
  const showOnlyPopular =
    filterPopular.checked;


  categoryCards.forEach((card) => {
    /*
      Находим название внутри текущей карточки.
    */
    const cardTitle =
      card
        .querySelector('h3')
        .textContent
        .trim()
        .toLowerCase();


    /*
      Проверяем, содержит ли название
      введённый пользователем текст.
    */
    const matchesSearch =
      cardTitle.includes(searchValue);


    /*
      Получаем значение атрибута data-popular.
 
      dataset.popular вернёт строку:
      "true" или "false".
    */
    const isPopular =
      card.dataset.popular === 'true';


    /*
      Карточка соответствует фильтру популярных,
      когда выполняется одно из условий:
 
      1. Фильтр популярных не включён.
      2. Фильтр включён, и карточка популярная.
    */
    const matchesPopularFilter =
      !showOnlyPopular || isPopular;


    /*
      Показываем карточку только тогда,
      когда она соответствует обоим условиям.
    */
    const shouldShowCard =
      matchesSearch && matchesPopularFilter;


    /*
      toggle принимает вторым аргументом условие.
 
      Если shouldShowCard равно false,
      добавляется класс is-hidden.
 
      Если shouldShowCard равно true,
      класс is-hidden удаляется.
    */
    card.classList.toggle(
      'is-hidden',
      !shouldShowCard,
    );
  });
}


/*
  Событие input срабатывает при каждом
  изменении текста в поле поиска.
*/
catalogSearch.addEventListener(
  'input',
  filterCards,
);


/*
  Событие change срабатывает,
  когда checkbox включается или выключается.
*/
filterPopular.addEventListener(
  'change',
  filterCards,
);


/* ==========================================================
   ПОЛЬЗОВАТЕЛЬСКИЙ КУРСОР
   ========================================================== */

/*
  Находим элемент пользовательского курсора.
*/
const customCursor =
  document.querySelector('.custom-cursor');


/*
  Проверяем, используется ли устройство
  с точным указателем - обычной мышью.

  На сенсорном экране пользовательский
  курсор включать не нужно.
*/
const hasMouse =
  window.matchMedia('(pointer: fine)').matches;


if (customCursor && hasMouse) {
  /*
    Событие mousemove срабатывает
    при движении мыши.
  */
  document.addEventListener('mousemove', (event) => {
    /*
      clientX - положение мыши по горизонтали.
      clientY - положение мыши по вертикали.
    */
    customCursor.style.left =
      `${event.clientX}px`;

    customCursor.style.top =
      `${event.clientY}px`;


    /*
      Показываем курсор после первого движения мыши.
    */
    customCursor.classList.add('is-visible');
  });


  /*
    Когда мышь покидает окно браузера,
    скрываем пользовательский курсор.
  */
  document.addEventListener('mouseleave', () => {
    customCursor.classList.remove('is-visible');
  });


  /*
    Когда мышь возвращается в окно,
    снова показываем пользовательский курсор.
  */
  document.addEventListener('mouseenter', () => {
    customCursor.classList.add('is-visible');
  });


  /*
    Находим интерактивные элементы,
    над которыми курсор должен увеличиваться.
  */
  const interactiveElements =
    document.querySelectorAll(
      'button, input, label, a, .category-card',
    );


  interactiveElements.forEach((element) => {
    /*
      mouseenter срабатывает,
      когда мышь входит в область элемента.
    */
    element.addEventListener('mouseenter', () => {
      customCursor.classList.add('is-active');
    });


    /*
      mouseleave срабатывает,
      когда мышь покидает элемент.
    */
    element.addEventListener('mouseleave', () => {
      customCursor.classList.remove('is-active');
    });
  });
}
function playEnv(audioId) {
  // 1. Находим нужный аудиофайл по его ID
  const audio = document.getElementById(audioId);
  
  if (audio) {
    // 2. Если какое-то другое аудио уже играло — останавливаем его и сбрасываем на начало
    const allAudios = document.querySelectorAll('audio');
    allAudios.forEach((sound) => {
      sound.pause();
      sound.currentTime = 0;
    });

    // 3. Запускаем выбранную фразу
    audio.play();
  }
}