'use strict';
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const escapeHTML = value => String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const money = value => new Intl.NumberFormat('ru-RU').format(value) + ' ₸';
const normalize = value => String(value).toLocaleLowerCase('ru').replace(/ё/g,'е').trim();
const universities = ['Все вузы', 'MNU', 'NU', 'КБТУ', 'КазНУ', 'SDU'];
const categories = ['Математика', 'Экономика', 'Гуманитарные', 'Языки', 'Менеджмент', 'IT'];
const paymentDetails = Object.freeze({phone:'87017252450',recipient:'Маржан А'});
const notes = [
 {"id":"pdf-management","title":"Шпаргалка: Principles of Management, глава 15","cover":"Leadership\n& Influence","subtitle":"Лидерство, управление и влияние","category":"Менеджмент","university":"Все вузы","year":1,"pages":5,"topics":["Leadership vs. Management","Современные подходы к лидерству","Черты и поведение лидера"],"price":1000,"author":"Материал проекта","initials":"PDF","color":"sage","symbol":"","format":"Шпаргалка · PDF","aliases":"шпаргалка менеджмент management leadership leadership influence","file":"materials/management-ch15.pdf","preview":"assets/previews/management-ch15.jpg","originalName":"Principles of Management. Ch 15 .pdf","fileSize":"28,3 МБ"},
 {"id":"pdf-statistics","title":"Шпаргалка: Statistics 1","cover":"Statistics 1","subtitle":"Вероятности и учебные примеры","category":"Математика","university":"Все вузы","year":1,"pages":24,"topics":["Пространство исходов","Вероятность и относительная частота","Равновероятные исходы"],"price":1000,"author":"Материал проекта","initials":"PDF","color":"blue","symbol":"P","format":"Шпаргалка · PDF","aliases":"шпаргалка статистика statistics probability вероятности","file":"materials/statistics-1.pdf","preview":"assets/previews/statistics-1.jpg","originalName":"statistics 1.pdf","fileSize":"89,5 МБ"},
 {"id":"pdf-microeconomics","title":"Шпаргалка: Microeconomics 1, лекция 1","cover":"Micro-\neconomics 1","subtitle":"Рынки, цены и основы микроэкономики","category":"Экономика","university":"Все вузы","year":1,"pages":5,"topics":["Предмет микроэкономики","Что такое рынок","Реальные и номинальные цены"],"price":1000,"author":"Материал проекта","initials":"PDF","color":"butter","symbol":"Q","format":"Шпаргалка · PDF","aliases":"шпаргалка микроэкономика microeconomics lecture markets prices","file":"materials/microeconomics-lecture-1.pdf","preview":"assets/previews/microeconomics-lecture-1.jpg","originalName":"Microeconomics 1_Lecture 1.pdf","fileSize":"12,5 МБ"},
 {"id":"pdf-ict","title":"Шпаргалка: ИКТ — конспект 1","cover":"ИКТ","subtitle":"Компьютеры, информация и криптография","category":"IT","university":"Все вузы","year":1,"pages":39,"topics":["Hardware и Software","Вычислительная сложность","Теория информации","Основы криптографии"],"price":1000,"author":"Материал проекта","initials":"PDF","color":"lilac","symbol":"","format":"Шпаргалка · PDF","aliases":"шпаргалка икт ict информационные технологии конспект информатика","file":"materials/ict-notes-1.pdf","preview":"assets/previews/ict-notes-1.jpg","originalName":"икт конспект_1.pdf","fileSize":"16,2 МБ"},
 {id:'math-mnu',title:'Матанализ: понятный первый семестр',cover:'Матанализ',subtitle:'От предела до первого интеграла',category:'Математика',university:'MNU',year:1,pages:32,topics:['Пределы и непрерывность','Производная и её смысл','Исследование функций','Неопределённый интеграл'],price:1000,author:'Айдана С.',initials:'АС',color:'moss',symbol:'∫',format:'Пакет за семестр',sample:'derivative',aliases:'матан математический анализ мат1 математика мну'},
 {id:'micro-nu',title:'Микроэкономика без лишней сложности',cover:'Микро-\nэкономика',subtitle:'Спрос, предложение и логика рынка',category:'Экономика',university:'NU',year:1,pages:28,topics:['Спрос и предложение','Равновесие рынка','Эластичность','Издержки фирмы'],price:1000,author:'Данияр К.',initials:'ДК',color:'butter',symbol:'Q',format:'Пакет за семестр',sample:'economics',aliases:'микро микроэкономика назарбаев'},
 {id:'history-all',title:'История Казахстана: события и связи',cover:'История\nКазахстана',subtitle:'Хронология, личности, главное',category:'Гуманитарные',university:'Все вузы',year:1,pages:36,topics:['Казахское ханство','Казахстан в XIX веке','Движение Алаш','Независимый Казахстан'],price:1000,author:'Аружан М.',initials:'АМ',color:'rose',symbol:'XV',format:'Пакет за семестр',sample:'history',aliases:'история кз казахстан'},
 {id:'english-kbtu',title:'Academic English: уверенное эссе',cover:'Academic\nEnglish',subtitle:'Структура, аргументы, твой голос',category:'Языки',university:'КБТУ',year:1,pages:24,topics:['Структура академического эссе','Тезис и аргументация','Связки между абзацами','Ссылки и цитирование'],price:900,author:'Алина Т.',initials:'АТ',color:'blue',symbol:'Aa',format:'Практический набор',sample:'english',aliases:'английский english kbtu'},
 {id:'linear-sdu',title:'Линейная алгебра: от матриц к решению',cover:'Линейная\nалгебра',subtitle:'Матрицы и векторы без паники',category:'Математика',university:'SDU',year:1,pages:30,topics:['Матрицы и операции','Определители','Системы линейных уравнений','Векторы и базис'],price:1200,author:'Тимур Н.',initials:'ТН',color:'sage',symbol:'A⁻¹',format:'Пакет за семестр',sample:'algebra',aliases:'матрицы сду linear algebra'},
 {id:'philosophy-all',title:'Философия: идеи, которые связаны',cover:'Философия',subtitle:'Разобраться, а не зазубрить',category:'Гуманитарные',university:'Все вузы',year:2,pages:26,topics:['Античная философия','Теория познания','Этика','Философия науки'],price:800,author:'Мадина Е.',initials:'МЕ',color:'lilac',symbol:'?',format:'Краткий курс',sample:'philosophy',aliases:'философия philosophy'},
 {id:'stats-kaznu',title:'Статистика: формулы с объяснением',cover:'Статистика',subtitle:'От данных к осмысленному выводу',category:'Математика',university:'КазНУ',year:2,pages:34,topics:['Средние и разброс','Вероятность','Выборка и оценивание','Проверка гипотез'],price:1100,author:'Руслан Б.',initials:'РБ',color:'blue',symbol:'σ',format:'Пакет за семестр',sample:'statistics',aliases:'статистика казну статистический'},
 {id:'macro-mnu',title:'Макроэкономика: общая картина',cover:'Макро-\nэкономика',subtitle:'Экономика страны по шагам',category:'Экономика',university:'MNU',year:2,pages:30,topics:['ВВП и его компоненты','Инфляция','Безработица','Денежная политика'],price:1000,author:'Санжар О.',initials:'СО',color:'butter',symbol:'Y',format:'Пакет за семестр',sample:'macro',aliases:'макро макроэкономика мну'}
];
const samples = {
 derivative:{heading:'Производная — это скорость изменения',text:'Производная показывает, насколько быстро меняется функция в выбранной точке. Геометрически это угловой коэффициент касательной к графику.',formula:'f(x) = x² → f′(x) = 2x',example:'В точке x = 3 производная равна 6. Если x увеличится на небольшое h, значение функции изменится примерно на 6h.',practice:'Попробуй: найди производную функции f(x) = 3x² + 2x. Ответ: f′(x) = 6x + 2.'},
 economics:{heading:'Где встречаются спрос и предложение',text:'Рыночное равновесие возникает при цене, при которой объём спроса равен объёму предложения. В простой модели эта точка определяет равновесные цену и количество.',formula:'Qd = 100 − 2P; Qs = 20 + 2P',example:'Приравняем: 100 − 2P = 20 + 2P. Получаем P = 20 и Q = 60. Это равновесие в нашей учебной модели.',practice:'Попробуй: что произойдёт с равновесной ценой, если спрос вырастет при неизменном предложении? В стандартной модели она увеличится.'},
 history:{heading:'Хронология помогает увидеть связи',text:'Чтобы понять исторический процесс, связывай событие с его причинами и последствиями. Даты дают опору, но объяснение показывает, почему событие важно.',formula:'Причины → событие → последствия',example:'Пример: провозглашение независимости Казахстана 16 декабря 1991 года. Для анализа отдели предшествующие политические процессы от дальнейшего формирования государственных институтов.',practice:'Практика: выбери событие из своего курса и составь три коротких пункта: предпосылки, что произошло и к чему это привело.'},
 english:{heading:'One paragraph, one clear idea',text:'Академический абзац обычно строится вокруг одной главной мысли. Сначала сформулируй тезис, затем подкрепи его примером и объясни связь с аргументом эссе.',formula:'Topic sentence → evidence → explanation',example:'Topic sentence: “Peer feedback can improve academic writing.” Далее нужен конкретный пример или источник, а затем объяснение того, как обратная связь помогает автору.',practice:'Практика: напиши абзац о групповой учёбе. Проверь, поддерживает ли каждое предложение одну главную мысль.'},
 algebra:{heading:'Определитель матрицы 2 × 2',text:'Для квадратной матрицы второго порядка определитель вычисляется как разность произведений элементов главной и побочной диагоналей.',formula:'det A = ad − bc',example:'Если строки матрицы — (2, 1) и (3, 4), то det A = 2 × 4 − 1 × 3 = 5. Ненулевой определитель означает, что матрица обратима.',practice:'Попробуй: вычисли определитель матрицы со строками (1, 2) и (2, 4). Ответ: 0, матрица необратима.'},
 philosophy:{heading:'Аргумент начинается с оснований',text:'Аргумент состоит из посылок и вывода. Чтобы оценить его, отдельно проверь истинность посылок и то, следует ли из них вывод.',formula:'Посылки + логическая связь → вывод',example:'Все люди смертны. Сократ — человек. Следовательно, Сократ смертен. Это пример дедуктивного аргумента.',practice:'Практика: возьми утверждение из обсуждения на семинаре. Какие основания автор приводит? Достаточно ли их для вывода?'},
 statistics:{heading:'Среднее — только часть картины',text:'Среднее арифметическое равно сумме значений, делённой на их количество. Оно полезно, но чувствительно к очень большим и очень маленьким значениям.',formula:'x̄ = (x₁ + x₂ + … + xₙ) / n',example:'Для чисел 2, 3, 4 среднее равно 3. Если заменить 4 на 25, среднее станет 10, а медиана останется равной 3.',practice:'Практика: вычисли среднее и медиану ряда 4, 5, 6, 7, 28. Ответ: среднее 10, медиана 6.'},
 macro:{heading:'Из чего складывается ВВП',text:'В подходе по расходам ВВП складывается из потребления, инвестиций, государственных закупок и чистого экспорта. Компоненты относятся к конечным товарам и услугам за период.',formula:'Y = C + I + G + (X − M)',example:'В учебном примере C = 60, I = 20, G = 25, X = 15, M = 10. Тогда Y = 110 условных единиц.',practice:'Практика: почему импорт вычитается? Чтобы исключить товары и услуги, произведённые за рубежом, которые могли попасть в другие компоненты расходов.'},
 custom:{heading:'Твой материал появится здесь',text:'Это карточка, созданная через демонстрационную форму. Реальный конспект к ней не прикреплён.',formula:'Тема → объяснение → пример',example:'В полноценной версии автор загрузит файл и выберет страницы для бесплатного просмотра.',practice:'Для презентации можно показать весь путь: создание карточки, поиск, добавление в корзину и демопокупка.'}
};
const mentors = [
 {id:'aidana',name:'Айдана С.',initials:'АС',university:'MNU',role:'Ментор по карьере в финансах',bio:'Пример профиля выпускницы с опытом работы в аудите.',services:['Разбор резюме','Подготовка к вопросам рекрутера','План первых откликов'],price:1500,time:'15 минут'},
 {id:'timur',name:'Тимур Н.',initials:'ТН',university:'КБТУ',role:'Ментор по IT и аналитике',bio:'Пример профиля выпускника, который помогает с первым техническим портфолио.',services:['Обратная связь по проекту','Разбор резюме для IT','План развития навыков'],price:2000,time:'25 минут'},
 {id:'madina',name:'Мадина Е.',initials:'МЕ',university:'NU',role:'Ментор по бизнес-направлениям',bio:'Пример профиля выпускницы с опытом подготовки к отбору в консалтинг.',services:['Структура бизнес-кейса','Пробное собеседование','Ответы на карьерные вопросы'],price:2000,time:'25 минут'}
];
const STORAGE_KEY = 'jinaq-demo-v1';
let storageAvailable = true;
function readState(){
 try{
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  if(!saved || typeof saved !== 'object') throw new Error('Invalid data');
  const ids = key => Array.isArray(saved[key]) ? [...new Set(saved[key].filter(x => typeof x === 'string').slice(0,150))] : [];
  return {favorites:ids('favorites'),cart:ids('cart'),purchased:ids('purchased'),custom:Array.isArray(saved.custom)?saved.custom.filter(n=>n && typeof n.id==='string' && n.id.startsWith('custom-') && typeof n.title==='string' && n.title.length<=90 && universities.includes(n.university) && categories.includes(n.category) && [1,2].includes(n.year) && Number.isInteger(n.price) && n.price>=100 && n.price<=100000 && typeof n.description==='string').slice(0,30):[],bookings:Array.isArray(saved.bookings)?saved.bookings.filter(b=>b && mentors.some(m=>m.id===b.mentor) && typeof b.id==='string' && typeof b.goal==='string' && typeof b.slot==='string').slice(0,50):[]};
 }catch{return {favorites:[],cart:[],purchased:[],custom:[],bookings:[]};}
}
let state = readState();
let filter = {query:'',university:'Все вузы',category:'Все предметы',year:'all',sort:'recommended'};
let route = 'catalog';
let libraryTab = 'purchased';
let activeNote = null;
let toastTimer;
const allNotes = () => [...notes,...state.custom.map(n=>({...n,cover:n.title,subtitle:n.description,author:'Ты · демо',initials:'ТЫ',color:'sage',symbol:'',format:'Демо-карточка',sample:'custom',topics:[n.description],pages:0,aliases:''}))];
const getNote = id => allNotes().find(n=>n.id===id);
const validIds = new Set(allNotes().map(n=>n.id));
['favorites','cart','purchased'].forEach(key=>state[key]=state[key].filter(id=>validIds.has(id)));
state.cart=state.cart.filter(id=>!state.purchased.includes(id));
function toast(message){clearTimeout(toastTimer);$('#toast').textContent=message;$('#toast').hidden=false;toastTimer=setTimeout(()=>$('#toast').hidden=true,4200);}
function save(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}catch{storageAvailable=false;toast('Браузер не сохранил данные. До закрытия страницы они доступны в этой вкладке.');}updateCounts();}
function updateCounts(){for(const key of ['favorite','cart']){const count=state[key==='favorite'?'favorites':'cart'].length;const el=$(`#${key}-count`);el.textContent=count;el.hidden=!count;}const button=$('[data-action="cart"]');button.setAttribute('aria-label',`Корзина: ${state.cart.length} материалов`);}
function coverHTML(note, interactive = true) {
  const tag = interactive ? 'button' : 'div';
  const controls = interactive
    ? `type="button" data-note="${escapeHTML(note.id)}" aria-label="Посмотреть ${escapeHTML(note.title)}"`
    : 'aria-hidden="true"';
  const paper = note.preview
    ? `<img class="notebook-scan" src="${escapeHTML(note.preview)}" alt="" loading="lazy" decoding="async">`
    : `<span class="notebook-lettering">${escapeHTML(note.cover)}</span>
       <span class="notebook-symbol">${escapeHTML(note.symbol || '')}</span>`;
  return `<${tag} class="notebook-cover ${escapeHTML(note.color)}" ${controls}>
    <span class="notebook-surface" aria-hidden="true">
      <span class="notebook-back"></span>
      <span class="notebook-page">${paper}</span>
      <span class="notebook-tab"></span>
    </span>
    <span class="notebook-format">${note.file ? 'PDF' : 'Демо'}</span>
  </${tag}>`;
}

