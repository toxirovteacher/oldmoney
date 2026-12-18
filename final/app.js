/* ONE ENGINE FOR EVERY STORE. Nothing about a shop is written here: names, photos, prices, texts and colours come from
   the store's own store.js, photos.js and theme.css. Do not put a shop's data into this file. */
const STORE=window.STORE,PHOTOS=window.PHOTOS||{},LOGO=window.LOGO||{};
const NAME=STORE.name,KEYP=STORE.id+'-',API=STORE.server||null;
/* database objects carry the store's own prefix, so shops never mix */
const tbl=n=>API.u+'/rest/v1/'+API.p+'_'+n,rpcU=n=>API.u+'/rest/v1/rpc/'+API.p+'_'+n;
const apiH=x=>Object.assign({apikey:API.k,Authorization:'Bearer '+API.k,'Content-Type':'application/json'},x);

/* ================= STORE DATA, CHECKED AND COMPLETED =================
   A shop may have no looks, no colours, one size, no price or no photo of a colour: the gaps are filled here once,
   so the pages below never have to ask. */
const ONE='Standart'; /* the size of things that have no sizes */
const F=STORE.facts||{};
const CATS=(STORE.cats||[]).map(c=>c.id),CATN={};(STORE.cats||[]).forEach(c=>{CATN[c.id]=c});
const GROUPS=STORE.sizeGroups||[]; /* [{id,ru,uz,list,kind}] : "my sizes" and the size filter */
const COL=STORE.colors||{};
const P=(STORE.products||[]).map(p=>{const q=Object.assign({kw:'',dr:'',du:''},p);
 q.colors=(p.colors||[]).filter(c=>COL[c]);q.ph=Object.assign({},p.ph);if(p.photos)q.ph['']=p.photos;
 if(!p.models){const all=[...new Set(Object.values(q.ph).flat().concat(p.more||[]))];(q.colors.length?q.colors:['']).forEach(c=>{if(!(q.ph[c]||[]).length){q.ph[c]=all.length?all:['none'];if(c)(q.rep=q.rep||{})[c]=1}})}
 if(!(q.sizes||[]).length)q.sizes=[ONE];q.sizes=q.sizes.map(String);
 if(p.sz==null){const g=GROUPS.find(g=>q.sizes.every(z=>g.list.includes(z)));q.sz=g?g.id:''}
 if(!CATS.includes(q.cat)&&CATS.length)q.cat=CATS[0];
 q.price=p.price>0?p.price:0;return q});
{const o=STORE.order||P.map(p=>p.id);P.forEach((p,i)=>{const k=o.indexOf(p.id);p.o=k<0?900+i:k})}
const LOOKS=(STORE.looks||[]).filter(l=>l.slots&&l.slots.length>1&&l.slots.every(s=>P.some(p=>p.id===s.pid)))
 .map(l=>Object.assign({occ:[],style:[],tone:[]},l,{combo:l.img==null||!l.hs?1:0,img:l.hs&&l.img!=null?l.img:null,slots:l.slots.map(s=>Object.assign({color:''},s,{alts:(s.alts||[]).filter(a=>P.some(p=>p.id===a))}))}));
const HAS={looks:LOOKS.length>0,sty:LOOKS.length>2&&LOOKS.some(l=>l.occ.length),cmp:LOOKS.length>1,delivery:F.delivery!==false,pickup:!!F.addr&&F.pickup!==false,sizes:GROUPS.length>0};
const HOME=STORE.home||{};
/* sizes of one kind (clothes, shoes, other) that the shop really has */
const kindSizes=k=>[...new Set(GROUPS.filter(g=>(g.kind||'clothes')===k).flatMap(g=>g.list))].filter(z=>P.some(p=>p.sizes.includes(z)));
const ALLSZ=[...new Set([...GROUPS.flatMap(g=>g.list),...P.flatMap(p=>p.sizes)])];

/* ================= TRANSLATION DICTIONARIES =================
   Uzbek strings are typed with ASCII apostrophes and converted once at start (see uzq in core.js). */
const plRu=(n,a,b,c)=>n+' '+(n%10===1&&n%100!==11?a:(n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?b:c));
const T={
ru:{brH:'В каком филиале есть?',brP:'Позвоните в нужный филиал, он сразу ответит.',brAsk:'Спросить в Telegram',brT:'Филиалы',brQ:'Филиал',rlH:'Видел в Instagram?',rlP:'Нажмите на видео: вещи из него и цены уже здесь.',rlT:'В этом видео',rlGo:'Смотреть видео',rlIn:'Есть в видео',rlAll:'Все видео',szDemo:'Размеры показаны для примера. Точный размер скажет магазин.',wasA:'Старая цена',cur:'сум',demoTag:'демо',skip:'К содержимому',langA:'Язык',
 homeT8:'Главная',modeT8:'Оформление',dayT8:'День',nightT8:'Ночь',toDay8:'Включить дневной режим',toNight8:'Включить ночной режим',langT8:'Язык',
 catalog:'Каталог',looks:'Образы',store:'Магазин',cart:'Корзина',saved:'Избранное',savedS:'Избранное',
 
 heroB1:'Смотреть каталог',heroB2:'Готовые образы',
 catsH:'Разделы',
 items:n=>plRu(n,'вещь','вещи','вещей'),nModels:n=>plRu(n,'модель','модели','моделей'),nColors:n=>plRu(n,'цвет','цвета','цветов'),
 sigP:'Нажмите на точку на фото: увидите вещь и цену. В образе можно менять размер и цвет каждой вещи, убирать лишнее и сразу видеть сумму.',
 lookTotal:'Образ целиком',allLooks:'Все образы',lCustom:'Настроить образ',
 
 asSizeH:'Ваши размеры',asSizeB:'Сохранить размеры',asSizeB2:'Изменить размеры',
 styH:'Подберём образ для вас',asStyP:'Четыре коротких вопроса: куда, в каком стиле, какие цвета и бюджет. В ответ — образы из каталога с ценами.',asStyB:'Подобрать образ',stylist:'Подбор образа',
 stL:'Приходите примерить: размер подскажут на месте.',
 st1:'Адрес',st2:'Часы работы',st6:'Доставка',daily:'Ежедневно',
 callB:'Позвонить',stB:'Написать в Telegram',mapB:'Найти на карте',copyAddr:'Скопировать адрес',copiedAddr:'Адрес скопирован',
 ftOrder:'Заказ',coop:'Сотрудничество',mySizes:'Мои размеры',
 
 allCats:'Всё',cats:'Разделы',search:'Поиск',sortL:'Сортировка',
 s_new:'Рекомендуем',s_date:'Сначала новые',s_up:'Сначала дешевле',s_down:'Сначала дороже',fClothes:'Размер одежды',fShoes:'Размер обуви',
 color:'Цвет',colors:'Цвета',size:'Размер',rmFilter:'Убрать фильтр',resetAll:'Сбросить всё',noRes:'Ничего не нашлось',noResP:'Попробуйте другой запрос или откройте раздел целиком.',
 zoomA:'Увеличить фото {k} из {n}',repNote:'Фото этого цвета ({c}) пока нет: показаны другие цвета модели. Точный цвет уточните у менеджера.',
 mModel:'Модель',pickModel:'выберите по фото',yours:'ваш',mineNA:'Вашего размера {s} в этой вещи нет.',sizeGuide:'Как выбрать размер',
 add:'Добавить в корзину',addS:'В корзину',pick:'Выберите размер',askAvail:'Спросить о наличии',askFit:'Примерить в магазине',share:'Поделиться',
 aDesc:'Описание',a3:'Состав',compAsk:'Состав этой вещи уточните у менеджера.',askTg:'Написать в Telegram',
 a1:'Доставка',
a2:'Примерка и самовывоз',
 inLooks:'В образах',rangeNote:'Точная цена зависит от выбранной модели. Менеджер подтвердит стоимость.',
 details:'Подробнее',close:'Закрыть',prev:'Предыдущее фото',next:'Следующее фото',zoom:'Увеличить',
 wishOn:'Добавить в избранное',wishOff:'Убрать из избранного',wishAdded:'Добавлено в избранное',wishRemoved:'Убрано из избранного',
 eSize:'Выберите размер.',eModel:'Выберите модель по фото.',eColor:'Выберите цвет.',eSizeGone:'В этом цвете нет выбранного размера. Выберите размер заново.',eCombo:'Такого сочетания нет. Проверьте размер и цвет.',
 added:'Добавлено в корзину',copied:'Скопировано',copyFail:'Не удалось скопировать',copiedLink:'Описание и ссылка скопированы',copiedDesc:'Описание вещи скопировано',
 lkP:'Готовые сочетания из вещей магазина. Откройте образ, выберите размер каждой вещи и уберите то, что не нужно.',
 comboH:'Сочетания из каталога',comboP:'У этих сочетаний нет общего фото, поэтому вещи показаны по отдельности.',comboNote:'Общего фото этого сочетания нет: вещи показаны по отдельности.',
 lookAlt:'Образ «{n}»',swapNote:'На фото: {a}',colNote:'На фото цвет: {c}',pickShort:'не выбран',lRemove:'Убрать из образа',lReturn:'Вернуть в образ',lChoose:'Размер и цвет',inLook:'В образе',replace:'Заменить на',
 lkCount:'Выбрано вещей: {a} из {b}',total:'Итого',lkMiss:'Выберите размер или цвет',lAdd:'Добавить выбранное в корзину',lNone:'В образе не осталось вещей',lAsk:'Спросить об образе',
 lReset:'Вернуть как на фото',lResetOk:'Образ возвращён к исходному',lkHint:'Нажмите на точку на фото или настройте вещи в списке. Размер у каждой вещи свой.',lkHintC:'Настройте вещи в списке. Размер у каждой вещи свой.',
 lNeedSize:'Выберите размер: {p}',lkNeed:'Выберите размер для каждой вещи',lAdded:'В корзину добавлено вещей: {n}',
 o_uni:'В университет',o_work:'На работу',o_everyday:'На каждый день',o_meeting:'На деловую встречу',o_special:'На особый случай',
 less:'Меньше',more:'Больше',done:'Готово',edit:'Изменить',remove:'Удалить',removed:'Удалено: {p}',undo:'Вернуть',cleared:'Корзина очищена',
 totalEst:'Итого, ориентировочно',totalConf:'Из них точная сумма',
 noStorage:'Браузер не разрешает сохранять данные. Корзина работает, пока открыта эта вкладка.',empty:'В корзине пока пусто.',emptyB:'Перейти в каталог',
 checkout:'Оформить заказ',continue:'Продолжить покупки',clear:'Очистить корзину',
 mQty:'Количество',mPrice:'Цена',mSum:'Сумма',mToConfirm:'цена уточняется',mAskModel:'модель уточнить',mAskColor:'цвет уточнить',
 coT:"Оформление заказа",coLead:"Заполните и нажмите «Отправить заказ». Магазин позвонит, чтобы подтвердить.",
 name:'Имя',phone:'Телефон',addr:'Адрес доставки',how:'Как получить заказ',
 mDelivery:'Доставка',mPickup:'Самовывоз из магазина',note:'Комментарий',optional:'необязательно',
 coPrivacy:"Имя, телефон и адрес отправляются только вместе с заказом и не сохраняются на этом телефоне.",yourOrder:'Ваш заказ',
 sumConfirm:'Наличие и итоговую сумму подтверждает менеджер.',editCart:'Изменить корзину',delivAsk:'Район и стоимость доставки подтвердит менеджер.',
 eName:'Введите ваше имя.',eNameC:'В имени могут быть только буквы, пробел, дефис и апостроф.',ePhone:'Введите номер телефона полностью.',ePhoneC:'В номере могут быть только цифры, пробелы, скобки и дефисы.',ePhoneL:'В номере должно быть 9 цифр после +998.',eAddr:'Введите адрес доставки.',
 
 
 
 
 again:'Вернуться в каталог',
 
 qAvail:'Здравствуйте! Интересует: {p}.',qAvailSize:'Размер {s} есть в наличии?',qFit:'Здравствуйте! Хочу примерить в магазине: {p}.',qFitSize:'Размер {s} есть?',
 qSize:'Здравствуйте! Хочу заказать: {p}.',qSizeMine:'Обычно ношу {s}.',qSizeEnd:'Какой размер посоветуете?',qSizeGen:'Здравствуйте! Помогите подобрать размер.',qFitClose:'Люблю посадку по фигуре.',qFitRelaxed:'Люблю свободную посадку.',
 
 
 
 
 
 
 
 
 
 fitH:'Хотите примерить?',fitP:'Выберите вещь и размер: мы подготовим вопрос менеджеру. Это запрос, а не бронь.',fitWhat:'Вещь',fitAny:'Подскажут на месте',fitB:'Спросить о примерке',fitN:'Вещь отложат только после ответа менеджера.',
 savedEmpty:'Здесь появятся вещи, которые вы отметите сердечком.',recent:'Вы недавно смотрели',recentClear:'Очистить историю просмотров',recentCleared:'История очищена',
 zNone:'Размеры не сохранены.',zLead:'Отметьте размеры, которые носите обычно. Мы выделим их в каталоге и в образах.',
 zLocal:'Размеры хранятся только на этом устройстве.',zClear:'Очистить размеры',zCleared:'Размеры очищены',
 gLead:'Точных мерок каждой вещи на сайте пока нет, поэтому надёжнее всего спросить менеджера. Чтобы он ответил быстро, снимите четыре мерки:',
 g1:'Обхват груди: по самым выступающим точкам, лента горизонтально.',g2:'Обхват талии: там, где носите пояс брюк.',g3:'Рост.',g4:'Для обуви: длина стопы от пятки до большого пальца.',
 gFit:'Какую посадку вы любите?',gFit0:'Не важно',gFit1:'По фигуре',gFit2:'Свободнее',gNoChart:'По росту и весу точный размер не определить: менеджер сверит ваши мерки с вещью в магазине.',gAsk:'Спросить про размер в Telegram',
 styLead:'Простой подбор по правилам: мы сравниваем ваши ответы с образами из каталога.',styStep:'Вопрос {a} из {b}',styQ0:'Куда собираетесь?',styQ1:'Какой стиль ближе?',styQ2:'Какие цвета предпочитаете?',styQ3:'Бюджет на образ',
 y_classic:'Классика',y_smart:'Смарт-кэжуал',y_minimal:'Минимализм',y_relaxed:'Расслабленный',n_black:'Чёрный и графит',n_navy:'Тёмно-синий',n_beige:'Бежевый и кремовый',n_brown:'Коричневый',n_any:'Без предпочтений',
 upTo:'До {n}',noLimit:'Без ограничения',back:'Назад',styRes:'Вам подойдёт',styNone:'Точного совпадения нет',styNoneP:'Посмотрите все образы: каждый можно настроить под себя.',
 styRule:'Подбор по простым правилам, без искусственного интеллекта.',styWhy:'Почему подошёл',styOver:'Дороже выбранного бюджета на {n}.',
 stySzNone:'Сохраните свои размеры, и мы покажем, есть ли они в этих вещах.',stySzBad:'Вашего размера нет в',stySzOk:'Ваши размеры есть во всех вещах образа (наличие подтвердит менеджер).',styAgain:'Пройти заново',
 nfH:'Страница не найдена',nfP:'Возможно, вещь убрали из каталога или ссылка неполная.'},
uz:{brH:"Qaysi filialda bor?",brP:"Kerakli filialga qo'ng'iroq qiling, darrov aytishadi.",brAsk:"Telegramda so'rash",brT:"Filiallar",brQ:"Filial",rlH:"Instagramda ko'rdingizmi?",rlP:"Videoni bosing: undagi kiyimlar va narxlar shu yerda.",rlT:"Shu videoda",rlGo:"Videoni ko'rish",rlIn:"Videoda bor",rlAll:"Barcha videolar",szDemo:"O'lchamlar namuna uchun. Aniq o'lchamni do'kon aytadi.",wasA:'Eski narxi',cur:"so'm",demoTag:'demo',skip:"Asosiy qismga o'tish",langA:'Til',
 homeT8:'Asosiy',modeT8:"Ko'rinish",dayT8:'Kun',nightT8:'Tun',toDay8:'Kunduzgi rejimni yoqish',toNight8:'Tungi rejimni yoqish',langT8:'Til',
 catalog:'Katalog',looks:'Obrazlar',store:"Do'kon",cart:'Savat',saved:'Saqlanganlar',savedS:'Saqlangan',
 
 heroB1:"Katalogni ko'rish",heroB2:'Tayyor obrazlar',
 catsH:"Bo'limlar",
 items:n=>n+' ta kiyim',nModels:n=>n+' ta model',nColors:n=>n+' ta rang',
 sigP:"Rasmdagi nuqtani bosing: kiyim va narxini ko'rasiz. Obrazda har bir kiyimning o'lchami va rangini o'zgartirish, keraksizini olib tashlash va jami summani darhol ko'rish mumkin.",
 lookTotal:"To'liq obraz",allLooks:'Barcha obrazlar',lCustom:'Obrazni sozlash',
 
 asSizeH:"O'lchamlaringiz",asSizeB:"O'lchamlarni saqlash",asSizeB2:"O'lchamlarni o'zgartirish",
 styH:'Sizga mos obrazni topamiz',asStyP:"To'rtta qisqa savol: qayerga, qaysi uslubda, qanday ranglar va byudjet. Javobda katalogdagi obrazlar narxlari bilan.",asStyB:'Obraz tanlash',stylist:'Obraz tanlash',
 stL:"Kelib kiyib ko'ring: o'lchamni joyida tanlab beramiz.",
 st1:'Manzil',st2:'Ish vaqti',st6:'Yetkazib berish',daily:'Har kuni',
 callB:"Qo'ng'iroq qilish",stB:'Telegramda yozish',mapB:'Xaritadan topish',copyAddr:'Manzilni nusxalash',copiedAddr:'Manzil nusxalandi',
 ftOrder:'Buyurtma',coop:'Hamkorlik',mySizes:"Mening o'lchamlarim",
 
 allCats:'Hammasi',cats:"Bo'limlar",search:'Qidiruv',sortL:'Saralash',
 s_new:'Tavsiya etamiz',s_date:'Avval yangilari',s_up:'Avval arzonlari',s_down:'Avval qimmatlari',fClothes:"Kiyim o'lchami",fShoes:"Poyabzal o'lchami",
 color:'Rang',colors:'Ranglar',size:"O'lcham",rmFilter:'Filtrni olib tashlash',resetAll:'Hammasini tozalash',noRes:'Hech narsa topilmadi',noResP:"Boshqa so'z bilan qidiring yoki bo'limni to'liq oching.",
 zoomA:'{n} tadan {k}-rasmni kattalashtirish',repNote:"Bu rangdagi ({c}) rasm hozircha yo'q: modelning boshqa ranglari ko'rsatilgan. Aniq rangni menejerdan so'rang.",
 mModel:'Model',pickModel:'rasmdan tanlang',yours:'sizniki',mineNA:"Bu kiyimda sizning {s} o'lchamingiz yo'q.",sizeGuide:"O'lchamni qanday tanlash",
 add:"Savatga qo'shish",addS:'Savatga',pick:"O'lchamni tanlang",askAvail:"Mavjudligini so'rash",askFit:"Do'konda kiyib ko'rish",share:'Ulashish',
 aDesc:'Tavsif',a3:'Tarkibi',compAsk:"Bu kiyimning tarkibini menejerdan so'rang.",askTg:'Telegramda yozish',
 a1:'Yetkazib berish',
a2:"Kiyib ko'rish va olib ketish",
 inLooks:'Obrazlarda',rangeNote:"Aniq narx tanlangan modelga bog'liq. Menejer narxni tasdiqlaydi.",
 details:'Batafsil',close:'Yopish',prev:'Oldingi rasm',next:'Keyingi rasm',zoom:'Kattalashtirish',
 wishOn:"Saqlanganlarga qo'shish",wishOff:'Saqlanganlardan olib tashlash',wishAdded:"Saqlanganlarga qo'shildi",wishRemoved:'Saqlanganlardan olib tashlandi',
 eSize:"O'lchamni tanlang.",eModel:'Rasmdan modelni tanlang.',eColor:'Rangni tanlang.',eSizeGone:"Bu rangda tanlangan o'lcham yo'q. O'lchamni qaytadan tanlang.",eCombo:"Bunday variant yo'q. O'lcham va rangni tekshiring.",
 added:"Savatga qo'shildi",copied:'Nusxalandi',copyFail:"Nusxalab bo'lmadi",copiedLink:'Tavsif va havola nusxalandi',copiedDesc:'Kiyim tavsifi nusxalandi',
 lkP:"Obrazni tanlang. Har bir kiyim uchun o‘lchamni alohida belgilashingiz va keraksizini olib tashlashingiz mumkin.",
 comboH:"Katalogdan uyg'unliklar",comboP:"Bu uyg'unliklarning umumiy rasmi yo'q, shuning uchun kiyimlar alohida ko'rsatilgan.",comboNote:"Bu uyg'unlikning umumiy rasmi yo'q: kiyimlar alohida ko'rsatilgan.",
 lookAlt:'«{n}» obrazi',swapNote:'Rasmda: {a}',colNote:'Rasmdagi rang: {c}',pickShort:'tanlanmagan',lRemove:'Obrazdan olib tashlash',lReturn:'Obrazga qaytarish',lChoose:"O'lcham va rang",inLook:'Obrazda',replace:'Almashtirish',
 lkCount:'Tanlangan kiyimlar: {b} tadan {a} ta',total:'Jami',lkMiss:"Rang yoki o‘lchamni tanlang",lAdd:"Tanlanganlarni savatga qo'shish",lNone:'Obrazda kiyim qolmadi',lAsk:"Obraz haqida so'rash",
 lReset:'Rasmdagidek qaytarish',lResetOk:'Obraz dastlabki holatiga qaytarildi',lkHint:"Rasmdagi nuqtani bosing yoki ro'yxatdagi kiyimlarni sozlang. Har bir kiyimning o'lchami alohida.",lkHintC:"Ro'yxatdagi kiyimlarni sozlang. Har bir kiyimning o'lchami alohida.",
 lNeedSize:"O'lchamni tanlang: {p}",lkNeed:"Har bir kiyim uchun o'lchamni tanlang",lAdded:"Savatga {n} ta kiyim qo'shildi",
 o_uni:'Universitetga',o_work:'Ishga',o_everyday:'Har kunga',o_meeting:'Ish uchrashuviga',o_special:'Maxsus tadbirga',
 less:'Kamaytirish',more:"Ko'paytirish",done:'Tayyor',edit:"O'zgartirish",remove:"O'chirish",removed:"O'chirildi: {p}",undo:'Qaytarish',cleared:'Savat tozalandi',
 totalEst:'Jami, taxminan',totalConf:'Shundan aniq summa',
 noStorage:"Brauzer ma'lumotni saqlashga ruxsat bermayapti. Savat shu sahifa ochiq turguncha ishlaydi.",empty:"Savat hozircha bo'sh.",emptyB:"Katalogga o'tish",
 checkout:'Buyurtma berish',continue:'Xaridni davom ettirish',clear:'Savatni tozalash',
 mQty:'Soni',mPrice:'Narxi',mSum:'Summa',mToConfirm:'narx aniqlanadi',mAskModel:'model aniqlanadi',mAskColor:'rang aniqlanadi',
 coT:"Buyurtma berish",coLead:"To'ldiring va «Buyurtmani yuborish»ni bosing. Do'kon tasdiqlash uchun qo'ng'iroq qiladi.",
 name:'Ism',phone:'Telefon',addr:'Yetkazib berish manzili',how:'Buyurtmani qanday olasiz',
 mDelivery:'Yetkazib berish',mPickup:"Do'kondan olib ketish",note:'Izoh',optional:'ixtiyoriy',
 coPrivacy:"Ism, telefon va manzil faqat buyurtma bilan birga yuboriladi, bu telefonda saqlanmaydi.",yourOrder:'Buyurtmangiz',
 sumConfirm:'Mavjudligi va yakuniy summani menejer tasdiqlaydi.',editCart:"Savatni o'zgartirish",delivAsk:'Hudud va yetkazib berish narxini menejer tasdiqlaydi.',
 eName:'Ismingizni kiriting.',eNameC:"Ismda faqat harf, bo'sh joy, defis va apostrof bo'lishi mumkin.",ePhone:"Telefon raqamingizni to'liq kiriting.",ePhoneC:"Raqamda faqat raqam, bo'sh joy, qavs va defis bo'lishi mumkin.",ePhoneL:"Telefon raqami +998 dan keyin 9 ta raqamdan iborat bo'lishi kerak.",eAddr:'Yetkazib berish manzilini kiriting.',
 
 
 
 
 again:'Katalogga qaytish',
 
 qAvail:'Assalomu alaykum! Meni qiziqtiryapti: {p}.',qAvailSize:"{s} o'lchami mavjudmi?",qFit:"Assalomu alaykum. Ushbu mahsulotni do'konda kiyib ko'rmoqchiman: {p}.",qFitSize:"{s} o'lchami mavjudmi?",
 qSize:'Assalomu alaykum. Men buyurtma qilmoqchiman: {p}.',qSizeMine:"Odatda {s} o'lcham kiyaman.",qSizeEnd:"Qaysi o'lchamni tavsiya qilasiz?",qSizeGen:"Assalomu alaykum! O'lcham tanlashda yordam bering.",qFitClose:'Menga gavdaga mos turadigan kiyim yoqadi.',qFitRelaxed:'Menga erkinroq kiyim yoqadi.',
 
 
 
 
 
 
 
 
 
 fitH:"Kiyib ko'rmoqchimisiz?",fitP:"Kiyim va o'lchamni tanlang: menejerga savol tayyorlaymiz. Bu so'rov, bron emas.",fitWhat:'Kiyim',fitAny:'Joyida tanlab berishadi',fitB:"Kiyib ko'rish haqida so'rash",fitN:"Kiyim faqat menejer javob bergandan keyin olib qo'yiladi.",
 savedEmpty:"Yurakcha bilan belgilagan kiyimlaringiz shu yerda paydo bo'ladi.",recent:"Yaqinda ko'rganlaringiz",recentClear:"Ko'rishlar tarixini tozalash",recentCleared:'Tarix tozalandi',
 zNone:"O'lchamlar saqlanmagan.",zLead:"Odatda kiyadigan o'lchamlaringizni belgilang. Ularni katalogda va obrazlarda ajratib ko'rsatamiz.",
 zLocal:"O'lchamlar faqat shu qurilmada saqlanadi.",zClear:"O'lchamlarni tozalash",zCleared:"O'lchamlar tozalandi",
 gLead:"Saytda har bir kiyimning aniq o'lchovlari hozircha yo'q, shuning uchun eng ishonchlisi menejerdan so'rash. U tez javob berishi uchun to'rtta o'lchovni oling:",
 g1:"Ko'krak aylanasi: eng chiqib turgan nuqtalardan, lenta gorizontal holda.",g2:'Bel aylanasi: shim kamari turadigan joydan.',g3:"Bo'yingiz.",g4:'Poyabzal uchun: tovondan bosh barmoq uchigacha oyoq uzunligi.',
 gFit:'Kiyim qanday turishini yoqtirasiz?',gFit0:"Farqi yo'q",gFit1:'Gavdaga mos',gFit2:'Erkinroq',gNoChart:"Bo'y va vazn bo'yicha aniq o'lchamni aytib bo'lmaydi: menejer o'lchovlaringizni do'kondagi kiyim bilan solishtiradi.",gAsk:"O'lcham haqida Telegramda so'rash",
 styLead:"Qoidalar bo'yicha oddiy tanlov: javoblaringizni katalogdagi obrazlar bilan solishtiramiz.",styStep:'{b} tadan {a}-savol',styQ0:'Qayerga kiyasiz?',styQ1:'Qaysi uslub yaqinroq?',styQ2:"Qaysi ranglarni afzal ko'rasiz?",styQ3:'Obraz uchun byudjet',
 y_classic:'Klassik',y_smart:'Smart-kejual',y_minimal:'Minimalizm',y_relaxed:'Erkin',n_black:"Qora va to'q kulrang",n_navy:"To'q ko'k",n_beige:'Bej va krem',n_brown:'Jigarrang',n_any:"Farqi yo'q",
 upTo:'{n} gacha',noLimit:'Cheklovsiz',back:'Orqaga',styRes:'Sizga mos keladi',styNone:"Aniq mos keladigani yo'q",styNoneP:"Barcha obrazlarni ko'ring: har birini o'zingizga moslab sozlash mumkin.",
 styRule:"Oddiy qoidalar bo'yicha tanlov, sun'iy intellektsiz.",styWhy:'Nega mos',styOver:'Tanlangan byudjetdan {n} qimmat.',
 stySzNone:"O'lchamlaringizni saqlang, biz ular bu kiyimlarda bor-yo'qligini ko'rsatamiz.",stySzBad:"Sizning o'lchamingiz yo'q",stySzOk:"O'lchamlaringiz obrazdagi barcha kiyimlarda bor (mavjudligini menejer tasdiqlaydi).",styAgain:'Qaytadan boshlash',
 nfH:'Sahifa topilmadi',nfP:"Kiyim katalogdan olib tashlangan yoki havola to'liq emas bo'lishi mumkin."}
};

/* Texts that mention the shop. Each has a neutral version built from the facts; store.js may replace any text (STORE.text). */
const HOURS=F.open?F.open+'–'+F.close:'',fact=(o,l)=>o?(typeof o==='string'?o:o[l]||o.ru||''):'';
const GEN={ru:(a=fact(F.addr,'ru'),d=F.delivery||{},ds=fact(d.short,'ru')||'Доставка: условия подтвердит магазин',dn=fact(d.note,'ru')||'Срок и стоимость доставки подтвердит магазин.')=>({
 season:fact(STORE.tagline,'ru')||'Мужская одежда',heroAlt:NAME,storeAlt:NAME,f1:ds,a1p:dn,how1:dn,how2:[a,HOURS].filter(Boolean).join(' · '),
 stT:fact(F.place,'ru')||'Магазин',sumPickup:'Самовывоз: '+a+'.',sumDelivery:dn,drawerNote:'Наличие и размер магазин подтвердит по телефону.',
 qHello:`Здравствуйте! Пишу с сайта ${NAME}.`,qLook:`Здравствуйте! Интересует образ «{n}» с сайта ${NAME}. Есть ли в наличии?`,
 fine:`Демонстрационный сайт для ${NAME}, не официальный сайт магазина. ${API?'Заказы с этого сайта попадают только на демонстрационную страницу администратора.':'Заказы с этого сайта никуда не отправляются.'}`,
 searchPh:'Поиск по каталогу',try11:'Попробуйте другое слово.',smsP13:`${NAME}: код {c}`,recPop:'Смотрите также',askP:'Цена по запросу',askNote:'Цену скажет магазин.',
 asSizeP:'Сохраните размеры, которые носите. Сайт отметит их в каждой вещи'+(HAS.looks?' и в образах.':'.'),fOther:'Размер',galN:'фото',
 ePrev12:'Предыдущий заказ {r} уже дошёл до магазина. Проверьте его. Если нужен ещё один, отправьте снова.',instAsk7:'уточните'}),
uz:(a=fact(F.addr,'uz'),d=F.delivery||{},ds=fact(d.short,'uz')||"Yetkazib berish shartini do'kon aytadi",dn=fact(d.note,'uz')||"Yetkazib berish vaqti va narxini do'kon tasdiqlaydi.")=>({
 season:fact(STORE.tagline,'uz')||'Erkaklar kiyimlari',heroAlt:NAME,storeAlt:NAME,f1:ds,a1p:dn,how1:dn,how2:[a,HOURS].filter(Boolean).join(' · '),
 stT:fact(F.place,'uz')||"Do'kon",sumPickup:'Olib ketish: '+a+'.',sumDelivery:dn,drawerNote:"Mavjudligi va o'lchamni do'kon telefonda tasdiqlaydi.",
 qHello:`Assalomu alaykum! ${NAME} saytidan yozyapman.`,qLook:`Assalomu alaykum! ${NAME} saytidagi «{n}» obrazi qiziqtiryapti. Mavjudmi?`,
 fine:`${NAME} uchun namoyish sayti, do'konning rasmiy sayti emas. ${API?'Bu saytdagi buyurtmalar faqat namoyish uchun qilingan admin sahifasiga tushadi.':'Bu saytdagi buyurtmalar hech qayerga yuborilmaydi.'}`,
 searchPh:'Katalogdan qidirish',try11:"Boshqa so'z bilan qidirib ko'ring.",smsP13:`${NAME}: kod {c}`,recPop:"Yana ko'ring",askP:"Narxi so'raladi",askNote:"Narxini do'kon aytadi.",
 asSizeP:"Odatda kiyadigan o'lchamlaringizni saqlang. Sayt ularni har bir kiyimda"+(HAS.looks?" va obrazlarda":'')+" belgilab ko'rsatadi.",fOther:"O'lcham",galN:'rasm',
 ePrev12:"Oldingi {r} buyurtmangiz do'konga yetib borgan. Uni tekshiring. Yana bittasi kerak bo'lsa, qayta yuboring.",instAsk7:"so'rang"})};

/* ================= HELPERS ================= */
const $=(s,r)=>(r||document).querySelector(s), $$=(s,r)=>[...(r||document).querySelectorAll(s)];
const NB=' ';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* Uzbek apostrophes: o‘ g‘ get U+2018, the tutuq belgisi gets U+2019 (both are in the embedded fonts) */
const uzq=s=>s.replace(/([OoGg])'/g,'$1‘').replace(/'/g,'’');
const RM=()=>true; /* final demo: calm everywhere, no scroll effects, wipes, custom cursor or smooth-scroll */
const DESK=()=>innerWidth>=1000;
const by=id=>P.find(p=>p.id===id);
const lookBy=id=>LOOKS.find(l=>l.id===id);
const noSize=p=>p.sizes.length===1&&p.sizes[0]===ONE;
/* things without sizes: no size buttons, unless it is sold out (then the button opens "tell me when it is back") */
const hideSz=(p,c,v)=>noSize(p)&&stOf(p,vOf(p,c,v),ONE)!=='out';
const szT=z=>!z||z===ONE?'':t('size')+' '+z;
const sizesOf=(p,color)=>(p.sizesBy&&p.sizesBy[color])||p.sizes;

/* ================= APPLICATION STATE ================= */
const KEY=KEYP+'bag-1',SKEY=KEYP+'session-1'; /* every shop on this address has its own keys */
const noSizes=()=>Object.fromEntries(GROUPS.map(g=>[g.id,'']));
const S={lang:null,visited:false,cart:[],saved:[],recent:[],sizes:noSizes(),
  filters:{cat:'',size:'',color:'',sort:'rec',q:'',open:false},
  sel:{},      /* product page choices per product: {color,vid,size} */
  looks:{},    /* outfit configurations per look */
  draft:{name:'',phone:'',method:HAS.delivery?'delivery':'pickup',address:'',comment:'',err:{},tried:false},  /* checkout: memory only */
  sty:{step:0,a:{}},
  editKey:null, storage:true};

/* ================= STORAGE (validated, never trusted) ================= */
const LS={
  get(k,ss){try{const v=(ss?sessionStorage:localStorage).getItem(k);return v==null?null:JSON.parse(v)}catch(e){return null}},
  set(k,v,ss){try{(ss?sessionStorage:localStorage).setItem(k,JSON.stringify(v));return true}catch(e){return false}}};
function cleanLine(l){
  if(!l||typeof l!=='object')return null;
  const p=by(l.pid);if(!p)return null;
  const color=p.colors.includes(l.color)?l.color:'';
  const vid=p.models&&p.models.some(m=>m.id===l.vid)?l.vid:'';
  const size=String(l.size==null?'':l.size);
  if(!sizesOf(p,color).includes(size)&&!(window.OMC&&OMC.isHelp(size)))return null; /* final demo: "the shop will confirm the size" */
  let q=Math.floor(Number(l.qty));if(!(q>=1))q=1;if(q>20)q=20;
  return {pid:p.id,vid,color,size,qty:q};
}
function load(){
  let d=LS.get(KEY);
  if(!d||typeof d!=='object')d={};
  const ac=accs13();acc13=ac.cur?ac.list[ac.cur]:null;backLG13();backPend();
  S.lang=(d.lang==='uz'||d.lang==='ru')?d.lang:null;S.visited=!!d.visited;
  S.cart=[];(Array.isArray(d.cart)?d.cart:[]).forEach(l=>{const v=cleanLine(l);if(v)mergeLine(v)});
  const ids=a=>[...new Set((Array.isArray(a)?a:[]).filter(x=>typeof x==='string'&&by(x)))];
  S.saved=ids(d.saved).slice(0,40);S.recent=ids(d.recent).slice(0,8);
  const sz=d.sizes&&typeof d.sizes==='object'?d.sizes:{};
  GROUPS.forEach(g=>{S.sizes[g.id]=g.list.includes(String(sz[g.id]))?String(sz[g.id]):''});
  const ss=LS.get(SKEY,1);
  if(ss&&typeof ss==='object'){
    if(ss.filters&&typeof ss.filters==='object'){const f=ss.filters;
      if(CATS.includes(f.cat))S.filters.cat=f.cat;if(ALLSZ.includes(f.size))S.filters.size=f.size;
      if(COL[f.color])S.filters.color=f.color;if(['rec','up','down','new'].includes(f.sort))S.filters.sort=f.sort;
      if(typeof f.q==='string')S.filters.q=f.q.slice(0,60)}
    if(ss.looks&&typeof ss.looks==='object')for(const id in ss.looks){const L=lookBy(id),c=ss.looks[id];
      if(!L||!c||typeof c.slots!=='object')continue;const cfg=lcfg(id);cfg.edited=!!c.edited;
      L.slots.forEach(s=>{const v=c.slots[s.k];if(!v)return;const ok=[s.pid,...(s.alts||[])];if(!ok.includes(v.pid))return;const p=by(v.pid);
        const color=p.colors.includes(v.color)?v.color:'';const size=sizesOf(p,color).includes(String(v.size))?String(v.size):'';
        cfg.slots[s.k]={pid:p.id,on:v.on!==false,color,vid:'',size}})}}
}
function save(){
  S.storage=LS.set(KEY,{v:4,lang:S.lang,visited:S.visited,cart:S.cart,saved:S.saved,recent:S.recent,sizes:S.sizes});
  LS.set(SKEY,{filters:{cat:S.filters.cat,size:S.filters.size,color:S.filters.color,sort:S.filters.sort,q:S.filters.q},looks:S.looks},1);
}

/* ================= TRANSLATION ================= */
function t(k,v){let s=T[S.lang||'ru'][k];if(s==null)s=T.ru[k];if(s==null)return k;
  if(typeof s==='function')return s(v);
  return v?s.replace(/\{(\w+)\}/g,(m,a)=>v[a]!=null?v[a]:m):s}
const nm=o=>o[S.lang||'ru'];
const colName=c=>c?COL[c][S.lang||'ru']:'';
const modelName=(p,vid)=>{const i=p.models?p.models.findIndex(m=>m.id===vid):-1;return i<0?'':'№'+NB+(i+1)+' — '+p.models[i][S.lang||'ru']};

/* ================= PRICING (the only place prices are calculated) ================= */
const num=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,NB);
const money=n=>num(n)+NB+t('cur');
function priceOf(p,vid){const m=p.models&&p.models.find(x=>x.id===vid);
  if(m&&m.price)return {min:m.price,max:m.price};
  return p.price?{min:p.price,max:p.priceTo||p.price}:{min:0,max:0,ask:1}} /* no price given: the shop is asked, never 0 so'm */
const lineSum=l=>{const r=priceOf(by(l.pid),l.vid);return {min:r.min*l.qty,max:r.max*l.qty,ask:r.ask}};
function totals(lines){let min=0,max=0,conf=0,n=0,ask=0;
  lines.forEach(l=>{const r=lineSum(l);min+=r.min;max+=r.max;if(r.min===r.max)conf+=r.min;if(r.ask)ask=1;n+=l.qty});
  return {min,max,conf,n,ask,range:min!==max||!!ask}}
/* STORE.demoSizes:true = the shop has not told its sizes yet; the site says so next to every size choice */
const szDemo=p=>STORE.demoSizes&&!noSize(p)?`<p class="hint szd">${t('szDemo')}</p>`:'';
/* product.was = the old price (a number, or [from,to]) of a thing on sale */
const wasOf=p=>p.was?`<s class="was"><span class="vh">${t('wasA')} </span>${Array.isArray(p.was)?num(p.was[0])+'–'+num(p.was[1]):num(p.was)}</s> `:'';
const fmtR=r=>r.ask?(r.max?fmtR(Object.assign({},r,{ask:0}))+' + '+t('askP').toLowerCase():t('askP')):r.min===r.max?money(r.min):num(r.min)+'–'+num(r.max)+NB+t('cur');

/* ================= CART ================= */
const keyOf=l=>[l.pid,l.vid,l.color,l.size].join('|');
function mergeLine(l){const f=S.cart.find(c=>keyOf(c)===keyOf(l));if(f)f.qty=Math.min(20,f.qty+l.qty);else S.cart.push(l)}
/* all-or-nothing: if one line is invalid nothing is added */
function cartAdd(lines){const c=lines.map(cleanLine);if(!c.length||c.some(x=>!x))return false;c.forEach(mergeLine);save();try{window.posthog&&posthog.capture('add_to_cart',{items:c.length,products:c.map(l=>l.pid),lang:S.lang})}catch(e){}return true}
function cartQty(key,d){const l=S.cart.find(c=>keyOf(c)===key);if(!l)return;l.qty=Math.max(1,Math.min(20,l.qty+d));save()}
function cartRemove(key){const i=S.cart.findIndex(c=>keyOf(c)===key);if(i<0)return null;const l=S.cart.splice(i,1)[0];save();return {l,i}}
function cartPatch(key,patch){const i=S.cart.findIndex(c=>keyOf(c)===key);if(i<0)return null;
  const n=cleanLine(Object.assign({},S.cart[i],patch));if(!n)return null;
  S.cart.splice(i,1);const f=S.cart.find(c=>keyOf(c)===keyOf(n));
  if(f)f.qty=Math.min(20,f.qty+n.qty);else S.cart.splice(i,0,n);save();return keyOf(n)}
const cartCount=()=>S.cart.reduce((a,c)=>a+c.qty,0);

/* ================= OUTFIT CONFIGURATION ================= */
function slotDefault(s){const p=by(s.pid),color=s.color||'',mine=S.sizes[p.sz],z=sizesOf(p,color);
  return {pid:p.id,on:true,color,vid:'',size:z.length===1?z[0]:mine&&z.includes(mine)?mine:''}}
function lcfg(id){if(!S.looks[id]){const L=lookBy(id);S.looks[id]={act:null,slots:{}};L.slots.forEach(s=>{S.looks[id].slots[s.k]=slotDefault(s)})}return S.looks[id]}
const lookLines=id=>{const c=lcfg(id);return lookBy(id).slots.filter(s=>c.slots[s.k].on).map(s=>{const v=c.slots[s.k];return {pid:v.pid,vid:'',color:v.color,size:v.size,qty:1}})};
/* a photo with two people: L.fig={slot,pid,color} says when the points move to the second person (hs.R) */
const figOf=(L,cfg)=>{const f=L.fig,v=f&&cfg.slots[f.slot];return v&&v.pid===f.pid&&v.color===f.color?'R':'L'};
function hsPos(L,cfg,k){if(!L.hs)return null;return (L.fig?L.hs[figOf(L,cfg)]:L.hs)[k]}
/* colour that the photograph really shows for a piece (the coat look has two men) */
const shownColor=(L,cfg,s)=>(L.fig&&figOf(L,cfg)==='R'&&L.figCol&&L.figCol[s.k])||s.color;

/* ================= CHECKOUT VALIDATION ================= */
function normPhone(v){const s=String(v||'').trim();
  if(!s)return {ok:false,code:'empty'};
  if(/[^\d\s()+\-]/.test(s)||s.lastIndexOf('+')>0)return {ok:false,code:'chars'};
  const d=s.replace(/\D/g,'');let loc;
  if(s[0]==='+'){if(!d.startsWith('998')||d.length!==12)return {ok:false,code:'len'};loc=d.slice(3)}
  else if(d.length===12&&d.startsWith('998'))loc=d.slice(3);
  else if(d.length===9)loc=d;
  else return {ok:false,code:'len'};
  return {ok:true,e164:'+998'+loc,show:'+998 '+loc.slice(0,2)+' '+loc.slice(2,5)+' '+loc.slice(5,7)+' '+loc.slice(7)}}