function cardHTML(note) {
  const favorite = state.favorites.includes(note.id);
  const displayTitle = note.title.replace(/^Шпаргалка:\s*/u, '');
  const title = escapeHTML(note.title);
  const id = escapeHTML(note.id);
  return `<article class="product-card archive-card">
    <div class="archive-cover-wrap">
      ${coverHTML(note)}
      <button class="favorite-button" type="button" data-favorite="${id}"
        aria-label="${favorite ? 'Убрать из избранного' : 'Добавить в избранное'}: ${title}"
        aria-pressed="${favorite}">${icon('heart')}</button>
    </div>
    <div class="archive-info">
      <div class="archive-subject"><span>${escapeHTML(note.category)}</span>
        ${note.pages ? `<span>${Number(note.pages)} стр.</span>` : ''}</div>
      <h3><button type="button" data-note="${id}" aria-label="${title}">${escapeHTML(displayTitle)}</button></h3>
      <p class="archive-context">${escapeHTML(note.university)} · ${Number(note.year)} курс</p>
      <div class="archive-actions"><strong>${money(note.price)}</strong>
        <button type="button" class="archive-open" data-note="${id}">
          ${state.purchased.includes(note.id) ? 'Открыть' : 'Посмотреть'} ${icon('arrow')}
        </button>
      </div>
    </div>
  </article>`;
}
function filterNotes(){const query=normalize(filter.query);return allNotes().filter(n=>(!query||normalize([n.title,n.cover,n.university,n.aliases,n.category,n.format||'',...n.topics].join(' ')).includes(query))&&(filter.university==='Все вузы'||n.university===filter.university||n.university==='Все вузы')&&(filter.category==='Все предметы'||(filter.category==='Шпаргалки'?Boolean(n.file):filter.category===n.category))&&(filter.year==='all'||n.year===Number(filter.year))).sort((a,b)=>filter.sort==='low'?a.price-b.price:filter.sort==='high'?b.price-a.price:filter.sort==='title'?a.title.localeCompare(b.title,'ru'):0);}
function renderCatalog(){const filtered=filterNotes();$('#product-grid').innerHTML=filtered.map(cardHTML).join('');$('#catalog-empty').hidden=filtered.length>0;$('#result-count').textContent=`Найдено: ${filtered.length}`;$('#university').value=filter.university;$('#course').value=filter.year;$('#sort').value=filter.sort;$$('[data-category]').forEach(el=>{const active=el.dataset.category===filter.category;el.classList.toggle('active',active);el.setAttribute('aria-pressed',active);});}
function renderMentors(){$('#mentor-grid').innerHTML=mentors.map(m=>`<article class="mentor-card"><div class="mentor-avatar" aria-hidden="true">${m.initials}</div><span class="demo-label">Демо-профиль · ${m.university}</span><h2>${m.name}</h2><strong style="font-size:12px">${m.role}</strong><p>${m.bio}</p><ul>${m.services.map(s=>`<li>${s}</li>`).join('')}</ul><div class="mentor-price"><strong>${money(m.price)}</strong><span>${m.time}</span></div><button class="button" data-mentor="${m.id}">Попробовать запись ${icon('arrow')}</button></article>`).join('');}
function renderLibrary(){const root=$('#library-content');$$('[data-library-tab]').forEach(el=>{const active=el.dataset.libraryTab===libraryTab;el.classList.toggle('active',active);el.setAttribute('aria-pressed',active);});if(libraryTab==='bookings'){root.innerHTML=state.bookings.length?state.bookings.map(b=>{const m=mentors.find(m=>m.id===b.mentor);return `<article class="booking-item"><div><span class="demo-label">Демонстрационная запись</span><h3>${m.name} · ${m.role}</h3><p>${escapeHTML(b.slot)} · ${money(m.price)} · Без оплаты</p><p>Твой запрос: ${escapeHTML(b.goal)}</p></div><button class="text-link" data-cancel-booking="${escapeHTML(b.id)}">Отменить демозапись</button></article>`;}).join(''):emptyHTML('Пока нет записей','Выбери ментора и попробуй сценарий записи. Реальная встреча не назначается.','Выбрать ментора','#mentors');return;}
 const items=(libraryTab==='favorites'?state.favorites:state.purchased).map(getNote).filter(Boolean);root.innerHTML=items.length?`<div class="product-grid library-grid">${items.map(cardHTML).join('')}</div>`:emptyHTML(libraryTab==='favorites'?'Здесь будут твои находки':'Твой первый конспект ещё впереди',libraryTab==='favorites'?'Нажми на сердечко у материала, чтобы вернуться к нему позже.':'Выбери материал в каталоге и заверши демопокупку. Деньги не списываются.','Открыть каталог','#catalog');}