function validName(v){const s=String(v||'').trim();if(!s)return 'empty';
  return /^[\p{L}][\p{L}\s'’‘ʻʼ`.\-]*$/u.test(s)&&s.length<=60?'':'chars'}
function validate(d){const e={};
  const n=validName(d.name);if(n)e.name=n==='empty'?'eName':'eNameC';
  const p=normPhone(d.phone);if(!p.ok)e.phone=p.code==='empty'?'ePhone':p.code==='chars'?'ePhoneC':'ePhoneL';
  if(d.method==='delivery'&&String(d.address||'').trim().length<3)e.address='eAddr';
  return e}

/* ================= TELEGRAM MESSAGE PREPARATION =================
   Text is generated from structured ids at call time, in the current interface language. */
/* questions go to the shop's Telegram, or to its phone when there is no Telegram */
const tgLink=text=>!F.tg?(F.tel?'tel:'+F.tel:'#/store'):'https://t.me/'+F.tg+(text?'?text='+encodeURIComponent(text):'');
function askText(kind,p,sel){const size=sel&&sel.size, col=sel&&sel.color?colName(sel.color):'', mod=sel&&sel.vid?modelName(p,sel.vid):'';
  const what=nm(p)+(mod?' ('+mod+')':col?' ('+col.toLowerCase()+')':'');
  if(kind==='fit')return t('qFit',{p:what})+(size?' '+t('qFitSize',{s:size}):'');
  if(kind==='size'){const mine=S.sizes[p.sz];return t('qSize',{p:what})+(mine?' '+t('qSizeMine',{s:mine}):'')+' '+t('qSizeEnd')}
  return t('qAvail',{p:what})+(size?' '+t('qAvailSize',{s:size}):'')}
function productText(p,sel){const a=[nm(p),fmtR(priceOf(p,sel&&sel.vid))];
  if(sel&&sel.vid)a.push(t('mModel')+': '+modelName(p,sel.vid));
  if(sel&&sel.color)a.push(t('color')+': '+colName(sel.color));
  a.push(...(noSize(p)?[]:[t('size')+': '+sizesOf(p,sel&&sel.color).join(', ')]),[NAME,F.telShow,F.tg&&'@'+F.tg].filter(Boolean).join(' · '));
  return a.join('\n')}

/* ================= SEARCH ================= */
const catN=(p,l)=>CATN[p.cat]?CATN[p.cat][l]:'';
const normQ=s=>String(s||'').toLowerCase().replace(/[’‘ʻʼ'`]/g,'').replace(/ё/g,'е').replace(/x/g,'h').trim();
function matchQ(p,q){const hay=normQ([p.ru,p.uz,p.kw,catN(p,'ru'),catN(p,'uz')].join(' '));
  return normQ(q).split(/\s+/).filter(Boolean).every(w=>hay.includes(w)||(near11(w)&&hay.split(/[^\p{L}\d]+/u).some(h=>h.length>2&&typo11(w,h))))}
/* spelling help: used only for a word that no product matches exactly */
let nw11={};function near11(w){if(w.length<4)return false;if(!(w in nw11))nw11[w]=!P.some(p=>normQ([p.ru,p.uz,p.kw,catN(p,'ru'),catN(p,'uz')].join(' ')).includes(w));return nw11[w]}
function typo11(a,b){const max=a.length>6?2:1;return lev11(a,b)<=max||(b.length>a.length&&lev11(a,b.slice(0,a.length))<=max)}
function lev11(a,b){if(Math.abs(a.length-b.length)>2)return 9;let r=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let d=r[0];r[0]=i;for(let j=1;j<=b.length;j++){const u=r[j];r[j]=Math.min(r[j]+1,r[j-1]+1,d+(a[i-1]===b[j-1]?0:1));d=u}}return r[b.length]}
function filtered(){const f=S.filters;
  let a=P.filter(p=>(!f.cat||p.cat===f.cat)&&(!f.size||(p.sizes.includes(f.size)&&(p.models?p.models.map(m=>m.id):(p.colors.length?p.colors:[''])).some(v=>stOf(p,v,f.size)!=='out')))&&(!f.color||p.colors.includes(f.color))&&(!f.q||matchQ(p,f.q)));
  const lo=p=>p.price||1e15;
  if(f.sort==='up')a.sort((x,y)=>lo(x)-lo(y)||x.o-y.o);
  else if(f.sort==='down')a.sort((x,y)=>(y.priceTo||y.price)-(x.priceTo||x.price)||x.o-y.o);
  else if(f.sort==='new')a.sort((x,y)=>y.d-x.d||x.o-y.o);
  else a.sort((x,y)=>x.o-y.o);
  return a}

/* ================= ICONS / SMALL TEMPLATES ================= */
const I={
 bag:'<path d="M6 8h12l1 12H5L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
 heart:'<path d="M12 20s-7-4.4-7-9.6A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 2.4C19 15.6 12 20 12 20z"/>',
 search:'<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.3-4.3"/>',
 x:'<path d="M6 6l12 12M18 6L6 18"/>',arr:'<path d="M5 12h14M13 6l6 6-6 6"/>',back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 tg:'<path d="M20.5 4.5L3.5 11l5.5 2 2 6 3-4 4.5 3.5 2-14z"/><path d="M9 13l8-6"/>',
 tel:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1z"/>',
 pin:'<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z"/><circle cx="12" cy="10" r="2.3"/>',
 ruler:'<path d="M3 16.5L16.5 3l4.5 4.5L7.5 21 3 16.5z"/><path d="M7 12.5l2 2M10 9.5l2 2M13 6.5l2 2"/>',
 share:'<path d="M12 15V4M8 7.5L12 4l4 3.5"/><path d="M5 12v7h14v-7"/>',
 copy:'<rect x="8" y="8" width="11" height="12"/><path d="M5 16V4h10"/>',
 grid:'<rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/><rect x="4" y="13" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/>',
 look:'<path d="M12 8a2 2 0 1 0-2-2"/><path d="M12 8v2l8.5 6.5a1 1 0 0 1-.6 1.8H4.1a1 1 0 0 1-.6-1.8L12 10"/>',
 home:'<path d="M4 10.5L12 4l8 6.5V20H4z"/><path d="M12 20v-5"/>',
 user:'<circle cx="12" cy="8.2" r="3.7"/><path d="M4.8 20c.7-3.8 3.5-6 7.2-6s6.5 2.2 7.2 6"/>',box:'<path d="M4 8l8-4 8 4v8.5l-8 4-8-4V8z"/><path d="M4 8l8 4 8-4M12 12v8.5"/>',msg:'<path d="M4 5h16v11H9.5L4 20V5z"/><path d="M8 9h8M8 12h5"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"/>',
 moon:'<path d="M19.5 14.2A8 8 0 0 1 9.8 4.5a8 8 0 1 0 9.7 9.7z"/>',
 store:'<path d="M4 10v10h16V10"/><path d="M3 10l2-6h14l2 6"/><path d="M10 20v-6h4v6"/>',
 mount:'<path d="M2 19l6.5-11 3.5 5 2.5-3.5L22 19"/>',chev:'<path d="M8 10l4 4 4-4"/>',
 zoom:'<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.3-4.3M11 8.5v5M8.5 11h5"/>'};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${I[n]}</svg>`;
/* photos.js: name -> [760 px, 400 px, optional 1100 px]; a missing photo becomes a plain tile, never a broken page */
const NOPIC='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 4"/>');
const src=(i,s)=>{const a=PHOTOS[i];return !a?NOPIC:s==='t'?a[1]||a[0]:s==='l'?a[2]||a[0]:a[0]};
function pimg(i,s,alt,cls,eager){return `<img${cls?' class="'+cls+'"':''} src="${src(i,s)}" alt="${esc(alt||'')}" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async" width="600" height="800">`}
const tga=(text,cls,inner)=>`<a class="${cls}" href="${esc(tgLink(text))}" target="_blank" rel="noopener" data-a="tg">${inner}</a>`;
const cardImgs=p=>p.models?[p.models[0].img,p.models[1]?p.models[1].img:null]:(()=>{const a=p.ph[p.colors[0]||''],b=p.ph[p.colors[1]];return [a[0],a[1]!=null?a[1]:(b&&b[0]!==a[0]?b[0]:null)]})();
const swLine=p=>p.models?`<p class="sw">${t('nModels',p.models.length)}</p>`:!p.colors.length?'':
 `<p class="sw" aria-label="${esc(t('colors')+': '+p.colors.map(colName).join(', '))}">${p.colors.map(c=>`<i style="background:${COL[c].hex}"></i>`).join('')}<span>${t('nColors',p.colors.length)}</span></p>`;
function wishBtn(p,cls){const on=S.saved.includes(p.id);return `<button class="${cls}${on?' on':''}" data-a="wish" data-id="${p.id}" aria-pressed="${on}" aria-label="${esc(t(on?'wishOff':'wishOn')+': '+nm(p))}">${ic('heart')}</button>`}
function card(p){const im=imgs10(p),bd=badgeOf(p),nw=!bd&&NEW7.has(p.id);
 return `<article class="card" data-cur="${x('open')}"><div class="pw10"><a class="ph sl10" href="#/p/${p.id}" tabindex="-1" aria-hidden="true">${strip10(im)}</a>${bd?`<span class="bdg6 ${bd}">${t(bd==='out'?'badgeOut':'badgeLow')}</span>`:nw?`<span class="bdg6 new7">${t('new7')}</span>`:''}</div>${im.length>1?`<p class="dt10" aria-hidden="true">${dots10(im)}</p>`:''}${wishBtn(p,'wish')}
 <div class="ci"><h3><a href="#/p/${p.id}">${esc(nm(p))}</a></h3><p class="pr">${wasOf(p)}${fmtR(priceOf(p))}</p>${p.colors.length>1?cols11(p):swLine(p)}${bd==='out'?'':`<button class="add10" data-a="qa" data-id="${p.id}" data-c="${CC11[p.id]||''}" aria-label="${esc(t('add')+': '+nm(p))}">${ic('bag')}${t('addS')}</button>`}</div></article>`}
const hd=(h,sub,lvl)=>`<header class="sh"><h${lvl||2} class="S">${h}</h${lvl||2}>${sub?`<p>${sub}</p>`:''}</header>`;
/* ================= OUTFIT PHOTOGRAPH WITH HOTSPOTS ================= */
function slotInfo(L,cfg,s,i){const v=cfg.slots[s.k],p=by(v.pid),orig=by(s.pid),swapped=v.pid!==s.pid,sh=L.img!=null&&shownColor(L,cfg,s);
 return {s,v,p,i,orig,swapped,note:L.img==null?'':swapped?t('swapNote',{a:nm(orig)}):(sh&&v.color&&v.color!==sh?t('colNote',{c:colName(sh).toLowerCase()}):'')}}
function lookPhoto(L,cfg,full){
 if(!L.img&&L.img!==0)return `<div class="lph combo">${L.slots.map(s=>{const v=cfg.slots[s.k],p=by(v.pid);const im=p.ph&&p.ph[v.color]?p.ph[v.color][0]:cardImgs(p)[0];
   return `<a class="ph${v.on?'':' off'}" href="#/p/${p.id}" aria-label="${esc(nm(p))}">${pimg(im,'t','')}</a>`}).join('')}<p class="lph-n">${t('comboNote')}</p></div>`;
 const act=cfg.act;
 return `<div class="lph" data-look="${L.id}"><img src="${src(L.img,'l')}" alt="${esc(t('lookAlt',{n:nm(L)}))}" width="900" height="1200" decoding="async">
 ${L.slots.map((s,i)=>{const o=slotInfo(L,cfg,s,i),xy=hsPos(L,cfg,s.k);if(!xy)return ''; /* a piece that is not in the photograph has no point */
  return `<button class="hs${o.v.on?'':' off'}${act===s.k?' act':''}" style="left:${xy[0]}%;top:${xy[1]}%" data-a="hs" data-l="${L.id}" data-k="${s.k}" aria-expanded="${act===s.k}" aria-label="${esc((i+1)+'. '+nm(o.p)+', '+fmtR(priceOf(o.p)))}"><span>${i+1}</span></button>`}).join('')}
 ${act?hsPop(L,cfg,act,full):''}</div>`}
function hsPop(L,cfg,k,full){const s=L.slots.find(x=>x.k===k),i=L.slots.indexOf(s),o=slotInfo(L,cfg,s,i),xy=hsPos(L,cfg,k);if(!xy)return '';
 const pos=(xy[0]>50?`right:${100-xy[0]}%`:`left:${xy[0]}%`)+';'+(xy[1]>60?`bottom:${100-xy[1]}%`:`top:${xy[1]}%`);
 return `<div class="hp ${xy[0]>50?'r':'l'} ${xy[1]>60?'u':'d'}" style="${pos}" role="group" aria-label="${esc(nm(o.p))}">
  <button class="hp-x" data-a="hs" data-l="${L.id}" data-k="${k}" aria-label="${t('close')}">${ic('x')}</button>
  <b>${esc(nm(o.p))}</b><span class="hp-p">${fmtR(priceOf(o.p))}</span>
  ${o.note?`<small>${o.note}</small>`:''}
  <small>${o.p.colors.length?t('color')+': '+(o.v.color?colName(o.v.color):t('pickShort')):''}${o.p.colors.length&&!noSize(o.p)?' · ':''}${noSize(o.p)?'':t('size')+': '+(o.v.size||t('pickShort'))}</small>
  <div class="hp-a">${full?`<button class="lnk" data-a="ltoggle" data-l="${L.id}" data-k="${k}">${t(o.v.on?'lRemove':'lReturn')}</button><button class="lnk" data-a="lfocus" data-k="${k}">${t('lChoose')}</button>`:`<a class="lnk" href="#/look/${L.id}">${t('lCustom')}</a>`}<a class="lnk" href="#/p/${o.p.id}">${t('details')}</a></div></div>`}

/* home page and footer live in scenes.js */
const addr=()=>fact(F.addr,S.lang),hoursL=()=>HOURS?t('daily')+', '+HOURS:'';
/* facts.branches: shops of the same owner, [{ru,uz,tel?,telShow?,addr:{ru,uz},mapQuery?}] */
const BR=F.branches||[];
const brRow=(b,ask)=>`<li><b>${esc(nm(b))}</b><span>${esc(fact(b.addr,S.lang))}</span><span class="br-a">${b.tel?`<a class="lnk" href="tel:${b.tel}">${ic('tel')}${b.telShow}</a>`:''}<a class="lnk" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.mapQuery||fact(b.addr,S.lang))}" target="_blank" rel="noopener">${ic('pin')}${t('mapB')}</a>${ask&&F.tg?tga(ask+' '+t('brQ')+': '+nm(b)+'.','lnk',ic('tg')+t('brAsk')):''}</span></li>`;
function storeFacts(){const r=(k,v)=>v?`<div><dt>${k}</dt><dd>${v}</dd></div>`:'';
 return `<dl class="facts">${r(t('st1'),esc(addr()))}${r(t('st2'),hoursL())}
 ${r(t('phone'),F.tel&&`<a href="tel:${F.tel}">${F.telShow}</a>`)}${F.tel2?r('&nbsp;',`<a href="tel:${F.tel2}">${F.tel2Show}</a>`):''}${r('Telegram',F.tg&&'@'+F.tg)}${r('Instagram',F.ig&&`<a href="https://www.instagram.com/${F.ig}/" target="_blank" rel="noopener">@${F.ig}</a>`)}
 ${HAS.delivery?r(t('st6'),t('f1')):''}</dl>`}
function storeActs(){return `<div class="acts">${F.tel?`<a class="btn gold" href="tel:${F.tel}">${ic('tel')}${t('callB')}</a>`:''}${F.tg?tga(t('qHello'),'btn line',ic('tg')+t('stB')):''}
 ${F.addr?`<a class="btn line" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(F.mapQuery||addr())}" target="_blank" rel="noopener">${ic('pin')}${t('mapB')}</a>
 <button class="btn line" data-a="copy" data-v="${esc(addr())}" data-ok="${t('copiedAddr')}">${ic('copy')}${t('copyAddr')}</button>`:''}</div>`}

/* ================= CATALOGUE ================= */
function activeFilters(){const f=S.filters,a=[];
 if(f.cat)a.push(['cat',t('c_'+f.cat)]);if(f.size)a.push(['size',t('size')+' '+f.size]);
 if(f.color)a.push(['color',colName(f.color)]);if(f.q)a.push(['q','«'+f.q+'»']);return a}
function gridHTML(){const list=filtered(),act=activeFilters();
 return `<div class="actv">${act.map(([k,l])=>`<button class="chip x" data-a="frm" data-k="${k}" aria-label="${esc(t('rmFilter')+': '+l)}">${esc(l)}${ic('x')}</button>`).join('')}${act.length>1?`<button class="lnk" data-a="freset">${t('resetAll')}</button>`:''}</div>
 ${list.length?`<div class="grid">${withTiles(list)}</div>`:
 `<div class="empty"><h2 class="S">${t('noRes')}</h2><p>${t('noResP')}</p><div class="chips">${LIVE.map(c=>`<button class="chip" data-a="fonly" data-c="${c}">${t('c_'+c)}</button>`).join('')}</div><button class="btn dark" data-a="freset">${t('resetAll')}</button></div>`}`}
function vCatalog(){const f=S.filters,n=filtered().length,nf=(f.size?1:0)+(f.color?1:0);
 const cols=[...new Set(P.flatMap(p=>p.colors))];
 return `<section class="page dark">${ptopo(13)}<div class="wrap">
  <header class="ph1"><h1 class="two">${two(x('sp2a'),x('sp2b'))}</h1><p id="fcount" aria-live="polite">${t('items',n)}</p></header>
  <div class="tools">
   <div class="chips" role="group" aria-label="${t('cats')}"${LIVE.length<2?' hidden':''}><button class="chip${f.cat?'':' on'}" data-a="fcat" data-c="" aria-pressed="${!f.cat}">${t('allCats')}</button>${LIVE.map(c=>`<button class="chip${f.cat===c?' on':''}" data-a="fcat" data-c="${c}" aria-pressed="${f.cat===c}">${t('c_'+c)}</button>`).join('')}</div>
   <div class="tools-r"><label class="srch">${ic('search')}<span class="vh">${t('search')}</span><input id="q" type="search" value="${esc(f.q)}" placeholder="${t('searchPh')}" autocomplete="off" enterkeyhint="search"></label>
    <label class="sort"><span class="vh">${t('sortL')}</span><select id="sort">${[['rec','s_new'],...(DATED?[['new','s_date']]:[]),['up','s_up'],['down','s_down']].map(([v,k])=>`<option value="${v}"${f.sort===v?' selected':''}>${t(k)}</option>`).join('')}</select></label></div>
  </div>
  <div class="fpanel" id="fpanel"${f.open?'':' hidden'}>
   ${[['clothes','fClothes'],['shoes','fShoes'],['other','fOther']].map(([k,l])=>{const z=kindSizes(k);return z.length<2?'':`<fieldset><legend>${t(l)}</legend><div class="szs">${z.map(s=>`<button class="sz${f.size===s?' on':''}" data-a="fsize" data-s="${s}" aria-pressed="${f.size===s}">${s}</button>`).join('')}</div></fieldset>`}).join('\n   ')}
   ${cols.length<2?'':`<fieldset><legend>${t('color')}${f.color?': <b>'+colName(f.color)+'</b>':''}</legend><div class="sws">${cols.map(c=>`<button class="swb${f.color===c?' on':''}" data-a="fcolor" data-c="${c}" aria-pressed="${f.color===c}" aria-label="${esc(colName(c))}" title="${esc(colName(c))}" style="--c:${COL[c].hex}"><span></span></button>`).join('')}</div></fieldset>`}
  </div>
  ${pop7()}${vbar9()}<div id="gridwrap" class="v${S7.view}">${gridHTML()}</div></div></section>${footer()}`}

/* ================= PRODUCT ================= */
function selOf(p){if(!S.sel[p.id]){const color=p.colors[0]||'',mine=S.sizes[p.sz];
  const z=sizesOf(p,color),want=z.length===1?z[0]:mine&&z.includes(mine)?mine:'';
  /* a saved size that is sold out is never chosen in advance */
  S.sel[p.id]={color,vid:'',size:want&&stOf(p,vOf(p,color,''),want)!=='out'?want:'',err:''}}
  const q=S.sel[p.id],o=sizesOf(p,q.color);if(!q.size&&o.length===1&&stOf(p,vOf(p,q.color,q.vid),o[0])!=='out')q.size=o[0]; /* the only size is always chosen, also when it comes back */
  return q}
function galOf(p,sel){
 if(p.models)return {imgs:sel.vid?[p.models.find(m=>m.id===sel.vid).img]:p.models.map(m=>m.img),rep:false};
 const own=(p.ph&&p.ph[sel.color])||[];
 if(own.length)return {imgs:[...own,...(p.more||[])],rep:false};
 return {imgs:[...new Set(Object.values(p.ph||{}).flat().concat(p.more||[]))],rep:!!sel.color}}
function galleryHTML(p){const sel=selOf(p),g=galOf(p,sel),n=g.imgs.length,alt=nm(p)+(sel.color?', '+colName(sel.color).toLowerCase():'');
 return `<div class="gal-tr n${Math.min(n,3)}" id="galtr">${g.imgs.map((i,k)=>`<button class="gal-i ph" data-a="lb" data-k="${k}" aria-label="${esc(t('zoomA',{k:k+1,n}))}">${pimg(i,'m',alt+' — '+(k+1),'',k===0)}${p.lk&&p.lk[sel.color]&&p.lk[sel.color][0]===i?`<span class="gal-w">${ic('look')}${t('galWorn')}</span>`:''}${p.models&&!sel.vid?`<span class="gal-m">№ ${k+1}</span>`:''}</button>`).join('')}</div>
 ${n>1?`<p class="gal-c" aria-hidden="true"><span id="galc">1</span> / ${n}</p><div class="fiveThumb">${g.imgs.map((im,i)=>`<button data-a="thumb5" data-k="${i}" aria-label="${i+1} / ${n}">${pimg(im,"t","")}</button>`).join("")}</div>`:''}
 ${g.rep?`<p class="gal-n">${t('repNote',{c:colName(sel.color)})}</p>`:''}${wishBtn(p,'wish')}<button class="pb10 b" data-a="back10" aria-label="${t('back10')}">${ic('back')}</button><button class="pb10 s" data-a="share" data-id="${p.id}" aria-label="${t('share')}">${ic('share')}</button>`}
function panelHTML(p){const sel=selOf(p),r=priceOf(p,sel.vid),sizes=sizesOf(p,sel.color),mine=S.sizes[p.sz];
 return `<a class="crumb" href="#/catalog" data-a="gocat" data-c="${p.cat}">${ic('back')}${t('c_'+p.cat)}</a>
 <h1 class="S">${esc(nm(p))}</h1>${artOf(p)?`<p class="art7">${t('art7')}: <span>${esc(artOf(p))}</span></p>`:''}
 <p class="pp-price">${wasOf(p)}${fmtR(r)}</p>${r.min!==r.max||r.ask?`<p class="pp-rn">${t(r.ask?'askNote':'rangeNote')}</p>`:''}
 ${p.models?`<fieldset class="fld" id="modelfld"><legend>${t('mModel')}: <b>${sel.vid?modelName(p,sel.vid):t('pickModel')}</b></legend>
  <div class="mods">${p.models.map((m,i)=>`<button class="mod${sel.vid===m.id?' on':''}" data-a="model" data-v="${m.id}" aria-pressed="${sel.vid===m.id}" aria-label="${esc('№ '+(i+1)+' — '+m[S.lang])}"><span class="ph">${pimg(m.img,'t','')}</span><i>${i+1}</i></button>`).join('')}</div></fieldset>`:
 !p.colors.length?'':`<fieldset class="fld"><legend>${t('color')}: <b>${colName(sel.color)}</b></legend>
  <div class="sws">${p.colors.map(c=>`<button class="swb${sel.color===c?' on':''}" data-a="color" data-c="${c}" aria-pressed="${sel.color===c}" aria-label="${esc(colName(c))}" title="${esc(colName(c))}" style="--c:${COL[c].hex}"><span></span></button>`).join('')}</div></fieldset>`}
 ${hideSz(p,sel.color,sel.vid)?'':`<fieldset class="fld" id="sizefld"><legend>${t('size')}${sel.size?': <b>'+sel.size+'</b>':''}</legend>
  <div class="szs">${sizes.map(s=>szBtn(p,vOf(p,sel.color,sel.vid),s,{act:'size',on:sel.size===s})).join('')}</div>
  ${mine&&!sizes.includes(mine)?`<p class="hint warn">${t('mineNA',{s:mine})}</p>`:''}
  <p class="hint">${STK.src&&!noSize(p)?t('stLegend'):''} <button class="lnk" data-a="sizes" data-tab="guide" data-p="${p.id}">${ic('ruler')}${t('sizeGuide')}</button></p>${szDemo(p)}</fieldset>`}
 <p class="err" id="perr" role="alert"${sel.err?'':' hidden'}>${sel.err?t(sel.err):''}</p>
 <div class="pp-act"><button class="btn dark wide" data-a="add" data-id="${p.id}">${ic('bag')}${t('add')}</button>${wishBtn(p,'wishb')}</div>
 <div class="pp-links">${tga(askText('avail',p,sel),'lnk',ic('tg')+t('askAvail'))}${F.addr?tga(askText('fit',p,sel),'lnk',ic('store')+t('askFit')):''}<button class="lnk" data-a="share" data-id="${p.id}">${ic('share')}${t('share')}</button></div>
 <div class="acc">${BR.length?`<details open class="br-d"><summary>${ic('pin')}${t('brH')}</summary><p>${t('brP')}</p><ul class="brs">${BR.map(b=>brRow(b,askText('avail',p,sel))).join('')}</ul></details>`:''}${F.addr||STK.src?`<details class="in7"${S7.io?' open':''}><summary data-a="inst7">${ic('store')}${t('inst7')}</summary>${inst7(p)}</details>`:''}
  ${p.dr||p.du?`<details open><summary>${t('aDesc')}</summary><p>${esc(S.lang==='ru'?p.dr||p.du:p.du||p.dr)}</p></details>`:''}
  <details><summary>${t('a3')}</summary><p>${p.made?esc(nm(p.made)):t('compAsk')+' '+tga(askText('avail',p,sel),'lnk',t('askTg'))}</p></details>
  ${HAS.delivery?`<details><summary>${t('a1')}</summary><p>${t('a1p')}</p></details>`:''}
  ${F.addr?`<details><summary>${t('a2')}</summary><p>${[esc(addr()),hoursL()].filter(Boolean).join('. ')}. <a class="lnk" href="#/store">${t('store')}</a></p></details>`:''}</div>`}
function buybarHTML(p){const sel=selOf(p);
 return `<div><b>${fmtR(priceOf(p,sel.vid))}</b><small>${sel.size?[sel.color?colName(sel.color):'',szT(sel.size)].filter(Boolean).join(' · '):p.models&&!sel.vid?t('eModel'):t('pick')}</small></div><button class="btn gold" data-a="add" data-id="${p.id}">${t(p.models&&!sel.vid?'pickM10':sel.size?'addS':'pickSize9')}</button>`}
function vProduct(id){const p=by(id);if(!p)return vNotFound();
 const inLooks=LOOKS.filter(l=>l.slots.some(s=>s.pid===p.id));
 return `<section class="page light pdp"><div class="wrap pdp-in">
  <div class="gal" id="pgal">${galleryHTML(p)}</div>
  <div class="pp" id="ppanel">${panelHTML(p)}</div></div>
  ${inLooks.length?`<div class="wrap rel">${hd(t('inLooks'))}<div class="lcards">${inLooks.map(l=>lookCard(l).replace('<a ', '<a data-a="fromproduct5" data-pid="'+id+'" data-l="'+l.id+'" ')).join('')}</div></div>`:''}
  ${(v=>v.length?`<div class="wrap rel">${hd(t('rlIn'))}<div class="rl-r">${v.map(reelCard).join('')}</div></div>`:'')(REELS.filter(v=>v.p.includes(p.id)))}
  <div id="rec6">${recHTML(p)}</div>
 ${(seen=>seen.length?`<div class="wrap rel">${hd(t('seen7'))}<div class="rrow">${seen.map(x=>qaCard(x,'')).join('')}</div></div>`:'')(S.recent.filter(x=>x!==id).map(by).filter(Boolean).slice(0,8))}</section><div class="buybar" id="buybar">${buybarHTML(p)}</div>${footer()}`}
/* STORE.reels: the shop's own videos, [{id,url,img,views?,uz,ru,p:[product ids]}]. The video opens on Instagram; its clothes open here. */
const REELS=STORE.reels||[];
const reelCard=r=>`<a class="rl-c" href="#/reel/${r.id}" data-cur="${x('open')}"><img loading="lazy" decoding="async" src="${src(r.img,'m')}" alt="" width="360" height="640"><i aria-hidden="true"></i><span>${esc(nm(r))}${r.views?`<small>${esc(r.views)}</small>`:''}</span></a>`;
function vReel(id){const r=REELS.find(a=>String(a.id)===id);if(!r)return vNotFound();
 return `<section class="page dark">${ptopo(13)}<div class="wrap rl-p"><a class="rl-v" href="${esc(r.url)}" target="_blank" rel="noopener"><img src="${src(r.img,'m')}" alt="" width="360" height="640"><i aria-hidden="true"></i><span class="btn gold">${t('rlGo')}</span></a>
 <div><h1 class="S">${esc(nm(r))}</h1><p class="lead">${t('rlT')}</p><div class="grid">${r.p.map(by).filter(Boolean).map(card).join('')}</div></div></div>
 <div class="wrap rel">${hd(t('rlAll'))}<div class="rl-r">${REELS.filter(a=>a!==r).map(reelCard).join('')}</div></div></section>${footer()}`}
function vNotFound(){return `<section class="page light"><div class="wrap empty"><h1 class="S">${t('nfH')}</h1><p>${t('nfP')}</p><a class="btn dark" href="#/catalog">${t('emptyB')}</a></div></section>`}

/* ================= LOOKS + OUTFIT BUILDER ================= */
const lineThumb=l=>{const p=by(l.pid);if(p.models){const m=p.models.find(x=>x.id===l.vid);return m?m.img:p.models[0].img}
 return p.ph&&p.ph[l.color]?p.ph[l.color][0]:cardImgs(p)[0]};
function lookCard(L){const cfg=lcfg(L.id),tt=totals(lookLines(L.id));
 return `<a class="lcard${L.combo?' combo':''}" href="#/look/${L.id}" data-cur="${x('open')}"><span class="ph">${L.img!=null?pimg(L.img,'m',''):L.slots.map(s=>pimg(lineThumb(cfg.slots[s.k]),'t','')).join('')}</span>
 <span class="lc-t"><i class="lno7">${t('lno7',{k:lookNo(L)})}</i><b class="S">${esc(nm(L))}</b><small>${L.slots.filter(s=>cfg.slots[s.k].on).map(s=>esc(nm(by(cfg.slots[s.k].pid)))).join(' · ')}</small><span class="lc-p">${fmtR(tt)}</span><span class="lnk">${t('lCustom')} ${ic('arr')}</span></span></a>`}
/* "this look or that one?" : STORE.compare={a,b,ru,uz} or the first two looks with a photo */
function duel5(){const c=STORE.compare||{},ls=LOOKS.filter(l=>l.img!=null),a=lookBy(c.a)||ls[0],b=lookBy(c.b)||ls[1];if(!a||!b||a.img==null||b.img==null)return '';
 return `<a class="duel5" href="#/compare/${a.id}?vs=${b.id}"><span class="mini5">${pimg(a.img,"t","")}${pimg(b.img,"t","")}</span><span><small>${cmp5()}</small><b class="S">${esc(c.uz?nm(c):nm(a)+' / '+nm(b))}</b></span>${ic("arr")}</a>`}
function vLooks(){if(!HAS.looks)return vNotFound();return `<section class="page dark">${ptopo(13)}<div class="wrap">
 <header class="ph1"><h1 class="two">${two(x('lkA'),x('lkB'))}</h1><p>${t('lkP')}</p></header>${duel5()}
 ${LOOKS.some(l=>!l.combo)?`<div class="lcards big">${LOOKS.filter(l=>!l.combo).map(lookCard).join('')}</div>`:''}
 ${LOOKS.some(l=>l.combo)?`${hd(t('comboH'),t('comboP'))}<div class="lcards">${LOOKS.filter(l=>l.combo).map(lookCard).join('')}</div>`:''}
 ${HAS.sty?`<div class="cta-row"><div><h2 class="S">${t('styH')}</h2><p>${t('asStyP')}</p></div><a class="btn gold" href="#/stylist">${t('asStyB')}</a></div>`:''}</div></section>${footer()}`}
function lookRow(L,cfg,s,i){const o=slotInfo(L,cfg,s,i),v=o.v,p=o.p,sizes=sizesOf(p,v.color),mine=S.sizes[p.sz];
 const others=[s.pid,...(s.alts||[])].filter(x=>x!==v.pid);
 return `<li class="lk-row${v.on?'':' off'}${cfg.act===s.k?' act':''}" id="row-${s.k}">
 <div class="lk-top"><span class="lk-n">${i+1}</span><a class="ph" href="#/p/${p.id}" aria-label="${esc(t('details')+': '+nm(p))}">${pimg(lineThumb(v),'t','')}</a>
  <div class="lk-nm"><b>${esc(nm(p))}</b><span>${fmtR(priceOf(p))}</span>${o.note?`<small>${o.note}</small>`:''}</div>
  <label class="tgl"><input type="checkbox" data-i="lon" data-l="${L.id}" data-k="${s.k}"${v.on?' checked':''}><span>${v.on?t('inLook'):tr5('Qaytarish','Вернуть')}</span></label></div>
 ${v.on?`<div class="lk-opt">
  ${p.colors.length?`<div class="lk-o"><span>${t('color')}: <b>${v.color?colName(v.color):t('pickShort')}</b></span><div class="sws sm">${p.colors.map(c=>`<button class="swb${v.color===c?' on':''}" data-a="lcolor" data-l="${L.id}" data-k="${s.k}" data-c="${c}" aria-pressed="${v.color===c}" aria-label="${esc(colName(c))}" title="${esc(colName(c))}" style="--c:${COL[c].hex}"><span></span></button>`).join('')}</div></div>`:''}
  <div class="lk-o"${noSize(p)&&stOf(p,v.color,ONE)!=='out'?' hidden':''}><span>${t('size')}: <b>${v.size||t('pickShort')}</b></span><div class="szs sm">${sizes.map(z=>`${(st=>`<button class="sz${v.size===z?' on':''}${mine===z?' mine':''}${st==='out'?' out':st==='low'?' low':''}" data-a="lsize" data-l="${L.id}" data-k="${s.k}" data-s="${z}" aria-pressed="${v.size===z}"${st==='out'?` disabled aria-label="${esc(z+': '+t('stOut'))}"`:''}>${z}${st==='low'?`<small>${t('stLow')}</small>`:''}</button>`)(stOf(p,v.color,z))}`).join('')}</div></div>
  ${!v.size&&(v.conflict||mine&&!sizes.includes(mine))?`<p class="hint warn">${warn5()} · ${sizes.join(" / ")}</p>`:""}${cfg.err&&(!v.size||(p.colors.length&&!v.color))?`<p class="err" role="alert">${t(!v.size?'eSize':'eColor')}</p>`:''}
  ${others.length?`<div class="lk-o alt"><span>${t('replace')}</span><div class="chips">${others.map(id=>`<button class="chip" data-a="lrep" data-l="${L.id}" data-k="${s.k}" data-pid="${id}">${esc(nm(by(id)))} · ${fmtR(priceOf(by(id)))}</button>`).join('')}</div></div>`:''}
 </div>`:''}</li>`}
function lookSum(L,cfg){const lines=lookLines(L.id),tt=totals(lines),miss=L.slots.filter(s=>cfg.slots[s.k].on&&(!cfg.slots[s.k].size||(by(cfg.slots[s.k].pid).colors.length&&!cfg.slots[s.k].color)));
 return `<p class="lk-cnt">${t('lkCount',{a:lines.length,b:L.slots.length})}</p>
 <p class="lk-tot"><span>${t('total')}</span><b id="lktot">${fmtR(tt)}</b></p>${budgetBox5(L.id)}
 ${tt.range?`<p class="hint">${t('rangeNote')}</p>`:''}
 ${lines.length&&miss.length?`<p class="hint${cfg.err?' warn':''}">${t('lkMiss')}: ${miss.map(s=>esc(nm(by(cfg.slots[s.k].pid)))).join(', ')}</p>`:''}
 <button class="btn gold wide" data-a="ladd" data-l="${L.id}"${lines.length?'':' disabled'}>${ic('bag')}${t(lines.length?'lAdd':'lNone')}</button>
  ${lines.length?`<a class="btn line wide" href="#/fit/${L.id}">${fit5()} ↗</a>`:""}${lines.length?tga(t('qLook',{n:nmL7(L)})+'\n'+lines.map((l,i)=>(i+1)+'. '+fmt5(l)+' · '+fmtR(lineSum(l))).join('\n')+'\n'+t('total')+' · '+fmtR(tt),'lnk',ic('tg')+t('lAsk')):''}
 <button class="lnk" data-a="lreset" data-l="${L.id}">${t('lReset')}</button>`}
function vLook(id){const L=lookBy(id);if(!L)return vNotFound();const cfg=lcfg(id),tt=totals(lookLines(id));
 return `<section class="page dark">${ptopo(15)}<div class="wrap lk">
 <div class="lk-ph" id="lkph">${lookPhoto(L,cfg,true)}</div>
 <div class="lk-side"><a class="crumb" href="#/looks">${ic('back')}${t('looks')}</a>
  <p class="lno7">${t('lno7',{k:lookNo(L)})}</p><h1 class="S">${esc(nm(L))}</h1><p class="lk-occ">${L.occ.map(o=>t('o_'+o)).join(' · ')}</p>${tools5(id)}
  <p class="lk-hint">${t(L.combo?'lkHintC':'lkHint')}</p><button class="jump5" data-a="budget5">${tr5("Budjetni belgilash","Указать бюджет")} ↓</button>
  <ol class="lk-list" id="lklist">${L.slots.map((s,i)=>lookRow(L,cfg,s,i)).join('')}</ol>
  <div class="lk-sum" id="lksum">${lookSum(L,cfg)}</div></div></div></section>
 <div class="buybar dk" id="lkbar"><div><b id="lkbart">${fmtR(tt)}</b><small id="lkbarn">${t('lkCount',{a:lookLines(id).length,b:L.slots.length})}</small></div><button class="btn gold" ${lookLines(id).length?"":"disabled"} data-a="ladd" data-l="${id}">${t('addS')}</button></div>${footer()}`}

/* ================= SHOPPING BAG ================= */
function variantText(l){const p=by(l.pid),a=[];
 if(p.models)a.push(l.vid?t('mModel')+' '+modelName(p,l.vid):t('mAskModel'));
 if(p.colors.length)a.push(l.color?colName(l.color):t('mAskColor'));
 a.push(szT(l.size));return a.filter(Boolean).join(' · ')}
function lineEditor(l){const p=by(l.pid),k=keyOf(l);
 return `<div class="ln-e">${p.models?`<div class="mods sm">${p.models.map((m,i)=>`<button class="mod${l.vid===m.id?' on':''}" data-a="eset" data-f="vid" data-v="${m.id}" aria-pressed="${l.vid===m.id}" aria-label="${esc('№ '+(i+1)+' — '+m[S.lang])}"><span class="ph">${pimg(m.img,'t','')}</span><i>${i+1}</i></button>`).join('')}</div>`:''}
 ${p.colors.length?`<div class="sws sm">${p.colors.map(c=>`<button class="swb${l.color===c?' on':''}" data-a="eset" data-f="color" data-v="${c}" aria-pressed="${l.color===c}" aria-label="${esc(colName(c))}" title="${esc(colName(c))}" style="--c:${COL[c].hex}"><span></span></button>`).join('')}</div>`:''}
 <div class="szs sm"${noSize(p)?' hidden':''}>${p.sizes.map(z=>{const ok=sizesOf(p,l.color).includes(z);return `<button class="sz${l.size===z?' on':''}" data-a="eset" data-f="size" data-v="${z}" aria-pressed="${l.size===z}"${ok?'':' disabled'}>${z}</button>`}).join('')}</div></div>`}
function lineHTML(l){const p=by(l.pid),k=keyOf(l),r=priceOf(p,l.vid),ed=S.editKey===k;
 return `<li class="ln" data-key="${esc(k)}"><a class="ph" href="#/p/${p.id}" tabindex="-1" aria-hidden="true">${pimg(lineThumb(l),'t','')}</a>
 <div class="ln-b"><a class="ln-n" href="#/p/${p.id}">${esc(nm(p))}</a><p class="ln-v">${variantText(l)}</p>
  <p class="ln-u">${fmtR(r)}${r.min!==r.max?' · '+t('mToConfirm'):''}</p>${lineOut(l)?`<p class="hint warn">${t('lnOut')}</p>`:short12(l)?`<p class="hint warn">${t('left12',{n:have12(l)})}</p>`:''}
  <div class="ln-c"><div class="qty" role="group" aria-label="${t('mQty')}"><button data-a="qty" data-d="-1" aria-label="${t('less')}"${l.qty<=1?' disabled':''}>${ic('minus')}</button><span aria-live="polite">${l.qty}</span><button data-a="qty" data-d="1" aria-label="${t('more')}"${l.qty>=(have12(l)==null?20:Math.min(20,have12(l)))?' disabled':''}>${ic('plus')}</button></div><b class="ln-s">${fmtR(lineSum(l))}</b></div>
  <div class="ln-a"><button class="lnk" data-a="edit" aria-expanded="${ed}">${t(ed?'done':'edit')}</button><button class="lnk" data-a="later7">${t('later7')}</button><button class="lnk" data-a="rm">${t('remove')}</button></div>
  ${ed?lineEditor(l):''}</div></li>`}
function totalsHTML(tt){return `<p class="tot"><span>${t(tt.range?'totalEst':'total')}</span><b>${fmtR(tt)}</b></p>
 ${tt.range?`<p class="tot sub"><span>${t('totalConf')}</span><b>${money(tt.conf)}</b></p><p class="hint">${t('rangeNote')}</p>`:''}`}
function cartHTML(){const n=cartCount();
 return `<header class="dr-h"><h2 class="S" id="cart-h">${t('cart')}${n?` <small>${n}</small>`:''}</h2><button class="xbtn" data-a="ovclose" aria-label="${t('close')}">${ic('x')}</button></header>
 ${S.storage?'':`<p class="hint warn pad">${t('noStorage')}</p>`}
 ${!n?`<div class="dr-e e9">${ic('bag')}<h3 class="S">${t('empty')}</h3><p>${t('emptyP9')}</p><a class="btn dark" href="#/catalog">${t('emptyB')}</a></div>`:
 `<ul class="dr-l">${S.cart.map(lineHTML).join('')}</ul>
 ${(f=>f.length?`<div class="fit7"><h3 class="S">${t('fit7')}</h3><div class="rrow">${f.map(([p,c])=>qaCard(p,c)).join('')}</div></div>`:'')(fit7())}<footer class="dr-f">${totalsHTML(totals(S.cart))}<p class="hint">${t('drawerNote')}</p>
  <a class="btn gold wide" href="#/checkout">${t('checkout')}</a>
  <div class="dr-a"><button class="lnk" data-a="ovclose">${t('continue')}</button><button class="lnk" data-a="clear">${t('clear')}</button></div></footer>`}`}

/* ================= CHECKOUT ================= */
function sumHTML(){const tt=totals(S.cart);
 return `<h2 class="S">${t('yourOrder')}</h2><ul class="sm-l">${S.cart.map(l=>{const p=by(l.pid);return `<li><span class="ph">${pimg(lineThumb(l),'t','')}</span><div><b>${esc(nm(p))}</b><small>${variantText(l)}</small><small>${l.qty} × ${fmtR(priceOf(p,l.vid))}</small></div><b>${fmtR(lineSum(l))}</b></li>`}).join('')}</ul>
 ${totalsHTML(tt)}<p class="hint">${t(S.draft.method==='pickup'?'sumPickup':'sumDelivery')}</p><p class="hint">${t('sumConfirm')}</p>
 <button class="lnk" data-a="cart">${t('editCart')}</button>`}
function fieldErr(k){const e=S.draft.err[k];return `<p class="ferr" id="e-${k}" role="alert"${e?'':' hidden'}>${e?t(e):''}</p>`}
function methodBlock(){const d=S.draft;
 return d.method==='delivery'?`<div class="f${d.err.address?' bad':''}"><label for="f-address">${t('addr')}</label><textarea id="f-address" name="address" rows="2" autocomplete="street-address" aria-describedby="e-address"${d.err.address?' aria-invalid="true"':''}>${esc(d.address)}</textarea>${fieldErr('address')}<p class="hint">${t('f1')}. ${t('delivAsk')}</p></div>`:
 `<div class="pick"><b>${esc(addr())}</b><span>${hoursL()}</span></div>`}
const sumHead12=()=>`<span>${t('yourOrder')}: ${t('items',cartCount())}</span><b>${fmtR(totals(S.cart))}</b>${ic('chev')}`;
function vCheckout(){const d=S.draft;
 if(!S.cart.length)return `<section class="page light"><div class="wrap empty e9">${ic('bag')}<h1 class="S">${t('empty')}</h1><p>${t('emptyP9')}</p><a class="btn dark" href="#/catalog">${t('emptyB')}</a></div></section>`;
 const side=`<aside class="co-s"><details${DESK()?' open':''}><summary id="cosh">${sumHead12()}</summary><div id="cosum">${sumHTML()}</div></details></aside>`;
 if(!acc13&&!LG.guest)return `<section class="page light"><div class="wrap co co12">${lg13()}${side}</div></section>`;
 if(acc13&&d.acc!==acc13.phone){Object.assign(d,{acc:acc13.phone,phone:show13(acc13.phone),name:d.name||acc13.name,address:d.address||acc13.address,method:HAS[acc13.method]?acc13.method:d.method});d.err={}}
 const inp=(k,type,ac,extra)=>`<div class="f${d.err[k]?' bad':''}"><label for="f-${k}">${t(k==='name'?'name':'phone')}</label><input id="f-${k}" name="${k}" type="${type}" autocomplete="${ac}" value="${esc(d[k])}" aria-describedby="e-${k}"${d.err[k]?' aria-invalid="true"':''} ${extra||''}>${fieldErr(k)}</div>`;
 return `<section class="page light"><div class="wrap co co12">
 <form class="co-f" id="cof" novalidate><h1 class="S">${t('coT')}</h1><p class="lead">${acc13&&acc13.name&&(acc13.address||acc13.method==='pickup')?t('coBack13',{n:esc(acc13.name)}):t('coLead')}</p>
  ${acc13?`<div class="me13">${av13(acc13)}<div><b>${show13(acc13.phone)}</b><small>${ic('check')}${t('ver13')}</small></div><button class="lnk" type="button" data-a="lgout13">${t('other13')}</button></div>`:''}
  ${inp('name','text','name','enterkeyhint="next"')}${acc13?'':inp('phone','tel','tel','class="tel12" inputmode="tel" placeholder="+998 90 123 45 67" maxlength="24" enterkeyhint="next"')+`<button class="lnk" type="button" data-a="lgin13">${t('lgCode13')}</button>`}
  <fieldset class="fld"><legend>${t('how')}</legend><div class="radios">${['delivery','pickup'].filter(m=>HAS[m]).map(m=>`<label class="radio"><input type="radio" name="method" value="${m}"${d.method===m?' checked':''}><span><b>${t(m==='delivery'?'mDelivery':'mPickup')}</b><small>${t(m==='delivery'?'how1':'how2')}</small></span></label>`).join('')}</div></fieldset>
  <div id="co-m">${methodBlock()}</div>
  <div class="f"><label for="f-comment">${t('note')} <small>${t('optional')}</small></label><textarea id="f-comment" name="comment" rows="2" maxlength="500">${esc(d.comment)}</textarea></div>
  <p class="err" id="sende12" role="alert"${d.fail?'':' hidden'}>${d.fail?t(d.fail):''}</p>
  <button class="btn gold wide send12" type="submit"${busy12?' disabled':''}>${t(busy12?'sending12':'send12')}</button><p class="hint">${t(acc13?'coPriv13':'coPrivacy')}</p></form>
 ${side}</div></section>
 <div class="buybar" id="cobar"><div><b>${fmtR(totals(S.cart))}</b><small>${t('items',cartCount())}</small></div><button class="btn gold send12" type="submit" form="cof"${busy12?' disabled':''}>${t(busy12?'sending12':'send12')}</button></div>`}

/* ================= PHONE LOGIN =================
   People browse freely; the first order asks for the phone number and a code. The number is the account, there is no password.

   DEMO ONLY: no SMS is sent. The code is made in this browser and shown on the screen, so it proves nothing about the number.
   For the real shop only AUTH13 changes: start() and check() call the shop's own server, which makes the code, sends it
   (SMS or Telegram), keeps only its hash, allows 5 tries in 3 minutes and a few codes per number per hour, and returns the session.
   The last line of the SMS should be "@site-address #code": then iPhone and Android offer to fill the code in.
   Until then orders and profiles must stay on this phone: never read them from the database by a phone number alone. */
const LEN13=4,AGAIN13=45000,AUTH13={_:null,
 async start(phone){await new Promise(r=>setTimeout(r,650));const c=String(crypto.getRandomValues(new Uint32Array(1))[0]%9000+1000);
  this._={phone,c,till:Date.now()+180000,left:5};return {demo:c}},
 async check(phone,code){await new Promise(r=>setTimeout(r,450));const x=this._;if(!x||x.phone!==phone||Date.now()>x.till)return {err:'old'};
  if(x.left<1)return {err:'many'};x.left--;if(x.c!==code)return {err:x.left?'bad':'many',left:x.left};this._=null;return {ok:true}}};
const ACC13=KEYP+'acc-1';let acc13=null;
const LG={step:'phone',phone:'',code:'',err:'',busy:false,again:0,demo:'',guest:false,edit:false};
const LG13=KEYP+'lg-1';
function keepLG13(){if(LG.step==='code'||LG.guest)LS.set(LG13,{phone:LG.phone,again:LG.again,guest:LG.guest,code:LG.step==='code',x:AUTH13._},1);else try{sessionStorage.removeItem(LG13)}catch(e){}}
function backLG13(){const k=LS.get(LG13,1);if(acc13||!k||typeof k!=='object'||!normPhone(k.phone).ok)return;LG.phone=String(k.phone);LG.guest=k.guest===true;if(LG.guest)S.draft.phone=LG.phone;
 if(k.code&&k.x&&k.x.till>Date.now()&&/^\d{4}$/.test(k.x.c)){AUTH13._=k.x;Object.assign(LG,{step:'code',again:+k.again||0,demo:k.x.c})}}
/* name and address typed by a logged-in person are kept in the profile at once, so a reload does not lose them */
function keepForm13(){const d=S.draft;if(!acc13||!$('#cof')||busy12)return;const n=String(d.name||'').trim(),a=String(d.address||'').trim();if(n&&!validName(n))acc13.name=n;if(a.length>2)acc13.address=a.slice(0,400);acc13.method=d.method;saveAcc13()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)keepForm13()});addEventListener('pagehide',keepForm13);
const show13=p=>{const n=normPhone(p);return n.ok?n.show:p};
const av13=a=>`<span class="av13" aria-hidden="true">${a.name?esc([...a.name][0].toUpperCase()):ic('user')}</span>`;
function accs13(){const a=LS.get(ACC13),l={};if(a&&a.list&&typeof a.list==='object')Object.keys(a.list).filter(k=>/^\+998\d{9}$/.test(k)).forEach(k=>{const v=a.list[k]||{};
  l[k]={phone:k,name:String(v.name||'').slice(0,60),address:String(v.address||'').slice(0,400),method:v.method==='pickup'?'pickup':'delivery'}});return {cur:a&&l[a.cur]?a.cur:'',list:l}}
function saveAcc13(){const a=accs13(),k=Object.keys(a.list);if(acc13){a.list[acc13.phone]=acc13;if(k.length>5)delete a.list[k.find(x=>x!==acc13.phone)]}a.cur=acc13?acc13.phone:'';LS.set(ACC13,a)}
/* orders of the person who is logged in; without a login, the ones sent from this phone without a code */
const mine13=()=>orders12().filter(o=>acc13?o.u===acc13.phone:o.g);
function signIn13(phone){acc13=accs13().list[phone]||{phone,name:'',address:'',method:'delivery'};saveAcc13();
 const a=orders12();a.forEach(o=>{if(o.g&&o.ph4===phone.slice(-4)){o.u=phone;o.g=false}});saveOrders12(a);
 Object.assign(LG,{step:'phone',phone:'',code:'',err:'',demo:'',guest:false,edit:parse().a==='profile'&&!acc13.name});keepLG13();smsOff13()}