function emptyHTML(title,description,label,href){return `<div class="empty-state">${icon('book')}<h3>${title}</h3><p>${description}</p><a class="button" href="${href}">${label} ${icon('arrow')}</a></div>`;}
function navigate(next,scroll=true){const routes=['catalog','mentors','authors','library'];route=routes.includes(next)?next:'catalog';$$('.view').forEach(view=>view.hidden=view.id!==`view-${route}`);$$('[data-route]').forEach(a=>{const active=a.dataset.route===route;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});if(route==='library')renderLibrary();if(route==='catalog')renderCatalog();if(route==='mentors')renderMentors();const names={catalog:'Конспекты',mentors:'Менторы',authors:'Стать автором',library:'Моя библиотека'};document.title=`${names[route]} — shpargalkakz`;if($('#dialog').open)$('#dialog').close();if(scroll)window.scrollTo({top:0,behavior:'instant'});}
function openModal(content,label='shpargalkakz / ДЕМОВЕРСИЯ'){$('#dialog-label').textContent=label;$('#dialog-content').innerHTML=content;if(!$('#dialog').open)$('#dialog').showModal();$('#dialog').scrollTop=0;const heading=$('#dialog-title');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}}
function noteDetail(id){const note=getNote(id);if(!note)return;activeNote=id;if(note.file){pdfDetail(note);return;}const purchased=state.purchased.includes(id),inCart=state.cart.includes(id),sample=samples[note.sample];openModal(`<div class="detail-layout">${coverHTML(note,false)}<div class="detail-info"><span class="demo-label">Демонстрационный материал</span><h2 class="dialog-title" id="dialog-title">${escapeHTML(note.title)}</h2><p>${escapeHTML(note.university)} · ${note.year} курс · ${note.pages?note.pages+' страниц в примере каталога':'Без загруженного файла'}</p><p>Автор: ${escapeHTML(note.author)} · Демо-профиль</p><div class="price">${money(note.price)}</div><div class="detail-actions">${purchased?`<button class="button" data-download="${escapeHTML(id)}">Скачать учебный фрагмент ${icon('download')}</button>`:`<button class="button" ${inCart?'data-action="cart"':`data-add="${escapeHTML(id)}"`}>${inCart?'Перейти в корзину':'Добавить в корзину'} ${icon('bag')}</button>`}</div></div></div><h3>Что внутри пакета</h3><ul class="detail-topics">${note.topics.map(t=>`<li>${escapeHTML(t)}</li>`).join('')}</ul><div class="note-preview"><span class="demo-label">Бесплатный учебный фрагмент</span><h3>${sample.heading}</h3><p>${sample.text}</p><div class="formula">${sample.formula}</div><p>${sample.example}</p><p><strong>${sample.practice}</strong></p></div><p class="fine-print">Это пример карточки товара. Полный пакет не загружен; в демоверсии доступен только этот учебный фрагмент. ${purchased?'Демопокупка выполнена, деньги не списывались.':'Цена используется для демонстрации покупки.'}</p>`);}

function pdfDetail(note) {
  const purchased = state.purchased.includes(note.id);
  const inCart = state.cart.includes(note.id);
  const file = escapeHTML(note.file);
  const action = purchased
    ? `<a class="button" href="${file}" download>Скачать PDF ${icon('download')}</a>
       <a class="button outline" href="${file}" target="_blank" rel="noopener">Открыть PDF ${icon('eye')}</a>`
    : `<button type="button" class="button" ${inCart ? 'data-action="cart"' : `data-add="${escapeHTML(note.id)}"`}>
         ${inCart ? 'Перейти в корзину' : 'Добавить в корзину'} ${icon('bag')}
       </button>`;
  const displayTitle = note.title.replace(/^Шпаргалка:\s*/u, '');
  openModal(`<div class="archive-detail">
    <div class="archive-detail-head">
      <p class="archive-subject"><span>${escapeHTML(note.category)}</span><span>PDF</span></p>
      <h2 class="dialog-title" id="dialog-title">${escapeHTML(displayTitle)}</h2>
      <p class="archive-detail-subtitle">${escapeHTML(note.subtitle)}</p>
      <p class="archive-detail-spec">${Number(note.pages)} стр. · ${escapeHTML(note.fileSize)} · ${escapeHTML(note.university)}</p>
    </div>
    <div class="archive-detail-order">
      <div><span>Цена в демоверсии</span><strong>${money(note.price)}</strong></div>
      <div class="detail-actions">${action}</div>
    </div>
    <p class="archive-detail-hint">${purchased ? 'Материал доступен в твоей демобиблиотеке.' : 'Для презентации PDF можно открыть после демопокупки без перевода денег.'}</p>
    <section class="archive-topics"><h3>Темы конспекта</h3>
      <ul>${note.topics.map(topic => `<li>${escapeHTML(topic)}</li>`).join('')}</ul>
    </section>
    <figure class="archive-detail-preview">
      <figcaption><strong>Первая страница</strong><span>1 / ${Number(note.pages)}</span></figcaption>
      <img src="${escapeHTML(note.preview)}" alt="Первая страница конспекта «${escapeHTML(displayTitle)}»" decoding="async">
    </figure>
    <p class="pdf-filename">${escapeHTML(note.originalName)}</p>
  </div>`, 'Шпаргалка · PDF');
}
function showPayment(){
 const items=state.cart.map(getNote).filter(Boolean);if(!items.length){showCart();return;}
 const total=items.reduce((sum,n)=>sum+n.price,0);
 openModal('<h2 class="dialog-title" id="dialog-title">Оплата по реквизитам</h2><p class="dialog-description">Перевод по номеру телефона. Сверь имя получателя перед переводом.</p><div class="payment-details"><div><span>Получатель</span><strong>'+escapeHTML(paymentDetails.recipient)+'</strong></div><div><label for="payment-phone">Номер для перевода</label><div class="payment-number"><input id="payment-phone" value="'+paymentDetails.phone+'" readonly inputmode="tel"><button class="button outline" data-action="copy-payment">Скопировать номер</button></div></div><div class="payment-amount"><span>Сумма корзины</span><strong>'+money(total)+'</strong></div></div><p id="payment-copy-status" class="payment-status" role="status" aria-live="polite"></p><p class="cart-summary">Перевод выполняется в банковском приложении. Сайт не проверяет зачисление: его подтверждает получатель вручную.</p><div class="payment-demo"><h3>Для презентации</h3><p>Можно открыть материалы в демобиблиотеке без перевода. Это не подтверждение оплаты.</p><button class="button full" data-action="checkout">Завершить демопокупку '+icon('arrow')+'</button></div><button class="text-link" data-action="cart">Вернуться в корзину</button>','shpargalkakz / РЕКВИЗИТЫ');
}
async function copyPayment(){
 const status=$('#payment-copy-status');
 try{await navigator.clipboard.writeText(paymentDetails.phone);if(status?.isConnected)status.textContent='Номер скопирован: '+paymentDetails.phone;}
 catch{const field=$('#payment-phone');if(field){field.focus();field.select();}if(status?.isConnected)status.textContent='Номер выделен. Скопируй его вручную.';}
}