function signOut13(){acc13=null;saveAcc13();Object.assign(LG,{step:'phone',phone:'',code:'',err:'',demo:'',guest:false,edit:false});keepLG13();S.draft=newDraft13()}
const newDraft13=()=>({name:'',phone:'',method:HAS.delivery?'delivery':'pickup',address:'',comment:'',err:{},tried:false});
function lgErr13(){const e=LG.err;return !e?'':e==='bad'?t('eCode13',{n:LG.left}):t({old:'eOld13',many:'eMany13',len:'eCodeL13',net:'eNet13'}[e]||e)}
function lgTime13(){const s=Math.ceil((LG.again-Date.now())/1000);if(s>0)return `<p class="hint">${t('lgIn13',{s:`<span id="lgs13">${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}</span>`})}</p>`;
 return `<button class="btn line dk wide" type="button" data-a="lgre13">${t('lgRe13')}</button>${parse().a==='checkout'?`<p class="hint">${t('lgSkipP13')}</p><button class="lnk" type="button" data-a="lgskip13">${t('lgSkip13')}</button>`:''}`}
function lg13(){const r=parse().a,co=r==='checkout',e=lgErr13();
 return `<div class="co-f lg13" id="lg13">${LG.step==='code'?
 `<form id="lgc13" novalidate><h1 class="S">${t('lgCH13')}</h1><p class="lead">${t('lgCP13',{p:`<b>${esc(LG.phone)}</b>`})}</p><button class="lnk" type="button" data-a="lgback13">${t('lgChg13')}</button>
  <div class="cd13${e?' bad':''}"><input id="lgcode13" name="code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="${LEN13}" pattern="[0-9]*" enterkeyhint="done" value="${esc(LG.code)}" aria-label="${t('lgCL13')}" aria-describedby="lge13"${e?' aria-invalid="true"':''}>${'<b aria-hidden="true"></b>'.repeat(LEN13)}</div>
  <p class="ferr" id="lge13" role="alert"${e?'':' hidden'}>${e}</p>
  <button class="btn gold wide" type="submit"${LG.busy?' disabled':''}>${t(LG.busy?'lgChk13':'lgOk13')}</button><div id="lgt13">${lgTime13()}</div></form>`:
 `<form id="lgf13" novalidate><h1 class="S">${t(co?'lgH13':r==='orders'?'mine12':'lgHp13')}</h1><p class="lead">${t(co?'lgPc13':r==='orders'?'lgPo13':'lgPp13')}</p>
  <div class="f${e?' bad':''}"><label for="lgp13">${t('phone')}</label><input id="lgp13" class="tel12" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+998 90 123 45 67" maxlength="24" enterkeyhint="send" value="${esc(LG.phone)}" aria-describedby="lge13"${e?' aria-invalid="true"':''}><p class="ferr" id="lge13" role="alert"${e?'':' hidden'}>${e}</p></div>
  <button class="btn gold wide" type="submit"${LG.busy?' disabled':''}>${t(LG.busy?'sending12':'lgGet13')}</button></form>`}
 <p class="hint dm13">${t('demoSms13')}</p></div>`}
function lgDraw13(focus){keepLG13();const b=$('#lg13');if(!b)return;b.outerHTML=lg13();boxes13();tick13();if(focus){const i=$(LG.step==='code'?'#lgcode13':'#lgp13');if(i){i.focus({preventScroll:true});if(i.select&&LG.err)i.select()}}}
/* the four boxes only mirror one real input, so SMS autofill, paste and screen readers work */
function boxes13(){const i=$('#lgcode13');if(!i)return;const v=i.value,on=document.activeElement===i;$$('.cd13 b').forEach((x,k)=>{x.textContent=v[k]||'';x.className=on&&k===v.length?'on':v[k]?'ok':''})}
let tm13=0;function tick13(){clearTimeout(tm13);const b=$('#lgt13'),c=$('#lgs13');if(!b||!c)return;const n=Math.ceil((LG.again-Date.now())/1000);if(n<1){b.innerHTML=lgTime13();return}c.textContent=Math.floor(n/60)+':'+String(n%60).padStart(2,'0');tm13=setTimeout(tick13,400)}
let smsT13=0;
function smsOff13(){clearTimeout(smsT13);const b=$('#sms13');if(b){b.classList.remove('on');setTimeout(()=>b.remove(),400)}}
function smsOn13(c){smsOff13();smsT13=setTimeout(()=>{$$('#sms13').forEach(x=>x.remove());if(!$('#lgcode13'))return;const b=document.createElement('div');b.id='sms13';b.setAttribute('role','status');
 b.innerHTML=`<button data-a="sms13">${ic('msg')}<span><small>${t('smsT13')}</small><b>${t('smsP13',{c})}</b><em>${t('smsB13')}</em></span></button>`;document.body.appendChild(b);void b.offsetWidth;b.classList.add('on')},800)}
async function start13(again){if(LG.busy)return;const p=normPhone(LG.phone);if(!p.ok){LG.err=p.code==='empty'?'ePhone':p.code==='chars'?'ePhoneC':'ePhoneL';return lgDraw13(true)}
 LG.phone=p.show;LG.busy=true;LG.err='';if(!again)lgDraw13();
 try{const r=await AUTH13.start(p.e164);Object.assign(LG,{step:'code',code:'',demo:r.demo||'',again:Date.now()+AGAIN13});if(again)toast(t('lgReOk13'));if(r.demo)smsOn13(r.demo)}catch(e){LG.err='net'}
 LG.busy=false;lgDraw13(true)}
async function check13(){if(LG.busy)return;const i=$('#lgcode13');LG.code=(i?i.value:LG.code).replace(/\D/g,'').slice(0,LEN13);if(LG.code.length<LEN13){LG.err='len';return lgDraw13(true)}
 LG.busy=true;LG.err='';const b=$('#lgc13 [type=submit]');if(b){b.disabled=true;b.textContent=t('lgChk13')}
 const phone=normPhone(LG.phone).e164;let r;try{r=await AUTH13.check(phone,LG.code)}catch(e){r={err:'net'}}LG.busy=false;
 if(!r.ok){LG.err=r.err;LG.left=r.left;LG.code='';if(r.err!=='bad'){LG.again=0;LG.demo='';smsOff13()}return lgDraw13(true)}
 const here=!!$('#lg13');signIn13(phone);toast(t('inOk13'));if(!here)return;render({keep:true});toY(0);const f=$('#f-name')||$('#pfn13');if(f&&!f.value)f.focus({preventScroll:true});else $('#app').focus({preventScroll:true})}
/* profile */
function vProfile13(){const row=(tag,i,l,x)=>`<li><${tag}>${ic(i)}<span>${l}${x?`<small>${x}</small>`:''}</span>${ic('arr')}</${tag.split(' ')[0]}></li>`,a=acc13,os=mine13(),open=os.find(o=>!DONE12.includes(o.st)),sz=mySizesLine();
 return `<section class="page light"><div class="wrap mn8 pf13">${!a?lg13():LG.edit?
 `<form id="pf13" class="pe13" novalidate><h1 class="S">${t(a.name?'pf13':'nameQ13')}</h1>${a.name?'':`<p class="lead">${t('nameP13')}</p>`}
  <div class="f"><label for="pfn13">${t('name')}</label><input id="pfn13" name="name" type="text" autocomplete="name" maxlength="60" value="${esc(a.name)}" aria-describedby="pfe13"><p class="ferr" id="pfe13" role="alert" hidden></p></div>
  <div class="f"><label for="pfa13">${t('addr')} <small>${t('optional')}</small></label><textarea id="pfa13" name="address" rows="2" maxlength="400" autocomplete="street-address">${esc(a.address)}</textarea></div>
  <div class="acts"><button class="btn gold" type="submit">${t('save13')}</button><button class="lnk" type="button" data-a="pfedit13">${t(a.name?'cancel13':'later13')}</button></div></form>`:
 `<h1 class="vh">${t('pf13')}</h1><div class="me13 big">${av13(a)}<div><b class="S">${a.name?esc(a.name):t('noName13')}</b><small>${show13(a.phone)}</small></div><button class="lnk" data-a="pfedit13">${t('edit')}</button></div>`}
 <ul>${row('a href="#/orders"','box',t('mine12'),open?open.ref+' · '+stName12(open):os.length?t('nOrd13',{n:os.length}):'')}${HAS.sizes?row('button data-a="sizes" data-tab="mine"','ruler',t('mySizes'),sz===t('zNone')?'':sz):''}</ul>
 <h2>${t('more9')}</h2><ul>${HAS.looks?row('a href="#/looks"','look',t('looks')):''}${HAS.sty?row('a href="#/stylist"','grid',t('stylist')):''}${row('a href="#/store"','store',t('store'))}</ul>
 <h2>${t('modeT8')}</h2><div class="seg8" role="group" aria-label="${t('modeT8')}">${[['day','sun'],['night','moon']].map(([m,i])=>`<button data-a="theme" data-v="${m}" aria-pressed="${(m==='night')===NIGHT()}">${ic(i)}${t(m+'T8')}</button>`).join('')}</div>
 <h2>${t('langT8')}</h2><div class="seg8" role="group" aria-label="${t('langA')}">${[['uz','O‘zbekcha'],['ru','Русский']].map(([l,n])=>`<button data-a="lang" data-l="${l}" lang="${l}" aria-pressed="${S.lang===l}">${n}</button>`).join('')}</div>
 ${a?`<div class="ex13"><button class="lnk" data-a="lgout13">${t('out13')}</button><button class="lnk" data-a="pfdel13">${t('del13')}</button><p class="hint">${t('outP13')}</p></div>`:''}</div></section>`}

/* ================= SENT ORDERS =================
   One button sends the order. This phone keeps the order number, the items and whose order it is. */
const ORD12=KEYP+'orders-1';let busy12=false,pend12=null,trT12=null;
const REFP=STORE.ref||'D',REF12=new RegExp('^'+REFP+'-[0-9A-F]{6}$');
/* an order that was sent but not confirmed is kept on the phone: a reload or a lost reply cannot create a second one */
const PEND12=KEYP+'pend-1',keepPend=()=>{if(pend12)LS.set(PEND12,pend12);else try{localStorage.removeItem(PEND12)}catch(e){}};
function backPend(){const k=LS.get(PEND12);pend12=k&&typeof k.id==='string'&&typeof k.key==='string'&&Date.now()-k.at<864e5?k:null}
const DONE12=['delivered','cancelled','gone'];
const TR12=m=>m==='pickup'?['new','called','packed','delivered']:['new','called','packed','shipped','delivered'];
function orders12(){const a=LS.get(ORD12);return (Array.isArray(a)?a:[]).filter(o=>o&&typeof o.ref==='string'&&REF12.test(o.ref)&&Array.isArray(o.lines)).slice(0,20).map(o=>({ref:o.ref,u:String(o.u||''),g:!!o.g,ph4:String(o.ph4||'').slice(0,4),at:+o.at||0,st:String(o.st||'new'),method:o.method==='pickup'?'pickup':'delivery',total:String(o.total||'').slice(0,60),lines:o.lines.map(cleanLine).filter(Boolean)}))}
const saveOrders12=a=>LS.set(ORD12,a.slice(0,20));
const st12=o=>o.st==='accepted'?'called':o.st;
const stName12=o=>{const k=st12(o);return t(o.method==='pickup'&&(k==='packed'||k==='delivered')?'tp_'+k:'tr_'+k)};
const when12=at=>{const d=new Date(at),z=n=>String(n).padStart(2,'0');return z(d.getDate())+'.'+z(d.getMonth()+1)+'.'+d.getFullYear()+', '+z(d.getHours())+':'+z(d.getMinutes())};
const key12=o=>JSON.stringify([o.name,o.phone,o.method,o.address,o.comment,o.lines]);
/* iPhones before iOS 15.4 have no crypto.randomUUID; without this they could not send an order */
const uuid13=()=>crypto.randomUUID?crypto.randomUUID():'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,c=>(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16));
const row12=(o,id)=>{const ref=REFP+'-'+id.replace(/-/g,'').slice(0,6).toUpperCase();return {ref,ph4:o.phone.slice(-4),at:Date.now(),st:'new',method:o.method,total:fmtR(totals(o.lines)).slice(0,60),lines:o.lines.map(l=>({pid:l.pid,vid:l.vid,color:l.color,size:l.size,qty:l.qty}))}};
async function status12(ref,ph4){const q=await fetch(rpcU('order_status'),{method:'POST',headers:apiH(),body:JSON.stringify({p_ref:ref,p_phone4:ph4})});if(!q.ok)throw Error('net');const a=await q.json();if(!Array.isArray(a))throw Error('net');return a[0]?a[0].status:'gone'}
/* something was changed after a send whose reply never came: first ask whether that order arrived */
async function prev12(o){if(!API||!pend12||!pend12.rec||pend12.key===key12(o))return;const st=await status12(pend12.rec.ref,pend12.rec.ph4);if(st!=='gone'){const e=Error('prev');e.rec=Object.assign({},pend12.rec,{st});throw e}pend12=null;keepPend()}
async function post12(o){const key=key12(o);
 if(!pend12||pend12.key!==key){
  const id=uuid13();pend12={key,id,at:Date.now(),rec:row12(o,id)}; /* the same order keeps its id, so a retry never creates a second one */
 }
 keepPend();const rec=pend12.rec;
 if(!API)return rec; /* no database yet: the demo keeps the order on this phone only */
 const items=o.lines.map(l=>{const p=by(l.pid);return {pid:p.id,cv:vOf(p,l.color,l.vid),n:nm(p),a:artOf(p),m:p.models?modelName(p,l.vid):'',c:l.color?colName(l.color):'',s:l.size,q:l.qty,p:fmtR(lineSum(l))}});
 const row={id:pend12.id,ref:rec.ref,lang:S.lang==='ru'?'ru':'uz',name:o.name,phone:o.phoneShow,method:o.method,address:o.address,comment:o.comment,pin:null,items,total:rec.total};
 const c=new AbortController(),tm=setTimeout(()=>c.abort(),15000);
 try{const r=await fetch(tbl('orders'),{method:'POST',signal:c.signal,headers:apiH({Prefer:'return=minimal'}),body:JSON.stringify(row)});
  if(!r.ok&&r.status!==409){const x=await r.text().catch(()=>'');throw Error(/sold_out/.test(x)?'sold':'net')}
 }finally{clearTimeout(tm)}
 return rec}
/* how many of this line the shop has; null when the stock is unknown */
const have12=l=>{const p=by(l.pid);return qtyOf(p,vOf(p,l.color,l.vid),l.size)};
const short12=l=>{const q=have12(l);return q!=null&&q<l.qty};
function btn12(){$$('.send12').forEach(b=>{b.disabled=busy12;b.textContent=t(busy12?'sending12':'send12')})}
/* the order is in the shop: remember it here and forget the waiting copy */
function done12(rec){try{window.posthog&&posthog.capture('order_placed',{ref:rec.ref,total:rec.total,lang:S.lang})}catch(e){}pend12=null;keepPend();Object.assign(rec,acc13?{u:acc13.phone,g:false}:{u:'',g:true});saveOrders12([rec,...orders12().filter(x=>x.ref!==rec.ref)])}
async function send12(){try{window.posthog&&posthog.capture('checkout_submit',{lang:S.lang})}catch(e){}const d=S.draft,p=normPhone(d.phone);busy12=true;d.fail='';const e=$('#sende12');if(e)e.hidden=true;btn12();
 const o={method:d.method,name:d.name.trim(),phoneShow:p.show,phone:p.e164,address:d.method==='delivery'?d.address.trim().slice(0,400):'',comment:d.comment.trim().slice(0,500),lines:S.cart.map(l=>Object.assign({},l))};
 try{await prev12(o);await Promise.race([loadStock(),new Promise(r=>setTimeout(r,2500))]);
  /* a retry of an order that may already have arrived must not be stopped by the stock it took itself */
  if(!(pend12&&pend12.key===key12(o))&&S.cart.some(short12))throw Error('sold');
  const rec=await post12(o);done12(rec);
  if(acc13){acc13.name=o.name;acc13.method=o.method;if(o.address)acc13.address=o.address;saveAcc13()}Object.assign(LG,{guest:false,step:'phone',phone:'',code:'',err:'',demo:''});keepLG13();
  S.cart=[];S.editKey=null;S.draft=newDraft13();save();updCounts();busy12=false;
  if(parse().a==='checkout')location.replace('#/order/'+rec.ref);else toast(t('doneH12')+' · '+rec.ref,{a:'orders12',l:t('track12')});
 }catch(x){busy12=false;if(x.message==='prev'){done12(x.rec);btn12();toast(t('ePrev12',{r:x.rec.ref}));location.hash='#/order/'+x.rec.ref;return}
  if(x.message==='sold'&&pend12){pend12=null;keepPend()} /* refused by the shop, so it did not arrive */
  d.fail=x.message==='sold'?'eSold12':'eSend12';btn12();const m=$('#sende12');if(m){m.textContent=t(d.fail);m.hidden=false}
  toast(t(d.fail));if(x.message==='sold'&&parse().a==='checkout'){loadStock();openCart()}}}
function steps12(o){const a=TR12(o.method),i=a.indexOf(st12(o));
 return `<ol class="st12">${a.map((k,j)=>`<li class="${j<i||(j===i&&k==='delivered')?'done':j===i?'now':''}"${j===i?' aria-current="step"':''}><i>${j<i||(j===i&&k==='delivered')?ic('check'):''}</i><span>${stName12({st:k,method:o.method})}${j===i&&k==='new'?`<small>${t('next12')}</small>`:''}</span></li>`).join('')}</ol>`}
const lines12=o=>`<ul class="sm-l">${o.lines.map(l=>{const p=by(l.pid);return `<li><a class="ph" href="#/p/${p.id}" aria-label="${esc(nm(p))}">${pimg(lineThumb(l),'t','')}</a><div><b>${esc(nm(p))}</b><small>${variantText(l)}${l.qty>1?' · × '+l.qty:''}</small></div><b>${fmtR(lineSum(l))}</b></li>`}).join('')}</ul>`;
function ordBody12(o){const k=st12(o);
 return `${k==='gone'?`<p class="hint">${t('gone12')}</p>`:k==='cancelled'?`<p class="notice">${t('trCancel')}</p>`:steps12(o)}`}
function vOrder(ref){const all=mine13(),o=ref?all.find(x=>x.ref===ref):all[0];
 if(!o)return S.cart.length&&!ref?vCheckout():vOrders12();
 const fresh=Date.now()-o.at<120000&&st12(o)==='new';
 return `<section class="page light"><div class="wrap or12"><div class="or-h">${fresh?`<span class="ok12">${ic('check')}</span>`:''}<h1 class="S">${fresh?t('doneH12'):t('ordN12',{r:o.ref})}</h1><p class="lead">${fresh?t('doneP12'):when12(o.at)}</p></div>
 <div class="rf12"><span>${t('num12')}</span><b>${o.ref}</b><button class="lnk" data-a="copy" data-v="${o.ref}" data-ok="${esc(t('numOk12'))}">${ic('copy')}${t('copy12')}</button></div>
 <div id="ost12" data-ref="${o.ref}" aria-live="polite">${ordBody12(o)}</div>
 <div class="co-s">${lines12(o)}<p class="tot"><span>${t('total')}</span><b>${esc(o.total)}</b></p><p class="hint">${o.method==='pickup'?t('mPickup')+': '+[esc(addr()),hoursL()].filter(Boolean).join('. '):t('delivAsk')}</p></div>
 <div class="acts"><a class="btn dark" href="#/catalog">${t('again')}</a><a class="btn line dk" href="#/orders">${t('mine12')}</a></div><p class="hint">${t('demo12')}</p></div></section>`}
function vOrders12(){const a=mine13();if(!acc13&&!a.length)return `<section class="page light"><div class="wrap or12">${lg13()}</div></section>`;
 return `<section class="page light"><div class="wrap or12"><header class="ph1"><h1 class="S">${t('mine12')}</h1></header>
 ${a.length?`<ul class="ol12">${a.map(o=>`<li><a href="#/order/${o.ref}"><span class="o-t"><b>${o.ref}</b><em class="s-${st12(o)}" data-st="${o.ref}">${st12(o)==='gone'?t('goneS12'):stName12(o)}</em></span><span class="o-i">${o.lines.slice(0,4).map(l=>`<span class="ph">${pimg(lineThumb(l),'t','')}</span>`).join('')}</span><span class="o-t"><small>${when12(o.at)}</small><b>${esc(o.total)}</b></span></a>${o.lines.length?`<button class="lnk" data-a="rep12" data-r="${o.ref}">${ic('bag')}${t('rep12')}</button>`:''}</li>`).join('')}</ul><p class="hint">${t('keepN12')}</p>`:
 `<div class="empty e9">${ic('bag')}<h2 class="S">${t('noOrd12')}</h2><p>${t('noOrdP12')}</p><a class="btn dark" href="#/catalog">${t('emptyB')}</a></div>`}</div></section>`}
/* ask the shop for the status: every 4 s on an open order, 8 s on the list; stops on other pages and when an order is closed */
async function track12(){clearTimeout(trT12);const r=parse();if(!API||!['order','orders'].includes(r.a))return;
 const all=mine13(),open=(r.a==='order'?[all.find(o=>o.ref===r.b)||(!r.b&&all[0])]:all).filter(o=>o&&!DONE12.includes(o.st)).slice(0,6);if(!open.length)return;
 if(!document.hidden)await Promise.all(open.map(async o=>{try{const st=await status12(o.ref,o.ph4);if(!st||st===o.st)return;
  const cur=orders12(),x=cur.find(c=>c.ref===o.ref);if(!x)return;x.st=st;saveOrders12(cur);
  const b=$('#ost12');if(b&&b.dataset.ref===o.ref){const y=scrollY;keepFocus(()=>{$('#app').innerHTML=vOrder(parse().b)});rawY(y)}const e=$(`[data-st="${o.ref}"]`);if(e){e.textContent=st==='gone'?t('goneS12'):stName12(x);e.className='s-'+st12(x)}
  if(st!=='gone'){toast(o.ref+': '+stName12(x));if(navigator.vibrate)try{navigator.vibrate(80)}catch(e){}}}catch(e){}}));
 trT12=setTimeout(track12,r.a==='order'?4000:8000)}
/* phone number writes itself as +998 90 123 45 67; the cursor stays behind the digit that was just typed */
function tel12(el,type){let v=el.value,c=el.selectionStart,old=el._v||'';const dg=x=>x.replace(/\D/g,'');
 /* Backspace on a space removes the digit before it */
 if(type==='deleteContentBackward'&&old.length===v.length+1&&dg(old)===dg(v)&&c>5){let i=c-1;while(i>4&&!/\d/.test(v[i]))i--;if(i>4){v=v.slice(0,i)+v.slice(i+1);c=i}}
 const f=fmtTel12(v);if(f!==el.value){const after=dg(v.slice(c)).length;el.value=f;let i=f.length,n=after;while(i>0&&n>0){i--;if(/\d/.test(f[i]))n--}try{el.setSelectionRange(i,i)}catch(x){}}el._v=el.value}
function fmtTel12(v){const plus=/^\s*\+/.test(v);let d=v.replace(/\D/g,'');if(plus&&!d.startsWith('998'))return '998'.startsWith(d)?'+'+d:v;
 if(plus)d=d.slice(3);while(d.length>9&&d.startsWith('998'))d=d.slice(3); /* a full number pasted after the ready-made +998 */
 if(d.length>9||/[^\d\s()+\-]/.test(v))return v;
 return ('+998 '+[d.slice(0,2),d.slice(2,5),d.slice(5,7),d.slice(7)].filter(Boolean).join(' '))}

/* ================= STORE ================= */
const fitP=()=>by(S.fitP)||by(HOME.fit)||P[0];
function fitLink(){const p=fitP(),size=sizesOf(p,'').includes(S.fitS)?S.fitS:'';return tgLink(askText('fit',p,{size}))}
function vStore(){const p=fitP(),ph=HOME.storePhotos||[];
 return `<section class="page dark">${ptopo(19)}<div class="wrap st${ph.length?'':' nopic'}">
 ${ph.length?`<div class="st-ph"><div class="ph">${pimg(ph[0],'m',t('storeAlt'))}</div>${ph[1]!=null?`<div class="ph sm2">${pimg(ph[1],'m',t('storeAlt'))}</div>`:''}</div>`:''}
 <div class="st-tx"><h1 class="S">${t('stT')}</h1>${F.addr?`<p class="lead">${t('stL')}</p>`:''}${storeFacts()}${storeActs()}${BR.length?`<h2 class="S br-h">${t('brT')}</h2><ul class="brs">${BR.map(b=>brRow(b)).join('')}</ul>`:''}
  ${F.addr&&F.tg&&p?`<div class="fit"><h2 class="S">${t('fitH')}</h2><p>${t('fitP')}</p>
   <div class="fit-r"><label><span>${t('fitWhat')}</span><select id="fitp">${P.map(x=>`<option value="${x.id}"${x.id===p.id?' selected':''}>${esc(nm(x))}</option>`).join('')}</select></label>
   <label><span>${t('size')}</span><select id="fits"><option value="">${t('fitAny')}</option>${p.sizes.map(z=>`<option${S.fitS===z?' selected':''}>${z}</option>`).join('')}</select></label></div>
   <a class="btn gold" id="fitgo" href="${esc(fitLink())}" target="_blank" rel="noopener" data-a="tg">${ic('tg')}${t('fitB')}</a><p class="hint">${t('fitN')}</p></div>`:''}</div></div></section>${footer()}`}

/* ================= SAVED / RECENT ================= */
function mySizesLine(){const a=GROUPS.filter(g=>S.sizes[g.id]).map(g=>nm(g)+' '+S.sizes[g.id]);return a.length?a.join(' · '):t('zNone')}
function vSaved(){const sv=S.saved.map(by).filter(Boolean),rc=S.recent.map(by).filter(Boolean);
 return `<section class="page light"><div class="wrap">
 <header class="ph1"><h1 class="S">${t('saved')}</h1><p>${sv.length?t('items',sv.length):''}</p></header>
 ${sv.length?`<div class="grid">${sv.map(card).join('')}</div>`:`<div class="empty e9">${ic('heart')}<h2 class="S">${t('savedH9')}</h2><p>${t('savedEmpty')}</p><a class="btn dark" href="#/catalog">${t('emptyB')}</a></div>`}
 <div class="mysz"><div><h2 class="S">${t('mySizes')}</h2><p>${mySizesLine()}</p></div><button class="btn dark" data-a="sizes" data-tab="mine">${t('edit')}</button></div>
 ${rc.length?`${hd(t('recent'))}<div class="grid">${rc.slice(0,4).map(card).join('')}</div><p class="more"><button class="lnk" data-a="histclear">${t('recentClear')}</button></p>`:''}</div></section>${footer()}`}

/* ================= STYLIST (transparent rules, no AI) ================= */
const STY=[['occ',['uni','work','everyday','meeting','special'],'o_'],['style',['classic','smart','minimal','relaxed'],'y_'],['tone',['black','navy','beige','brown','any'],'n_'],['budget',null,'']];
const budgets=()=>[...new Set(LOOKS.map(l=>Math.ceil(totals(l.slots.map(s=>({pid:s.pid,vid:'',qty:1}))).min/500000)*500000))].sort((a,b)=>a-b);
function styResults(){const a=S.sty.a,lim=a.budget==='any'?Infinity:Number(a.budget);
 return LOOKS.map(L=>{const cfg=lcfg(L.id),tt=totals(lookLines(L.id)),why=[];let sc=0;
  if(L.occ.includes(a.occ)){sc+=3;why.push(t('o_'+a.occ))}
  if(L.style.includes(a.style)){sc+=2;why.push(t('y_'+a.style))}
  if(a.tone!=='any'&&L.tone.includes(a.tone)){sc+=1;why.push(t('n_'+a.tone))}
  return {L,tt,sc,why,over:tt.min>lim?tt.min-lim:0}}).filter(r=>r.sc>0).sort((x,y)=>(x.over?1:0)-(y.over?1:0)||y.sc-x.sc).slice(0,3)}
function vStylist(){if(!HAS.sty)return vNotFound();const st=S.sty,step=st.step;
 let body;
 if(step<4){const [k,opts,pre]=STY[step];const o=k==='budget'?budgets().map(b=>[String(b),t('upTo',{n:money(b)})]).concat([['any',t('noLimit')]]):opts.map(v=>[v,t(pre+v)]);
  body=`<p class="sty-s">${t('styStep',{a:step+1,b:4})}</p><h2 class="S" id="styq" tabindex="-1">${t('styQ'+step)}</h2>
  <div class="opts">${o.map(([v,l])=>`<button class="opt${st.a[k]===v?' on':''}" data-a="sty" data-k="${k}" data-v="${v}" aria-pressed="${st.a[k]===v}">${l}</button>`).join('')}</div>
  ${step?`<button class="lnk" data-a="styback">${ic('back')}${t('back')}</button>`:''}`}
 else{const res=styResults();
  body=`<h2 class="S" id="styq" tabindex="-1">${t(res.length?'styRes':'styNone')}</h2><p class="hint">${t('styRule')}</p>
  ${res.length?`<div class="sres">${res.map(r=>{const L=r.L,cfg=lcfg(L.id),bad=L.slots.filter(s=>{const p=by(cfg.slots[s.k].pid),m=S.sizes[p.sz];return m&&!p.sizes.includes(m)});
   const any=L.slots.some(s=>S.sizes[by(cfg.slots[s.k].pid).sz]);
   return `<article class="sr"><a class="ph${L.combo?' combo':''}" href="#/look/${L.id}" tabindex="-1" aria-hidden="true">${L.img!=null?pimg(L.img,'m',''):L.slots.map(s=>pimg(lineThumb(cfg.slots[s.k]),'t','')).join('')}</a>
   <div><h3 class="S">${esc(nm(L))}</h3><p class="why">${t('styWhy')}: ${r.why.join(', ').toLowerCase()}</p>
   <ul class="sr-l">${L.slots.map(s=>{const p=by(cfg.slots[s.k].pid);return `<li><span>${esc(nm(p))}</span><b>${fmtR(priceOf(p))}</b></li>`}).join('')}</ul>
   <p class="tot"><span>${t('total')}</span><b>${fmtR(r.tt)}</b></p>
   ${r.over?`<p class="hint warn">${t('styOver',{n:money(r.over)})}</p>`:''}
   <p class="hint">${!any?t('stySzNone'):bad.length?t('stySzBad')+': '+bad.map(s=>esc(nm(by(cfg.slots[s.k].pid)))).join(', '):t('stySzOk')}</p>
   <div class="acts"><a class="btn dark" href="#/look/${L.id}">${t('lCustom')}</a>${tga(t('qLook',{n:nmL7(L)}),'btn line dk',ic('tg')+t('lAsk'))}</div></div></article>`}).join('')}</div>`:
  `<p>${t('styNoneP')}</p><a class="btn dark" href="#/looks">${t('allLooks')}</a>`}
  <p class="more"><button class="lnk" data-a="styreset">${t('styAgain')}</button> · <button class="lnk" data-a="sizes" data-tab="mine">${t('mySizes')}</button></p>`}
 return `<section class="page cream"><div class="wrap sty"><header class="ph1"><h1 class="S">${t('styH')}</h1><p>${t('styLead')}</p></header><div class="sty-b" id="styb">${body}</div></div></section>${footer()}`}

/* ================= SIZE DIALOG ================= */
function sizeDlgHTML(tab,pid){if(tab==='qa')return qaHTML(pid);if(tab==='nt')return ntHTML(S.dlg);const p=pid&&by(pid);
 const row=(k,l,arr)=>`<fieldset class="fld"><legend>${esc(l)}${S.sizes[k]?': <b>'+S.sizes[k]+'</b>':''}</legend><div class="szs sm">${arr.map(z=>`<button class="sz${S.sizes[k]===z?' on':''}" data-a="szset" data-k="${k}" data-s="${z}" aria-pressed="${S.sizes[k]===z}">${z}</button>`).join('')}</div></fieldset>`;
 return `<header class="dr-h"><h2 class="S" id="size-h">${t(tab==='mine'?'mySizes':'sizeGuide')}</h2><button class="xbtn" data-a="ovclose" aria-label="${t('close')}">${ic('x')}</button></header>
 <div class="tabs" role="tablist">${[['mine','mySizes'],['guide','sizeGuide']].map(([k,l])=>`<button role="tab" aria-selected="${tab===k}" data-a="sztab" data-tab="${k}"${pid?` data-p="${pid}"`:''}>${t(l)}</button>`).join('')}</div>
 <div class="dlg-b">${tab==='mine'?`<p>${t('zLead')}</p>${GROUPS.map(g=>row(g.id,nm(g),g.list)).join('')}
  <p class="hint">${t('zLocal')}</p><div class="acts"><button class="btn dark" data-a="ovclose">${t('done')}</button><button class="lnk" data-a="szclear">${t('zClear')}</button></div>`:
 `<p>${t('gLead')}</p><ol class="steps">${[1,2,3,4].map(i=>`<li>${t('g'+i)}</li>`).join('')}</ol>
  <fieldset class="fld"><legend>${t('gFit')}</legend><div class="chips">${[['','gFit0'],['close','gFit1'],['relaxed','gFit2']].map(([v,l])=>`<button class="chip${(S.fit||'')===v?' on':''}" data-a="szfit" data-v="${v}"${pid?` data-p="${pid}"`:''} aria-pressed="${(S.fit||'')===v}">${t(l)}</button>`).join('')}</div></fieldset>
  <p class="hint">${t('gNoChart')}</p>
  ${tga((p?askText('size',p,selOf(p)):t('qSizeGen')+(mySizesLine()!==t('zNone')?' '+mySizesLine()+'.':''))+(S.fit?' '+t(S.fit==='close'?'qFitClose':'qFitRelaxed'):''),'btn gold',ic('tg')+t('gAsk'))}`}</div>`}

/* ================= V3 SCENES: home page, footer, language gate, motion (GSAP + ScrollTrigger + Lenis) ================= */
/* words of the home page; store.js may replace any of them (STORE.homeText) */
const catL=l=>CATS.map(c=>CATN[c][l]);
const X={ru:{k1:fact(STORE.tagline,'ru')||'Мужская одежда',k2:NAME,open:'Открыть',
 stmt:[...catL('ru').map((c,i,a)=>[c+(i<a.length-1?',':'.'),i%2]),...(F.addr?[['Примерка',0],['в магазине.',1]]:[])],
 n1:F.addr?['Примерьте','в магазине.',fact(F.addr,'ru')]:null,n2:F.delivery&&F.delivery.short?['Доставка','до двери.',fact(F.delivery.short,'ru')]:null,
 sp1a:'Готовые',sp1b:'образы',sp1d:'Размер и цвет у каждой вещи свой, лишнее можно убрать.',sp2a:'Весь',sp2b:'каталог',sp2d:'Все вещи с ценами, поиск и фильтры.',
 colA:'Вся',colB:'коллекция',colD:catL('ru').join(', ')+'.',colAll:'Каталог с фильтрами',sf:{},lkA:'Готовые',lkB:'образы',ftA:F.addr?'Заходите':F.tg?'Напишите':'Позвоните',ftB:F.addr?'примерить':F.tg?'нам':'нам сейчас',
 hf:[F.delivery&&F.delivery.short?fact(F.delivery.short,'ru'):'',F.addr?'Примерка в магазине':''].filter(Boolean).join('<br>'),sigA:'Соберите',sigB:'свой образ',from:'от '},
uz:{k1:fact(STORE.tagline,'uz')||'Erkaklar kiyimlari',k2:NAME,open:'Ochish',
 stmt:[...catL('uz').map((c,i,a)=>[c+(i<a.length-1?',':'.'),i%2]),...(F.addr?[["Do'konda",0],["kiyib ko'ring.",1]]:[])],
 n1:F.addr?["Do'konda","kiyib ko'ring.",fact(F.addr,'uz')]:null,n2:F.delivery&&F.delivery.short?['Yetkazib','beramiz.',fact(F.delivery.short,'uz')]:null,
 sp1a:'Tayyor',sp1b:'obrazlar',sp1d:"Har bir kiyimning o'lchami va rangi alohida, keraksizini olib tashlash mumkin.",sp2a:"To'liq",sp2b:'katalog',sp2d:"Hamma kiyimlar narxi bilan, qidiruv va filtrlar.",
 colA:"To'liq",colB:'kolleksiya',colD:catL('uz').join(', ')+'.',colAll:'Filtrli katalog',sf:{},lkA:'Tayyor',lkB:'obrazlar',ftA:F.addr?'Keling,':'Bizga',ftB:F.addr?"kiyib ko'ring":F.tg?'yozing':"qo'ng'iroq qiling",
 hf:[F.delivery&&F.delivery.short?fact(F.delivery.short,'uz'):'',F.addr?"Do'konda kiyib ko'rish":''].filter(Boolean).join('<br>'),sigA:"O'z obrazingizni",sigB:'yarating',from:''}};
['ru','uz'].forEach(l=>Object.assign(X[l],(STORE.homeText||{})[l]));
(function q(o){for(const k in o){if(typeof o[k]==='string')o[k]=uzq(o[k]);else if(o[k]&&typeof o[k]==='object')q(o[k])}})(X.uz);
/* background pattern of the shop, or nothing */
const topo=seed=>STORE.motif&&STORE.motif.back?STORE.motif.back(seed):'';
const x=k=>X[S.lang||'ru'][k];
const two=(a,b)=>`<span class="G">${a}</span><span class="S gd">${b}</span>`;
const ptopo=seed=>`<div class="ptopo">${topo(seed)}</div>`;
const shortPrice=p=>!p.price?t('askP'):p.priceTo?(x('from')+num(p.price)+(S.lang==='uz'?'+':'')):num(p.price);
function scell(p){const im=cardImgs(p);
 return `<a class="cell" href="#/p/${p.id}" data-cur="${x('open')}"><div class="cim"><img loading="lazy" decoding="async" src="${src(im[0],'t')}" alt="${esc(nm(p))}">${im[1]!=null?`<img class="b" loading="lazy" decoding="async" src="${src(im[1],'t')}" alt="">`:''}</div><div class="cl"><span class="cn">${esc(nm(p))}</span><span class="cpz num">${shortPrice(p)}</span></div></a>`}
function footer(){const r=(c,v)=>v?`<div><span class="cap">${c}</span>${v}</div>`:'';
 return `<footer class="vft v3"><div class="vft-in">${topo(21)}${LOGO.full?`<img src="${LOGO.full[0]}" alt="${esc(NAME)}" width="${LOGO.full[1]}" height="${LOGO.full[2]}" loading="lazy">`:`<b class="wordmark S">${esc(NAME)}</b>`}<h2><span class="G">${x('ftA')}</span><span class="S gd">${x('ftB')}</span></h2>
 <div class="fa">${F.tg?tga(t('qHello'),'btn gold',t('stB')+ic('arr')):F.tel?`<a class="btn gold" href="tel:${F.tel}">${t('callB')}${ic('arr')}</a>`:''}</div>
 <div class="fgr">${r(t('store'),[esc(addr()),hoursL()].filter(Boolean).join('<br>'))}${r(t('ftOrder'),[F.tg&&'@'+F.tg,F.tel&&`<a href="tel:${F.tel}">${F.telShow}</a>`].filter(Boolean).join('<br>'))}${HAS.delivery?r(t('st6'),t('f1')):''}</div>
 <div class="flinks">${HAS.sty?`<a href="#/stylist">${t('stylist')}</a>`:''}${HAS.sizes?`<button data-a="sizes" data-tab="mine">${t('mySizes')}</button>`:''}</div>
 <div class="vfine">${F.tgCoop?`${t('coop')}: @${F.tgCoop}<br>`:''}${t('fine')}</div></div></footer>`}

/* ================= HOME ================= */
/* newest first by the day each piece appeared in the shop's channel */
const sform10=()=>`<form class="ms9" id="ms9" role="search">${ic('search')}<input id="mq9" type="search" aria-label="${t('search')}" placeholder="${t('searchPh')}" autocomplete="off" enterkeyhint="search"></form><div class="sg11" id="sg11" aria-live="polite" hidden></div>`;
const thumb10=c=>pimg(cardImgs(P.find(p=>p.cat===c))[0],'t','');
const LIVE=CATS.filter(c=>P.some(p=>p.cat===c)); /* sections that have something in them */
function new9(){const l=[...P].sort((a,b)=>b.d-a.d||a.o-b.o).slice(0,6);
 return `<section class="band dark new9"><div class="wrap">${sform10()}${LIVE.length<2?'':`<nav class="cat10" aria-label="${t('catsH')}">${LIVE.map(c=>`<a href="#/catalog" data-a="gocat" data-c="${c}"><span>${thumb10(c)}</span>${t('c_'+c)}</a>`).join('')}</nav>`}<header><h2>${DATED?t('newH9'):t('catalog')}</h2><a href="#/catalog" data-a="all9">${t('all9')}</a></header><div class="rrow">${l.map(p=>qaCard(p,'').replace('</article>',wishBtn(p,'wish')+'</article>')).join('')}</div></div></section>`}
/* The home page is a list of sections. store.js chooses the order (STORE.home.sections) and the photos;
   a section without data leaves itself out. */
const firstPic=()=>{for(const L of LOOKS)if(L.img!=null)return L.img;return P.length?cardImgs(P[0])[0]:'none'};
/* a place without a photo of its own takes a different one each time */
const homePic=k=>{if(HOME[k]!=null)return HOME[k];if(k==='hero'||k==='splitLooks')return firstPic();const h=homePic('hero'),a=[...P].sort((x,y)=>x.o-y.o).map(p=>cardImgs(p)[0]).filter(i=>i!==h);return a.length?a[(k==='tile'?1:2)%a.length]:h};
const homeLook=()=>lookBy(HOME.look)||LOOKS.find(l=>l.img!=null)||null;
const line1=p=>x('sf')[p.id]||String(S.lang==='ru'?p.dr||p.du:p.du||p.dr).split(/(?<=[.!?])\s/)[0];
const HOMES={
 reels(){return REELS.length?`<section class="band dark rl-s">${ptopo(7)}<div class="wrap">${hd(t('rlH'),t('rlP'))}</div><div class="rl-r">${REELS.map(reelCard).join('')}</div></section>`:''},
 hero(){const w=String(STORE.word||NAME).toUpperCase(),letters=[...w].map(c=>c===' '?'<span>&nbsp;</span>':`<span>${esc(c)}</span>`).join(''),im=src(homePic('hero'),'l');
  return `<section class="vhero" id="hero" style="--wk:${Math.min(1.5,7/Math.max(w.length,3)).toFixed(3)}">${topo(3)}<h1 class="vh">${esc(NAME)}. ${t('season')}</h1>
  <div class="h-word S hw" aria-hidden="true">${letters}</div>
  <div class="h-win" id="hwin"><img class="duo" src="${im}" alt=""><img class="col" src="${im}" alt="${esc(t('heroAlt'))}" fetchpriority="high"><div class="ring"></div></div>
  <div class="h-word S hw o" aria-hidden="true">${letters}</div>
  <div class="h-foot"><div class="htg">${t('season')}</div><div class="h-cta"><a class="btn gold" href="#/catalog">${t('heroB1')}</a>${HAS.looks?`<a class="btn line" href="#/looks">${t('heroB2')}</a>`:F.addr?`<a class="btn line" href="#/store">${t('store')}</a>`:''}</div><div class="fx">${x('hf')}</div></div></section>`},
 new(){return P.length?new9():''},
 lines(){const m=STORE.motif&&STORE.motif.lines;
  return `<section class="kin" id="kin" aria-hidden="true">${topo(11)}<div class="krow k1 S gd">${(x('k1')+' · ').repeat(4)}</div><div class="krow k2 G">${(x('k2')+' · ').repeat(4)}</div>
  <div class="ktile"><img class="duo" loading="lazy" src="${src(homePic('tile'),'m')}" alt=""></div>
  ${m?`<svg class="kmt" viewBox="${m.box}">${m.d.map((d,i)=>`<path id="kpath${i?i+1:''}" d="${d}"/>`).join('')}</svg>`:''}</section>`},
 words(){return x('stmt').length>1?`<section class="stmt" id="stmt">${topo(17)}<p>${x('stmt').map(([w,s])=>`<span class="w ${s?'S gd':'G'}">${w}</span>`).join(' ')}</p></section>`:''},
 moving(){const sc=(HOME.moving?HOME.moving.map(by).filter(Boolean):[...P].sort((a,b)=>a.o-b.o)).slice(0,7);if(sc.length<2)return '';
  const note=(k,c)=>{const n=x(k);return n?`<div class="snote ${c}"><span class="l1 G">${n[0]}</span><span class="l2 S">${n[1]}</span><span class="l3">${STORE.motif&&STORE.motif.mark||''}${n[2]}</span></div>`:''};
  const h=sc.map((p,i)=>`<div class="scr ${i%2?'r':''}"><a class="sca s${i+1}" href="#/p/${p.id}" data-sp="${[.5,1.1,.3,.8,1.3,.6,1][i]}" data-cur="${x('open')}"><div class="cp"><span>${esc(nm(p))}</span><span class="num">${p.price?num(p.price):''}</span></div><div class="im"><img loading="lazy" decoding="async" src="${src(p.models?p.models[0].img:p.ph[p.colors[0]||''][0],'m')}" alt="${esc(nm(p))}"></div></a>
  <div class="sct t${i+1} ${[1,2,6].includes(i)?'ra':''}"><p class="stb">${esc(line1(p))}</p>${(a=>a?`<p class="sts">${a}</p>`:'')([noSize(p)?'':p.sizes.length>1?p.sizes[0]+'–'+p.sizes[p.sizes.length-1]:p.sizes[0],p.colors.length?t('nColors',p.colors.length):''].filter(Boolean).join(' · '))}</div></div>`);
  if(h.length>1)h[1]+=note('n1','');if(h.length>4)h[4]+=note('n2','b');
  return `<section class="scat" id="scat">${h.join('')}</section>`},
 split(){return `<section class="split" id="split">${topo(5)}<div class="cols${HAS.looks?'':' one'}">
  ${HAS.looks?`<a class="sp a" href="#/looks"><div class="im"><img loading="lazy" src="${src(homePic('splitLooks'),'m')}" alt=""></div><h3><span class="S">${x('sp1a')}</span><span class="G">${x('sp1b')}</span></h3><p>${x('sp1d')}</p><span class="ib">${ic('arr')}</span></a>`:''}
  <a class="sp b" href="#/catalog"><div class="im"><img loading="lazy" src="${src(homePic('splitCatalog'),'m')}" alt=""></div><h3><span class="S">${x('sp2a')}</span><span class="G">${x('sp2b')}</span></h3><p>${x('sp2d')}</p><span class="ib">${ic('arr')}</span></a></div></section>`},
 look(){const L=homeLook();if(!L)return '';const cfg=lcfg(L.id),tt=totals(lookLines(L.id));
  return `<section class="band dark sig" id="sig">${ptopo(9)}<div class="wrap sig-in">
  <div class="sig-tx"><header class="sh"><h2 class="two">${two(x('sigA'),x('sigB'))}</h2><p>${t('sigP')}</p></header>
   <ol class="sig-l">${L.slots.map((s,i)=>{const p=by(cfg.slots[s.k].pid);return `<li style="${cfg.slots[s.k].on?"":"text-decoration:line-through;opacity:.55"}"><button data-a="hs" data-l="${L.id}" data-k="${s.k}"><i>${i+1}</i><span>${esc(nm(p))}</span><b>${fmtR(priceOf(p))}</b></button></li>`}).join('')}</ol>
   <p class="sig-t"><span>${t('lookTotal')}</span><b>${fmtR(tt)}</b></p>
   <div class="hero-cta"><a class="btn gold" href="#/look/${L.id}">${t('lCustom')}</a><a class="btn line" href="#/looks">${t('allLooks')}</a></div></div>
  <div class="sig-ph" id="sigph">${lookPhoto(L,cfg,false)}</div></div></section>`},
 all(){return P.length?`<section class="coll" id="coll">${topo(29)}<div class="chead"><h2>${two(x('colA'),x('colB'))}</h2><p>${x('colD')}</p></div>
  <div class="cells">${[...P].sort((a,b)=>a.o-b.o).slice(0,24).map(scell).join('')}</div><div class="cmore"><a class="btn gold" href="#/catalog">${x('colAll')}${ic('arr')}</a></div></section>`:''},
 looks(){const ls=LOOKS.filter(l=>!l.combo);return ls.length?`<section class="hlk" id="hlk"><div class="hlk-in"><h2 class="hlk-h"><span class="G">${x('lkA')} </span><span class="S gd">${x('lkB')}</span></h2><div class="hlk-track" id="lktrack">${ls.map(l=>{const c=lcfg(l.id);return `<article class="lkc"><a class="im" href="#/look/${l.id}" data-cur="${x('open')}" tabindex="-1" aria-hidden="true"><img loading="lazy" src="${src(l.img,'m')}" alt=""></a><div class="tx"><h3 class="S">${esc(nm(l))}</h3>
   <ul>${l.slots.filter(s=>c.slots[s.k].on).map(s=>{const p=by(c.slots[s.k].pid);return `<li><span>${esc(nm(p))}</span><span class="num">${shortPrice(p)}</span></li>`}).join('')}<li class="sum"><span>${t('lookTotal')}</span><span class="num">${fmtR(totals(lookLines(l.id)))}</span></li></ul><a class="btn gold" href="#/look/${l.id}">${t('lCustom')}</a></div></article>`}).join('')}</div></div></section>`:''},
 help(){const a=HAS.sizes?`<div class="as rv">${ic('ruler')}<h2 class="S">${t('asSizeH')}</h2><p>${t('asSizeP')}</p><button class="btn dark" data-a="sizes" data-tab="mine">${t(Object.values(S.sizes).some(Boolean)?'asSizeB2':'asSizeB')}</button></div>`:'';
  const b=HAS.sty?`<div class="as rv">${ic('look')}<h2 class="S">${t('styH')}</h2><p>${t('asStyP')}</p><a class="btn dark" href="#/stylist">${t('asStyB')}</a></div>`:'';
  return a||b?`<section class="band light"><div class="wrap assist">
  ${a}
  ${b}</div></section>`:''}
};
const HOMEORD=['hero','new','reels','lines','words','moving','split','look','all','looks','help'],FLAT=['look','help','reels'];
/* a store may bring a home page of its own: stores/<id>/home.js sets window.MYHOME={html,scenes,enter}. Everything else stays shared. */
const MY=()=>window.MYHOME||null;
const lg=(uz,ru)=>S.lang==='ru'?ru:uzq(uz);
/* last lines of every home page: demo note and small links */
const fineHTML=()=>`<div class="mh-fine">${HAS.sty||HAS.sizes?`<p>${HAS.sty?`<a href="#/stylist">${t('stylist')}</a>`:''}${HAS.sizes?`<button data-a="sizes" data-tab="mine">${t('mySizes')}</button>`:''}</p>`:''}<p>${t('fine')}</p></div>`;
const colDots=(p,act)=>p.colors.length>1?`<div class="mh-dots">${p.colors.filter(c=>p.ph[c]&&p.ph[c].length).map((c,i)=>`<button data-a="${act}" data-id="${p.id}" data-c="${c}" aria-pressed="${!i}" aria-label="${esc(nm(p)+': '+colName(c))}"><i style="background:${COL[c].hex}"></i></button>`).join('')}</div>`:'';
/* colour dot on a home page: swaps the photo in the same box */
function homeColor(el){const b=el.closest('[data-box]'),p=by(el.dataset.id),c=el.dataset.c,im=$('img[data-pic]',b);im.src=src(p.ph[c][0],im.dataset.pic);$$('[data-a="hcolor"]',b).forEach(x=>x.setAttribute('aria-pressed',x===el));S.sel[p.id]={color:c,vid:'',size:'',err:''}}
function vHome(){if(MY())return `<div class="mh">${MY().html()}</div>`;let h='',open=false;(HOME.sections||HOMEORD).forEach(k=>{const b=HOMES[k]?HOMES[k]():'';if(!b)return;const v=!FLAT.includes(k);
  if(v!==open){h+=open?'</div>':'<div class="v3">';open=v}h+=b+'\n'});return h+(open?'</div>':'')+footer()}

/* ================= MOTION LIFECYCLE ================= */
const cssv=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const MOTION={wipe:true};
let lenis=null,ctx=null,lensRaf=0,lensIdle=null,wiping=false,shownHash=null;
/* smooth scrolling only where a mouse or trackpad is used; phones keep their native momentum scrolling */
function startLenis(){if(typeof ScrollTrigger!=='undefined'){ScrollTrigger.config({ignoreMobileResize:true});if(ScrollTrigger.clearScrollMemory)ScrollTrigger.clearScrollMemory('manual')}
 if(RM()||lenis||typeof Lenis==='undefined'||matchMedia('(pointer:coarse)').matches)return;lenis=new Lenis({lerp:.11});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(tm=>lenis.raf(tm*1000));gsap.ticker.lagSmoothing(0)}
/* Scroll position after a page change. Mobile Safari reports scroll late, so ScrollTrigger's refresh (or the browser) can put the old
   offset back after the new one is set; the wanted position is re-applied for a moment unless the visitor starts scrolling. */
let wantY=null,wantId=0,navPending=false;const GATE_OFF=()=>LS.get(KEYP+'gate-off',1);
const rawY=y=>{if(lenis)lenis.scrollTo(y,{immediate:true,force:true});else{window.scrollTo(0,y);document.documentElement.scrollTop=y;document.body.scrollTop=y}};
const holdY=()=>{if(wantY!=null&&Math.abs(scrollY-wantY)>2)rawY(wantY)};
function toY(y,hold){rawY(y);if(!hold)return;wantY=y;const id=++wantId;
 requestAnimationFrame(()=>{holdY();requestAnimationFrame(holdY)});[90,200,360,520].forEach(ms=>setTimeout(()=>{if(id===wantId)holdY()},ms));setTimeout(()=>{if(id===wantId)wantY=null},600)}
['touchstart','wheel','keydown'].forEach(e=>addEventListener(e,()=>{wantY=null},{passive:true}));
const toEl=el=>{if(lenis)lenis.scrollTo(el,{offset:-innerHeight/3,duration:.7});else el.scrollIntoView({block:'center',behavior:RM()?'auto':'smooth'})};
function initLens(){const w=$('#hwin');cancelAnimationFrame(lensRaf);lensRaf=0;if(lensIdle){lensIdle.kill();lensIdle=null}if(!w||RM())return;
 const st={x:50,y:38,tx:50,ty:38,live:false},o={a:0};
 lensIdle=gsap.to(o,{a:Math.PI*2,duration:9,repeat:-1,ease:'none',onUpdate(){if(!st.live){st.tx=50+Math.cos(o.a)*24;st.ty=42+Math.sin(o.a*2)*26}}});
 const mv=e=>{const r=w.getBoundingClientRect();st.live=true;st.tx=(e.clientX-r.left)/r.width*100;st.ty=(e.clientY-r.top)/r.height*100};
 w.addEventListener('pointermove',mv);w.addEventListener('pointerdown',mv);w.addEventListener('pointerleave',()=>{st.live=false});
 const loop=()=>{if(!document.contains(w)){lensRaf=0;return}st.x+=(st.tx-st.x)*.12;st.y+=(st.ty-st.y)*.12;w.style.setProperty('--mx',st.x.toFixed(2)+'%');w.style.setProperty('--my',st.y.toFixed(2)+'%');lensRaf=requestAnimationFrame(loop)};
 loop()}
function heroIn(){if(MY()){if(!RM()&&MY().enter&&$('.mh'))ctx?ctx.add(()=>MY().enter()):MY().enter();return}if(RM()||!$('#hwin'))return;gsap.timeline({defaults:{ease:'power4.out'}})
 .from('.hw span',{yPercent:110,opacity:0,duration:1.1,stagger:.05},0).from('#hwin',{clipPath:'inset(100% 0% 0% 0% round 14px)',duration:1.3,ease:'power4.inOut'},.1)
 .from('#hwin img',{scale:1.25,duration:1.8},.1).from('.h-foot>*',{y:20,opacity:0,duration:.8,stagger:.08,clearProps:'transform,opacity'},.9)}
function homeScenes(){if(MY()){if(MY().scenes)MY().scenes();return}const D=DESK(),on=(q,f)=>{if($(q))f()};
 if($('#hero')){gsap.to('.hw',{yPercent:D?-32:-60,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}});
 gsap.to('#hwin',{yPercent:14,scale:.92,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}})}
 if($('#kin')){gsap.fromTo('.k1',{xPercent:-4},{xPercent:-34,ease:'none',scrollTrigger:{trigger:'#kin',start:'top bottom',end:'bottom top',scrub:.4}});
 gsap.fromTo('.k2',{xPercent:-38},{xPercent:-6,ease:'none',scrollTrigger:{trigger:'#kin',start:'top bottom',end:'bottom top',scrub:.4}});
 $$('.kmt path').forEach((p,i)=>{const L=p.getTotalLength();gsap.set(p,{strokeDasharray:L,strokeDashoffset:L});gsap.to(p,{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:'#kin',start:i?'top 30%':'top 65%',end:i?'top -5%':'top 5%',scrub:.5}})});
 gsap.fromTo('.ktile',{scale:.7,rotate:-6},{scale:1.08,rotate:4,ease:'none',scrollTrigger:{trigger:'#kin',start:'top bottom',end:'bottom top',scrub:.4}})}
 on('#stmt',()=>gsap.fromTo('#stmt .w',{opacity:.13},{opacity:1,stagger:.12,ease:'none',scrollTrigger:{trigger:'#stmt p',start:'top 82%',end:'bottom 52%',scrub:.3}}));
 on('#scat',()=>gsap.timeline({scrollTrigger:{trigger:'#scat',start:'top 20%',end:'bottom 80%',scrub:true}}).to({},{duration:.15}).to('#scat',{backgroundColor:cssv(NIGHT()?'--d11':'--p5'),ease:'none',duration:.09}).to({},{duration:.76}));
 $$('.snote').forEach(el=>{const b=el.classList.contains('b');gsap.fromTo(el,{rotate:b?10:-11,scale:.8},{rotate:b?2.5:-3,scale:1,ease:'none',scrollTrigger:{trigger:el,start:'top 98%',end:'top 55%',scrub:.4}})});
 $$('.sca').forEach(el=>{const sp=+el.dataset.sp*(D?1:.45);gsap.fromTo(el,{y:sp*130},{y:-sp*130,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:true}})});
 $$('.sct').forEach(el=>{gsap.from(el.children,{y:34,opacity:0,duration:1,ease:'power3.out',stagger:.14,scrollTrigger:{trigger:el,start:'top 88%'}});if(D)gsap.fromTo(el,{y:70},{y:-70,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:true}})});
 if($('#split'))gsap.from('.sp h3 span',{yPercent:60,opacity:0,duration:1,ease:'power4.out',stagger:.08,scrollTrigger:{trigger:'#split',start:'top 62%'}});
 if(D&&$('#split')&&HAS.looks){gsap.fromTo('.sp.a .im',{xPercent:-40},{xPercent:0,ease:'none',scrollTrigger:{trigger:'#split',start:'top bottom',end:'top top',scrub:true}});
  gsap.fromTo('.sp.b .im',{xPercent:40},{xPercent:0,ease:'none',scrollTrigger:{trigger:'#split',start:'top bottom',end:'top top',scrub:true}})}
 const hl=homeLook();if($('#sig')&&hl){gsap.from('#sig .two span',{yPercent:70,opacity:0,duration:1,ease:'power4.out',stagger:.1,scrollTrigger:{trigger:'#sig',start:'top 70%'}});
 gsap.from('#sig .sig-l li, #sig .sig-t, #sig .hero-cta',{y:30,opacity:0,duration:.8,ease:'power3.out',stagger:.07,scrollTrigger:{trigger:'#sig .sig-l',start:'top 85%'}});
 gsap.from('#sigph',{clipPath:'inset(100% 0% 0% 0%)',duration:1.2,ease:'power4.inOut',scrollTrigger:{trigger:'#sigph',start:'top 80%'}});
 /* the photograph turns into a shop: points land one by one and the outfit total counts up */
 gsap.from('#sigph .hs',{scale:0,opacity:0,duration:.6,ease:'back.out(2.2)',stagger:.14,delay:.7,scrollTrigger:{trigger:'#sigph',start:'top 80%'}});
 const tb=$('#sig .sig-t b'),end=totals(lookLines(hl.id));
 if(tb&&!end.range&&end.max){const o={v:0};gsap.to(o,{v:end.min,duration:1.5,ease:'power2.out',scrollTrigger:{trigger:tb,start:'top 92%'},onUpdate(){tb.textContent=money(Math.round(o.v/1000)*1000)},onComplete(){tb.textContent=fmtR(end)}})}}
 if($('#coll')){gsap.from('.chead h2 span',{yPercent:70,opacity:0,duration:1,ease:'power4.out',stagger:.1,scrollTrigger:{trigger:'#coll',start:'top 70%'}});
 ScrollTrigger.batch('#coll .cell',{start:'top 92%',once:true,onEnter:b=>gsap.from(b,{y:60,opacity:0,duration:.9,ease:'power3.out',stagger:.07,clearProps:'transform,opacity'})})}
 if(D&&$('#lktrack')){const tr=$('#lktrack'),dist=()=>Math.max(0,tr.scrollWidth-innerWidth);
  gsap.to(tr,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'#hlk',pin:true,scrub:.6,start:'top top',end:()=>'+='+dist(),invalidateOnRefresh:true}})}
 ScrollTrigger.batch('.rv',{start:'top 90%',once:true,onEnter:b=>b.forEach(e=>e.classList.add('in'))})}
function pageIn(){
 gsap.from('.compare5 h1,.two span, .ph1 h1:not(.two), .pp h1, .lk-side h1, .co-f h1, .st-tx h1, .mg h1',{yPercent:55,opacity:0,duration:.95,ease:'power4.out',stagger:.09,clearProps:'transform,opacity'});
 gsap.from(' .duel5, #gridwrap .card, .lcards .lcard, .lk-row, .lk-ph, .gal, .st-ph, .phone, .co-s, .sty-b',{y:44,opacity:0,duration:.85,ease:'power3.out',stagger:.05,delay:.12,clearProps:'transform,opacity'})}
/* everything created here is reverted on the next call, so timelines and ScrollTriggers never pile up */
function motionOff(){if(ctx){ctx.revert();ctx=null}}
function motion(r,nav){motionOff();cancelAnimationFrame(lensRaf);lensRaf=0;if(lensIdle){lensIdle.kill();lensIdle=null}document.body.classList.remove('lt');
 if(RM()||typeof gsap==='undefined'){$$('.rv').forEach(e=>e.classList.add('in'));return}
 ctx=gsap.context(()=>{if(r.a==='')homeScenes();else if(nav)pageIn();
  if($('.vft h2'))gsap.from('.vft h2 span',{yPercent:70,opacity:0,duration:1,ease:'power4.out',stagger:.1,scrollTrigger:{trigger:'.vft',start:'top 75%'}})});
 if(r.a==='')initLens();if(ScrollTrigger.clearScrollMemory)ScrollTrigger.clearScrollMemory('manual');requestAnimationFrame(()=>{ScrollTrigger.refresh();holdY()})}
/* gold wipe between pages; the page is swapped while the wipe covers the screen */
function go(){if(!$('#gate').hidden){gateToken++;gateExit?.kill();gateDone()}if(RM()||!MOTION.wipe||typeof gsap==='undefined'){onHash();shownHash=location.hash;if(parse().a===''){if(GATE_OFF()||S.lang)heroIn();else gate()}return}
 if(wiping){navPending=true;return}wiping=true;const w=$('#wipe');
 gsap.timeline({onComplete(){wiping=false;w.style.display='none';if(navPending||location.hash!==shownHash){navPending=false;go()}}}).set(w,{display:'block',transformOrigin:'50% 100%'}).to(w,{scaleY:1,duration:.34,ease:'power3.inOut'})
  .add(()=>{onHash();shownHash=location.hash;if(parse().a===''){if(GATE_OFF())heroIn();else gate()}}).set(w,{transformOrigin:'50% 0%'}).to(w,{scaleY:0,duration:.46,ease:'power3.inOut'},'+=.04')}