function showCart(){const items=state.cart.map(getNote).filter(Boolean);if(!items.length){openModal(`<h2 class="dialog-title" id="dialog-title">Корзина пока пуста</h2><p class="dialog-description">Найди нужный предмет, посмотри фрагмент и добавь конспект в корзину.</p><button class="button" data-action="catalog">К конспектам ${icon('arrow')}</button>`);return;}
 openModal(`<h2 class="dialog-title" id="dialog-title">Твои будущие конспекты</h2><p class="dialog-description">Демонстрационная корзина · ${items.length} материал(ов)</p>${items.map(n=>`<div class="cart-item"><div><h3>${escapeHTML(n.title)}</h3><p>${escapeHTML(n.university)} · ${n.year} курс</p></div><strong>${money(n.price)}</strong><button class="icon-button" data-remove="${escapeHTML(n.id)}" aria-label="Удалить ${escapeHTML(n.title)}">${icon('close')}</button></div>`).join('')}<div class="cart-total"><span>Итого</span><span>${money(items.reduce((sum,n)=>sum+n.price,0))}</span></div><p class="cart-summary">Оплата переводом по реквизитам. На следующем шаге можно посмотреть номер и получателя или завершить демонстрационную покупку без перевода.</p><button class="button full" data-action="payment">Перейти к оплате ${icon('arrow')}</button>`);}