function initCursor(){if(RM()||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;const c=$('#cur'),l=$('#curl');let x0=-100,y0=-100,tx=-100,ty=-100,run=false;
 const f=()=>{x0+=(tx-x0)*.22;y0+=(ty-y0)*.22;c.style.transform=`translate(${x0.toFixed(1)}px,${y0.toFixed(1)}px)`;if(Math.abs(tx-x0)+Math.abs(ty-y0)>.4)requestAnimationFrame(f);else run=false};
 addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY;const el=e.target.closest&&e.target.closest('[data-cur]');c.classList.toggle('lab',!!el);if(el)l.textContent=el.dataset.cur;if(!run){run=true;requestAnimationFrame(f)}},{passive:true})}

/* ================= LANGUAGE GATE (first visit on the home page) ================= */
let gateToken=0,gateExit=null;const GATE={loaded:false,picked:null,at:0,opened:false};
/* The opening lets the visitor choose the language and covers the loading. The way it LOOKS belongs to the store:
   STORE.opening={html(h),enter(g),draw(v,g),pick(l,g),photos:[names],time}. Its two buttons carry data-a="pick" data-l="uz" / "ru";
   elements with class op-load leave when the visitor has chosen. OPEN0 is a plain starter, not a design to ship. */
const OPEN0={html:h=>`<div class="op0"><div class="op0-n S">${h.name.split(' ').map(w=>`<em>${[...w].map(c=>`<span>${h.esc(c)}</span>`).join('')}</em>`).join(' ')}</div><div class="op0-b op-load"><i></i></div>
 <div class="op0-l"><button class="btn gold" data-a="pick" data-l="uz" lang="uz">O‘zbekcha</button><button class="btn line" data-a="pick" data-l="ru" lang="ru">Русский</button></div></div>`,
 enter(g){gsap.from($$('.op0-n span',g),{yPercent:110,opacity:0,duration:.9,ease:'power4.out',stagger:.04});gsap.from($$('.op0-l .btn',g),{y:20,opacity:0,duration:.7,ease:'power3.out',stagger:.1,delay:.35,clearProps:'all'})},
 draw(v,g){$('.op0-b i',g).style.transform=`scaleX(${v/100})`},pick(l,g){if(!RM())gsap.to($$('.op0-n,.op0-l',g),{opacity:0,duration:.4})}};
const OPN=()=>Object.assign({photos:[],time:1.1},STORE.opening||OPEN0);
function gate(){const g=$('#gate'),token=++gateToken,O=OPN();$('#langbar')?.remove();Object.assign(GATE,{loaded:false,picked:null,at:0,opened:false});g.className='gate v3';g.style.clipPath='';g.hidden=false;
 g.innerHTML=O.html({src,esc,name:NAME,logo:LOGO,$,$$})+'<div class="gg S gd" id="gg" aria-live="polite"></div>';
 OV.sync();$('[data-a="pick"]',g).focus({preventScroll:true});
 if(RM()){if(O.draw)O.draw(100,g);GATE.loaded=true;return}
 const o={v:0},draw=()=>{if(O.draw)O.draw(o.v,g)};draw();
 /* fonts + the first photos becoming ready; nothing else is preloaded */
 const ready=Promise.all([(document.fonts&&document.fonts.ready)||0,...$$('img',g).map(i=>i.decode?i.decode().catch(()=>{}):0)]);
 gsap.to(o,{v:100,duration:O.time,ease:'power2.inOut',onUpdate:draw,onComplete(){ready.then(()=>{if(token!==gateToken||g.hidden)return;GATE.loaded=true;g.classList.add('ready');gateOpen()})}});
 if(O.enter)O.enter(g,GATE)}
function gateDone(){const g=$('#gate');g.hidden=true;g.innerHTML='';g.className='';g.style.clipPath='';OV.sync();$('#app').focus({preventScroll:true})}
function gateOpen(){if(!GATE.loaded||!GATE.picked||GATE.opened)return;GATE.opened=true;const g=$('#gate');
 if(RM()){gateDone();return}
 gateExit=gsap.timeline({delay:Math.max(0,1.45-(performance.now()-GATE.at)/1000)}).to($$('.op-load',g),{opacity:0,duration:.35}).to('#gg',{yPercent:-12,opacity:0,duration:.5,ease:'power2.in'},'<')
  .to(g,{clipPath:'inset(0% 0% 100% 0%)',duration:1.05,ease:'power4.inOut'},'-=.2').add(()=>{toY(0);if(parse().a==='')heroIn()},'-=.8').add(gateDone)}
function gatePick(l){if(GATE.picked)return;const g=$('#gate');GATE.picked=l;GATE.at=performance.now();
 S.lang=l;S.visited=true;document.documentElement.lang=l;save();render();
 g.classList.add('picked','pick-'+l);const O=OPN();if(O.pick)O.pick(l,g);
 const gg=$('#gg');gg.textContent=l==='ru'?'Добро пожаловать':'Xush kelibsiz';
 if(!RM())gsap.fromTo(gg,{opacity:0,yPercent:18},{opacity:1,yPercent:0,duration:.8,delay:.25,ease:'power4.out'});else gg.style.opacity=1;
 gateOpen()}

/* ================= SPEED (first page only) =================
   What the visitor sees first is loaded first: early13 asks for the first photo before the page is even built,
   and every other photo waits until the first ones have arrived. On the next pages photos load as usual. */
const WAIT13='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
const FIRST13={'':()=>$$('#hwin img'),p:()=>$$('#galtr img').slice(0,1),catalog:()=>$$('#gridwrap .card').slice(0,4).map(c=>$('.ph img',c)).filter(Boolean)};
let cold13=true,turn13=0;
function early13(r){const p=r.a==='p'&&by(r.b);
 (r.a===''?(GATE_OFF()?[src(homePic('hero'),'l')]:OPN().photos.map(n=>src(n,'m'))):p?[src(galOf(p,selOf(p)).imgs[0],'m')]:r.a==='catalog'?filtered().slice(0,4).map(x=>src(imgs10(x)[0],'t')):[]).forEach(u=>{if(u===NOPIC)return;const i=new Image();i.fetchPriority='high';i.src=u})}
const hold13=h=>h.replace(/<img\b[^>]*>/g,m=>m.includes(' data-src="')?m:m.replace(/ src="([^"]*)"/,` src="${WAIT13}" data-w13="$1"`));
const pic13=i=>{const u=i.dataset.w13;if(u){i.removeAttribute('data-w13');i.src=u}};
const come13=a=>Promise.race([new Promise(r=>setTimeout(r,6000)),Promise.all(a.map(i=>new Promise(r=>{if(i.complete&&i.naturalWidth>1)return r();i.addEventListener('load',()=>{if(i.naturalWidth>1)r()});i.addEventListener('error',r)})))]);
/* the rest comes when it is about 700 px from the screen; in a swipe strip the first two photos come together, the others at the first touch */
const near13='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;near13.unobserve(e.target);(e.target.tagName==='IMG'?[e.target]:$$('img',e.target).slice(0,2)).forEach(pic13)}),{rootMargin:'700px 200px'}):null;
function rest13(){if(!cold13)return;cold13=false;turn13++;const a=$$('#app img[data-w13]');if(!near13)return a.forEach(pic13);
 new Set(a.map(i=>i.closest('.sl10,.gal-tr')).filter(Boolean)).forEach(x=>near13.observe(x));a.forEach(i=>near13.observe(i))}
async function order13(a){const k=++turn13;await 0;const g=$('#gate');if(!g.hidden&&!GATE.picked){await come13($$('img',g));if(k!==turn13)return}
 const f=FIRST13[a]();f.forEach(pic13);await come13(f);if(k===turn13)rest13()}
addEventListener('scroll',()=>{if(cold13&&scrollY>60&&$('#gate').hidden)rest13()},{passive:true});

/* ================= ROUTING ================= */
function parse(){const h=(location.hash||'').replace(/^#\/?/,'').split('?')[0].split('/');let b='';try{b=decodeURIComponent(h[1]||'')}catch(e){}return {a:h[0]||'',b}}
const VIEWS={'':vHome,catalog:vCatalog,p:vProduct,looks:vLooks,look:vLook,store:vStore,saved:vSaved,reel:vReel,checkout:vCheckout,order:vOrder,stylist:vStylist,profile:vProfile13,orders:vOrders12};
/* brand day / night: index.html sets the class before the first paint, this keeps it in step */
const NIGHT=()=>!document.documentElement.classList.contains('day');
function setTheme(m){if((m==='night')===NIGHT())return;
 const swap=()=>{const c=document.documentElement.classList;c.toggle('day',m==='day');c.toggle('night',m!=='day');
  try{localStorage.setItem(KEYP+'theme',m)}catch(e){}
  const tc=$('meta[name="theme-color"]');if(tc)tc.content=cssv(m==='day'?'--p10':'--d2');
  if(['','profile'].includes(parse().a))rerender();else{document.body.classList.toggle('rd',NIGHT());keepFocus(chrome)}};
 if(document.startViewTransition&&!RM())document.startViewTransition(swap);else swap()}
let prev={a:null,b:''},catY=null,fx=null,first=true;
function titleFor(r){const p=r.a==='p'&&by(r.b),L=r.a==='look'&&lookBy(r.b);
 const k={catalog:'catalog',looks:'looks',store:'store',saved:'saved',checkout:'coT',order:'mine12',stylist:'styH',profile:'pf13',orders:'mine12'}[r.a];
 return (p?nm(p)+' — ':L?nm(L)+' — ':k?t(k)+' — ':'')+NAME}
function chrome(){const r=parse(),n=cartCount(),on=a=>(a==='catalog'&&(r.a==='catalog'||r.a==='p'))||(a==='looks'&&(r.a==='looks'||r.a==='look'))||a===r.a;
 $('#demotag').textContent=t('demoTag');$('.skip').textContent=t('skip');
 $('#hnav').innerHTML=['catalog','looks','store'].filter(a=>a!=='looks'||HAS.looks).map(a=>`<a href="#/${a}"${on(a)?' aria-current="page"':''}>${t(a)}</a>`).join('');
 $('#hact').innerHTML=`<button class="thm" data-a="theme" data-v="${NIGHT()?'day':'night'}" aria-label="${t(NIGHT()?'toDay8':'toNight8')}">${ic(NIGHT()?'sun':'moon')}</button><div class="lang" role="group" aria-label="${t('langA')}">${['uz','ru'].map(l=>`<button data-a="lang" data-l="${l}" aria-pressed="${S.lang===l}" lang="${l}" aria-label="${l==='uz'?'O‘zbekcha':'Русский'}">${l.toUpperCase()}</button>`).join('')}</div>
 <a class="hic" href="#/profile" aria-label="${t('pf13')}"${on('profile')?' aria-current="page"':''}>${ic('user')}</a>
 <a class="hic" href="#/saved" aria-label="${t('saved')}${S.saved.length?': '+S.saved.length:''}"${on('saved')?' aria-current="page"':''}>${ic('heart')}<i${S.saved.length?'':' hidden'}>${S.saved.length}</i></a>
 <button class="hic" data-a="cart" aria-label="${t('cart')}${n?': '+n:''}">${ic('bag')}<i${n?'':' hidden'}>${n}</i></button>`;
 const tl=(h,i,l,c)=>`<a href="#/${h}"${c?' aria-current="page"':''}>${ic(i)}<span>${l}</span></a>`;
 $('#tab').innerHTML=tl('','home',t('homeT8'),r.a==='')+tl('catalog','grid',t('catalog'),on('catalog'))+
 `<button data-a="cart" aria-label="${t('cart')}${n?': '+n:''}">${ic('bag')}<span>${t('cart')}</span><i${n?'':' hidden'}>${n}</i></button>`+
 tl('saved','heart',t('savedS'),on('saved'))+tl('profile','user',t('pf13'),['profile','order','orders'].includes(r.a))}
function render(o){o=o||{};const r=parse(),v=Object.prototype.hasOwnProperty.call(VIEWS,r.a)?VIEWS[r.a]:vNotFound,y=scrollY,app=$('#app');
 motionOff(); /* the old page's animations and ScrollTriggers go before its DOM does */
 document.body.dataset.r=r.a||'home';document.body.classList.toggle('rd',NIGHT());
 {const tc=$('meta[name="theme-color"]');if(tc&&MY())tc.content=r.a===''?getComputedStyle(document.body).backgroundColor:cssv(NIGHT()?'--d2':'--p10')}
 {const h=v(r.b);if(cold13&&FIRST13[r.a]){app.innerHTML=hold13(h);order13(r.a)}else{turn13++;app.innerHTML=h}}document.body.classList.toggle('bar13',!!$('#cobar'));chrome();document.title=titleFor(r);
 if(r.a==='p'){initGallery();const p=by(r.b);if(p&&!o.keep){S.recent=[p.id,...S.recent.filter(x=>x!==p.id)].slice(0,8);save()}}
 if(r.a==='order'||r.a==='orders')track12();if($('#lg13')){boxes13();tick13();if(LG.step==='code'&&LG.demo)smsOn13(LG.demo)}else smsOff13();
 toY(o.keep?y:(o.restore||0),!o.keep);motion(r,!o.keep)}
function onHash(){const r=parse();
 if(prev.a==='look'&&['fit','compare','p'].includes(r.a))return5={id:prev.b,y:scrollY};if(prev.a==='catalog'&&r.a==='p')catY=scrollY;
 const restore=r.a==='look'&&return5?.id===r.b&&['fit','compare','p'].includes(prev.a)?return5.y:r.a==='catalog'&&prev.a==='p'&&catY!=null?catY:0;if(r.a==='catalog')catY=null;
 OV.closeAll(true);render({restore});prev=r;
 if(!first)$('#app').focus({preventScroll:true})}
/* re-render the current view in place and put keyboard focus back where it was */
const sig=el=>!el||el===document.body?null:el.id?'#'+CSS.escape(el.id):el.dataset&&(el.dataset.a||el.dataset.i)?(el.dataset.a?`[data-a="${el.dataset.a}"]`:`[data-i="${el.dataset.i}"]`)+['c','s','k','v','l','id','d','f','tab','pid'].map(k=>el.dataset[k]!=null?`[data-${k}="${CSS.escape(el.dataset[k])}"]`:'').join(''):null;
function keepFocus(fn,scope){const ae=document.activeElement,s=sig(ae),key=ae&&ae.closest&&ae.closest('[data-key]');const ks=key?`[data-key="${CSS.escape(key.dataset.key)}"] `:'';
 fn();if(s){const e=$(ks+s,scope)||$(s,scope);if(e)e.focus({preventScroll:true})}}
const rerender=()=>keepFocus(()=>render({keep:true}));
function setLang(l){if(S.lang===l)return;S.lang=l;S.visited=true;document.documentElement.lang=l;save();
 const lb=$('#langbar');if(lb)lb.remove();
 rerender();if(OV.stack.includes('ov-cart'))$('#cart').innerHTML=cartHTML();if(OV.stack.includes('ov-size'))$('#sizedlg').innerHTML=sizeDlgHTML(S.dlg.tab,S.dlg.p);if(OV.stack.includes('ov-lb'))lbRender()}

/* ================= ACCESSIBLE OVERLAYS ================= */
const OV={stack:[],
 open(id,opener){if(this.stack.includes(id))return;const el=$('#'+id);el.hidden=false;this.stack.push(id);if(!(history.state&&history.state.ov))try{history.pushState({ov:1},'')}catch(e){}
  el._op=opener||document.activeElement;el._sig=sig(el._op);this.sync();
  const f=$('[data-af]',el)||$('button,a[href],input,select,textarea',el);if(f)f.focus({preventScroll:true})},
 close(id,silent){id=id||this.stack[this.stack.length-1];const i=this.stack.indexOf(id);if(i<0)return;
  const el=$('#'+id);this.stack.splice(i,1);el.hidden=true;this.sync();
  if(id==='ov-size'&&!silent)render({keep:true});
  if(silent)return;if(!this.stack.length)setTimeout(()=>{if(!this.stack.length&&history.state&&history.state.ov){ign11=true;clearTimeout(tm11);tm11=setTimeout(free11,400);history.back()}},0);let o=el._op;if(!o||!document.contains(o))o=el._sig&&$$(el._sig).find(e=>e.offsetParent!==null);
  (o||$('#app')).focus({preventScroll:true})},
 closeAll(silent){while(this.stack.length)this.close(null,silent)},
 sync(){const top=this.stack[this.stack.length-1],lock=!!top||!$('#gate').hidden;document.documentElement.classList.toggle('lock',lock);
  ['hd','app','tab'].forEach(i=>{$('#'+i).inert=lock});if(lenis){if(lock)lenis.stop();else lenis.start()}$$('.ov').forEach(o=>{o.inert=!!top&&o.id!==top})}};
/* Back on a phone closes the open sheet instead of leaving the page; entries left behind by a link are skipped */
let ign11=false,hold11=null,tm11=0;const free11=()=>{if(!ign11)return;ign11=false;const f=hold11;hold11=null;if(f)f()};
/* a tap made in the moment a closed sheet is still leaving the history waits for it, or that Back step would undo the tap */
document.addEventListener('click',e=>{if(!ign11)return;e.preventDefault();e.stopImmediatePropagation();const el=e.target;hold11=()=>{if(el.isConnected)el.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,view:window}))}},true);
addEventListener('popstate',e=>{if(ign11){free11();return}
 if(OV.stack.length){OV.close();if(OV.stack.length)history.pushState({ov:1},'');return}
 if(e.state&&e.state.ov)history.back()});
function trapTab(e){const top=OV.stack[OV.stack.length-1],root=top?$('#'+top):(!$('#gate').hidden?$('#gate'):null);if(!root)return;
 const f=$$('button:not([disabled]),a[href],input,select,textarea,[tabindex="0"]',root).filter(x=>x.offsetParent!==null);if(!f.length)return;
 const a=f[0],z=f[f.length-1];
 if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
let toastT;function toast(msg,act){const e=$('#toast');e.innerHTML=`<span>${esc(msg)}</span>`+(act?`<button class="lnk" data-a="${act.a}">${esc(act.l)}</button>`:'');
 e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),act?6500:2600)}
function copyText(s,ok){const done=()=>toast(ok||t('copied'));
 if(navigator.clipboard&&navigator.clipboard.writeText)return navigator.clipboard.writeText(s).then(done,()=>fallbackCopy(s,done));fallbackCopy(s,done)}
function fallbackCopy(s,done){const ta=document.createElement('textarea');ta.value=s;ta.style.cssText='position:fixed;opacity:0';document.body.appendChild(ta);ta.select();try{if(document.execCommand('copy'))done();else toast(t('copyFail'))}catch(e){toast(t('copyFail'))}ta.remove()}

/* ================= PARTIAL UPDATES ================= */
function updCounts(){const n=cartCount();$$('[data-a="cart"] i').forEach(i=>{i.textContent=n;i.hidden=!n})}
function cartChanged(){updCounts();const r=parse();
 if(OV.stack.includes('ov-cart'))keepFocus(()=>{$('#cart').innerHTML=cartHTML()},$('#cart'));
 if(r.a==='checkout'){if(!S.cart.length)render({keep:true});else{$('#cosum').innerHTML=sumHTML();$('#cosh').innerHTML=sumHead12();if($('#cobar')){$('#cobar b').textContent=fmtR(totals(S.cart));$('#cobar small').textContent=t('items',cartCount())}}}}
function openCart(op){S.editKey=null;$('#cart').innerHTML=cartHTML();OV.open('ov-cart',op)}
function updProduct(p,gal){keepFocus(()=>{if(gal){$('#pgal').innerHTML=galleryHTML(p);initGallery()}$('#ppanel').innerHTML=panelHTML(p);$('#buybar').innerHTML=buybarHTML(p);const r6=$('#rec6');if(r6&&gal)r6.innerHTML=recHTML(p)})}
function updLook(id,photo){const L=lookBy(id),cfg=lcfg(id),r=parse();if(r.a==='look'){cfg.edited=true;const count=lookLines(id).length;$('#show5').hidden=!count;$('#lkbar button').disabled=!count}save();
 if(r.a===''){$('#sigph').innerHTML=lookPhoto(L,cfg,false);return}
 if(r.a!=='look'||r.b!==id)return;
 keepFocus(()=>{if(photo)$('#lkph').innerHTML=lookPhoto(L,cfg,true);
  $('#lklist').innerHTML=L.slots.map((s,i)=>lookRow(L,cfg,s,i)).join('');$('#lksum').innerHTML=lookSum(L,cfg);
  const tt=totals(lookLines(id));$('#lkbart').textContent=fmtR(tt);$('#lkbarn').textContent=t('lkCount',{a:lookLines(id).length,b:L.slots.length});
  const b=$('#lktot');b.classList.remove('chg');void b.offsetWidth;b.classList.add('chg')})}
function showErrs(){const d=S.draft;['name','phone','address'].forEach(k=>{const e=$('#e-'+k),i=$('#f-'+k);if(!e||!i)return;
 e.hidden=!d.err[k];e.textContent=d.err[k]?t(d.err[k]):'';i.parentNode.classList.toggle('bad',!!d.err[k]);
 if(d.err[k])i.setAttribute('aria-invalid','true');else i.removeAttribute('aria-invalid')})}

/* ================= LIGHTBOX ================= */
let LB={imgs:[],k:0,alt:'',z:false};
function lbRender(){const n=LB.imgs.length;
 $('#lb').innerHTML=`<button class="xbtn" data-a="ovclose" data-af aria-label="${t('close')}">${ic('x')}</button>
 <div class="lb-s${LB.z?' z':''}" id="lbs"><img src="${src(LB.imgs[LB.k],'m')}" alt="${esc(LB.alt+' — '+(LB.k+1))}"></div>
 <div class="lb-c">${n>1?`<button data-a="lbnav" data-d="-1" aria-label="${t('prev')}">${ic('back')}</button>`:''}<span aria-live="polite">${LB.k+1} / ${n}</span>
 <button data-a="lbzoom" aria-pressed="${LB.z}" aria-label="${t('zoom')}">${ic('zoom')}</button>${n>1?`<button data-a="lbnav" data-d="1" aria-label="${t('next')}">${ic('arr')}</button>`:''}</div>`}
function lbNav(d){const n=LB.imgs.length;LB.k=(LB.k+d+n)%n;LB.z=false;keepFocus(lbRender,$('#lb'))}
function initGallery(){const tr=$('#galtr'),c=$('#galc');if(tr&&c){const th=$$('#pgal .fiveThumb button'),f=()=>{const n=Math.round(tr.scrollLeft/tr.clientWidth)||0;c.textContent=n+1;th.forEach((b,i)=>{const on=i===n;if(on&&!b.classList.contains('on')&&b.parentNode.scrollWidth>b.parentNode.clientWidth)b.parentNode.scrollTo({left:b.offsetLeft-60,behavior:'smooth'});b.classList.toggle('on',on)})};f();tr.addEventListener('scroll',f,{passive:true})}}

/* ================= ACTIONS (one delegated listener) ================= */
let undo=null;
const lineOf=el=>{const li=el.closest('[data-key]');return li?li.dataset.key:null};
const ACT={
 skip(el,e){e.preventDefault();$('#app').focus()},
 lang(el){setLang(el.dataset.l)},
 theme(el){setTheme(el.dataset.v)},
 pick(el){gatePick(el.dataset.l)},
 lbx(){const b=$('#langbar');if(b)b.remove();S.visited=true;save()},
 cart(el){openCart(el)},
 ovclose(){OV.close()},
 wish(el){const id=el.dataset.id,i=S.saved.indexOf(id);if(i<0)S.saved.unshift(id);else S.saved.splice(i,1);save();
  if(parse().a==='saved'){rerender();return}
  const on=i<0;$$(`[data-a="wish"][data-id="${id}"]`).forEach(b=>{b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',t(on?'wishOff':'wishOn')+': '+nm(by(id)))});
  $$('.hic[href="#/saved"] i').forEach(x=>{x.textContent=S.saved.length;x.hidden=!S.saved.length});toast(t(on?'wishAdded':'wishRemoved'))},
 gocat(el){S.filters.cat=el.dataset.c;S.filters.size='';S.filters.color='';S.filters.q='';save();if(parse().a==='catalog')render()},
 fcat(el){S.filters.cat=el.dataset.c;save();rerender()},
 fonly(el){Object.assign(S.filters,{cat:el.dataset.c,size:'',color:'',q:''});save();rerender()},
 fsize(el){S.filters.size=S.filters.size===el.dataset.s?'':el.dataset.s;save();rerender()},
 fcolor(el){S.filters.color=S.filters.color===el.dataset.c?'':el.dataset.c;save();rerender()},
 frm(el){S.filters[el.dataset.k]='';save();render({keep:true});$('#q').focus({preventScroll:true})},
 freset(){Object.assign(S.filters,{cat:'',size:'',color:'',q:''});save();render({keep:true});$('#q').focus({preventScroll:true})},
 color(el){const p=by(parse().b),sel=selOf(p);if(sel.color===el.dataset.c)return;sel.color=el.dataset.c;sel.err='';
  if(sel.size&&!sizesOf(p,sel.color).includes(sel.size)){sel.err='eSizeGone';sel.size=''}updProduct(p,true)},
 model(el){const p=by(parse().b),sel=selOf(p);sel.vid=sel.vid===el.dataset.v?'':el.dataset.v;if(sel.err==='eModel')sel.err='';updProduct(p,true)},
 size(el){const p=by(parse().b),sel=selOf(p);sel.size=sel.size===el.dataset.s?'':el.dataset.s;if(sel.size)sel.err='';updProduct(p)},
 add(el){const p=by(el.dataset.id),sel=selOf(p);
  if(!sel.size&&!p.models&&el.closest('#buybar'))return openQA(p.id,sel.color,el); /* the sticky bar opens the size sheet */
  if(sel.size&&stOf(p,vOf(p,sel.color,sel.vid),sel.size)==='out'){sel.err='eSoldOut';sel.size='';return updProduct(p)}
  const fail=(code,q)=>{sel.err=code;updProduct(p);const f=$(q);if(f){toEl(f);f.focus({preventScroll:true})}};
  if(p.models&&!sel.vid)return fail('eModel','#modelfld .mod');
  if(!sel.size)return fail('eSize','#sizefld .sz');
  sel.err='';if(!cartAdd([{pid:p.id,vid:sel.vid,color:sel.color,size:sel.size,qty:1}]))return toast(t('eCombo'));
  updProduct(p);updCounts();openCart(el);toast(t('added'))},
 lb(el){const p=by(parse().b),sel=selOf(p),g=galOf(p,sel);LB={imgs:g.imgs,k:+el.dataset.k,alt:nm(p),z:false};lbRender();OV.open('ov-lb',el)},
 lbnav(el){lbNav(+el.dataset.d)},
 lbzoom(){LB.z=!LB.z;keepFocus(lbRender,$('#lb'));if(LB.z){const s=$('#lbs');s.scrollLeft=(s.scrollWidth-s.clientWidth)/2;s.scrollTop=(s.scrollHeight-s.clientHeight)/3}},
 share(el){const p=by(el.dataset.id),sel=selOf(p),web=/^https?:$/.test(location.protocol),text=productText(p,sel);
  if(web&&navigator.share){navigator.share({title:nm(p)+' — '+NAME,text,url:location.href}).catch(()=>{});return}
  copyText(web?text+'\n'+location.href:text,t(web?'copiedLink':'copiedDesc'))},
 copy(el){copyText(el.dataset.v,el.dataset.ok)},
 /* outfit builder */
 hs(el){const c=lcfg(el.dataset.l);c.act=c.act===el.dataset.k?null:el.dataset.k;updLook(el.dataset.l,true);
  if(c.act){const h=$(`.hs[data-k="${c.act}"]`);if(h)h.focus({preventScroll:true})}},
 ltoggle(el){const v=lcfg(el.dataset.l).slots[el.dataset.k];v.on=!v.on;updLook(el.dataset.l,true)},
 lcolor(el){const c=lcfg(el.dataset.l),v=c.slots[el.dataset.k],p=by(v.pid);v.color=el.dataset.c;
  if(v.size&&!sizesOf(p,v.color).includes(v.size)){v.size='';toast(t('eSizeGone'))}updLook(el.dataset.l,true)},
 lsize(el){const v=lcfg(el.dataset.l).slots[el.dataset.k];v.size=v.size===el.dataset.s?'':el.dataset.s;updLook(el.dataset.l,false)},
 lrep(el){const c=lcfg(el.dataset.l),v=c.slots[el.dataset.k],p=by(el.dataset.pid),mine=S.sizes[p.sz],keep=v.size&&p.sizes.includes(v.size)&&by(v.pid).sz===p.sz;
  Object.assign(v,{pid:p.id,on:true,color:p.colors[0]||'',size:p.sizes.length===1?p.sizes[0]:keep?v.size:(mine&&p.sizes.includes(mine)?mine:'')});
  updLook(el.dataset.l,true);if(!v.size)toast(t('lNeedSize',{p:nm(p)}));const f=$(`#row-${el.dataset.k} .sz`);if(f)f.focus({preventScroll:true})},
 lfocus(el){const r=$('#row-'+el.dataset.k);if(r){toEl(r);const f=$('.sz',r)||$('input',r);if(f)f.focus({preventScroll:true})}},
 lreset(el){delete S.looks[el.dataset.l];updLook(el.dataset.l,true);toast(t('lResetOk'))},
 ladd(el){const id=el.dataset.l,L=lookBy(id),c=lcfg(id);
  Object.values(c.slots).forEach(v=>{const z=sizesOf(by(v.pid),v.color);if(v.on&&!v.size&&z.length===1)v.size=z[0]});
  Object.values(c.slots).forEach(v=>{if(v.on&&v.size&&stOf(by(v.pid),v.color,v.size)==='out')v.size=''}); /* sold-out sizes are dropped first */
  const lines=lookLines(id);if(!lines.length)return toast(t('lNone'));
  const bad=L.slots.find(s=>{const v=c.slots[s.k];return v.on&&(!v.size||(by(v.pid).colors.length&&!v.color))});
  if(bad){c.err=true;c.act=null;updLook(id,true);const r=$('#row-'+bad.k);toEl(r);const f=$('.sz',r);if(f)f.focus({preventScroll:true});return toast(t('lkNeed'))}
  if(lines.some(v=>S.cart.some(w=>keyOf(v)===keyOf(w)))&&!confirm(tr5('Ayrim kiyimlar savatda bor. Yana qo‘shilsinmi?','Некоторые вещи уже в корзине. Добавить ещё?')))return;if(!cartAdd(lines))return toast(t('eCombo'));c.err=false;updLook(id,false);updCounts();openCart(el);toast(t('lAdded',{n:lines.length}))},
 /* bag */
 qty(el){cartQty(lineOf(el),+el.dataset.d);cartChanged()},
 rm(el){const k=lineOf(el),r=cartRemove(k);if(!r)return;undo={lines:[r]};S.editKey=null;cartChanged();
  const f=$('#cart .ln .lnk, #cart .btn, #cart .xbtn');if(f)f.focus({preventScroll:true});toast(t('removed',{p:nm(by(r.l.pid))}),{a:'undo',l:t('undo')})},
 undo(){if(!undo)return;undo.lines.sort((a,b)=>a.i-b.i).forEach(r=>{const f=S.cart.find(c=>keyOf(c)===keyOf(r.l));if(f)f.qty=Math.min(20,f.qty+r.l.qty);else S.cart.splice(Math.min(r.i,S.cart.length),0,r.l)});
  undo=null;save();cartChanged();$('#toast').classList.remove('on')},
 clear(){undo={lines:S.cart.map((l,i)=>({l,i}))};S.cart=[];S.editKey=null;save();cartChanged();const f=$('#cart .btn');if(f)f.focus({preventScroll:true});toast(t('cleared'),{a:'undo',l:t('undo')})},
 edit(el){const k=lineOf(el);S.editKey=S.editKey===k?null:k;keepFocus(()=>{$('#cart').innerHTML=cartHTML()},$('#cart'))},
 eset(el){const k=lineOf(el),l=S.cart.find(c=>keyOf(c)===k);if(!l||l[el.dataset.f]===el.dataset.v)return;
  const nk=cartPatch(k,{[el.dataset.f]:el.dataset.v});if(!nk)return toast(t('eCombo'));S.editKey=nk;cartChanged();
  const b=$(`#cart [data-key="${CSS.escape(nk)}"] [data-a="eset"][data-f="${el.dataset.f}"][data-v="${CSS.escape(el.dataset.v)}"]`);if(b)b.focus({preventScroll:true})},
 /* order */
 orders12(){location.hash='#/orders'},
 sms13(){const i=$('#lgcode13');if(!i||!LG.demo)return smsOff13();i.value=LG.demo;boxes13();smsOff13();check13()},
 lgback13(){Object.assign(LG,{step:'phone',code:'',err:'',demo:''});smsOff13();lgDraw13(true)},
 lgre13(){start13(true)},
 lgskip13(){Object.assign(LG,{guest:true,step:'phone',code:'',err:'',demo:''});keepLG13();S.draft.phone=LG.phone;smsOff13();render({keep:true});toY(0);const f=$('#f-name');if(f)f.focus({preventScroll:true})},
 lgin13(){Object.assign(LG,{guest:false,step:'phone',phone:S.draft.phone,code:'',err:''});keepLG13();render({keep:true});toY(0)},
 lgout13(){signOut13();render({keep:true});toY(0);toast(t('outOk13'))},
 pfedit13(){LG.edit=!LG.edit;render({keep:true});const f=$('#pfn13');if(f)f.focus({preventScroll:true})},
 pfdel13(el){if(!el.dataset.sure){el.dataset.sure='1';el.textContent=t('delQ13');setTimeout(()=>{if(document.contains(el)){delete el.dataset.sure;el.textContent=t('del13')}},4000);return}
  const p=acc13&&acc13.phone;signOut13();const a=accs13();delete a.list[p];LS.set(ACC13,a);saveOrders12(orders12().filter(o=>o.u!==p));render({keep:true});toY(0);toast(t('delOk13'))},
 rep12(el){const o=mine13().find(x=>x.ref===el.dataset.r);if(!o)return;const l=o.lines.filter(x=>!lineOut(x));if(!l.length||!cartAdd(l))return toast(t('repNo12'));updCounts();openCart(el);toast(t(l.length<o.lines.length?'repSome12':'added'))},
 tg(){},
 /* sizes */
 sizes(el){S.dlg={tab:el.dataset.tab||'mine',p:el.dataset.p||''};$('#sizedlg').innerHTML=sizeDlgHTML(S.dlg.tab,S.dlg.p);OV.open('ov-size',el)},
 sztab(el){S.dlg.tab=el.dataset.tab;keepFocus(()=>{$('#sizedlg').innerHTML=sizeDlgHTML(S.dlg.tab,S.dlg.p)},$('#sizedlg'))},
 szset(el){const k=el.dataset.k;S.sizes[k]=S.sizes[k]===el.dataset.s?'':el.dataset.s;S.sel={};save();keepFocus(()=>{$('#sizedlg').innerHTML=sizeDlgHTML('mine',S.dlg.p)},$('#sizedlg'))},
 szclear(){S.sizes=noSizes();S.sel={};save();$('#sizedlg').innerHTML=sizeDlgHTML('mine',S.dlg.p);$('#sizedlg .xbtn').focus();toast(t('zCleared'))},
 szfit(el){S.fit=el.dataset.v;keepFocus(()=>{$('#sizedlg').innerHTML=sizeDlgHTML('guide',S.dlg.p)},$('#sizedlg'))},
 histclear(){S.recent=[];save();rerender();toast(t('recentCleared'))},
 /* stylist */
 sty(el){S.sty.a[el.dataset.k]=el.dataset.v;S.sty.step=Math.min(4,S.sty.step+1);render({keep:true});$('#styq').focus({preventScroll:true})},
 styback(){S.sty.step=Math.max(0,S.sty.step-1);render({keep:true});$('#styq').focus({preventScroll:true})},
 styreset(){S.sty={step:0,a:{}};render({keep:true});$('#styq').focus({preventScroll:true})}
};
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el||el.disabled)return;const f=ACT[el.dataset.a];if(f)f(el,e)});
document.addEventListener('keydown',e=>{
 if(e.key==='Tab')return trapTab(e);
 if(e.key==='Escape'){if(OV.stack.length)return OV.close();
  const r=parse(),id=r.a===''?(homeLook()||{}).id:r.a==='look'?r.b:null;if(id&&S.looks[id]&&S.looks[id].act){const k=S.looks[id].act;S.looks[id].act=null;updLook(id,true);const h=$(`.hs[data-k="${k}"]`);if(h)h.focus()}return}
 if(OV.stack[OV.stack.length-1]==='ov-lb'){if(e.key==='ArrowLeft')lbNav(-1);if(e.key==='ArrowRight')lbNav(1)}});
let tsx=null;
document.addEventListener('touchstart',e=>{tsx=e.target.closest('#lbs')&&!LB.z?e.touches[0].clientX:null},{passive:true});
document.addEventListener('touchend',e=>{if(tsx==null)return;const d=e.changedTouches[0].clientX-tsx;tsx=null;if(Math.abs(d)>50&&LB.imgs.length>1)lbNav(d<0?1:-1)},{passive:true});
/* form + filter inputs */
let qT;
document.addEventListener('input',e=>{const el=e.target;
 if(el.id==='q'){clearTimeout(qT);qT=setTimeout(()=>{S.filters.q=el.value.trim().slice(0,60);save();$('#gridwrap').innerHTML=gridHTML();$('#fcount').textContent=t('items',filtered().length)},140);return}
 if(el.id==='lgp13'){tel12(el,e.inputType||'');LG.phone=el.value;if(LG.err&&normPhone(el.value).ok){LG.err='';const m=$('#lge13');m.hidden=true;el.removeAttribute('aria-invalid');el.parentNode.classList.remove('bad')}return}
 if(el.id==='lgcode13'){const v=el.value.replace(/\D/g,'').slice(0,LEN13);if(v!==el.value)el.value=v;LG.code=v;boxes13();if(v&&LG.err){LG.err='';$('#lge13').hidden=true;$('.cd13').classList.remove('bad')}if(v.length===LEN13)check13();return}
 if(el.form&&el.form.id==='cof'&&el.type!=='radio'){const d=S.draft;if(el.name==='phone')tel12(el,e.inputType||'');d[el.name]=el.value;
  if(d.err[el.name]){const v=validate(d);if(!v[el.name]){delete d.err[el.name];showErrs()}}}});
document.addEventListener('change',e=>{const el=e.target;
 if(el.id==='sort'){S.filters.sort=el.value;save();$('#gridwrap').innerHTML=gridHTML();return}
 if(el.name==='method'&&el.form&&el.form.id==='cof'){S.draft.method=el.value;delete S.draft.err.address;$('#co-m').innerHTML=methodBlock();$('#cosum').innerHTML=sumHTML();return}
 if(el.dataset.i==='lon'){const v=lcfg(el.dataset.l).slots[el.dataset.k];v.on=el.checked;updLook(el.dataset.l,true);return}
 if(el.id==='fitp'||el.id==='fits'){if(el.id==='fitp'){S.fitP=el.value;S.fitS='';const p=by(S.fitP);$('#fits').innerHTML=`<option value="">${t('fitAny')}</option>`+p.sizes.map(z=>`<option>${z}</option>`).join('')}else S.fitS=el.value;
  $('#fitgo').href=fitLink()}});
document.addEventListener('focusin',e=>{const el=e.target;if(el.id==='lgcode13')boxes13();if(el.classList&&el.classList.contains('tel12')&&!el.value){el.value='+998 ';if(el.id==='f-phone')S.draft.phone=el.value;setTimeout(()=>{if(el.value==='+998 ')try{el.setSelectionRange(5,5)}catch(x){}},0)}});
document.addEventListener('focusout',e=>{const el=e.target;if(el.id==='lgcode13')setTimeout(boxes13,0);
 if(el.id==='lgp13'){const p=normPhone(el.value);el.value=LG.phone=/^\+?9?9?8?\s*$/.test(el.value)?'':p.ok?p.show:el.value;return}
 if(!el.form||el.form.id!=='cof'||!el.name||el.type==='radio'||el.type==='checkbox')return;const d=S.draft;
 if(el.name==='phone'&&/^\+?9?9?8?\s*$/.test(el.value))el.value=d.phone='';
 if(el.name==='phone'){const p=normPhone(el.value);if(p.ok){el.value=d.phone=p.show}}
 if(String(el.value).trim()||d.tried){const v=validate(d);if(v[el.name])d.err[el.name]=v[el.name];else delete d.err[el.name];showErrs()}keepForm13()});
document.addEventListener('submit',e=>{const id=e.target.id;if(id==='lgf13'){e.preventDefault();LG.phone=$('#lgp13').value;start13()}else if(id==='lgc13'){e.preventDefault();check13()}
 else if(id==='pf13'){e.preventDefault();const n=$('#pfn13').value.trim(),c=validName(n);if(c){const m=$('#pfe13');m.textContent=t(c==='empty'?'eName':'eNameC');m.hidden=false;$('#pfn13').focus();return}
  acc13.name=n;acc13.address=$('#pfa13').value.trim().slice(0,400);saveAcc13();S.draft=newDraft13();LG.edit=false;render({keep:true});toY(0);toast(t('saved13'))}});
document.addEventListener('submit',e=>{if(e.target.id!=='cof')return;e.preventDefault();if(busy12)return;const d=S.draft;
 $$('#cof input:not([type=radio]):not([type=checkbox]),#cof textarea').forEach(i=>{d[i.name]=i.value});
 d.err=validate(d);d.tried=true;showErrs();
 const bad=['name','phone','address'].find(k=>d.err[k]);if(bad){const i=$('#f-'+bad);toEl(i);i.focus({preventScroll:true});return}
 send12()});
/* broken image -> stable placeholder */
document.addEventListener('error',e=>{const i=e.target;if(i.tagName!=='IMG')return;i.style.visibility='hidden';const h=i.closest('.ph,.hero-ph,.lph,.gal-i,.lb-s');if(h)h.classList.add('noimg')},true);
addEventListener('scroll',()=>{document.body.classList.toggle('sc',scrollY>8)},{passive:true});
addEventListener('hashchange',go);

/* motion lifecycle and the language gate live in scenes.js */
function langbar(){const b=document.createElement('div');b.id='langbar';b.setAttribute('role','region');b.setAttribute('aria-label','Til / Язык');
 b.innerHTML=`<span>Til · Язык</span><button data-a="lang" data-l="uz" lang="uz">O‘zbekcha</button><button data-a="lang" data-l="ru" lang="ru">Русский</button><button class="xbtn" data-a="lbx" aria-label="OK">${ic('x')}</button>`;
 document.body.appendChild(b)}
/* every Uzbek text of the store file gets the right apostrophes, wherever it is */
function uzAll(o){for(const k in o){const v=o[k];if(typeof v==='string'){if(k==='uz'||k==='du')o[k]=uzq(v)}else if(v&&typeof v==='object'&&k!=='server')uzAll(v)}}
function init(){
 /* a visitor who still has the old start page saved gets the day/night class from here */
 {const c=document.documentElement.classList;if(!c.contains('day')&&!c.contains('night')){const st=(STORE.theme||{}).start;let d=st==='day';try{d=(localStorage.getItem(KEYP+'theme')||st)==='day'}catch(e){}c.add(d?'day':'night')}}
 ['ru','uz'].forEach(l=>{CATS.forEach(c=>{T[l]['c_'+c]=CATN[c][l]});const g=GEN[l]();for(const k in g)T[l][k]=g[k];Object.assign(T[l],(STORE.text||{})[l])});
 ['uz'].forEach(l=>{for(const k in T[l]){const v=T[l][k];if(typeof v==='string')T[l][k]=uzq(v)}});
 
 uzAll(STORE);uzAll(P);uzAll(LOOKS);
 load();const fresh=!S.lang,r=parse();early13(r);
 if(fresh)S.lang=(navigator.languages||[navigator.language||'']).some(x=>/^uz/i.test(x))?'uz':'ru';
 document.documentElement.lang=S.lang;if(!RM())document.documentElement.classList.add('anim');
 if('scrollRestoration' in history)history.scrollRestoration='manual';
 startLenis();initCursor();shownHash=location.hash;
 render();prev=r;first=false;
 /* The campaign opens on every home entry. Shopping links bypass it. */

 if(r.a===''&&!GATE_OFF()&&!S.lang)gate(); /* final demo: the doors only until a language is chosen */
 else{if(fresh&&!["fit","selection","look","compare"].includes(r.a))langbar();else if(!S.visited){S.visited=true;save()}if(r.a==='')heroIn()}
}
addEventListener('pageshow',e=>{if(e.persisted&&!parse().a&&$('#gate').hidden&&!GATE_OFF()){toY(0);gate()}});// V5 • shared selection model for the atelier, fitting list and portable links
const tr5=(uz,ru)=>S.lang==='uz'?uz:ru,web5=()=>/^https?:$/.test(location.protocol);
const fmt5=v=>[nm(by(v.pid)),colName(v.color),v.size].filter(Boolean).join(' · ');
const money5=()=>tr5('Budjet','Бюджет'),fit5=()=>tr5('Do‘konda ko‘rsatish','Показать в магазине'),cmp5=()=>tr5('Solishtirish','Сравнить');
let budget5='',withSizes5=false,from5='',return5=null;
const warn5=()=>tr5('O‘lchamni qayta tanlang','Выберите размер заново');
function tools5(id){return `<div class="tools5"><a href="#/compare/${id}"${HAS.cmp?'':' hidden'}><svg viewBox="0 0 24 24"><path d="M3 5h7v14H3zm11 0h7v14h-7z"/></svg>${cmp5()}</a><a id="show5" href="#/fit/${id}" ${lookLines(id).length?'':'hidden'}>${fit5()} ↗</a></div>`}
function budgetHtml5(id){
 const lines=lookLines(id),tt=totals(lines),b=Number(budget5);
 if(!b||!lines.length)return '';
 const diff=b-tt.max;
 let result=b<tt.min?tr5('Budjetdan ortiq','Сверх бюджета')+' · '+money(tt.min-b):diff<0?tr5('Narxni aniqlashtiring','Уточните цену'):tr5('Qoladi','Остаток')+' · '+money(diff);
 const v=lcfg(id).slots.shoes;
 if(diff<0&&v?.on&&v.pid!==from5&&tt.max-priceOf(by(v.pid)).max<=b&&lines.length>1)result+=`<button data-a="minus5" data-l="${id}">${tr5('Oyoq kiyimsiz','Без обуви')} · ${money(tt.max-priceOf(by(v.pid)).max)} ↗</button>`;
 return result
}
function budgetBox5(id){return `<div class="budget5"><label>${money5()} <input type="text" inputmode="numeric" autocomplete="off" id="limit5" maxlength="15" value="${budget5?num(+budget5):''}" placeholder="${tr5('Ixtiyoriy','Необязательно')}"> ${t('cur')}</label><div id="left5" aria-live="polite">${budgetHtml5(id)}</div></div>`}
document.addEventListener('input',e=>{if(e.target.id==='limit5'){budget5=e.target.value.replace(/\D/g,'').slice(0,11);e.target.value=budget5?num(+budget5):'';$('#left5').innerHTML=budgetHtml5(parse().b)}})
ACT.minus5=el=>{const id=el.dataset.l;lcfg(id).slots.shoes.on=false;updLook(id,true);$('#limit5').focus({preventScroll:true})};
function alt5(id){const other=new URLSearchParams(location.hash.split('?')[1]).get('vs');if(lookBy(other)&&other!==id)return other;const c=STORE.compare||{},w=[c.b,c.a,...LOOKS.map(l=>l.id)].find(k=>k!==id&&lookBy(k));return w||id}
function paired5(id,other){
 const c=lcfg(id),d=JSON.parse(JSON.stringify(lcfg(other)));if(d.edited)return d;
 for(const s of lookBy(other).slots){
   const v=c.slots[s.k],w=d.slots[s.k];if(!v||v.pid!==w.pid)continue;
   w.on=v.on;
   if(s.k!=='outer')w.color=v.color;
   if(v.size){w.size=sizesOf(by(w.pid),w.color).includes(v.size)?v.size:'';w.conflict=!w.size}
 }
 return d
}
const active5=c=>Object.values(c.slots).filter(v=>v.on).map(v=>({...v,qty:1}));
function compare5(id){
 const a=lookBy(id);if(!a||!HAS.cmp)return vNotFound();
 const oid=alt5(id),b=lookBy(oid),c=lcfg(id),d=paired5(id,oid);
 const lc=active5(c),ld=active5(d),t1=totals(lc),t2=totals(ld),diff=t2.min-t1.min;
 const same=lc.filter(v=>ld.some(w=>keyOf(w)===keyOf(v)));
 function column(L,cfg,lines,i){
 const im=L.img!=null?pimg(L.img,'m',nm(L),'',true):L.slots.map(s=>pimg(lineThumb(cfg.slots[s.k]),'t','')).join('');
 return `<article><a href="#/look/${L.id}" data-a="adopt5" data-l="${L.id}"><div class="portrait5 ${L.combo?'tiles5':''}">${im}<b>0${i}</b></div><h2 class="S">${nm(L)}</h2></a><strong>${fmtR(totals(lines))}</strong>
 <a class="btn ${i===1?'line':'gold'} wide" href="#/look/${L.id}" data-a="adopt5" data-l="${L.id}">${tr5('Tanlash','Выбрать')} ↗</a></article>`}
 const keys=[...new Set([...Object.keys(c.slots),...Object.keys(d.slots)])];
 const cell=v=>v?.on?`<div>${esc(fmt5(v))}${v.conflict?'<br><em>'+warn5()+'</em>':''}</div>`:'<div>—</div>';
 return `<section class="page dark atelier5">${ptopo(13)}<div class="compare5"><a class="crumb" href="#/look/${id}">← ${nm(a)}</a>
 <h1 class="S">${tr5('Ikki obraz','Два образа')}</h1>
 <div class="switch5">${LOOKS.filter(l=>l.id!==id).map(l=>`<a href="#/compare/${id}?vs=${l.id}" aria-current="${l.id===oid}">${nm(l)}</a>`).join('')}</div>
 <div class="pair5">${column(a,c,lc,1)}${column(b,d,ld,2)}</div>
 <p class="delta5">${t1.range||t2.range?tr5('Taxminiy narxlar','Ориентировочные цены'):diff?'02  /  '+(diff>0?'+':'−')+' '+money(Math.abs(diff)):tr5('Narxi bir xil','Цена одинаковая')}</p>
 <p class="cap">${tr5('Farqli qismlar','Различия')}</p>
 ${keys.map(k=>{const v=c.slots[k],w=d.slots[k];if(!v?.on&&!w?.on||v?.on&&w?.on&&keyOf(v)===keyOf(w))return '';return '<div class="diff5">'+cell(v)+cell(w)+'</div>'}).join('')}
 ${same.length?`<p class="cap">${tr5('Ikkalasida ham','В обоих образах')}</p>${same.map(v=>'<p class="shared5">'+esc(fmt5(v))+'</p>').join('')}`:''}
 <p class="note5">${tr5('Suratlarda asl obrazlar. Narxlar tanlangan kiyimlar uchun.','На фото исходные образы. Суммы учитывают ваш выбор.')}</p></div></section>`
}
ACT.adopt5=(el,e)=>{if(e.ctrlKey||e.metaKey)return;const id=parse().b,to=el.dataset.l;if(to!==id){const d=paired5(id,to);d.edited=true;d.act=null;d.err=false;S.looks[to]=d}lcfg(id).edited=true;save()};
function url5(id,sz){
 const c=lcfg(id),parts=Object.entries(c.slots).filter(([k,v])=>v.on).map(([k,v])=>[k,v.pid,v.color,sz?v.size:''].map(x=>encodeURIComponent(String(x).replace(/[.~]/g,c=>c==='.'?'(d)':'(t)'))).join('.'));
 return location.href.split('#')[0]+'#/selection/'+id+'?v=1&items='+parts.join('~')
}
function decode5(id){
 const L=lookBy(id),q=new URLSearchParams(location.hash.split('?')[1]),c={slots:{},edited:true,act:null},lines=[];let bad=false;
 if(!L||q.get('v')!=='1'||!q.get('items')||location.hash.length>1024)return null;
 L.slots.forEach(s=>c.slots[s.k]={...slotDefault(s),size:'',on:false});
 for(const row of q.get('items').split('~')){
 const [k,pid,color,size]=row.split('.').map(x=>x.replace(/\(d\)/g,'.').replace(/\(t\)/g,'~')),s=L.slots.find(s=>s.k===k);
 if(row.split('.').length!==4||!s||c.slots[k].on||![s.pid,...(s.alts||[])].includes(pid)){bad=true;continue}
 const p=by(pid);if(!p||color&&!p.colors.includes(color)){bad=true;continue}
 const ok=!size||sizesOf(p,color).includes(size);if(!ok)bad=true;
 c.slots[k]={pid,color,size:ok?size:'',on:true,vid:'',conflict:!ok};
 lines.push({...c.slots[k],qty:1})
 }
 return lines.length?{lines,c,bad}:null
}
function listText5(lines){
 return [tr5('Assalomu alaykum! Shu kiyimlarni do‘konda kiyib ko‘rmoqchiman.','Здравствуйте! Хочу примерить эти вещи в магазине.'),'',...lines.map((v,i)=>(i+1)+'. '+fmt5(v)+(v.size?'':' · '+tr5('O‘lchamni joyida tanlayman','Размер при примерке'))+' × '+v.qty+' — '+fmtR(lineSum(v))),'',t('total')+' · '+fmtR(totals(lines)),tr5('Shu kiyimlar mavjudmi?','Подскажите, пожалуйста, есть ли они в наличии?')].join('\n')
}
function fitting5(id,shared=false){
 const L=lookBy(id),rec=shared?decode5(id):null,lines=shared?rec?.lines:L&&lookLines(id);
 if(!lines?.length)return `<section class="page light"><div class="wrap">${hd(tr5('Tanlov topilmadi','Подборка недоступна'))}<a class="btn gold" href="#/looks">${t('looks')}</a></div></section>`;
 const msg=listText5(lines);
 return `<section class="page light fitting5"><div class="ticket5">
 <div class="top5"><a href="#/${shared?'looks':'look/'+id}">← ${shared?t('looks'):tr5('Tahrirlash','Изменить')}</a><span>${esc(NAME.toUpperCase())}  /  0${lines.length}</span></div>
 <h1 class="S">${shared?tr5('Ulashilgan tanlov','Подборка'):tr5('Kiyib ko‘rish','Примерка')}</h1><p>${nm(L)} · ${tr5('Band qilinmagan','Без бронирования')}</p>
 ${rec?.bad?'<p role="alert">'+tr5('Ayrim tanlovlar eskirgan. O‘lchamlarni tekshiring.','Часть данных устарела. Проверьте размеры.')+'</p>':''}
 <ol>${lines.map(v=>`<li>${pimg(lineThumb(v),'t','')}<div><b>${esc(nm(by(v.pid)))}</b><small>${colName(v.color)||tr5('Rang tanlanmagan','Цвет не выбран')} · ×${v.qty}</small><span>${fmtR(lineSum(v))}</span></div><strong>${v.size||'<small>'+tr5('Joyida','На месте')+'</small>'}</strong></li>`).join('')}</ol>
 <div class="sum5"><span>${t('total')}</span><b>${fmtR(totals(lines))}</b></div>
 ${shared?`<button class="btn gold wide" data-a="use5">${tr5('Tanlovni tahrirlash','Изменить подборку')}</button>`:''}
 <div class="send5"><button class="btn line dk" data-a="copy5">${tr5('Nusxalash','Скопировать')}</button>${tga(msg,'btn gold',ic('tg')+' Telegram')}</div>
 <details><summary>${tr5('Xabar matni','Текст сообщения')}</summary><textarea aria-label="Telegram" readonly rows="8">${esc(msg)}</textarea></details>
 ${web5()&&!shared?`<div class="share5"><label><input type="checkbox" id="include5" ${withSizes5?'checked':''}> ${tr5('O‘lchamlar bilan','С размерами')}</label><button class="lnk" data-a="sharing5">${tr5('Havolani ulashish','Поделиться')} ↗</button></div><input id="link5" hidden readonly aria-label="URL">`:''}
 </div></section>`
}
ACT.copy5=()=>{const ta=$('.ticket5 textarea');ta.parentElement.open=true;ta.select();copyText(ta.value)};
ACT.use5=()=>{const id=parse().b,r=decode5(id);if(!r)return;if(lcfg(id).edited&&!confirm(tr5('Hozirgi tanlov almashtirilsinmi?','Заменить текущий выбор?')))return;S.looks[id]=r.c;save();location.hash='#/look/'+id};
ACT.sharing5=async()=>{const url=url5(parse().b,$('#include5').checked);if(navigator.share)try{await navigator.share({title:NAME,url});return}catch(e){if(e.name==='AbortError')return}
 const f=$('#link5');f.hidden=false;f.value=url;f.select();copyText(url)};
document.addEventListener('change',e=>{if(e.target.id==='include5'){withSizes5=e.target.checked;$('#link5').hidden=true;$('#link5').value=''}});
Object.assign(VIEWS,{fit:id=>fitting5(id),selection:id=>fitting5(id,true),compare:compare5});
ACT.thumb5=el=>{const g=$('#galtr');g.scrollTo({left:g.clientWidth*Number(el.dataset.k),behavior:RM()?'instant':'smooth'})};
ACT.fromproduct5=el=>{
 const id=el.dataset.l,p=by(el.dataset.pid),c=lcfg(id),sel=selOf(p);from5=p.id;
 if(c.edited)return;
 const v=Object.values(c.slots).find(v=>v.pid===p.id);if(!v)return;
 if(!p.ownLook)v.color=sel.color; /* ownLook: every colour of this piece has a look of its own */
 v.size=sizesOf(p,v.color).includes(sel.size)?sel.size:'';v.conflict=!!sel.size&&!v.size;c.edited=true;save()
};


/*V6*/
/* ================= V6 · ORDER STATUS FOR THE CUSTOMER ================= */
Object.assign(T.ru,{
 tr_new:'Принят',tr_called:'Подтверждён',tr_packed:'Упакован',tr_shipped:'В пути',tr_delivered:'Доставлен',tr_cancelled:'Отменён',trCancel:'Заказ отменён. Если это ошибка, напишите нам в Telegram.'});
Object.assign(T.uz,{
 tr_new:'Qabul qilindi',tr_called:'Tasdiqlandi',tr_packed:'Qadoqlandi',tr_shipped:"Yo'lda",tr_delivered:'Yetkazildi',tr_cancelled:'Bekor qilindi',trCancel:"Buyurtma bekor qilindi. Xato bo'lsa, Telegramda yozing."});
/* ================= STOCK, NOTIFY, RECOMMENDATIONS =================
   Stock comes only from the shop's database. Until it answers the stock is unknown and the site says nothing about it. */
Object.assign(T.ru,{stLow:'Мало',stOut:'Нет',stLegend:'Зачёркнутый размер закончился: нажмите на него, и мы сообщим, когда он появится.',
 eSoldOut:'Этот размер закончился. Выберите другой или нажмите на него, чтобы узнать о поступлении.',eSoldNow:'Выбранный размер только что закончился.',
 ntH:'Сообщить о поступлении',ntP:'{p}, размер {s}: сейчас нет в наличии. Оставьте контакт, и магазин напишет, когда размер появится.',
 ntName:'Имя',ntContact:'Телефон или Telegram',ntPh:'+998 90 123 45 67 или @username',ntSend:'Сообщите мне',
 ntOkH:'Готово',ntOk:'Когда {p} в размере {s} появится, магазин напишет вам: {c}.',ntAsked:'Вы уже ждёте этот размер. Мы сообщим.',
 eContact:'Укажите телефон (+998…) или Telegram (@username).',ntBack:'Назад к размерам',notifyA:'{s}: нет в наличии, сообщить о поступлении',
 recLook:'Дополните образ',recLookOpen:'Открыть образ',recSim:'Похожие',
 qaAdd:'Добавить в корзину',qaPick:'Выберите размер: вещь сразу попадёт в корзину.',qaOpen:'Открыть вещь',qaModel:'Сначала выберите модель на странице вещи.',
 galWorn:'Образ целиком',lnOut:'Этот размер закончился. Измените размер или удалите вещь.',
 badgeLow:'Осталось мало',badgeOut:'Нет в наличии'});
Object.assign(T.uz,{stLow:'Oz qoldi',stOut:'Tugagan',stLegend:"Ustidan chizilgan o'lcham tugagan: ustiga bosing, kelganda xabar beramiz.",
 eSoldOut:"Bu o'lcham tugagan. Boshqasini tanlang yoki kelganda xabar olish uchun ustiga bosing.",eSoldNow:"Tanlangan o'lcham hozirgina tugadi.",
 ntH:'Kelganda xabar bering',ntP:"{p}, {s} o'lcham hozir yo'q. Kontaktingizni qoldiring, o'lcham kelganda do'kon sizga yozadi.",
 ntName:'Ismingiz',ntContact:'Telefon yoki Telegram',ntPh:'+998 90 123 45 67 yoki @username',ntSend:'Menga xabar bering',
 ntOkH:'Tayyor',ntOk:"{p} {s} o'lchamda kelganda do'kon sizga yozadi: {c}.",ntAsked:"Bu o'lchamni kutyapsiz. Kelganda xabar beramiz.",
 eContact:'Telefon (+998…) yoki Telegram (@username) kiriting.',ntBack:"O'lchamlarga qaytish",notifyA:"{s}: tugagan, kelganda xabar berish",
 recLook:"Obrazni to'ldiring",recLookOpen:'Obrazni ochish',recSim:"Shunga o'xshash",
 qaAdd:"Savatga qo'shish",qaPick:"O'lchamni tanlang: kiyim darrov savatga tushadi.",qaOpen:'Kiyimni ochish',qaModel:'Avval kiyim sahifasida modelni tanlang.',
 galWorn:"To'liq obraz",lnOut:"Bu o'lcham tugadi. O'lchamni o'zgartiring yoki olib tashlang.",
 badgeLow:'Oz qoldi',badgeOut:'Tugagan'});
I.bell='<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15L6 16z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>';