function checkout(){if(!state.cart.length){showCart();return;}state.purchased=[...new Set([...state.purchased,...state.cart])];state.cart=[];save();renderCatalog();openModal(`<div class="success-panel"><div class="success-icon">${icon('check')}</div><h2 class="dialog-title" id="dialog-title">Теперь всё в твоей библиотеке.</h2><p>Демопокупка завершена. Деньги не списывались. Открой материал, чтобы скачать прикреплённый PDF или учебный фрагмент. Демопокупка не подтверждает банковский перевод.</p><button class="button" data-action="library">Перейти в библиотеку ${icon('arrow')}</button></div>`);}
function downloadNote(id){const n=getNote(id);if(!n||!state.purchased.includes(id))return;const s=samples[n.sample];const text=`shpargalkakz — УЧЕБНЫЙ ДЕМОФРАГМЕНТ\n${n.title}\n\nПолный пакет не загружен. Этот файл — фрагмент для демонстрации сайта, а не купленный курс.\n\n${s.heading}\n\n${s.text}\n\n${s.formula}\n\n${s.example}\n\n${s.practice}\n`;const url=URL.createObjectURL(new Blob(['\ufeff'+text],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=`shpargalkakz-${id}-sample.txt`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('Учебный фрагмент подготовлен к скачиванию');}
function showMentor(id){const m=mentors.find(m=>m.id===id);if(!m)return;openModal(`<span class="demo-label">Демо-профиль · ${m.university}</span><h2 class="dialog-title" id="dialog-title">Запись к ментору: ${m.name}</h2><p class="dialog-description">${m.role} · ${m.time} · ${money(m.price)}</p><form class="booking-form" id="booking-form" data-mentor-id="${m.id}"><label>С чем тебе нужна помощь?<select name="service">${m.services.map(s=>`<option>${s}</option>`).join('')}</select></label><label>Учебный слот<select name="slot"><option>Будний день, 18:00 — пример слота</option><option>Будний день, 19:00 — пример слота</option><option>Выходной, 12:00 — пример слота</option></select></label><label>Твой вопрос<textarea name="goal" rows="3" maxlength="500" placeholder="Например: как описать учебный проект в резюме?" required></textarea></label><p>Это демонстрация: встреча не назначается, сообщение ментору не отправляется и деньги не списываются. Запись сохранится только в этом браузере.</p><button class="button full" type="submit">Создать демозапись ${icon('arrow')}</button></form>`);}
function showAbout(){openModal(`<h2 class="dialog-title" id="dialog-title">Учиться проще, вместе.</h2><p class="dialog-description">shpargalkakz — концепция платформы для студентов вузов Казахстана. Здесь можно найти конспекты по предмету и университету или обратиться к ментору за разбором резюме.</p><h3>Попробуй основные сценарии</h3><ol class="modal-list"><li>Найди конспект или шпаргалку и посмотри первую страницу.</li><li>Добавь в корзину, открой реквизиты и попробуй демопокупку без перевода.</li><li>Открой «Мою библиотеку» и скачай прикреплённый PDF или учебный фрагмент.</li><li>Выбери ментора и попробуй записаться на консультацию.</li><li>Создай свою карточку в разделе «Стать автором».</li></ol><div class="about-equation">1 000 ₸ = 800 ₸ автору + 200 ₸ платформе</div><p class="fine-print">Разделение выручки иллюстрирует предложенную бизнес-модель. Это интерактивная демонстрация, а не действующая торговая площадка. К карточкам «Шпаргалка» прикреплены PDF. Остальные материалы и профили менторов — примеры. Реквизиты указаны для перевода вне сайта; автоматическая проверка платежей не подключена. Демопокупка не подтверждает оплату. Данные хранятся локально в браузере.</p>`);}
function resetFilters(){filter={query:'',university:'Все вузы',category:'Все предметы',year:'all',sort:'recommended'};$('#search').value='';renderCatalog();}
function toCatalog(){if(location.hash!=='#catalog')location.hash='catalog';else navigate('catalog');}
document.addEventListener('click',event=>{
 const button=event.target.closest('button, a');if(!button)return;
 if (button.matches('.skip')) {
   event.preventDefault();
   document.querySelector('main').focus();
   return;
 }
 if (button.matches('.main-nav [data-route="catalog"]')) {
   event.preventDefault();
   if (location.hash !== '#catalog') history.pushState(null, '', '#catalog');
   navigate('catalog', false);
   document.querySelector('#catalog-section').scrollIntoView({block:'start'});
   return;
 }
 if (button.matches('.brand') && route === 'catalog') {
   event.preventDefault();
   window.scrollTo({top:0});
   return;
 }
 if(button.dataset.note){noteDetail(button.dataset.note);return;}
 if(button.dataset.favorite){const id=button.dataset.favorite;state.favorites=state.favorites.includes(id)?state.favorites.filter(x=>x!==id):[...state.favorites,id];save();renderCatalog();if(route==='library')renderLibrary();const visibleView=$(`#view-${route}`);const focusTarget=$$('[data-favorite]',visibleView).find(el=>el.dataset.favorite===id)||$('[data-favorite]',visibleView)||$('[data-library-tab="favorites"]',visibleView);focusTarget?.focus({preventScroll:true});toast(state.favorites.includes(id)?'Материал в избранном':'Материал удалён из избранного');return;}
 if(button.dataset.add){const id=button.dataset.add;if(!state.cart.includes(id)&&!state.purchased.includes(id))state.cart.push(id);save();noteDetail(id);toast('Добавлено в корзину');return;}
 if(button.dataset.remove){state.cart=state.cart.filter(id=>id!==button.dataset.remove);save();showCart();return;}
 if(button.dataset.download){downloadNote(button.dataset.download);return;}
 if(button.dataset.category){filter.category=button.dataset.category;renderCatalog();return;}
 if(button.dataset.university){filter.university=button.dataset.university;renderCatalog();$('#catalog-section').scrollIntoView({behavior:'smooth'});return;}
 if(button.dataset.search){filter.query=button.dataset.search;$('#search').value=filter.query;renderCatalog();$('#catalog-section').scrollIntoView({behavior:'smooth'});return;}
 if(button.dataset.mentor){showMentor(button.dataset.mentor);return;}
 if(button.dataset.libraryTab){libraryTab=button.dataset.libraryTab;renderLibrary();return;}
 if(button.dataset.cancelBooking){state.bookings=state.bookings.filter(b=>b.id!==button.dataset.cancelBooking);save();renderLibrary();toast('Демозапись отменена');return;}
 const action=button.dataset.action;if(!action)return;
 if(action==='close-dialog')$('#dialog').close();
 if(action==='about')showAbout();
 if(action==='cart')showCart();
 if(action==='payment')showPayment();
 if(action==='copy-payment')copyPayment();
 if(action==='checkout')checkout();
 if(action==='reset-filters')resetFilters();
 if(action==='catalog'){$('#dialog').close();toCatalog();}
 if(action==='library'||action==='favorites'){libraryTab=action==='favorites'?'favorites':'purchased';$('#dialog').close();if(location.hash!=='#library')location.hash='library';else navigate('library');}
 if(action==='reset-demo'){openModal(`<h2 class="dialog-title" id="dialog-title">Начать демонстрацию заново?</h2><p class="dialog-description">Будут удалены демопокупки, избранное, корзина, записи к менторам и созданные тобой карточки только на этом устройстве.</p><div class="detail-actions"><button class="button" data-action="confirm-reset">Сбросить демоданные</button><button class="button outline" data-action="close-dialog">Оставить</button></div>`);}
 if(action==='confirm-reset'){state={favorites:[],cart:[],purchased:[],custom:[],bookings:[]};save();renderCatalog();renderLibrary();$('#dialog').close();toast('Демоверсия готова к новому показу');}
});
$('#search-form').addEventListener('submit',event=>{event.preventDefault();filter.query=$('#search').value;renderCatalog();$('#catalog-section').scrollIntoView({behavior:'smooth'});});
$('#search').addEventListener('input',()=>{filter.query=$('#search').value;renderCatalog();});
$('#university').addEventListener('change',event=>{filter.university=event.target.value;renderCatalog();});
$('#course').addEventListener('change',event=>{filter.year=event.target.value;renderCatalog();});
$('#sort').addEventListener('change',event=>{filter.sort=event.target.value;renderCatalog();});
$('#author-price').addEventListener('input',event=>{const price=Number(event.target.value);$('#author-income').textContent=Number.isFinite(price)&&price>=100&&price<=100000?money(Math.round(price*.8)):'—';});
$('#author-form').addEventListener('submit',event=>{event.preventDefault();const form=event.currentTarget;if(!form.reportValidity())return;const data=new FormData(form),title=String(data.get('title')).trim(),description=String(data.get('description')).trim(),price=Number(data.get('price'));if(!title||!description){toast('Укажи название и темы материала');return;}if(state.custom.length>=30){toast('В демоверсии доступно 30 карточек. Сбрось демоданные, чтобы начать заново.');return;}state.custom.unshift({id:'custom-'+crypto.randomUUID(),title,description,price,university:data.get('university'),category:data.get('category'),year:Number(data.get('year'))});save();resetFilters();form.reset();$('#author-status').textContent='Готово! Демо-карточка добавлена в каталог на этом устройстве.';toast('Демо-карточка добавлена в каталог');toCatalog();setTimeout(()=>$('#catalog-section').scrollIntoView({behavior:'smooth'}),50);});
document.addEventListener('submit',event=>{if(event.target.id!=='booking-form')return;event.preventDefault();const form=event.target;if(!form.reportValidity())return;const data=new FormData(form),goal=String(data.get('goal')).trim();if(!goal){toast('Коротко опиши свой вопрос');return;}if(state.bookings.length>=50){toast('Достигнут лимит демозаписей. Отмени одну в библиотеке.');return;}state.bookings.push({id:crypto.randomUUID(),mentor:form.dataset.mentorId,goal,slot:data.get('slot'),service:data.get('service')});save();openModal(`<div class="success-panel"><div class="success-icon">${icon('check')}</div><h2 class="dialog-title" id="dialog-title">Демозапись сохранена.</h2><p>Ты прошёл сценарий записи. Реальная встреча не назначена. Найти и отменить пример можно в «Моей библиотеке», в разделе «Записи к менторам».</p><button class="button" data-action="view-bookings">Посмотреть запись ${icon('arrow')}</button></div>`);});
document.addEventListener('click',event=>{if(event.target.closest('[data-action="view-bookings"]')){libraryTab='bookings';$('#dialog').close();if(location.hash!=='#library')location.hash='library';else navigate('library');}});
$('#dialog').addEventListener('click',event=>{if(event.target===$('#dialog')){const rect=$('#dialog').getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)$('#dialog').close();}});
window.addEventListener('hashchange',()=>navigate(location.hash.slice(1)));
renderCatalog();renderMentors();updateCounts();navigate(location.hash.slice(1)||'catalog',false);