const STK={m:{},src:'',poll:null};
const skey=(pid,v,s)=>pid+'|'+(v||'')+'|'+s;
const vOf=(p,color,vid)=>p.models?(vid||''):(color||'');
function hash6(str){let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function qtyOf(p,v,s){if(p.models&&!v)return null;const q=STK.m[skey(p.id,v,s)];return q==null?null:q}
function stOf(p,v,s){const q=qtyOf(p,v,s);return q==null?'ok':q<=0?'out':q<=2?'low':'ok'}
function badgeOf(p){const ks=Object.keys(STK.m).filter(k=>k.startsWith(p.id+'|'));if(!ks.length)return '';
 if(ks.every(k=>STK.m[k]<=0))return 'out';const av=ks.filter(k=>STK.m[k]>0);return av.reduce((a,k)=>a+STK.m[k],0)/av.length<=2?'low':''}
async function loadStock(){if(!API)return;const again=ms=>{if(!STK.poll){clearTimeout(STK.re);STK.re=setTimeout(loadStock,ms)}};
 try{const r=await fetch(rpcU('stock_all'),{method:'POST',headers:apiH(),body:'{}'});
  if(!r.ok)return again(20000);const rows=await r.json();if(!Array.isArray(rows)||!rows.length)return again(20000);
  const m={};rows.forEach(x=>{if(x&&by(x.pid))m[skey(x.pid,x.color,x.size)]=Math.max(0,Number(x.qty)|0)});
  const changed=JSON.stringify(m)!==JSON.stringify(STK.m),had=STK.src;STK.m=m;STK.src='crm';
  if(!STK.poll)STK.poll=setInterval(()=>{if(!document.hidden)loadStock()},4000);
  if(changed)stockChanged(!had)}catch(e){again(8000)}}
function stockChanged(firstTime){const r=parse();
 if(firstTime&&r.a==='look')render({keep:true});
 if(r.a==='p'){const p=by(r.b);if(p){const sel=selOf(p);if(sel.size&&stOf(p,vOf(p,sel.color,sel.vid),sel.size)==='out'){sel.size='';sel.err='eSoldNow'}updProduct(p)}}
 else if(r.a==='catalog'){const g=$('#gridwrap');if(g)g.innerHTML=gridHTML()}
 if(OV.stack.includes('ov-cart'))keepFocus(()=>{$('#cart').innerHTML=cartHTML()},$('#cart'));
 if(OV.stack.includes('ov-size')&&S.dlg&&(S.dlg.tab==='qa'))$('#sizedlg').innerHTML=sizeDlgHTML(S.dlg.tab,S.dlg.p)}
const lineOut=l=>stOf(by(l.pid),vOf(by(l.pid),l.color,l.vid),l.size)==='out';

/* size button used on the product page and in the quick-add sheet */
function szBtn(p,v,s,o){const st=stOf(p,v,s),mine=S.sizes[p.sz]===s,ask=asked6(p.id,v,s);
 if(st==='out')return `<button class="sz out${ask?' asked':''}" data-a="notify" data-id="${p.id}" data-v="${esc(v)}" data-s="${s}" aria-label="${esc(t('notifyA',{s}))}">${s}${ic('bell')}</button>`;
 return `<button class="sz${o.on?' on':''}${mine?' mine':''}${st==='low'?' low':''}" data-a="${o.act}" data-id="${p.id}" data-s="${s}"${o.v!=null?` data-v="${esc(o.v)}"`:''} aria-pressed="${!!o.on}">${s}${st==='low'?`<small>${t('stLow')}</small>`:mine?`<small>${t('yours')}</small>`:''}</button>`}

/* "Kelganda xabar bering": kept on this phone and sent to the shop's database */
const NKEY=KEYP+'notify-1';
function asked6(pid,v,s){const a=LS.get(NKEY)||[];return Array.isArray(a)&&a.some(x=>x&&x.pid===pid&&x.v===v&&x.s===s)}
function ntHTML(d){const p=by(d.p),what=nm(p)+(d.v&&!p.models?' ('+colName(d.v).toLowerCase()+')':d.v&&p.models?' ('+modelName(p,d.v)+')':'');
 const head=`<header class="dr-h"><h2 class="S" id="size-h">${t(d.ok?'ntOkH':'ntH')}</h2><button class="xbtn" data-a="ovclose" aria-label="${t('close')}">${ic('x')}</button></header>`;
 if(d.ok)return head+`<div class="dlg-b"><p>${ic('bell')} ${esc(t('ntOk',{p:what,s:d.s,c:d.ok}))}</p><div class="acts"><button class="btn dark" data-a="ovclose">${t('done')}</button>${d.back?`<button class="lnk" data-a="ntback">${t('ntBack')}</button>`:''}</div></div>`;
 const already=asked6(p.id,d.v,d.s);
 return head+`<div class="dlg-b nt6"><div class="nt-p"><span class="ph">${pimg(lineThumb({pid:p.id,color:p.models?'':d.v,vid:p.models?d.v:''}),'t','')}</span><p>${esc(t('ntP',{p:what,s:d.s}))}</p></div>
 ${already?`<p class="hint">${t('ntAsked')}</p>`:''}
 <div class="f"><label for="ntn">${t('ntName')}</label><input id="ntn" autocomplete="name" value="${esc(d.name||S.draft&&S.draft.name||'')}"></div>
 <div class="f${d.err?' bad':''}"><label for="ntc">${t('ntContact')}</label><input id="ntc" inputmode="text" autocomplete="tel" placeholder="${esc(t('ntPh'))}" value="${esc(d.contact||'')}"${d.err?' aria-invalid="true" aria-describedby="nterr"':''}></div>
 <p class="err" id="nterr" role="alert"${d.err?'':' hidden'}>${d.err?t(d.err):''}</p>
 <div class="acts"><button class="btn dark" data-a="ntsend">${ic('bell')}${t('ntSend')}</button>${d.back?`<button class="lnk" data-a="ntback">${t('ntBack')}</button>`:''}</div>${sim11(p)}</div>`}
function sim11(p){const l=P.filter(x=>x.cat===p.cat&&x.id!==p.id&&badgeOf(x)!=='out').slice(0,4);
 return l.length?`<div class="sm11"><h3>${t('sim11')}</h3><div class="rrow">${l.map(x=>qaCard(x,'')).join('')}</div></div>`:''}

/* quick-add sheet (Zara-style "+"): pick a size, the item goes straight into the bag */
function qaHTML(pid){const p=by(pid),d=S.dlg,color=d.c&&p.colors.includes(d.c)?d.c:(p.colors[0]||''),v=vOf(p,color,'');
 const im=(p.ph&&p.ph[color]&&p.ph[color][0])!=null?p.ph[color][0]:cardImgs(p)[0];
 return `<header class="dr-h"><h2 class="S" id="size-h">${t('qaAdd')}</h2><button class="xbtn" data-a="ovclose" aria-label="${t('close')}">${ic('x')}</button></header>
 <div class="dlg-b qas6"><div class="nt-p"><span class="ph">${pimg(im,'t','')}</span><p><b>${esc(nm(p))}</b><br>${fmtR(priceOf(p))}</p></div>
 ${p.models?`<p>${t('qaModel')}</p><div class="acts"><a class="btn dark" href="#/p/${p.id}" data-a="ovclose">${t('qaOpen')}</a></div>`:`
 ${p.colors.length?`<fieldset class="fld"><legend>${t('color')}: <b>${colName(color)}</b></legend><div class="sws sm">${p.colors.map(c=>`<button class="swb${color===c?' on':''}" data-a="qacol" data-c="${c}" aria-pressed="${color===c}" aria-label="${esc(colName(c))}" title="${esc(colName(c))}" style="--c:${COL[c].hex}"><span></span></button>`).join('')}</div></fieldset>`:''}
 <fieldset class="fld"><legend>${t('size')}</legend><div class="szs">${sizesOf(p,color).map(s=>szBtn(p,v,s,{act:'qasz',v:color})).join('')}</div>${szDemo(p)}</fieldset>
 <p class="hint">${t('qaPick')} ${t('stLegend')}</p><div class="acts"><a class="lnk" href="#/p/${p.id}" data-a="ovclose">${t('qaOpen')}</a></div>`}</div>`}

function openQA(pid,color,op){S.dlg={tab:'qa',p:pid,c:color||''};$('#sizedlg').innerHTML=sizeDlgHTML('qa',pid);if(!OV.stack.includes('ov-size'))OV.open('ov-size',op)}
function validContact(v){const s=String(v||'').trim();if(/^@?[A-Za-z][A-Za-z0-9_]{4,31}$/.test(s))return s[0]==='@'?s:'@'+s;const ph=normPhone(s);return ph.ok?ph.show:''}
Object.assign(ACT,{
 qa(el,e){if(e)e.preventDefault();openQA(el.dataset.id,el.dataset.c,el)},
 qacol(el){S.dlg.c=el.dataset.c;keepFocus(()=>{$('#sizedlg').innerHTML=sizeDlgHTML('qa',S.dlg.p)},$('#sizedlg'))},
 qasz(el){const p=by(el.dataset.id),color=el.dataset.v||'';if(stOf(p,color,el.dataset.s)==='out')return;
  if(!cartAdd([{pid:p.id,vid:'',color,size:el.dataset.s,qty:1}]))return toast(t('eCombo'));
  OV.close("ov-size");updCounts();toast(t('added')+': '+nm(p)+', '+el.dataset.s,{a:'cart',l:t('cart')})},
 notify(el){const back=OV.stack.includes('ov-size')&&S.dlg&&S.dlg.tab==='qa'?{tab:'qa',p:S.dlg.p,c:S.dlg.c}:null;
  S.dlg={tab:'nt',p:el.dataset.id,v:el.dataset.v||'',s:el.dataset.s,back};$('#sizedlg').innerHTML=sizeDlgHTML('nt');
  if(!OV.stack.includes('ov-size'))OV.open('ov-size',el);else{const f=$('#ntn');if(f)f.focus({preventScroll:true})}},
 ntback(){const b=S.dlg.back;if(!b)return OV.close();S.dlg=b;keepFocus(()=>{$('#sizedlg').innerHTML=sizeDlgHTML('qa',b.p)},$('#sizedlg'))},
 ntsend(){const d=S.dlg,name=($('#ntn').value||'').trim().slice(0,60),c=validContact($('#ntc').value);d.name=name;d.contact=$('#ntc').value;
  if(!c){d.err='eContact';keepFocus(()=>{$('#sizedlg').innerHTML=sizeDlgHTML('nt')},$('#sizedlg'));$('#ntc').focus();return}
  const a=(LS.get(NKEY)||[]).filter(x=>x&&typeof x==='object').slice(-30);a.push({pid:d.p,v:d.v,s:d.s,name,contact:c,lang:S.lang,at:Date.now()});LS.set(NKEY,a);
  if(API)fetch(tbl('notify'),{method:'POST',headers:apiH({Prefer:'return=minimal'}),
   body:JSON.stringify({pid:d.p,color:d.v,size:d.s,name,contact:c,lang:S.lang==='ru'?'ru':'uz'})}).catch(()=>{});
  d.err='';d.ok=c;keepFocus(()=>{$('#sizedlg').innerHTML=sizeDlgHTML('nt')},$('#sizedlg'))}
});


/* recommendations (Zara pattern): complete the look, same kind first, then what most people buy */
function lookFor6(p,color){const l=p.lk&&p.lk[color]&&p.lk[color][1];return (l&&lookBy(l))||LOOKS.find(L=>L.slots.some(s=>s.pid===p.id))||null}
function qaCard(p,color){const im=(color&&p.ph&&p.ph[color]&&p.ph[color][0]!=null)?p.ph[color][0]:cardImgs(p)[0];
 return `<article class="card qc"><a class="ph" href="#/p/${p.id}" tabindex="-1" aria-hidden="true">${pimg(im,'t','')}</a>
 <button class="qa6" data-a="qa" data-id="${p.id}" data-c="${color||''}" aria-label="${esc(t('qaAdd')+': '+nm(p))}">${ic('plus')}</button>
 <div class="ci"><h3><a href="#/p/${p.id}">${esc(nm(p))}</a></h3><p class="pr">${wasOf(p)}${fmtR(priceOf(p))}</p>${color?`<p class="sw"><i style="background:${COL[color].hex}"></i><span>${colName(color)}</span></p>`:''}</div></article>`}
function recHTML(p){const sel=selOf(p),L=lookFor6(p,sel.color),out=[];
 if(L){const items=L.slots.filter(s=>s.pid!==p.id).map(s=>qaCard(by(s.pid),s.color));
  if(items.length)out.push(`<div class="wrap rel rec6">${hd(t('recLook'),`<a class="lnk" href="#/look/${L.id}">${t('recLookOpen')}: ${esc(nm(L))} ${ic('arr')}</a>`)}<div class="rrow">${items.join('')}</div></div>`)}
 const shared=x=>x.colors.filter(c=>p.colors.includes(c)).length;
 const sim=P.filter(x=>x.id!==p.id&&x.cat===p.cat).sort((a,b)=>shared(b)-shared(a)||Math.abs(a.price-p.price)-Math.abs(b.price-p.price)).slice(0,8);
 const used=new Set([p.id,...sim.map(x=>x.id)]);
 const pop=P.filter(x=>!used.has(x.id)).sort((a,b)=>a.o-b.o).slice(0,8);
 if(sim.length)out.push(`<div class="wrap rel">${hd(t('recSim'))}<div class="rrow">${sim.map(x=>qaCard(x,'')).join('')}</div></div>`);
 if(pop.length)out.push(`<div class="wrap rel">${hd(t('recPop'))}<div class="rrow">${pop.map(x=>qaCard(x,'')).join('')}</div></div>`);
 return out.join('')}
/* looks: see ACT.ladd */
/* first stock read; polling starts only if the server answers */
setTimeout(loadStock,1200);

/*V7*/
/* ================= V7 · ZARA-STYLE BROWSING (Session C) ================= */
/* the shop's own article codes (p.art) */
const artOf=p=>(p&&p.art)||'';
const lookNo=L=>LOOKS.indexOf(L)+1;
const nmL7=L=>'№'+lookNo(L)+' '+nm(L);
/* "new" = the three newest posts in the shop's channel (p.d) */
const DATED=new Set(P.map(p=>p.d)).size>1; /* without days nobody knows what is new, so nothing is called new */
P.forEach(p=>{p.d=p.d||0});
const NEW7=new Set(!DATED?[]:[...P].sort((a,b)=>b.d-a.d||a.o-b.o).slice(0,3).map(p=>p.id));
const S7={view:2,io:false};try{const g=localStorage.getItem(KEYP+'grid-1');S7.view=g==='big'?1:[1,2,3].includes(+g)?+g:2}catch(e){}
Object.assign(T.ru,{art7:'Артикул',new7:'Новинка',pop7:'Быстрый поиск',lno7:'Образ №{k}',
 inst7:'Есть ли в магазине?',instPick7:'Выберите модель, и мы покажем, какие размеры есть в магазине.',instHas7:'есть',instFew7:'осталось {q}',instOut7:'нет',instNum7:'{q} шт.',
 instP7:'Можно примерить в магазине: {a}, ежедневно {o}–{c}.',instDemo7:'Остатки показаны для демонстрации.',
 seen7:'Вы смотрели',fit7:'Подойдёт к этому',later7:'Куплю позже',laterT7:'Перенесено в «Избранное»',tile7:'Смотреть образ'});
Object.assign(T.uz,{art7:'Artikul',new7:'Yangi',pop7:'Tez qidirish',lno7:'Obraz №{k}',
 inst7:"Do'konda bormi?",instPick7:"Modelni tanlang, do'konda qaysi o'lchamlar borligini ko'rsatamiz.",instHas7:'bor',instFew7:'{q} ta qoldi',instOut7:"yo'q",instNum7:'{q} ta',
 instP7:"Do'konda kiyib ko'rish mumkin: {a}, har kuni {o}–{c}.",instDemo7:"Qoldiq namoyish uchun ko'rsatilgan.",
 seen7:"Siz ko'rgan kiyimlar",fit7:'Bunga mos keladi',later7:'Keyinroq olaman',laterT7:"«Saqlanganlar»ga o'tkazildi",tile7:"Obrazni ko'rish"});
Object.assign(T.ru,{pf13:"Профиль",lgH13:"Ваш номер телефона",lgHp13:"Вход в профиль",lgPc13:"Отправим на него код, пароль не нужен. Это только в первый раз: потом данные уже будут заполнены.",lgPp13:"Достаточно номера телефона, пароль не нужен. Заказы, адрес и размеры будут в одном месте.",lgPo13:"Введите номер, чтобы увидеть свои заказы.",lgGet13:"Получить код",lgCH13:"Введите код",lgCP13:"Код из 4 цифр отправлен на номер {p}.",lgChg13:"Изменить номер",lgCL13:"Код подтверждения, 4 цифры",lgOk13:"Подтвердить",lgChk13:"Проверяем…",lgIn13:"Код не пришёл? Отправить ещё раз можно через {s}.",lgRe13:"Отправить код ещё раз",lgReOk13:"Новый код отправлен",lgSkipP13:"Код всё равно не приходит? Закажите без кода: магазин позвонит и подтвердит.",lgSkip13:"Продолжить без кода",lgCode13:"Войти по коду",eCode13:"Неверный код. Осталось попыток: {n}.",eCodeL13:"Введите 4 цифры.",eOld13:"Время кода истекло. Получите новый.",eMany13:"Слишком много неверных попыток. Получите новый код.",eNet13:"Код не отправился. Проверьте интернет и нажмите ещё раз.",demoSms13:"Демонстрация: настоящее SMS не отправляется, код появится вверху этого экрана.",smsT13:"Демо-SMS",smsB13:"Нажмите, чтобы ввести",ver13:"Номер подтверждён",other13:"Другой номер",coBack13:"{n}, данные уже заполнены. Проверьте и отправьте.",coPriv13:"Имя, телефон и адрес отправляются вместе с заказом и хранятся в вашем профиле на этом телефоне.",nameQ13:"Как вас зовут?",nameP13:"Магазин обратится к вам по имени, когда позвонит.",save13:"Сохранить",saved13:"Сохранено",cancel13:"Отмена",later13:"Позже",noName13:"Имя не указано",nOrd13:"Всего: {n}",out13:"Выйти из профиля",outOk13:"Вы вышли из профиля",outP13:"Войдёте снова с этим номером на этом телефоне, и всё будет на месте.",inOk13:"Номер подтверждён",del13:"Удалить мои данные",delQ13:"Точно? Нажмите ещё раз",delOk13:"Ваши данные удалены с этого телефона",
 send12:'Отправить заказ',sending12:'Отправляем…',eSend12:'Заказ не отправился. Проверьте интернет и нажмите ещё раз: второй заказ не появится.',eSold12:'Пока вы оформляли, одной из вещей стало меньше. Проверьте корзину.',left12:'Осталось только {n} шт. Уменьшите количество.',
 doneH12:'Заказ отправлен',doneP12:'Магазин позвонит вам, чтобы подтвердить заказ. Статус на этой странице обновляется сам.',ordN12:'Заказ {r}',num12:'Номер заказа',copy12:'Копировать',numOk12:'Номер скопирован',next12:'Ждём звонка магазина',mine12:'Мои заказы',track12:'Следить',rep12:'Заказать ещё раз',repNo12:'Этих вещей сейчас нет в наличии.',repSome12:'Добавили то, что есть в наличии.',
 noOrd12:'Заказов пока нет',noOrdP12:'Здесь появятся ваши заказы и их статус.',keepN12:'Список хранится только на этом телефоне.',gone12:'Этого заказа больше нет в системе: демонстрацию вернули в начальное состояние.',goneS12:'В архиве',demo12:'Это демонстрация: заказ не попадает в настоящий магазин.',tp_packed:'Готов к выдаче',tp_delivered:'Получен',sim11:'Похожее в наличии',pickM10:'Выбрать модель',back10:'Назад',filter9:'Фильтр',view9:'Вид',pickSize9:'Выбрать размер',emptyP9:'Добавьте вещь, и она появится здесь.',savedH9:'Пока ничего не сохранено',newH9:'Новинки',all9:'Смотреть все',more9:'Ещё'});
Object.assign(T.uz,{pf13:"Profil",lgH13:"Telefon raqamingiz",lgHp13:"Profilga kirish",lgPc13:"Shu raqamga kod yuboramiz, parol kerak emas. Bu faqat birinchi safar: keyin ma'lumotlaringiz tayyor turadi.",lgPp13:"Telefon raqami yetarli, parol kerak emas. Buyurtmalaringiz, manzilingiz va o'lchamlaringiz bir joyda turadi.",lgPo13:"Buyurtmalaringizni ko'rish uchun raqamingizni kiriting.",lgGet13:"Kod olish",lgCH13:"Kodni kiriting",lgCP13:"{p} raqamiga 4 xonali kod yuborildi.",lgChg13:"Raqamni o'zgartirish",lgCL13:"Tasdiqlash kodi, 4 ta raqam",lgOk13:"Tasdiqlash",lgChk13:"Tekshirilmoqda…",lgIn13:"Kod kelmadimi? {s} dan keyin qayta yuborish mumkin.",lgRe13:"Kodni qayta yuborish",lgReOk13:"Yangi kod yuborildi",lgSkipP13:"Kod baribir kelmayaptimi? Kodsiz buyurtma bering: do'kon qo'ng'iroq qilib tasdiqlaydi.",lgSkip13:"Kodsiz davom etish",lgCode13:"Kod bilan kirish",eCode13:"Kod noto'g'ri. Yana {n} marta urinib ko'rishingiz mumkin.",eCodeL13:"4 ta raqamni kiriting.",eOld13:"Kodning vaqti o'tdi. Yangi kod oling.",eMany13:"Juda ko'p noto'g'ri urinish. Yangi kod oling.",eNet13:"Kod yuborilmadi. Internetni tekshirib, yana bosing.",demoSms13:"Namoyish: haqiqiy SMS yuborilmaydi, kod shu ekranning tepasida chiqadi.",smsT13:"Namoyish SMS",smsB13:"Kiritish uchun bosing",ver13:"Raqam tasdiqlangan",other13:"Boshqa raqam",coBack13:"{n}, ma'lumotlaringiz tayyor. Tekshirib, yuboring.",coPriv13:"Ism, telefon va manzil buyurtma bilan birga yuboriladi va shu telefondagi profilingizda saqlanadi.",nameQ13:"Ismingiz nima?",nameP13:"Do'kon qo'ng'iroq qilganda sizga shu ism bilan murojaat qiladi.",save13:"Saqlash",saved13:"Saqlandi",cancel13:"Bekor qilish",later13:"Keyinroq",noName13:"Ism kiritilmagan",nOrd13:"Jami: {n} ta",out13:"Profildan chiqish",outOk13:"Profildan chiqdingiz",outP13:"Shu telefonda shu raqam bilan qayta kirsangiz, hammasi joyida bo'ladi.",inOk13:"Raqam tasdiqlandi",del13:"Ma'lumotlarimni o'chirish",delQ13:"Aniqmi? Yana bosing",delOk13:"Ma'lumotlaringiz shu telefondan o'chirildi",
 send12:'Buyurtmani yuborish',sending12:'Yuborilmoqda…',eSend12:"Buyurtma yuborilmadi. Internetni tekshirib, yana bosing: ikkinchi buyurtma paydo bo'lmaydi.",eSold12:"Siz rasmiylashtirguncha bitta kiyim kamayib qoldi. Savatni tekshiring.",left12:"Faqat {n} dona qoldi. Sonini kamaytiring.",
 doneH12:'Buyurtma yuborildi',doneP12:"Do'kon buyurtmani tasdiqlash uchun sizga qo'ng'iroq qiladi. Bu sahifada holat o'zi yangilanadi.",ordN12:'{r} buyurtma',num12:'Buyurtma raqami',copy12:'Nusxalash',numOk12:'Raqam nusxalandi',next12:"Do'kon qo'ng'irog'ini kutyapmiz",mine12:'Buyurtmalarim',track12:'Kuzatish',rep12:'Yana buyurtma berish',repNo12:"Bu kiyimlar hozir yo'q.",repSome12:"Hozir borlarini savatga qo'shdik.",
 noOrd12:"Hali buyurtma yo'q",noOrdP12:"Buyurtmalaringiz va ularning holati shu yerda ko'rinadi.",keepN12:"Ro'yxat faqat shu telefonda saqlanadi.",gone12:"Bu buyurtma tizimda qolmagan: namoyish boshlang'ich holatga qaytarilgan.",goneS12:'Arxivda',demo12:"Bu namoyish: buyurtma haqiqiy do'konga bormaydi.",tp_packed:'Olib ketishga tayyor',tp_delivered:'Olib ketildi',sim11:"Hozir bor o'xshash kiyimlar",pickM10:'Model tanlash',back10:'Orqaga',filter9:'Filtr',view9:"Ko'rinish",pickSize9:"O'lcham tanlash",emptyP9:"Kiyim qo'shsangiz, shu yerda ko'rinadi.",savedH9:"Hali hech narsa saqlanmagan",newH9:'Yangi kelganlar',all9:"Hammasini ko'rish",more9:'Yana'});
I.sq7='<rect x="5" y="5" width="14" height="14"/>';

/* catalogue: "new" label, a look tile inside the grid, big-photo toggle, popular searches */
/* swipe through the photos inside a card (touch screens); photos 3+ load only when a finger lands on the card */
const CC11={}; /* colour picked on a card, per product */
function imgs10(p){const c=CC11[p.id],uniq=a=>[...new Set(a.filter(i=>i!=null))].slice(0,5);
 if(p.models)return uniq(p.models.map(m=>m.img));
 if(c)return uniq([...p.ph[c],...p.colors.filter(k=>k!==c).map(k=>p.ph[k][0])]);
 return uniq([...cardImgs(p),...p.ph[p.colors[0]||''],...p.colors.slice(1).map(k=>p.ph[k][0])])}
const strip10=im=>im.map((i,k)=>k<2?pimg(i,'t','',k?'alt':''):`<img class="x10" data-src="${src(i,'t')}" alt="" width="600" height="800">`).join('');
const dots10=im=>im.map((_,i)=>`<i${i?'':' class="on"'}></i>`).join('');
const cols11=p=>`<div class="sw sw11" role="group" aria-label="${esc(t('colors'))}">${p.colors.map(c=>`<button data-a="col11" data-id="${p.id}" data-c="${c}" aria-pressed="${CC11[p.id]===c}" aria-label="${esc(nm(p)+': '+colName(c))}" title="${esc(colName(c))}"><i style="background:${COL[c].hex}"></i></button>`).join('')}</div>`;
/* a colour dot changes the photos here, and the product page and size sheet open in that colour */
ACT.col11=el=>{const p=by(el.dataset.id),c=el.dataset.c,k=el.closest('.card');CC11[p.id]=c;const sel=selOf(p);sel.color=c;sel.err='';if(sel.size&&!sizesOf(p,c).includes(sel.size))sel.size='';
 const im=imgs10(p),a=$('.sl10',k),d=$('.dt10',k),b=$('.add10',k);a.innerHTML=strip10(im);a.scrollLeft=0;if(d)d.innerHTML=dots10(im);if(b)b.dataset.c=c;
 $$('.sw11 button',k).forEach(x=>x.setAttribute('aria-pressed',x===el))};
document.addEventListener('touchstart',e=>{const a=e.target.closest&&e.target.closest('.sl10,.gal-tr');if(a)$$('img[data-w13]',a).forEach(pic13);if(a)$$('img[data-src]',a).forEach(i=>{i.src=i.dataset.src;i.removeAttribute('data-src')})},{passive:true,capture:true});
document.addEventListener('scroll',e=>{const a=e.target;if(!a.classList||!a.classList.contains('sl10'))return;const n=Math.round(a.scrollLeft/a.clientWidth);
 $$('.dt10 i',a.closest('.card')).forEach((d,i)=>d.classList.toggle('on',i===n))},{passive:true,capture:true});
/* product photo: back and share sit on the picture */
let nav10=0;addEventListener('hashchange',()=>{nav10++});
ACT.back10=()=>{if(nav10>0)history.back();else location.hash='#/catalog'};
function tile7(L){const cfg=lcfg(L.id),tt=totals(lookLines(L.id));
 const ph=L.img!=null?pimg(L.img,'m',''):L.slots.map(s=>pimg(lineThumb(cfg.slots[s.k]),'t','')).join('');
 return `<a class="tile7${L.img!=null?'':' combo'}" href="#/look/${L.id}" data-cur="${x('open')}"><span class="ph">${ph}</span>
 <span class="t7"><i>${t('lno7',{k:lookNo(L)})}</i><b class="S">${esc(nm(L))}</b><small>${L.slots.filter(s=>cfg.slots[s.k].on).map(s=>esc(nm(by(cfg.slots[s.k].pid)))).join(' · ')}</small><span class="lc-p">${fmtR(tt)}</span><span class="lnk">${t('tile7')} ${ic('arr')}</span></span></a>`}
/* a look after every sixth card */
function withTiles(list){const cards=list.map(card);if(list.length<3)return cards.join('');const ids=new Set(list.map(p=>p.id)),out=[];
 const ls=LOOKS.filter(L=>L.slots.some(s=>ids.has(s.pid))).sort((a,b)=>(b.img!=null)-(a.img!=null));if(!ls.length)return cards.join('');
 cards.forEach((c,i)=>{out.push(c);if((i+1)%6===0&&i<cards.length-1&&ls[(i+1)/6-1])out.push(tile7(ls[(i+1)/6-1]))});
 if(list.length<7)out.push(tile7(ls[0]));return out.join('')}
const pop7=()=>{const q=(STORE.popular||{})[S.lang==='ru'?'ru':'uz']||[];return q.length?`<div class="pop7"${S.filters.q?' hidden':''}><span>${t('pop7')}:</span>${q.map(q=>`<button class="chip" data-a="q7" data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div>`:''};
/* floating catalogue bar: filter + how many photos in a row (1 large, 2 normal, 3 photos only) */
function vbar9(){const f=S.filters,nf=(f.size?1:0)+(f.color?1:0);
 return `<div class="vbar9"><div><button data-a="filter9" aria-expanded="${f.open}" aria-controls="fpanel">${t('filter9')}${nf?` <i>${nf}</i>`:''}</button><span role="group" aria-label="${t('view9')}"><em aria-hidden="true">${t('view9')}</em>${[1,2,3].map(n=>`<button data-a="grid9" data-v="${n}" aria-pressed="${S7.view===n}" aria-label="${t('view9')}: ${n}">${n}</button>`).join('')}</span></div></div>`}
ACT.filter9=()=>{const f=S.filters,p=$('#fpanel'),seen=p&&!p.hidden&&p.getBoundingClientRect().bottom>120;if(!f.open||seen){f.open=!f.open;save();rerender()}if(f.open)toY(Math.max(0,$('#fpanel').getBoundingClientRect().top+scrollY-130),true)};
ACT.grid9=el=>{const g=$('#gridwrap'),n=+el.dataset.v;if(!g||n===S7.view)return;
 /* keep the product the visitor was looking at on screen */
 const cs=$$('#gridwrap .card'),c=cs.find(e=>e.getBoundingClientRect().bottom>150),moved=c&&cs[0].getBoundingClientRect().top<110;
 S7.view=n;try{localStorage.setItem(KEYP+'grid-1',String(n))}catch(e){}g.className='v'+n;
 $$('[data-a="grid9"]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===n));
 if(typeof ScrollTrigger!=='undefined')ScrollTrigger.refresh();if(moved)toY(scrollY+c.getBoundingClientRect().top-130)};
const find9=q=>{Object.assign(S.filters,{cat:'',size:'',color:'',q:q.trim().slice(0,60)});save();location.hash='#/catalog'};
function sugg11(q){const b=$('#sg11');if(!b)return;q=q.trim();if(q.length<2){b.hidden=true;b.innerHTML='';return}
 const l=P.filter(p=>matchQ(p,q)).sort((a,c)=>a.o-c.o);b.hidden=false;
 b.innerHTML=l.length?`<ul>${l.slice(0,4).map(p=>`<li><a href="#/p/${p.id}"><span class="th">${pimg(cardImgs(p)[0],'t','')}</span><span>${esc(nm(p))}<small>${fmtR(priceOf(p))}</small></span>${ic('arr')}</a></li>`).join('')}</ul>${l.length>4?`<button class="lnk" data-a="all11">${t('all9')} (${l.length})</button>`:''}`:`<p>${t('noRes')}. ${t('try11')}</p>`}
ACT.all11=()=>find9($('#mq9').value);
document.addEventListener('input',e=>{if(e.target.id==='mq9')sugg11(e.target.value)});
ACT.msq9=el=>find9(el.dataset.q);ACT.all9=()=>{Object.assign(S.filters,{cat:'',size:'',color:'',q:''});save()};
document.addEventListener('submit',e=>{if(e.target.id!=='ms9')return;e.preventDefault();const i=$('#mq9');i.blur();find9(i.value)});
ACT.q7=el=>{S.filters.q=el.dataset.q;save();render({keep:true})};

/* product: article code, "is it in the store?", recently viewed */
function inst7(p){const sel=selOf(p),v=vOf(p,sel.color,sel.vid);
 if(p.models&&!sel.vid)return `<p>${t('instPick7')}</p>`;
 const rows=sizesOf(p,sel.color).map(s=>{const q=qtyOf(p,v,s),st=stOf(p,v,s);
  return `<li class="${st}${sel.size===s?' on':''}"><b>${s}</b><span>${st==='out'?t('instOut7'):q==null?t('instAsk7'):st==='low'?t('instFew7',{q}):t('instNum7',{q})}</span></li>`}).join('');
 return `<ul class="inst7">${rows}</ul>${F.addr&&HOURS?`<p>${t('instP7',{a:esc(addr()),o:F.open,c:F.close})}</p>`:''}${STK.src?`<p class="hint">${t('instDemo7')}</p>`:''}`}
ACT.inst7=el=>{const d=el.parentElement;S7.io=!d.open};
/* cart: "buy later" and one row that goes with what's in the cart */
function fit7(){const inCart=new Set(S.cart.map(l=>l.pid)),seen=new Set(),out=[];
 LOOKS.filter(L=>L.slots.some(s=>inCart.has(s.pid))).forEach(L=>L.slots.forEach(s=>{if(!inCart.has(s.pid)&&!seen.has(s.pid)){seen.add(s.pid);out.push([by(s.pid),s.color])}}));
 return out.slice(0,6)}
ACT.later7=el=>{const k=lineOf(el),r=cartRemove(k);if(!r)return;if(!S.saved.includes(r.pid))S.saved=[r.pid,...S.saved].slice(0,40);S.editKey=null;save();cartChanged();chrome();toast(t('laterT7'))};

ACT.hcolor=homeColor;
ACT.budget5=()=>{const f=$('#limit5');toEl(f);f.focus({preventScroll:true})};init();

