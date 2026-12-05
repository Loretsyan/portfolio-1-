// ===== Tykozone i18n: Հայերեն / Русский / English =====
// Օգտագործում. HTML-ում՝ data-i18n="key", data-i18n-ph (placeholder), data-i18n-aria (aria-label), data-i18n-title (title)
// JS-ում՝ t('key', {var: value}). Լեզվի փոփոխությունից հետո կանչվում է 'langchange' իրադարձությունը։
(function () {
  const LANGS = { hy: 'Հայ', ru: 'Рус', en: 'Eng' };
  const KEY = 'tz_lang';
  const FLAGS = {
    hy: '<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="6.67" fill="#D90012"/><rect y="6.67" width="30" height="6.67" fill="#0033A0"/><rect y="13.33" width="30" height="6.67" fill="#F2A800"/></svg>',
    ru: '<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="6.67" fill="#fff"/><rect y="6.67" width="30" height="6.67" fill="#0039A6"/><rect y="13.33" width="30" height="6.67" fill="#D52B1E"/></svg>',
    en: '<svg viewBox="0 0 60 40" aria-hidden="true"><rect width="60" height="40" fill="#012169"/><path d="M0 0L60 40M60 0L0 40" stroke="#fff" stroke-width="8"/><path d="M0 0L60 40M60 0L0 40" stroke="#C8102E" stroke-width="3"/><path d="M30 0V40M0 20H60" stroke="#fff" stroke-width="13"/><path d="M30 0V40M0 20H60" stroke="#C8102E" stroke-width="8"/></svg>',
  };
  const LNAME = { hy: 'Հայերեն', ru: 'Русский', en: 'English' };

  const D = {
    hy: {
      stockLeft: 'Մնացորդ՝ {n} հատ', stockUnlimited: 'Մնացորդ՝ ∞', stockLeftShort: 'Մնացորդ՝ {n}',
      title: 'Tykozone – օրթոպեդիկ պարագաներ',
      search: 'Փնտրել…', searchAria: 'Փնտրել ապրանք',
      chooseLoc: 'Ընտրիր քո տեղանքը', signInShort: 'Մուտք', accAria: 'Մուտք / հաշիվ', currency: 'Արժույթ',
      openCart: 'Բացել զամբյուղը', heroAria: 'Գլխավոր բանալիներ', prev: 'Նախորդը', next: 'Հաջորդը',
      heroTitle: 'Օրթոպեդիկ պարագաներ՝ հարմար և առանց ցավի շարժվելու համար',
      heroText: 'Մեջքի, ծնկի և ոտքերի հարմարանքներ, օրթոպեդիկ բարձեր և հենակներ։ Առաքում՝ ',
      viewProducts: 'Դիտել ապրանքները', categories: 'Կատեգորիաներ', all: 'Բոլորը',
      nothingFound: 'Ոչինչ չգտնվեց։ Փորձիր այլ բառ կամ ընտրիր «Բոլորը»։',
      footMed: 'Ընտրությունից առաջ խորհրդակցեք բժշկի հետ։', footSeller: 'Վաճառողի էջ · վաճառել Tykozone-ում',
      cart: 'Զամբյուղ', close: 'Փակել', cartEmpty: 'Զամբյուղը դատարկ է։ Ավելացրու ապրանք ցուցակից։',
      total: 'Ընդամենը', payCod: 'Վճարել ստանալիս', payCard: 'Վճարել հիմա քարտով (IDBank)',
      demoNote: '🧪 Թեստային ռեժիմ. իրական գումար չի գանձվում, քարտի տվյալները չեն պահվում։',
      cardNote: 'Քարտով վճարումը կատարվում է IDBank-ի (idbank.am) անվտանգ էջում։ Այնտեղ կարող ես կցել նոր քարտ և հաջորդ անգամ ընտրել պահվածներից։',
      confirmOrder: 'Հաստատել պատվերը', clearCart: 'Դատարկել զամբյուղը', order: 'Պատվեր',
      payGo: 'Կցել քարտը և վճարել',
      locNote: 'Առաքման տարբերակները և արագությունը կարող են տարբերվել ըստ տեղանքի',
      hello: 'Բարև', myOrders: '📦 Իմ պատվերները', signOut: 'Դուրս գալ', yourAddresses: 'Քո հասցեները',
      noAddr: 'Պահված հասցե դեռ չկա։ Ավելացրու ներքևում։', addAddr: 'Ավելացնել հասցե', newAddr: 'Նոր հասցե', add: 'Ավելացնել',
      orCity: 'կամ գրիր քաղաք կամ թաղամաս', cityPh: 'Գրիր քաղաք կամ թաղամաս', cityAria: 'Քաղաք կամ թաղամաս', apply: 'Կիրառել',
      orAbroad: 'կամ առաքում Հայաստանից դուրս', country: 'Երկիր', done: 'Պատրաստ է',
      signIn: 'Մուտք', createAccount: 'Ստեղծել հաշիվ', yourName: 'Քո անունը', email: 'Էլ. փոստ', passwordPh: 'Գաղտնաբառ (առնվազն 6 նիշ)',
      // dynamic
      soldOut: 'Սպառվել է', leftQty: 'Մնացել է՝ {n} հատ', onlyLeft: 'Մնացել է ընդամենը {n} հատ',
      soldCount: '🛒 Վաճառվել է՝ {n} հատ', unlimitedStock: '📦 Անսահմանափակ', onSite: 'Կայքում է', hidden: 'Թաքնված է',
      seller: 'Վաճառող', sellerColon: 'Վաճառող՝', showAll: '✕ Ցույց տալ բոլորը', openProduct: 'Բացել ապրանքի էջը', details: 'Մանրամասներ',
      addBtn: 'Ավելացնել', decrease: 'Պակասեցնել', increase: 'Ավելացնել', addedToCart: 'Ավելացվեց զամբյուղ',
      sending: 'Ուղարկվում է…', goPay: 'Անցում դեպի վճարում…', needLogin: 'Գնելու համար մուտք գործիր', errGeneric: 'Սխալ',
      connIssue: 'Կապի խնդիր։ Փորձիր նորից։',
      orderNo: 'Պատվեր №{id}',
      payCreated: 'Պատվերը ստեղծված է։ Քարտը կցելու և վճարելու համար անցիր բանկի անվտանգ էջ։ Քարտի տվյալները մենք չենք տեսնում և չենք պահում։',
      payThanks: 'Շնորհակալություն։ Պատվերն ընդունված է, կզանգահարենք։ Վճարումը՝ ստանալիս։', payAmount: 'Վճարման գումար՝ {sum}',
      mustSignToBuy: 'Գնելու համար գրանցվիր կամ մուտք գործիր', signedInAdded: 'Մուտք կատարվեց · Ավելացվեց զամբյուղ',
      accCreated: 'Հաշիվը ստեղծվեց', signedIn: 'Մուտք կատարվեց', signedOutMsg: 'Դուրս եկար',
      badEmail: 'Մուտքագրիր ճիշտ էլ. փոստ։', shortPw: 'Գաղտնաբառը պետք է լինի առնվազն 6 նիշ։', saveFail: 'Չհաջողվեց պահել սերվերում',
      delAddr: 'Ջնջել հասցեն', loadFail: 'Չհաջողվեց բեռնել ապրանքները', cardAdded: 'Նոր քարտը ավելացվեց ✔',
      card: 'Քարտ', cardNum: 'Քարտի համար', validTo: 'Վավեր է մինչև', removeCard: 'Հեռացնել քարտը',
      newCard: 'Նոր քարտ', newCardHint: 'սեղմիր՝ քարտ ավելացնելու համար', enterAtPay: 'Մուտքագրել քարտը վճարելիս', noSave: 'առանց պահելու',
      bindAtBank: 'կցել idbank.am էջում', confirmRemove: 'Հեռացնե՞լ այս քարտը', cardRemoved: 'Քարտը հեռացվեց',
      payOkMsg: 'Վճարումը կատարվեց։ Շնորհակալություն, պատվեր №{o} ընդունված է։',
      payFailMsg: 'Վճարումը չկատարվեց, պատվերը չի հաստատվել։ Փորձիր նորից կամ ընտրիր «վճարել ստանալիս»։',
      bestOffer: '⭐ Լավագույն առաջարկ', addToCart: 'Ավելացնել զամբյուղ', slideN: 'Սլայդ {n}',
      // product page
      pTitle: 'Ապրանք – Tykozone', loading: 'Բեռնվում է…', allProducts: '← Բոլոր ապրանքները', ratingsCount: 'գնահատական',
      shop: 'խանութ', sellerAllProducts: 'Այս վաճառողի բոլոր ապրանքները', yourRating: 'Քո գնահատականը՝', starAria: '{n} աստղ',
      moreFrom: '{s}՝ այլ ապրանքներ',
      loginToBuy: 'Գնելու համար նախ <a href="/?login=1">մուտք գործիր կամ գրանցվիր</a>։', onlyLeftDot: 'Մնացել է ընդամենը {n} հատ։',
      addedOpen: 'Ավելացվեց զամբյուղ։ <a href="/?cart=1">Բացել զամբյուղը →</a>',
      loginToRate: 'Գնահատելու համար <a href="/?login=1">մուտք գործիր</a>։', thanks: 'Շնորհակալություն։',
      sessionEnded: 'Մուտքդ ավարտվել է, նորից մուտք գործիր։', notFound: 'Ապրանքը չգտնվեց:', loadProductFail: 'Չհաջողվեց բեռնել ապրանքը։ Թարմացրու էջը։',
      // account page
      accTitle: 'Իմ պատվերները – Tykozone', myPanel: '🛍 Իմ գնումների վահանակ',
      panelTitle: 'Իմ գնումները – Tykozone', myPurchases: 'Իմ գնումները', productQty: 'Ապրանքի քանակ', totalAmount: 'Ընդհանուր գումար',
      productCol: 'Ապրանք', qty: 'Քանակ', price: 'Գին', sumCol: 'Գումար', noPurchases: 'Դեռ գնում չկա',
      signInToSeePanel: 'Վահանակը տեսնելու համար մուտք գործիր', example: 'Օրինակ', shippingOther: 'Առաքում / այլ',
      noSales: 'Դեռ վաճառք չկա', soldQty: 'Վաճառված քանակ', byProduct: 'Ըստ ապրանքի', byOrder: 'Ըստ պատվերի',
      sellerOnlyPanel: 'Այս վահանակը հասանելի է միայն հաստատված վաճառողին', becomeSeller: 'Դառնալ վաճառող', loadFail: 'Չհաջողվեց բեռնել տվյալները',
      stNew: 'Ընդունված է', stProc: 'Պատրաստվում է', stShip: 'Ուղարկված է', stDeliv: 'Առաքված է',
      awaitingPay: '💳 Սպասում է վճարմանը', payCodTag: '💵 Վճարում ստանալիս', payTest: '🧪 Թեստային վճարում', payPaid: '💳 Վճարված է',
      payFailedTag: '💳 Վճարումը չկատարվեց', payWaitTag: '💳 Սպասում է վճարման', myOrdersH: '📦 Իմ պատվերները', refresh: 'Թարմացնել',
      delivered: '✅ Առաքվածները', demoOrders: '🧪 Սրանք օրինակելի պատվերներ են՝ ցույց տալու համար, թե ինչպես կերևա։ Իրական պատվերից հետո դրանք կվերանան։',
      example: 'օրինակ', orderedQty: '🛒 Պատվիրած քանակ՝ {n} հատ', inStock: '📦 Պահեստում մնացել է՝ {n} հատ', updatedAt: 'Թարմացվել է՝ {d}',
      noDelivered: 'Դեռ առաքված ապրանք չկա։', allDelivered: 'Բոլոր ապրանքներն արդեն առաքված են։', noOrders: 'Դեռ պատվեր չունես։',
      myAccount: 'Իմ հաշիվը', signInToSee: 'Մուտք գործիր, որ տեսնես պատվերներդ և որտեղ են դրանք հասել։', signUp: 'Գրանցվել',
      fullName: 'Անուն Ազգանուն', password: 'Գաղտնաբառ',
      // locations
      Armenia: 'Հայաստան', Yerevan: 'Երևան', districts: 'Վարչական շրջաններ',
      // ===== warehouse / courier =====
      wh_pageTitle: 'Պահեստ – Tykozone',
      wh_loginTitle: 'Պահեստ – մուտք',
      co_pageTitle: 'Առաքիչ – Tykozone',
      co_loginTitle: 'Առաքիչ – մուտք',
      wh_name: 'Պահեստ',
      co_name: 'Առաքիչ',
      wh_pw: 'Գաղտնաբառ',
      wh_login: 'Մուտք',
      wh_refresh: 'Թարմացնել',
      wh_out: 'Ելք',
      wh_err: 'Սխալ',
      wh_badCreds: 'Սխալ email կամ գաղտնաբառ',
      wh_tooMany: 'Չափից շատ փորձ․ սպասիր մեկ րոպե',
      wh_needLogin: 'Մուտք գործիր',
      wh_forbidden: 'Արգելված է',
      wh_notFound: 'Չգտնվեց',
      wh_packFirst: 'Նախ փաթեթավորիր',
      wh_notOnWay: 'Պատվերը դեռ ճանապարհին չէ',
      wh_qtyBad: 'Քանակը սխալ է (0–100000)',
      wh_loading: 'Բեռնվում է…',
      wh_updated: 'Թարմացվեց՝ {time}',
      wh_tab_todo: 'Հավաքելու',
      wh_tab_packed: 'Փաթեթավորված',
      wh_tab_way: 'Ճանապարհին',
      wh_tab_stock: 'Բոլոր ապրանքները',
      co_tab_del: 'Առաքված է',
      wh_search: 'Որոնել՝ №, անուն, ապրանք…',
      wh_scanPh: 'Սկանավորիր շտրիխ կոդը կամ գրիր կոդը՝ 0003…',
      wh_st_orders: 'Հավաքելու պատվեր',
      wh_st_units: 'Հավաքելու հատ',
      wh_st_wait: 'Սպասում է առաքման',
      wh_wayTitle: '📦 Ճանապարհին եղած ապրանքները',
      wh_wayTotal: 'Ընդամենը՝ {n} հատ · {k} տեսակ',
      wh_wayStats: 'Ընդամենը՝ <b>{a}</b> ապրանք · 📦 սպասում է առաքման՝ <b>{b}</b> հատ · 🚚 ճանապարհին՝ <b>{c}</b> հատ',
      wh_waitN: '📦 Սպասում է առաքման՝ {n} հատ',
      wh_onWayN: '🚚 Ճանապարհին՝ {n} հատ',
      wh_ordersLbl: 'Պատվերներ՝ ',
      wh_packedN: '📦 Փաթեթավորված՝ {n} հատ',
      wh_sentN: '🚚 Ուղարկված՝ {n} հատ',
      wh_sample: '🧪 Օրինակ',
      wh_SAMPLE: 'ՕՐԻՆԱԿ',
      wh_cod: '💵 Վճարում ստանալիս',
      wh_paid: '💳 Վճարված է',
      wh_shipped: '🚚 Ուղարկված է',
      wh_btnPacked: '✅ Փաթեթավորված է',
      wh_printSlip: '🖨 Տպել թերթիկ',
      wh_noProducts: 'Ապրանք չկա։',
      wh_codeNF: 'Այս կոդով ապրանք չի գտնվել',
      wh_lowHint: 'Այս ապրանքները վերջանում են՝ համալրիր և գրիր նոր քանակը։',
      wh_soldOut: 'Սպառված է',
      wh_low: 'Քիչ է',
      wh_allOk: '✅ Բոլոր ապրանքների մնացորդը բավարար է',
      wh_emptyTodo: '🎉 Հավաքելու պատվեր չկա',
      wh_emptyWay: '🚚 Ճանապարհին պատվեր չկա',
      wh_emptyPacked: 'Դեռ փաթեթավորված պատվեր չկա',
      wh_noWayItems: '🚚 Ճանապարհին ապրանք չկա',
      wh_tPacked: '✅ Նշվեց՝ փաթեթավորված է',
      wh_tReopened: 'Հետ բացվեց',
      wh_tShipped: '🚚 Նշվեց՝ ուղարկված է (ճանապարհին)',
      wh_tBack: 'Հետ բերվեց',
      wh_tQty: 'Գրիր քանակը (0 կամ ավելի)',
      wh_tSaved: '💾 Պահվեց',
      wh_lblTitle: '🏷 Շտրիխ կոդի պիտակներ',
      wh_lblQty: 'Հատ (յուրաքանչյուր ապրանքից)՝',
      wh_lblPrice: 'Գինը',
      wh_lblName: 'Անունը',
      wh_print: 'Տպել',
      wh_lblSize: 'Պիտակի չափ՝ 58×40 մմ (տպիչի թղթի չափը դիր նույնը)',
      co_scanLbl: '📷 Սքանավորիր ապրանքի կոդը',
      co_scanPh: 'Ապրանքի համարը՝ 3 կամ 0003…',
      co_hint: 'Հավաքիր ապրանքի համարը՝ կերևան պատվերները · Enter՝ նշել առաքված',
      co_delToday: 'Առաքված այսօր',
      co_delivered: '✅ Առաքված է',
      co_onWay: '🚚 Ճանապարհին',
      co_product: 'Ապրանք {n}',
      co_showAll: 'Ցույց տալ բոլորը',
      co_emptyFilt: 'Այս ապրանքով ճանապարհին պատվեր չկա',
      co_emptyWay: '🚚 Ճանապարհին պատվեր չկա<br><small>Երբ պահեստից ուղարկեն՝ կհայտնվի այստեղ</small>',
      co_emptyDel: '✅ Առաքված պատվերներ չկան',
      co_tDelivered: '✅ №{id} առաքված է',
      co_tBack: 'Հետ բերվեց ճանապարհին',
      co_tEnter: 'Գրիր կամ սքան արա ապրանքի համարը',
      co_tNF: '№{id} չգտնվեց',
      co_tAlready: '№{id} արդեն առաքված է',
      co_tNotYet: '№{id} դեռ ճանապարհին չէ',
      co_tNoFor: 'Ապրանք {n}՝ ճանապարհին պատվեր չկա',
      co_tMulti: 'Մի քանի պատվեր կա այս ապրանքով՝ սեղմիր «Առաքված է» ճիշտ պատվերի վրա',
    },

    ru: {
      stockLeft: 'Остаток: {n} шт.', stockUnlimited: 'Остаток: ∞', stockLeftShort: 'Остаток: {n}',
      title: 'Tykozone – ортопедические товары',
      search: 'Поиск…', searchAria: 'Поиск товара',
      chooseLoc: 'Выберите ваше местоположение', signInShort: 'Войти', accAria: 'Вход / аккаунт', currency: 'Валюта',
      openCart: 'Открыть корзину', heroAria: 'Главные баннеры', prev: 'Назад', next: 'Вперёд',
      heroTitle: 'Ортопедические товары для комфортного движения без боли',
      heroText: 'Поддержки для спины, коленей и стоп, ортопедические подушки и опоры. Доставка: ',
      viewProducts: 'Смотреть товары', categories: 'Категории', all: 'Все',
      nothingFound: 'Ничего не найдено. Попробуйте другое слово или выберите «Все».',
      footMed: 'Перед выбором проконсультируйтесь с врачом.', footSeller: 'Страница продавца · продавать на Tykozone',
      cart: 'Корзина', close: 'Закрыть', cartEmpty: 'Корзина пуста. Добавьте товар из списка.',
      total: 'Итого', payCod: 'Оплата при получении', payCard: 'Оплатить сейчас картой (IDBank)',
      demoNote: '🧪 Тестовый режим: реальные деньги не списываются, данные карты не сохраняются.',
      cardNote: 'Оплата картой проходит на защищённой странице IDBank (idbank.am). Там можно привязать новую карту, а в следующий раз выбрать сохранённую.',
      confirmOrder: 'Подтвердить заказ', clearCart: 'Очистить корзину', order: 'Заказ',
      payGo: 'Привязать карту и оплатить',
      locNote: 'Варианты и скорость доставки могут отличаться в зависимости от местоположения',
      hello: 'Здравствуйте', myOrders: '📦 Мои заказы', signOut: 'Выйти', yourAddresses: 'Ваши адреса',
      noAddr: 'Сохранённых адресов пока нет. Добавьте ниже.', addAddr: 'Добавить адрес', newAddr: 'Новый адрес', add: 'Добавить',
      orCity: 'или введите город или район', cityPh: 'Введите город или район', cityAria: 'Город или район', apply: 'Применить',
      orAbroad: 'или доставка за пределы Армении', country: 'Страна', done: 'Готово',
      signIn: 'Войти', createAccount: 'Создать аккаунт', yourName: 'Ваше имя', email: 'Эл. почта', passwordPh: 'Пароль (не менее 6 символов)',
      soldOut: 'Нет в наличии', leftQty: 'Осталось: {n} шт.', onlyLeft: 'Осталось всего {n} шт.',
      soldCount: '🛒 Продано: {n} шт.', unlimitedStock: '📦 Безлимит', onSite: 'На сайте', hidden: 'Скрыто',
      seller: 'Продавец', sellerColon: 'Продавец:', showAll: '✕ Показать все', openProduct: 'Открыть страницу товара', details: 'Подробнее',
      addBtn: 'Добавить', decrease: 'Уменьшить', increase: 'Увеличить', addedToCart: 'Добавлено в корзину',
      sending: 'Отправляется…', goPay: 'Переход к оплате…', needLogin: 'Для покупки войдите в аккаунт', errGeneric: 'Ошибка',
      connIssue: 'Проблема со связью. Попробуйте снова.',
      orderNo: 'Заказ №{id}',
      payCreated: 'Заказ создан. Чтобы привязать карту и оплатить, перейдите на защищённую страницу банка. Мы не видим и не храним данные вашей карты.',
      payThanks: 'Спасибо! Заказ принят, мы вам позвоним. Оплата при получении.', payAmount: 'Сумма к оплате: {sum}',
      mustSignToBuy: 'Для покупки зарегистрируйтесь или войдите', signedInAdded: 'Вход выполнен · Добавлено в корзину',
      accCreated: 'Аккаунт создан', signedIn: 'Вход выполнен', signedOutMsg: 'Вы вышли',
      badEmail: 'Введите корректный адрес эл. почты.', shortPw: 'Пароль должен содержать не менее 6 символов.', saveFail: 'Не удалось сохранить на сервере',
      delAddr: 'Удалить адрес', loadFail: 'Не удалось загрузить товары', cardAdded: 'Новая карта добавлена ✔',
      card: 'Карта', cardNum: 'Номер карты', validTo: 'Действует до', removeCard: 'Удалить карту',
      newCard: 'Новая карта', newCardHint: 'нажмите, чтобы добавить карту', enterAtPay: 'Ввести карту при оплате', noSave: 'без сохранения',
      bindAtBank: 'привязать на странице idbank.am', confirmRemove: 'Удалить эту карту?', cardRemoved: 'Карта удалена',
      payOkMsg: 'Оплата прошла успешно. Спасибо, заказ №{o} принят.',
      payFailMsg: 'Оплата не прошла, заказ не подтверждён. Попробуйте снова или выберите «оплата при получении».',
      bestOffer: '⭐ Лучшее предложение', addToCart: 'Добавить в корзину', slideN: 'Слайд {n}',
      pTitle: 'Товар – Tykozone', loading: 'Загрузка…', allProducts: '← Все товары', ratingsCount: 'оценок',
      shop: 'магазин', sellerAllProducts: 'Все товары этого продавца', yourRating: 'Ваша оценка:', starAria: '{n} звёзд',
      moreFrom: '{s}: другие товары',
      loginToBuy: 'Для покупки сначала <a href="/?login=1">войдите или зарегистрируйтесь</a>.', onlyLeftDot: 'Осталось всего {n} шт.',
      addedOpen: 'Добавлено в корзину. <a href="/?cart=1">Открыть корзину →</a>',
      loginToRate: 'Чтобы оценить, <a href="/?login=1">войдите</a>.', thanks: 'Спасибо!',
      sessionEnded: 'Сессия истекла, войдите снова.', notFound: 'Товар не найден.', loadProductFail: 'Не удалось загрузить товар. Обновите страницу.',
      accTitle: 'Мои заказы – Tykozone', myPanel: '🛍 Моя панель покупок',
      panelTitle: 'Мои покупки – Tykozone', myPurchases: 'Мои покупки', productQty: 'Количество товаров', totalAmount: 'Общая сумма',
      productCol: 'Товар', qty: 'Количество', price: 'Цена', sumCol: 'Сумма', noPurchases: 'Покупок пока нет',
      signInToSeePanel: 'Войдите, чтобы увидеть панель', example: 'Пример', shippingOther: 'Доставка / другое',
      noSales: 'Продаж пока нет', soldQty: 'Продано', byProduct: 'По товарам', byOrder: 'По заказам',
      sellerOnlyPanel: 'Эта панель доступна только одобренным продавцам', becomeSeller: 'Стать продавцом', loadFail: 'Не удалось загрузить данные',
      stNew: 'Принят', stProc: 'Готовится', stShip: 'Отправлен', stDeliv: 'Доставлен',
      awaitingPay: '💳 Ожидает оплаты', payCodTag: '💵 Оплата при получении', payTest: '🧪 Тестовая оплата', payPaid: '💳 Оплачено',
      payFailedTag: '💳 Оплата не прошла', payWaitTag: '💳 Ожидает оплаты', myOrdersH: '📦 Мои заказы', refresh: 'Обновить',
      delivered: '✅ Доставленные', demoOrders: '🧪 Это примеры заказов, чтобы показать, как всё будет выглядеть. После реального заказа они исчезнут.',
      example: 'пример', orderedQty: '🛒 Заказанное количество: {n} шт.', inStock: '📦 На складе осталось: {n} шт.', updatedAt: 'Обновлено: {d}',
      noDelivered: 'Доставленных товаров пока нет.', allDelivered: 'Все товары уже доставлены.', noOrders: 'У вас пока нет заказов.',
      myAccount: 'Мой аккаунт', signInToSee: 'Войдите, чтобы увидеть свои заказы и где они находятся.', signUp: 'Регистрация',
      fullName: 'Имя Фамилия', password: 'Пароль',
      Armenia: 'Армения', Yerevan: 'Ереван', districts: 'Административные районы',
      // ===== warehouse / courier =====
      wh_pageTitle: 'Склад – Tykozone',
      wh_loginTitle: 'Склад – вход',
      co_pageTitle: 'Курьер – Tykozone',
      co_loginTitle: 'Курьер – вход',
      wh_name: 'Склад',
      co_name: 'Курьер',
      wh_pw: 'Пароль',
      wh_login: 'Войти',
      wh_refresh: 'Обновить',
      wh_out: 'Выход',
      wh_err: 'Ошибка',
      wh_badCreds: 'Неверный email или пароль',
      wh_tooMany: 'Слишком много попыток. Подождите минуту',
      wh_needLogin: 'Войдите в систему',
      wh_forbidden: 'Запрещено',
      wh_notFound: 'Не найдено',
      wh_packFirst: 'Сначала упакуйте заказ',
      wh_notOnWay: 'Заказ ещё не в пути',
      wh_qtyBad: 'Неверное количество (0–100000)',
      wh_loading: 'Загрузка…',
      wh_updated: 'Обновлено: {time}',
      wh_tab_todo: 'К сборке',
      wh_tab_packed: 'Упаковано',
      wh_tab_way: 'В пути',
      wh_tab_stock: 'Все товары',
      co_tab_del: 'Доставлено',
      wh_search: 'Поиск: №, имя, товар…',
      wh_scanPh: 'Отсканируйте штрихкод или введите код: 0003…',
      wh_st_orders: 'Заказов к сборке',
      wh_st_units: 'Штук к сборке',
      wh_st_wait: 'Ожидает отправки',
      wh_wayTitle: '📦 Товары в пути',
      wh_wayTotal: 'Всего: {n} шт. · {k} видов',
      wh_wayStats: 'Всего: <b>{a}</b> товаров · 📦 ожидает отправки: <b>{b}</b> шт. · 🚚 в пути: <b>{c}</b> шт.',
      wh_waitN: '📦 Ожидает отправки: {n} шт.',
      wh_onWayN: '🚚 В пути: {n} шт.',
      wh_ordersLbl: 'Заказы: ',
      wh_packedN: '📦 Упаковано: {n} шт.',
      wh_sentN: '🚚 Отправлено: {n} шт.',
      wh_sample: '🧪 Пример',
      wh_SAMPLE: 'ОБРАЗЕЦ',
      wh_cod: '💵 Оплата при получении',
      wh_paid: '💳 Оплачено',
      wh_shipped: '🚚 Отправлено',
      wh_btnPacked: '✅ Упаковано',
      wh_printSlip: '🖨 Печать листа',
      wh_noProducts: 'Товаров нет.',
      wh_codeNF: 'Товар с таким кодом не найден',
      wh_lowHint: 'Эти товары заканчиваются: пополните и введите новое количество.',
      wh_soldOut: 'Нет в наличии',
      wh_low: 'Мало',
      wh_allOk: '✅ Остатков всех товаров достаточно',
      wh_emptyTodo: '🎉 Нет заказов к сборке',
      wh_emptyWay: '🚚 Нет заказов в пути',
      wh_emptyPacked: 'Упакованных заказов пока нет',
      wh_noWayItems: '🚚 Нет товаров в пути',
      wh_tPacked: '✅ Отмечено: упаковано',
      wh_tReopened: 'Возвращено',
      wh_tShipped: '🚚 Отмечено: отправлено (в пути)',
      wh_tBack: 'Возвращено назад',
      wh_tQty: 'Введите количество (0 или больше)',
      wh_tSaved: '💾 Сохранено',
      wh_lblTitle: '🏷 Этикетки со штрихкодом',
      wh_lblQty: 'Штук (каждого товара):',
      wh_lblPrice: 'Цена',
      wh_lblName: 'Название',
      wh_print: 'Печать',
      wh_lblSize: 'Размер этикетки: 58×40 мм (укажите такой же размер бумаги в принтере)',
      co_scanLbl: '📷 Отсканируйте код товара',
      co_scanPh: 'Номер товара: 3 или 0003…',
      co_hint: 'Введите номер товара, и появятся заказы · Enter: отметить доставленным',
      co_delToday: 'Доставлено сегодня',
      co_delivered: '✅ Доставлено',
      co_onWay: '🚚 В пути',
      co_product: 'Товар {n}',
      co_showAll: 'Показать все',
      co_emptyFilt: 'Нет заказов в пути с этим товаром',
      co_emptyWay: '🚚 Нет заказов в пути<br><small>Когда склад отправит, они появятся здесь</small>',
      co_emptyDel: '✅ Доставленных заказов нет',
      co_tDelivered: '✅ №{id} доставлен',
      co_tBack: 'Возвращено в путь',
      co_tEnter: 'Введите или отсканируйте номер товара',
      co_tNF: '№{id} не найден',
      co_tAlready: '№{id} уже доставлен',
      co_tNotYet: '№{id} ещё не в пути',
      co_tNoFor: 'Товар {n}: нет заказов в пути',
      co_tMulti: 'Несколько заказов с этим товаром: нажмите «Доставлено» на нужном заказе',
    },

    en: {
      stockLeft: 'In stock: {n}', stockUnlimited: 'In stock: ∞', stockLeftShort: 'In stock: {n}',
      title: 'Tykozone – orthopedic supplies',
      search: 'Search…', searchAria: 'Search products',
      chooseLoc: 'Choose your location', signInShort: 'Sign in', accAria: 'Sign in / account', currency: 'Currency',
      openCart: 'Open cart', heroAria: 'Main banners', prev: 'Previous', next: 'Next',
      heroTitle: 'Orthopedic supplies for comfortable, pain-free movement',
      heroText: 'Support for your back, knees and feet, orthopedic pillows and walking aids. Delivery to: ',
      viewProducts: 'View products', categories: 'Categories', all: 'All',
      nothingFound: 'Nothing found. Try another word or choose “All”.',
      footMed: 'Please consult a doctor before choosing.', footSeller: 'Seller page · sell on Tykozone',
      cart: 'Cart', close: 'Close', cartEmpty: 'Your cart is empty. Add a product from the list.',
      total: 'Total', payCod: 'Pay on delivery', payCard: 'Pay now by card (IDBank)',
      demoNote: '🧪 Test mode: no real money is charged and card details are not stored.',
      cardNote: 'Card payment is made on IDBank’s secure page (idbank.am). There you can link a new card and pick a saved one next time.',
      confirmOrder: 'Place order', clearCart: 'Clear cart', order: 'Order',
      payGo: 'Link card and pay',
      locNote: 'Delivery options and delivery speeds may vary for different locations',
      hello: 'Hello', myOrders: '📦 My orders', signOut: 'Sign out', yourAddresses: 'Your addresses',
      noAddr: 'No saved addresses yet. Add one below.', addAddr: 'Add an address', newAddr: 'New address', add: 'Add',
      orCity: 'or enter a city or district', cityPh: 'Type a city or district', cityAria: 'City or district', apply: 'Apply',
      orAbroad: 'or ship outside Armenia', country: 'Country', done: 'Done',
      signIn: 'Sign in', createAccount: 'Create account', yourName: 'Your name', email: 'Email', passwordPh: 'Password (min. 6 characters)',
      soldOut: 'Sold out', leftQty: 'Left: {n}', onlyLeft: 'Only {n} left',
      soldCount: '🛒 Sold: {n}', unlimitedStock: '📦 Unlimited', onSite: 'On site', hidden: 'Hidden',
      seller: 'Seller', sellerColon: 'Seller:', showAll: '✕ Show all', openProduct: 'Open product page', details: 'Details',
      addBtn: 'Add', decrease: 'Decrease', increase: 'Increase', addedToCart: 'Added to cart',
      sending: 'Sending…', goPay: 'Redirecting to payment…', needLogin: 'Please sign in to buy', errGeneric: 'Error',
      connIssue: 'Connection problem. Please try again.',
      orderNo: 'Order #{id}',
      payCreated: 'Your order is created. To link a card and pay, continue to the bank’s secure page. We never see or store your card details.',
      payThanks: 'Thank you! Your order is received and we will call you. Payment on delivery.', payAmount: 'Amount to pay: {sum}',
      mustSignToBuy: 'Please sign up or sign in to buy', signedInAdded: 'Signed in · Added to cart',
      accCreated: 'Account created', signedIn: 'Signed in', signedOutMsg: 'Signed out',
      badEmail: 'Enter a valid email address.', shortPw: 'Password must be at least 6 characters.', saveFail: 'Could not save to the server',
      delAddr: 'Delete address', loadFail: 'Could not load products', cardAdded: 'New card added ✔',
      card: 'Card', cardNum: 'Card number', validTo: 'Valid thru', removeCard: 'Remove card',
      newCard: 'New card', newCardHint: 'click to add a card', enterAtPay: 'Enter card at payment', noSave: 'without saving',
      bindAtBank: 'link on idbank.am', confirmRemove: 'Remove this card?', cardRemoved: 'Card removed',
      payOkMsg: 'Payment successful. Thank you, order #{o} is received.',
      payFailMsg: 'Payment failed and the order is not confirmed. Try again or choose “pay on delivery”.',
      bestOffer: '⭐ Best offer', addToCart: 'Add to cart', slideN: 'Slide {n}',
      pTitle: 'Product – Tykozone', loading: 'Loading…', allProducts: '← All products', ratingsCount: 'ratings',
      shop: 'shop', sellerAllProducts: 'All products from this seller', yourRating: 'Your rating:', starAria: '{n} stars',
      moreFrom: 'More from {s}',
      loginToBuy: 'To buy, first <a href="/?login=1">sign in or sign up</a>.', onlyLeftDot: 'Only {n} left.',
      addedOpen: 'Added to cart. <a href="/?cart=1">Open cart →</a>',
      loginToRate: 'To rate, please <a href="/?login=1">sign in</a>.', thanks: 'Thank you!',
      sessionEnded: 'Your session has expired. Please sign in again.', notFound: 'Product not found.', loadProductFail: 'Could not load the product. Refresh the page.',
      accTitle: 'My orders – Tykozone', myPanel: '🛍 My shopping panel',
      panelTitle: 'My purchases – Tykozone', myPurchases: 'My purchases', productQty: 'Product quantity', totalAmount: 'Total amount',
      productCol: 'Product', qty: 'Qty', price: 'Price', sumCol: 'Amount', noPurchases: 'No purchases yet',
      signInToSeePanel: 'Sign in to view the dashboard', example: 'Example', shippingOther: 'Shipping / other',
      noSales: 'No sales yet', soldQty: 'Qty sold', byProduct: 'By product', byOrder: 'By order',
      sellerOnlyPanel: 'This dashboard is available to approved sellers only', becomeSeller: 'Become a seller', loadFail: 'Could not load data',
      stNew: 'Received', stProc: 'Preparing', stShip: 'Shipped', stDeliv: 'Delivered',
      awaitingPay: '💳 Awaiting payment', payCodTag: '💵 Pay on delivery', payTest: '🧪 Test payment', payPaid: '💳 Paid',
      payFailedTag: '💳 Payment failed', payWaitTag: '💳 Awaiting payment', myOrdersH: '📦 My orders', refresh: 'Refresh',
      delivered: '✅ Delivered', demoOrders: '🧪 These are sample orders showing how things will look. They disappear after your first real order.',
      example: 'sample', orderedQty: '🛒 Quantity ordered: {n}', inStock: '📦 Left in stock: {n}', updatedAt: 'Updated: {d}',
      noDelivered: 'No delivered items yet.', allDelivered: 'All items have already been delivered.', noOrders: 'You have no orders yet.',
      myAccount: 'My account', signInToSee: 'Sign in to see your orders and where they are.', signUp: 'Sign up',
      fullName: 'Full name', password: 'Password',
      Armenia: 'Armenia', Yerevan: 'Yerevan', districts: 'Administrative districts',
      // ===== warehouse / courier =====
      wh_pageTitle: 'Warehouse – Tykozone',
      wh_loginTitle: 'Warehouse – sign in',
      co_pageTitle: 'Courier – Tykozone',
      co_loginTitle: 'Courier – sign in',
      wh_name: 'Warehouse',
      co_name: 'Courier',
      wh_pw: 'Password',
      wh_login: 'Sign in',
      wh_refresh: 'Refresh',
      wh_out: 'Sign out',
      wh_err: 'Error',
      wh_badCreds: 'Invalid email or password',
      wh_tooMany: 'Too many attempts. Wait a minute',
      wh_needLogin: 'Please sign in',
      wh_forbidden: 'Forbidden',
      wh_notFound: 'Not found',
      wh_packFirst: 'Pack the order first',
      wh_notOnWay: 'The order is not on its way yet',
      wh_qtyBad: 'Invalid quantity (0–100000)',
      wh_loading: 'Loading…',
      wh_updated: 'Updated: {time}',
      wh_tab_todo: 'To pick',
      wh_tab_packed: 'Packed',
      wh_tab_way: 'In transit',
      wh_tab_stock: 'All products',
      co_tab_del: 'Delivered',
      wh_search: 'Search: №, name, product…',
      wh_scanPh: 'Scan the barcode or type the code: 0003…',
      wh_st_orders: 'Orders to pick',
      wh_st_units: 'Units to pick',
      wh_st_wait: 'Awaiting dispatch',
      wh_wayTitle: '📦 Items in transit',
      wh_wayTotal: 'Total: {n} pcs · {k} types',
      wh_wayStats: 'Total: <b>{a}</b> products · 📦 awaiting dispatch: <b>{b}</b> pcs · 🚚 in transit: <b>{c}</b> pcs',
      wh_waitN: '📦 Awaiting dispatch: {n} pcs',
      wh_onWayN: '🚚 In transit: {n} pcs',
      wh_ordersLbl: 'Orders: ',
      wh_packedN: '📦 Packed: {n} pcs',
      wh_sentN: '🚚 Shipped: {n} pcs',
      wh_sample: '🧪 Sample',
      wh_SAMPLE: 'SAMPLE',
      wh_cod: '💵 Pay on delivery',
      wh_paid: '💳 Paid',
      wh_shipped: '🚚 Shipped',
      wh_btnPacked: '✅ Packed',
      wh_printSlip: '🖨 Print slip',
      wh_noProducts: 'No products.',
      wh_codeNF: 'No product found with this code',
      wh_lowHint: 'These products are running out: restock and enter the new quantity.',
      wh_soldOut: 'Sold out',
      wh_low: 'Low',
      wh_allOk: '✅ Stock of all products is sufficient',
      wh_emptyTodo: '🎉 No orders to pick',
      wh_emptyWay: '🚚 No orders in transit',
      wh_emptyPacked: 'No packed orders yet',
      wh_noWayItems: '🚚 No items in transit',
      wh_tPacked: '✅ Marked as packed',
      wh_tReopened: 'Reopened',
      wh_tShipped: '🚚 Marked as shipped (in transit)',
      wh_tBack: 'Reverted',
      wh_tQty: 'Enter the quantity (0 or more)',
      wh_tSaved: '💾 Saved',
      wh_lblTitle: '🏷 Barcode labels',
      wh_lblQty: 'Copies (per product):',
      wh_lblPrice: 'Price',
      wh_lblName: 'Name',
      wh_print: 'Print',
      wh_lblSize: 'Label size: 58×40 mm (set the same paper size in the printer)',
      co_scanLbl: '📷 Scan the product code',
      co_scanPh: 'Product number: 3 or 0003…',
      co_hint: 'Type the product number to see its orders · Enter: mark as delivered',
      co_delToday: 'Delivered today',
      co_delivered: '✅ Delivered',
      co_onWay: '🚚 On its way',
      co_product: 'Product {n}',
      co_showAll: 'Show all',
      co_emptyFilt: 'No orders in transit with this product',
      co_emptyWay: '🚚 No orders in transit<br><small>Orders will appear here once the warehouse ships them</small>',
      co_emptyDel: '✅ No delivered orders',
      co_tDelivered: '✅ №{id} delivered',
      co_tBack: 'Moved back to in transit',
      co_tEnter: 'Type or scan the product number',
      co_tNF: '№{id} not found',
      co_tAlready: '№{id} is already delivered',
      co_tNotYet: '№{id} is not on its way yet',
      co_tNoFor: 'Product {n}: no orders in transit',
      co_tMulti: 'Several orders contain this product: press “Delivered” on the right order',
    },
  };

  // Ապրանքների կատեգորիաներ և լռելյայն ապրանքների անուններ (հայերեն բանալիով)
  const CAT = {
    'Մեջք': { ru: 'Спина', en: 'Back' },
    'Ծունկ և կոճ': { ru: 'Колено и голеностоп', en: 'Knee & ankle' },
    'Ոտքեր': { ru: 'Стопы', en: 'Feet' },
    'Քուն և նստարան': { ru: 'Сон и сидение', en: 'Sleep & seating' },
    'Հենակներ': { ru: 'Опоры', en: 'Walking aids' },
  };
  const NAME = {
    'Գոտկատեղի կորսետ': { ru: 'Поясничный корсет', en: 'Lumbar corset' },
    'Կեցվածքի ուղղիչ': { ru: 'Корректор осанки', en: 'Posture corrector' },
    'Ծնկի օրթոպեդիկ կապան': { ru: 'Ортопедический наколенник', en: 'Orthopedic knee brace' },
    'Կոճի ֆիքսատոր': { ru: 'Фиксатор голеностопа', en: 'Ankle support' },
    'Օրթոպեդիկ ներդիրներ': { ru: 'Ортопедические стельки', en: 'Orthopedic insoles' },
    'Օրթոպեդիկ բարձ (հիշողությամբ)': { ru: 'Ортопедическая подушка (с памятью)', en: 'Orthopedic memory-foam pillow' },
    'Նստարանի օրթոպեդիկ բարձիկ': { ru: 'Ортопедическая подушка для сидения', en: 'Orthopedic seat cushion' },
    'Ալյումինե ձեռնափայտ': { ru: 'Алюминиевая трость', en: 'Aluminium walking cane' },
  };
  const LOC = {
    'Հայաստան': { ru: 'Армения', en: 'Armenia' }, 'Երևան': { ru: 'Ереван', en: 'Yerevan' },
    'Աջափնյակ': { ru: 'Аджапняк', en: 'Ajapnyak' }, 'Ավան': { ru: 'Аван', en: 'Avan' }, 'Արաբկիր': { ru: 'Арабкир', en: 'Arabkir' },
    'Դավթաշեն': { ru: 'Давташен', en: 'Davtashen' }, 'Էրեբունի': { ru: 'Эребуни', en: 'Erebuni' }, 'Կենտրոն': { ru: 'Кентрон', en: 'Kentron' },
    'Մալաթիա-Սեբաստիա': { ru: 'Малатия-Себастия', en: 'Malatia-Sebastia' }, 'Նոր Նորք': { ru: 'Нор Норк', en: 'Nor Nork' },
    'Նորք-Մարաշ': { ru: 'Норк-Мараш', en: 'Nork-Marash' }, 'Նուբարաշեն': { ru: 'Нубарашен', en: 'Nubarashen' },
    'Շենգավիթ': { ru: 'Шенгавит', en: 'Shengavit' }, 'Քանաքեռ-Զեյթուն': { ru: 'Канакер-Зейтун', en: 'Kanaker-Zeytun' },
  };
  const COUNTRY = {
    'Armenia': { hy: 'Հայաստան', ru: 'Армения' }, 'Georgia': { hy: 'Վրաստան', ru: 'Грузия' }, 'Russia': { hy: 'Ռուսաստան', ru: 'Россия' },
    'France': { hy: 'Ֆրանսիա', ru: 'Франция' }, 'Germany': { hy: 'Գերմանիա', ru: 'Германия' },
    'United States': { hy: 'ԱՄՆ', ru: 'США' }, 'Canada': { hy: 'Կանադա', ru: 'Канада' }, 'Iran': { hy: 'Իրան', ru: 'Иран' },
    'Other country': { hy: 'Այլ երկիր', ru: 'Другая страна' },
  };

  let lang = 'hy';
  try { const s = localStorage.getItem(KEY); if (D[s]) lang = s; } catch (e) {}

  function t(key, vars) {
    let s = (D[lang] && D[lang][key]) || D.en[key] || D.hy[key] || key;
    if (vars) for (const k in vars) s = s.split('{' + k + '}').join(vars[k]);
    return s;
  }
  const pick = (map, hy) => (lang === 'hy' ? hy : (map[hy] && map[hy][lang]) || hy);
  const tCat = (c) => (c === '__all' ? t('all') : pick(CAT, c));
  // Ապրանքի անունը ընթացիկ լեզվով՝ նախ p.nameRu / p.nameEn (խմբագրվող), հետո լռելյայն բառարան, հետո հայերենը
  const tName = (p) => (lang === 'hy' ? p.name : (lang === 'ru' ? p.nameRu : p.nameEn) || (NAME[p.name] && NAME[p.name][lang]) || p.name);
  // Ապրանքների կատեգորիաները՝ վաճառողի գրած ռուսերեն/անգլերեն անուններով (categoryRu / categoryEn)
  function learnCats(list) {
    (list || []).forEach((p) => {
      if (!p || !p.category) return;
      const e = CAT[p.category] || (CAT[p.category] = {});
      if (p.categoryRu) e.ru = p.categoryRu;
      if (p.categoryEn) e.en = p.categoryEn;
    });
  }
  // Ապրանքի նկարագրությունը ընթացիկ լեզվով (descriptionRu / descriptionEn, հակառակ դեպքում՝ հայերենը)
  const tDesc = (p) => (lang === 'hy' ? p.description : (lang === 'ru' ? p.descriptionRu : p.descriptionEn) || p.description) || '';
  const tLoc = (n) => pick(LOC, n);
  const tLocIn = (n, g) => (g === 'hy' ? n : (LOC[n] && LOC[n][g]) || n);   // կոնկրետ լեզվով (որոնման համար)
  const tCountry = (c) => (lang === 'hy' || lang === 'ru' ? (COUNTRY[c] && COUNTRY[c][lang]) || c : c);

  // ===== Հայերեն տեքստի (հաճախորդի անուն, հասցե) տառադարձություն՝ ռուսերեն (кириллица) և անգլերեն (latin) =====
  const TR_LAT = { 'ա':'a','բ':'b','գ':'g','դ':'d','ե':'e','զ':'z','է':'e','ը':'y','թ':'t','ժ':'zh','ի':'i','լ':'l','խ':'kh','ծ':'ts','կ':'k','հ':'h','ձ':'dz','ղ':'gh','ճ':'ch','մ':'m','յ':'y','ն':'n','շ':'sh','ո':'o','չ':'ch','պ':'p','ջ':'j','ռ':'r','ս':'s','վ':'v','տ':'t','ր':'r','ց':'ts','փ':'p','ք':'k','օ':'o','ֆ':'f' };
  const TR_CYR = { 'ա':'а','բ':'б','գ':'г','դ':'д','ե':'е','զ':'з','է':'э','ը':'ы','թ':'т','ժ':'ж','ի':'и','լ':'л','խ':'х','ծ':'ц','կ':'к','հ':'х','ձ':'дз','ղ':'г','ճ':'ч','մ':'м','յ':'й','ն':'н','շ':'ш','ո':'о','չ':'ч','պ':'п','ջ':'дж','ռ':'р','ս':'с','վ':'в','տ':'т','ր':'р','ց':'ц','փ':'п','ք':'к','օ':'о','ֆ':'ф' };
  // Հասցեների հաճախ հանդիպող կրճատումներ
  const ADDR = {
    'բն.': { ru: 'кв.', en: 'apt.' }, 'փ.': { ru: 'ул.', en: 'St.' }, 'պող.': { ru: 'просп.', en: 'Ave.' },
    'շ.': { ru: 'д.', en: 'bldg.' }, 'թաղ.': { ru: 'р-н', en: 'district' }, 'շենք': { ru: 'здание', en: 'building' },
    'փողոց': { ru: 'улица', en: 'Street' }, 'պողոտա': { ru: 'проспект', en: 'Avenue' }, 'թաղամաս': { ru: 'район', en: 'district' },
    'բնակարան': { ru: 'кв.', en: 'apt.' }, 'մուտք': { ru: 'подъезд', en: 'entrance' }, 'հարկ': { ru: 'этаж', en: 'floor' },
  };
  function translitWord(w, g) {
    const lower = w.toLowerCase();
    if (ADDR[lower]) return ADDR[lower][g];
    if (LOC[w] && LOC[w][g]) return LOC[w][g];
    const map = g === 'ru' ? TR_CYR : TR_LAT;
    let out = '';
    for (let i = 0; i < w.length; i++) {
      const ch = w[i], lc = ch.toLowerCase(), up = ch !== lc;
      let r;
      if (lc === 'ո' && w[i + 1] && w[i + 1].toLowerCase() === 'ւ') { r = g === 'ru' ? 'у' : 'u'; i++; }                       // ու
      else if (lc === 'ե' && w[i + 1] && w[i + 1].toLowerCase() === 'ւ') { r = g === 'ru' ? 'ев' : 'ev'; i++; }              // եւ
      else if (lc === 'և') r = g === 'ru' ? 'ев' : 'ev';
      else if (lc === 'յ' && i > 0 && w[i + 1] && w[i + 1].toLowerCase() === 'ա') { r = g === 'ru' ? 'я' : 'ya'; i++; }               // յա → я
      else if (lc === 'յ' && i > 0 && w[i + 1] && w[i + 1].toLowerCase() === 'ո' && w[i + 2] && w[i + 2].toLowerCase() === 'ւ') { r = g === 'ru' ? 'ю' : 'yu'; i += 2; }   // յու → ю
      else if (lc === 'ո' && i === 0) r = g === 'ru' ? 'во' : 'vo';                                                             // բառասկզբի ո
      else if (lc === 'ե' && i === 0) r = g === 'ru' ? 'е' : 'ye';                                                              // բառասկզբի ե
      else r = map[lc];
      if (r === undefined) { out += ch; continue; }
      out += up ? r.charAt(0).toUpperCase() + r.slice(1) : r;
    }
    return out;
  }
  // Հայերեն տառերով տեքստը՝ ընթացիկ լեզվով (հայերենի դեպքում՝ անփոփոխ)
  function tText(s) {
    s = s == null ? '' : String(s);
    if (lang === 'hy' || !/[\u0531-\u0587]/.test(s)) return s;
    return s.replace(/[\u0531-\u0587]+\.?/g, (w) => translitWord(w, lang));
  }
  // Պատվերի կարգավիճակի գրառումները (դեմո և համակարգային)՝ երեք լեզվով. ազատ տեքստը մնում է ինչպես գրված է
  const NOTES = {
    'Պատրաստվում է ուղարկման': { ru: 'Готовится к отправке', en: 'Being prepared for dispatch' },
    'Ճանապարհին է, առաքիչը կզանգի ժամանումից առաջ': { ru: 'В пути, курьер позвонит перед прибытием', en: 'On its way, the courier will call before arrival' },
    'Ճանապարհին է, առաքիչը կզանգի ժամանակից առաջ': { ru: 'В пути, курьер позвонит перед прибытием', en: 'On its way, the courier will call before arrival' },
    'Ճանապարհին է': { ru: 'В пути', en: 'On its way' },
    'Առաքվել է': { ru: 'Доставлено', en: 'Delivered' },
    'Ուղարկված է': { ru: 'Отправлено', en: 'Shipped' },
    'Առաքված է': { ru: 'Доставлено', en: 'Delivered' },
    'Պատրաստվում է': { ru: 'Готовится', en: 'Being prepared' },
    'Նոր պատվեր': { ru: 'Новый заказ', en: 'New order' },
  };
  const tNote = (s) => {
    s = s == null ? '' : String(s);
    if (lang === 'hy') return s;
    const k = s.trim().replace(/[.։!\s]+$/, '');
    return (NOTES[k] && NOTES[k][lang]) || s;
  };
  const locale = () => ({ hy: 'hy-AM', ru: 'ru-RU', en: 'en-GB' }[lang]);


  // Ընդհանուր կառավարման/վաճառողի/պահեստի էջերի հաճախ հանդիպող կարճ գրությունները
  const COMMON = {
    'Պատվերներ': {ru:'Заказы',en:'Orders'}, 'Թարմացնել': {ru:'Обновить',en:'Refresh'},
    'Բեռնվում է…': {ru:'Загрузка…',en:'Loading…'}, 'Պահեստ': {ru:'Склад',en:'Warehouse'},
    'Առաքիչ': {ru:'Курьер',en:'Courier'}, 'Ելք': {ru:'Выход',en:'Sign out'},
    'Վաճառքի վահանակ': {ru:'Панель продавца',en:'Seller dashboard'},
    'Իմ գնումները': {ru:'Мои покупки',en:'My purchases'},
    'Հավաքելու': {ru:'К сборке',en:'To pick'}, 'Փաթեթավորված': {ru:'Упаковано',en:'Packed'},
    'Դուրս գալ': {ru:'Выйти',en:'Sign out'}, 'Անուն': {ru:'Имя',en:'Name'},
    'Հեռախոս': {ru:'Телефон',en:'Phone'}, 'Հասցե': {ru:'Адрес',en:'Address'},
    'Քանակ': {ru:'Количество',en:'Quantity'}, 'Գին': {ru:'Цена',en:'Price'},
    'Ընդամենը': {ru:'Итого',en:'Total'}, 'Մուտք': {ru:'Войти',en:'Sign in'},
    'Գրանցվել': {ru:'Зарегистрироваться',en:'Sign up'},
    'Սխալ': {ru:'Ошибка',en:'Error'}, 'Պատվերը ընդունված է': {ru:'Заказ принят',en:'Order received'},
    'Ապրանքներ': {ru:'Товары',en:'Products'}, 'Վաճառող': {ru:'Продавец',en:'Seller'},
    'Հաստատել': {ru:'Подтвердить',en:'Confirm'}, 'Չեղարկել': {ru:'Отмена',en:'Cancel'},
    'Պատվերներ – Tykozone': {ru:'Заказы – Tykozone',en:'Orders – Tykozone'},
    'Առաքիչ – Tykozone': {ru:'Курьер – Tykozone',en:'Courier – Tykozone'},
    'Պահեստ – Tykozone': {ru:'Склад – Tykozone',en:'Warehouse – Tykozone'},
    'Պահեստ – մուտք': {ru:'Склад – вход',en:'Warehouse – sign in'},
    'Վաճառողի էջ – Tykozone': {ru:'Страница продавца – Tykozone',en:'Seller page – Tykozone'},
    'Իմ գնումները – Tykozone': {ru:'Мои покупки – Tykozone',en:'My purchases – Tykozone'},
    'Վաճառքի վահանակ – Tykozone': {ru:'Панель продавца – Tykozone',en:'Seller dashboard – Tykozone'},
    'ԹԵՍՏԱՅԻՆ վճարում (գումար չի ստացվել)': {ru:'ТЕСТОВАЯ оплата (деньги не получены)',en:'TEST payment (no money received)'},
    'Վճարում ստանալիս': {ru:'Оплата при получении',en:'Cash on delivery'}, 'Վճարված է քարտով': {ru:'Оплачено картой',en:'Paid by card'},
    'Վճարումը չկատարվեց': {ru:'Платёж не выполнен',en:'Payment failed'}, 'Սպասում է վճարման': {ru:'Ожидает оплаты',en:'Awaiting payment'},
    'Վերաբացել': {ru:'Возобновить',en:'Reopen'}, 'Կատարված է': {ru:'Выполнено',en:'Completed'},
    'Պատվերներ դեռ չկան։': {ru:'Заказов пока нет.',en:'No orders yet.'}, 'Պահել փուլը': {ru:'Сохранить статус',en:'Save status'},
    'Նշում հաճախորդի համար': {ru:'Примечание для клиента',en:'Note for customer'}, 'Վաճառողներ': {ru:'Продавцы',en:'Sellers'},
    'Հաստատել': {ru:'Подтвердить',en:'Approve'}, 'Արգելափակել': {ru:'Заблокировать',en:'Block'}, 'Հեռացնել': {ru:'Удалить',en:'Remove'},
    'Ավելացնել / փոխել գաղտնաբառը': {ru:'Добавить / изменить пароль',en:'Add / change password'},
    '📷 Սքանավորիր ապրանքի կոդը': {ru:'📷 Отсканируйте код товара',en:'📷 Scan product code'},
    'Հավաքիր ապրանքի համարը՝ կերևան պատվերները · Enter՝ նշել առաքված': {ru:'Введите номер товара — появятся заказы · Enter — отметить доставленным',en:'Enter the product number to show orders · Enter to mark delivered'},
    '🚚 Ճանապարհին': {ru:'🚚 В пути',en:'🚚 In transit'}, '✅ Առաքված է': {ru:'✅ Доставлено',en:'✅ Delivered'},
    'Առաքված այսօր': {ru:'Доставлено сегодня',en:'Delivered today'}, 'Ցույց տալ բոլորը': {ru:'Показать все',en:'Show all'},
    'Այս ապրանքով ճանապարհին պատվեր չկա': {ru:'Нет заказов в пути с этим товаром',en:'No in-transit orders with this item'},
    'Երբ պահեստից ուղարկեն՝ կհայտնվի այստեղ': {ru:'Появится здесь после отправки со склада',en:'It will appear here once shipped from the warehouse'},
    '🚚 Ճանապարհին պատվեր չկա': {ru:'🚚 Нет заказов в пути',en:'🚚 No orders in transit'}, 'Ապրանքներ': {ru:'Товары',en:'Products'},
    '📋 Բոլոր ապրանքները': {ru:'📋 Все товары',en:'📋 All products'}, 'Որոնել՝ №, անուն, ապրանք…': {ru:'Поиск: №, имя, товар…',en:'Search: #, name, product…'},
    '🏷 Շտրիխ կոդի պիտակներ': {ru:'🏷 Этикетки со штрихкодом',en:'🏷 Barcode labels'}, 'Հատ (յուրաքանչյուր ապրանքից)՝': {ru:'Шт. (для каждого товара):',en:'Qty (per product):'},
    'Անունը': {ru:'Название',en:'Name'}, '🖨 Տպել': {ru:'🖨 Печать',en:'🖨 Print'}, 'Պիտակի չափ՝ 58×40 մմ (տպիչի թղթի չափը դիր նույնը)': {ru:'Размер этикетки: 58×40 мм (установите такой же размер бумаги)',en:'Label size: 58×40 mm (set the printer paper size to match)'},
    'Հավաքելու պատվեր': {ru:'Заказов к сборке',en:'Orders to pick'}, 'Հավաքելու հատ': {ru:'Штук к сборке',en:'Items to pick'}, 'Սպասում է առաքման': {ru:'Ожидает отправки',en:'Awaiting dispatch'},
    '📦 Ճանապարհին եղած ապրանքները': {ru:'📦 Товары в пути',en:'📦 Items in transit'}, 'Փաթեթավորված է': {ru:'Упаковано',en:'Packed'}, 'Ուղարկված է': {ru:'Отправлено',en:'Shipped'},
    '🖨 Տպել թերթիկ': {ru:'🖨 Распечатать лист',en:'🖨 Print sheet'}, 'Մնացորդ՝': {ru:'Остаток:',en:'Stock:'}, 'ՕՐԻՆԱԿ': {ru:'ОБРАЗЕЦ',en:'SAMPLE'},
    'Վաճառողի էջ': {ru:'Страница продавца',en:'Seller page'}, 'Մուտք գործիր քո Tykozone հաշվով կամ ստեղծիր նորը։': {ru:'Войдите в аккаунт Tykozone или создайте новый.',en:'Sign in to your Tykozone account or create a new one.'},
    'Անուն Ազգանուն': {ru:'Имя и фамилия',en:'Full name'}, 'Էլ. փոստ': {ru:'Эл. почта',en:'Email'}, 'Գաղտնաբառ': {ru:'Пароль',en:'Password'},
    'Ստեղծել հաշիվ': {ru:'Создать аккаунт',en:'Create account'}, 'Դառնալ վաճառող': {ru:'Стать продавцом',en:'Become a seller'},
    'Լրացրու խանութի տվյալները։ Դիմումը կքննարկվի ադմինի կողմից։': {ru:'Заполните данные магазина. Заявка будет рассмотрена администратором.',en:'Fill in your store details. The application will be reviewed by an administrator.'},
    'Խանութի անուն': {ru:'Название магазина',en:'Store name'}, 'Ուղարկել դիմումը': {ru:'Отправить заявку',en:'Submit application'},
    'Մեր ապրանքները': {ru:'Наши товары',en:'Our products'}, 'Փնտրել ապրանք…': {ru:'Поиск товара…',en:'Search products…'},
    'Ապրանքները բեռնվում են…': {ru:'Товары загружаются…',en:'Loading products…'}, 'Դիտել բոլոր ապրանքները →': {ru:'Посмотреть все товары →',en:'View all products →'},
    'Թարմացնել դիմումի կարգավիճակը': {ru:'Обновить статус заявки',en:'Refresh application status'}, 'Այս որոնմամբ ապրանք չգտնվեց։': {ru:'По этому запросу товары не найдены.',en:'No products found for this search.'},
    'Ապրանք': {ru:'Товар',en:'Product'}, 'Գումար': {ru:'Сумма',en:'Amount'}, '🛍 Դեռ գնում չկա': {ru:'🛍 Покупок пока нет',en:'🛍 No purchases yet'},
    'Ապրանքի քանակ': {ru:'Количество товаров',en:'Product quantity'}, 'Ընդհանուր գումար': {ru:'Общая сумма',en:'Total amount'},
    'Վաճառված քանակ': {ru:'Проданное количество',en:'Quantity sold'}, 'Ըստ ապրանքի': {ru:'По товарам',en:'By product'}, 'Ըստ պատվերի': {ru:'По заказам',en:'By order'},
    'Վահանակը տեսնելու համար մուտք գործիր': {ru:'Войдите, чтобы увидеть панель',en:'Sign in to view the dashboard'}, 'Այս վահանակը հասանելի է միայն հաստատված վաճառողին': {ru:'Эта панель доступна только одобренным продавцам',en:'This dashboard is available to approved sellers only'},
    'Չհաջողվեց բեռնել տվյալները': {ru:'Не удалось загрузить данные',en:'Could not load data'}, 'Ապրանքի համարը՝ 3 կամ 0003…': {ru:'Номер товара: 3 или 0003…',en:'Product number: 3 or 0003…'},
    'Email': {ru:'Эл. почта',en:'Email'}, 'Գաղտնաբառ (6+ նիշ)': {ru:'Пароль (не менее 6 символов)',en:'Password (6+ characters)'},
    // Internal / warehouse / courier / admin / seller-panel extras
    'Նկար': {ru:'Фото',en:'Photo'}, 'Գինը': {ru:'Цена',en:'Price'}, 'Ջնջել': {ru:'Удалить',en:'Delete'},
    'Քիչ է': {ru:'Мало',en:'Low'}, 'Ջնջե՞լ «': {ru:'Удалить «',en:'Delete «'}, '» ապրանքը։': {ru:'» товар?',en:'» product?'},
    '💾 Պահվեց': {ru:'💾 Сохранено',en:'💾 Saved'}, 'Հեռացնել': {ru:'Удалить',en:'Remove'},
    'Կատեգորիա': {ru:'Категория',en:'Category'}, 'Ավելացնել': {ru:'Добавить',en:'Add'},
    'Վերաբացել': {ru:'Открыть снова',en:'Reopen'}, 'Ցուցադրել': {ru:'Показать',en:'Show'},
    'Կայքում է': {ru:'На сайте',en:'On site'}, 'Սպառված է': {ru:'Распродано',en:'Sold out'},
    'Առաքված է': {ru:'Доставлено',en:'Delivered'}, 'Վաճառողներ': {ru:'Продавцы',en:'Sellers'},
    'Հետ բացվեց': {ru:'Снова открыт',en:'Reopened'}, 'Ճանապարհին': {ru:'В пути',en:'In transit'},
    'Նոր ապրանք': {ru:'Новый товар',en:'New product'}, 'Նոր պատվեր': {ru:'Новый заказ',en:'New order'},
    'Կատարված է': {ru:'Выполнено',en:'Done'}, 'Հետ բերվեց': {ru:'Возвращено',en:'Returned'},
    '⏳ Սպասում է': {ru:'⏳ Ожидает',en:'⏳ Pending'}, 'Արգելափակել': {ru:'Заблокировать',en:'Block'},
    '✅ Առաքված է': {ru:'✅ Доставлено',en:'✅ Delivered'}, 'Պահել փուլը': {ru:'Сохранить этап',en:'Save stage'},
    '💳 Վճարված է': {ru:'💳 Оплачено',en:'💳 Paid'}, '✅ Հաստատված': {ru:'✅ Подтверждён',en:'✅ Approved'},
    '🚚 Առաքիչներ': {ru:'🚚 Курьеры',en:'🚚 Couriers'}, '🕘 Հավաքելու': {ru:'🕘 К сборке',en:'🕘 To pick'},
    'Ուղարկված է': {ru:'Отправлено',en:'Shipped'}, 'Ապրանք չկա։': {ru:'Нет товаров.',en:'No products.'},
    'Ըստ պատվերի': {ru:'По заказам',en:'By order'}, '📦 Մնացել է՝': {ru:'📦 Осталось:',en:'📦 Left:'},
    'Ըստ ապրանքի': {ru:'По товарам',en:'By product'}, 'Երևա կայքում': {ru:'Показать на сайте',en:'Show on site'},
    '🚚 Ուղարկված է': {ru:'🚚 Отправлено',en:'🚚 Shipped'}, 'Պատրաստվում է': {ru:'Готовится',en:'Preparing'},
    'Հավաքելու հատ': {ru:'Штук к сборке',en:'Units to pick'}, 'Իմ ապրանքները': {ru:'Мои товары',en:'My products'},
    '🖨 Տպել թերթիկ': {ru:'🖨 Распечатать лист',en:'🖨 Print sheet'}, 'Վաճառված քանակ': {ru:'Продано',en:'Sold qty'},
    '✅ Փաթեթավորված': {ru:'✅ Упаковано',en:'✅ Packed'}, '⛔ Արգելափակված': {ru:'⛔ Заблокирован',en:'⛔ Blocked'},
    '📦 Անսահմանափակ': {ru:'📦 Безлимит',en:'📦 Unlimited'}, 'Դեռ ապրանք չկա։': {ru:'Пока нет товаров.',en:'No products yet.'},
    'Ցույց տալ բոլորը': {ru:'Показать все',en:'Show all'}, 'Հավաքելու պատվեր': {ru:'Заказов к сборке',en:'Orders to pick'},
    '🏪 Դեռ վաճառք չկա': {ru:'🏪 Продаж пока нет',en:'🏪 No sales yet'}, 'Կուտակված գումար': {ru:'Накопленная сумма',en:'Accumulated amount'},
    'Հին գին (ընտրովի)': {ru:'Старая цена (необяз.)',en:'Old price (optional)'}, '🏪 Վաճառքի վահանակ': {ru:'🏪 Панель продавца',en:'🏪 Seller dashboard'},
    'Պատվերներ դեռ չկան։': {ru:'Заказов пока нет.',en:'No orders yet.'}, '💳 Վճարված է քարտով': {ru:'💳 Оплачено картой',en:'💳 Paid by card'},
    '💵 Վճարում ստանալիս': {ru:'💵 Оплата при получении',en:'💵 Cash on delivery'}, '🧪 Թեստային վճարում': {ru:'🧪 Тестовая оплата',en:'🧪 Test payment'},
    '📋 Բոլոր ապրանքները': {ru:'📋 Все товары',en:'📋 All products'}, '💳 Սպասում է վճարման': {ru:'💳 Ожидает оплаты',en:'💳 Awaiting payment'},
    '📦 Պահեստի աշխատողներ': {ru:'📦 Сотрудники склада',en:'📦 Warehouse staff'}, '🏷 Շտրիխ կոդի պիտակներ': {ru:'🏷 Этикетки со штрихкодом',en:'🏷 Barcode labels'},
    'Հետ բերվեց ճանապարհին': {ru:'Возвращено из пути',en:'Returned from transit'}, '🎉 Հավաքելու պատվեր չկա': {ru:'🎉 Нет заказов к сборке',en:'🎉 No orders to pick'},
    'Ապրանքի նկարագրություն': {ru:'Описание товара',en:'Product description'}, '✅ Նշվեց՝ փաթեթավորված է': {ru:'✅ Отмечено: упаковано',en:'✅ Marked as packed'},
    '🚚 Ճանապարհին պատվեր չկա': {ru:'🚚 Нет заказов в пути',en:'🚚 No orders in transit'}, '✅ Առաքված պատվերներ չկան': {ru:'✅ Нет доставленных заказов',en:'✅ No delivered orders'},
    'Կապնվիր կայքի ադմինի հետ։': {ru:'Свяжитесь с админом сайта.',en:'Contact the site admin.'},
    'Որոնել՝ №, անուն, ապրանք…': {ru:'Поиск: №, имя, товар…',en:'Search: #, name, product…'},
    '📷 Սքանավորիր ապրանքի կոդը': {ru:'📷 Сканируйте код товара',en:'📷 Scan product code'},
    'Այս ապրանքները վերջանում են՝ համալրիր և գրիր նոր քանակը։': {ru:'Эти товары заканчиваются — пополните и укажите новое количество.',en:'These items are running low — restock and enter the new quantity.'},
    'Հավաքիր ապրանքի համարը՝ կերևան պատվերները · Enter՝ նշել առաքված': {ru:'Введите номер товара — появятся заказы · Enter — отметить доставленным',en:'Enter product number to see orders · Enter to mark delivered'},
    'Ադմինը շուտով կքննարկի այն։ Հաստատվելուց հետո այստեղ կկարողանաս ավելացնել ապրանքներ։': {ru:'Админ скоро рассмотрит. После одобрения здесь можно будет добавлять товары.',en:'Admin will review soon. Once approved you can add products here.'},
    'Պիտակի չափ՝ 58×40 մմ (տպիչի թղթի չափը դիր նույնը)': {ru:'Размер этикетки: 58×40 мм (установите такой же размер бумаги)',en:'Label size: 58×40 mm (set printer paper size to match)'},
    'Այս վահանակը հասանելի է միայն հաստատված վաճառողին': {ru:'Эта панель доступна только одобренным продавцам',en:'This dashboard is available to approved sellers only'},
    'Նկարը ավտոմատ փոքրացվում է։ Կարող ես նաև դնել նկարի հասցեն (օր.՝ images/2.jpg, localhost:3000/images/2.jpg կամ https://...)՝': {ru:'Изображение автоматически уменьшается. Можно также указать адрес картинки (напр.: images/2.jpg, localhost:3000/images/2.jpg или https://...):',en:'Image is auto-resized. You can also enter an image address (e.g. images/2.jpg, localhost:3000/images/2.jpg or https://...):'},
    'Գրիր ապրանքի մասին՝ նյութ, չափսեր, ում համար է, ինչպես օգտագործել…': {ru:'Расскажите о товаре: материал, размеры, для кого, как использовать…',en:'Describe the product: material, size, who it is for, how to use it…'},
    'images/2.jpg կամ https://...': {ru:'images/2.jpg или https://...',en:'images/2.jpg or https://...'},
    'օր.՝ 20': {ru:'напр.: 20',en:'e.g. 20'},
    'Իրական քանակ պահեստում (դատարկ = անսահմանափակ)': {ru:'Реальное количество на складе (пусто = безлимит)',en:'Actual warehouse stock (empty = unlimited)'},
    '🧪 Սրանք օրինակելի պատվերներ են՝ իրական պատվերներ դեռ չկան։ Իրական պատվերը երևալուց հետո օրինակները կանհետանան։': {ru:'🧪 Это примеры заказов — реальных пока нет. После первого реального заказа примеры исчезнут.',en:'🧪 These are sample orders — no real ones yet. Samples disappear after the first real order.'},
    'Քո ապրանքների պատվերներ դեռ չկան։': {ru:'Заказов по вашим товарам пока нет.',en:'No orders for your products yet.'},
    'Պահեստ – մուտք': {ru:'Склад – вход',en:'Warehouse – sign in'}, 'Պահեստ – Tykozone': {ru:'Склад – Tykozone',en:'Warehouse – Tykozone'},
    'Առաքիչ – Tykozone': {ru:'Курьер – Tykozone',en:'Courier – Tykozone'}, 'Պատվերներ – Tykozone': {ru:'Заказы – Tykozone',en:'Orders – Tykozone'},
    'Վաճառքի վահանակ – Tykozone': {ru:'Панель продавца – Tykozone',en:'Seller dashboard – Tykozone'},
    'Իմ գնումները – Tykozone': {ru:'Мои покупки – Tykozone',en:'My purchases – Tykozone'},
    'Վաճառողի էջ – Tykozone': {ru:'Страница продавца – Tykozone',en:'Seller page – Tykozone'},
    'Մուտք գործիր': {ru:'Войдите',en:'Sign in'}, 'Գրանցվել': {ru:'Зарегистрироваться',en:'Sign up'},
    'Թաքցնել': {ru:'Скрыть',en:'Hide'}, 'Խմբագրել': {ru:'Редактировать',en:'Edit'},
    'Չեղարկել': {ru:'Отмена',en:'Cancel'}, 'Հաստատել': {ru:'Подтвердить',en:'Confirm'},
    'Դուրս գալ': {ru:'Выйти',en:'Sign out'}, 'Թարմացնել': {ru:'Обновить',en:'Refresh'},
    'Բեռնվում է…': {ru:'Загрузка…',en:'Loading…'}, 'Սխալ': {ru:'Ошибка',en:'Error'},
    'Ապրանք չկա։': {ru:'Нет товаров.',en:'No products.'}, 'Նոր ապրանք': {ru:'Новый товар',en:'New product'},
    'Խմբագրել ապրանքը': {ru:'Редактировать товар',en:'Edit product'},
    'Դիտել ապրանքը': {ru:'Смотреть товар',en:'View product'},
    'Ապրանքները չհաջողվեց բեռնել։ Փորձիր թարմացնել էջը։': {ru:'Не удалось загрузить товары. Обновите страницу.',en:'Could not load products. Refresh the page.'},
    'Այս որոնմամբ ապրանք չգտնվեց։': {ru:'По этому запросу ничего не найдено.',en:'No products found for this search.'},
    'Պատվերներ': {ru:'Заказы',en:'Orders'}, 'Ապրանքներ': {ru:'Товары',en:'Products'},
    'Պահեստ': {ru:'Склад',en:'Warehouse'}, 'Առաքիչ': {ru:'Курьер',en:'Courier'},
    'Վաճառքի վահանակ': {ru:'Панель продавца',en:'Seller dashboard'},
    'Իմ գնումները': {ru:'Мои покупки',en:'My purchases'},
    'Հավաքելու': {ru:'К сборке',en:'To pick'}, 'Փաթեթավորված': {ru:'Упаковано',en:'Packed'},
    'Անուն': {ru:'Имя',en:'Name'}, 'Հեռախոս': {ru:'Телефон',en:'Phone'}, 'Հասցե': {ru:'Адрес',en:'Address'},
    'Քանակ': {ru:'Количество',en:'Quantity'}, 'Գին': {ru:'Цена',en:'Price'}, 'Ընդամենը': {ru:'Итого',en:'Total'},
    'Մուտք': {ru:'Войти',en:'Sign in'}, 'Ստեղծել հաշիվ': {ru:'Создать аккаунт',en:'Create account'},
    'Պատվերը ընդունված է': {ru:'Заказ принят',en:'Order received'},
    'Վաճառող': {ru:'Продавец',en:'Seller'},
    'Էլ. փոստ': {ru:'Эл. почта',en:'Email'}, 'Գաղտնաբառ': {ru:'Пароль',en:'Password'},
    'Անուն Ազգանուն': {ru:'Имя и фамилия',en:'Full name'},
    'Խանութի անուն': {ru:'Название магазина',en:'Store name'},
    'Ուղարկել դիմումը': {ru:'Отправить заявку',en:'Submit application'},
    'Դառնալ վաճառող': {ru:'Стать продавцом',en:'Become a seller'},
    'Մեր ապրանքները': {ru:'Наши товары',en:'Our products'},
    'Փնտրել ապրանք…': {ru:'Поиск товара…',en:'Search products…'},
    'Ապրանքները բեռնվում են…': {ru:'Товары загружаются…',en:'Loading products…'},
    'Դիտել բոլոր ապրանքները →': {ru:'Посмотреть все товары →',en:'View all products →'},
    'Թարմացնել դիմումի կարգավիճակը': {ru:'Обновить статус заявки',en:'Refresh application status'},
    'Ապրանքի նկարագրություն': {ru:'Описание товара',en:'Product description'},
    'Իրական քանակ պահեստում (դատարկ = անսահմանափակ)': {ru:'Реальное количество на складе (пусто = безлимит)',en:'Actual warehouse qty (empty = unlimited)'},
    'Հին գին (ընտրովի)': {ru:'Старая цена (необяз.)',en:'Old price (optional)'},
    'Երևա կայքում': {ru:'Показать на сайте',en:'Show on site'},
    'Կատեգորիա': {ru:'Категория',en:'Category'},
    'Նկարը ավտոմատ փոքրացվում է։ Կարող ես նաև դնել նկարի հասցեն (օր.՝ images/2.jpg, localhost:3000/images/2.jpg կամ https://...)': {ru:'Изображение автоматически уменьшается. Можно также указать URL картинки.',en:'Image is auto-resized. You can also paste an image URL.'},
    'Քո մասը՝': {ru:'Ваша доля:',en:'Your share:'},
    'Օրինակ': {ru:'Пример',en:'Example'},
    'Առաքում / այլ': {ru:'Доставка / другое',en:'Shipping / other'},
    'Դեռ գնում չկա': {ru:'Покупок пока нет',en:'No purchases yet'},
    'Վահանակը տեսնելու համար մուտք գործիր': {ru:'Войдите, чтобы увидеть панель',en:'Sign in to view the panel'},
    'Ապրանքի քանակ': {ru:'Количество товаров',en:'Product quantity'},
    'Ընդհանուր գումար': {ru:'Общая сумма',en:'Total amount'},
    'Ըստ ապրանքի': {ru:'По товарам',en:'By product'},
    'Ըստ պատվերի': {ru:'По заказам',en:'By order'},
    'Վաճառված քանակ': {ru:'Продано',en:'Qty sold'},
    'Կուտակված գումար': {ru:'Накоплено',en:'Accumulated'},
    '🏪 Դեռ վաճառք չկա': {ru:'🏪 Продаж пока нет',en:'🏪 No sales yet'},
    'Այս վահանակը հասանելի է միայն հաստատված վաճառողին': {ru:'Эта панель доступна только одобренным продавцам',en:'Only approved sellers can access this dashboard'},
    'Չհաջողվեց բեռնել տվյալները': {ru:'Не удалось загрузить данные',en:'Could not load data'},
    'Ապրանքի համարը՝ 3 կամ 0003…': {ru:'Номер товара: 3 или 0003…',en:'Product number: 3 or 0003…'},
    'Հավաքելու պատվեր չկա': {ru:'Нет заказов к сборке',en:'No orders to pick'},
    'Ճանապարհին պատվեր չկա': {ru:'Нет заказов в пути',en:'No orders in transit'},
    'Առաքված պատվերներ չկան': {ru:'Нет доставленных заказов',en:'No delivered orders'},
    'Սպասում է առաքման': {ru:'Ожидает отправки',en:'Awaiting dispatch'},
    'Հավաքելու հատ': {ru:'Штук к сборке',en:'Units to pick'},
    'Հավաքելու պատվեր': {ru:'Заказов к сборке',en:'Orders to pick'},
    'Փաթեթավորված է': {ru:'Упаковано',en:'Packed'},
    'Ուղարկված է': {ru:'Отправлено',en:'Shipped'},
    'Առաքված է': {ru:'Доставлено',en:'Delivered'},
    'Վերաբացել': {ru:'Открыть снова',en:'Reopen'},
    'Պահել փուլը': {ru:'Сохранить этап',en:'Save stage'},
    'Հետ բացվեց': {ru:'Снова открыт',en:'Reopened'},
    'Հետ բերվեց': {ru:'Возвращено',en:'Returned'},
    'Հետ բերվեց ճանապարհին': {ru:'Возвращено из пути',en:'Returned from transit'},
    'Արգելափակել': {ru:'Заблокировать',en:'Block'},
    '✅ Հաստատված': {ru:'✅ Подтверждён',en:'✅ Approved'},
    '⛔ Արգելափակված': {ru:'⛔ Заблокирован',en:'⛔ Blocked'},
    'Վաճառողներ': {ru:'Продавцы',en:'Sellers'},
    '📦 Պահեստի աշխատողներ': {ru:'📦 Сотрудники склада',en:'📦 Warehouse staff'},
    '🚚 Առաքիչներ': {ru:'🚚 Курьеры',en:'🚚 Couriers'},
    'Նոր պատվեր': {ru:'Новый заказ',en:'New order'},
    '⏳ Սպասում է': {ru:'⏳ Ожидает',en:'⏳ Pending'},
    '💳 Վճարված է': {ru:'💳 Оплачено',en:'💳 Paid'},
    '💳 Վճարված է քարտով': {ru:'💳 Оплачено картой',en:'💳 Paid by card'},
    '💵 Վճարում ստանալիս': {ru:'💵 Оплата при получении',en:'💵 Cash on delivery'},
    '💳 Սպասում է վճարման': {ru:'💳 Ожидает оплаты',en:'💳 Awaiting payment'},
    '💳 Վճարումը չկատարվեց': {ru:'💳 Оплата не прошла',en:'💳 Payment failed'},
    '🧪 Թեստային վճարում': {ru:'🧪 Тестовая оплата',en:'🧪 Test payment'},
    'Առաքված այսօր': {ru:'Доставлено сегодня',en:'Delivered today'},
    'Ցույց տալ բոլորը': {ru:'Показать все',en:'Show all'},
    '🖨 Տպել': {ru:'🖨 Печать',en:'🖨 Print'},
    '🖨 Տպել թերթիկ': {ru:'🖨 Распечатать лист',en:'🖨 Print sheet'},
    '🏷 Շտրիխ կոդի պիտակներ': {ru:'🏷 Этикетки со штрихкодом',en:'🏷 Barcode labels'},
    'Անունը': {ru:'Название',en:'Name'},
    'Մնացորդ՝': {ru:'Остаток:',en:'Stock:'},
    '📦 Անսահմանափակ': {ru:'📦 Безлимит',en:'📦 Unlimited'},
    '📦 Մնացել է՝': {ru:'📦 Осталось:',en:'📦 Left:'},
    'Սպառված է': {ru:'Распродано',en:'Sold out'},
    'Կայքում է': {ru:'На сайте',en:'On site'},
    'Թաքցնել': {ru:'Скрыть',en:'Hide'},
    'Ցուցադրել': {ru:'Показать',en:'Show'},
    'Ջնջել': {ru:'Удалить',en:'Delete'},
    'Հեռացնել': {ru:'Удалить',en:'Remove'},
    '💾 Պահվեց': {ru:'💾 Сохранено',en:'💾 Saved'},
    'Քիչ է': {ru:'Мало',en:'Low'},
    'Նկար': {ru:'Фото',en:'Photo'},
    'Գինը': {ru:'Цена',en:'Price'},
    'Գին (֏)': {ru:'Цена (֏)',en:'Price (֏)'},
    'հատ': {ru:'шт.',en:'pcs'},
    'ՕՐԻՆԱԿ': {ru:'ОБРАЗЕЦ',en:'SAMPLE'},
    'օրինակ': {ru:'пример',en:'sample'},
    '🧪 Օրինակ': {ru:'🧪 Пример',en:'🧪 Sample'},
    '🚚 Առաքիչ': {ru:'🚚 Курьер',en:'🚚 Courier'},
    '📦 Պահեստ': {ru:'📦 Склад',en:'📦 Warehouse'},
    '🕘 Հավաքելու': {ru:'🕘 К сборке',en:'🕘 To pick'},
    '✅ Փաթեթավորված': {ru:'✅ Упаковано',en:'✅ Packed'},
    '✅ Փաթեթավորված է': {ru:'✅ Упаковано',en:'✅ Packed'},
    '🚚 Ուղարկված է': {ru:'🚚 Отправлено',en:'🚚 Shipped'},
    '🚚 Ճանապարհին': {ru:'🚚 В пути',en:'🚚 In transit'},
    '✅ Առաքված է': {ru:'✅ Доставлено',en:'✅ Delivered'},
    '🎉 Հավաքելու պատվեր չկա': {ru:'🎉 Нет заказов к сборке',en:'🎉 No orders to pick'},
    '✅ Նշվեց՝ փաթեթավորված է': {ru:'✅ Отмечено: упаковано',en:'✅ Marked as packed'},
    'Այս ապրանքները վերջանում են՝ համալրիր և գրիր նոր քանակը։': {ru:'Эти товары заканчиваются — пополните склад.',en:'These items are running low — please restock.'},
    '📷 Սքանավորիր ապրանքի կոդը': {ru:'📷 Отсканируйте код товара',en:'📷 Scan the product code'},
    'Հավաքիր ապրանքի համարը՝ կերևան պատվերները · Enter՝ նշել առաքված': {ru:'Введите номер товара — появятся заказы. Enter — отметить доставленным',en:'Type product number to see orders. Enter to mark as delivered'},
    'Երբ պահեստից ուղարկեն՝ կհայտնվի այստեղ': {ru:'Появится здесь после отправки со склада',en:'Will appear here once shipped from warehouse'},
    'Այս ապրանքով ճանապարհին պատվեր չկա': {ru:'Нет заказов в пути с этим товаром',en:'No in-transit orders for this product'},
    'Պիտակի չափ՝ 58×40 մմ (տպիչի թղթի չափը դիր նույնը)': {ru:'Размер этикетки 58×40 мм (поставьте такой же размер бумаги)',en:'Label size 58×40 mm (set the same paper size)'},
    'Հատ (յուրաքանչյուր ապրանքից)՝': {ru:'Шт. (для каждого товара):',en:'Qty (per product):'},
    'Որոնել՝ №, անուն, ապրանք…': {ru:'Поиск: №, имя, товар…',en:'Search: #, name, product…'},
    '📋 Բոլոր ապրանքները': {ru:'📋 Все товары',en:'📋 All products'},
    '📦 Ճանապարհին եղած ապրանքները': {ru:'📦 Товары в пути',en:'📦 Items in transit'},
    'Առաքված այսօր': {ru:'Доставлено сегодня',en:'Delivered today'},
    'Ցույց տալ բոլորը': {ru:'Показать все',en:'Show all'},
    'Այս կոդով ապրանք չի գտնվել': {ru:'Товар с таким кодом не найден',en:'No product found with this code'},
    'Բոլոր ապրանքների մնացորդը բավարար է': {ru:'Остатков всех товаров достаточно',en:'Stock is sufficient for all products'},
    'Դեռ փաթեթավորված պատվեր չկա': {ru:'Упакованных заказов пока нет',en:'No packed orders yet'},
    'Գրիր կամ սքան արա ապրանքի համարը': {ru:'Введите или отсканируйте номер товара',en:'Type or scan the product number'},
    'Գրիր քանակը (0 կամ ավելի)': {ru:'Введите количество (0 или больше)',en:'Enter quantity (0 or more)'},
    'Սկանավորիր շտրիխ կոդը կամ գրիր կոդը՝ 0003…': {ru:'Отсканируйте штрихкод или введите код: 0003…',en:'Scan barcode or type code: 0003…'},
    'Թարմացվեց՝': {ru:'Обновлено:',en:'Updated:'},
    'Թարմացվեց': {ru:'Обновлено',en:'Updated'},
    'Թաքնված է': {ru:'Скрыто',en:'Hidden'},
    'Սպառվել է': {ru:'Распродано',en:'Sold out'},
    'Հաշիվը արգելափակված է': {ru:'Аккаунт заблокирован',en:'Account is blocked'},
    'Դիմումդ ուղարկված է': {ru:'Ваша заявка отправлена',en:'Your application has been submitted'},
    'Վաճառվել է՝': {ru:'Продано:',en:'Sold:'},
    'Վաճառվել է': {ru:'Продано',en:'Sold'},
    'Ապրանքի նկարագրություն (Հայերեն) 🇦🇲': {ru:'Описание товара (Армянский) 🇦🇲',en:'Product description (Armenian) 🇦🇲'},
    'Անուն (Հայերեն) 🇦🇲': {ru:'Название (Армянский) 🇦🇲',en:'Name (Armenian) 🇦🇲'},
    'Կատեգորիա (Հայերեն) 🇦🇲': {ru:'Категория (Армянский) 🇦🇲',en:'Category (Armenian) 🇦🇲'},
    'Նշվեց՝ ուղարկված է (ճանապարհին)': {ru:'Отмечено: отправлено (в пути)',en:'Marked: shipped (in transit)'},
    'հեռացնե՞լ': {ru:'удалить?',en:'remove?'},
    'Ավելացնել / փոխել գաղտնաբառը': {ru:'Добавить / сменить пароль',en:'Add / change password'},
    '📦 Պահեստի աշխատողներ': {ru:'📦 Складские работники',en:'📦 Warehouse workers'},
    '🚚 Առաքիչներ': {ru:'🚚 Курьеры',en:'🚚 Couriers'},
    'ապրանքներ՝': {ru:'товары:',en:'products:'},
    'ՕՐԻՆԱԿ': {ru:'ПРИМЕР',en:'SAMPLE'},
    '🧪 Օրինակ': {ru:'🧪 Пример',en:'🧪 Sample'},
    'Պահեստի աշխատողներ': {ru:'Складские работники',en:'Warehouse workers'},
    'Առաքիչներ': {ru:'Курьеры',en:'Couriers'},
    'դեռ ճանապարհին չէ': {ru:'ещё не в пути',en:'not yet in transit'},
    'արդեն առաքված է': {ru:'уже доставлено',en:'already delivered'}
  };
  // Keep the original Armenian text so switching between all three languages always works.
  const originalText = new WeakMap(), originalPlaceholders = new WeakMap();
  function coreKey(s) {
    // Strip leading/trailing emojis, symbols, spaces so "🛍 Իմ գնումները" → "Իմ գնումները"
    return String(s || '').trim().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '').trim();
  }
  function translateCommon(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      if (!originalText.has(node)) originalText.set(node, node.nodeValue);
      const raw = originalText.get(node);
      const key = raw.trim();
      const core = coreKey(raw);
      const tr = (COMMON[key] && COMMON[key][lang]) || (COMMON[core] && COMMON[core][lang]);
      if (tr) node.nodeValue = raw.includes(key) ? raw.replace(key, tr) : raw.replace(core, tr);
      else node.nodeValue = raw;
    }
    root.querySelectorAll('input[placeholder],textarea[placeholder]').forEach(el => {
      if (!originalPlaceholders.has(el)) originalPlaceholders.set(el, el.placeholder);
      const raw = originalPlaceholders.get(el);
      const key = raw.trim(), core = coreKey(raw);
      const tr = (COMMON[key] && COMMON[key][lang]) || (COMMON[core] && COMMON[core][lang]);
      el.placeholder = tr || raw;
    });
  }

  function apply(root) {
    root = root || document;
    document.documentElement.lang = lang;
    if (root === document) { const baseTitle = document.documentElement.dataset.originalTitle || document.title; document.documentElement.dataset.originalTitle = baseTitle; document.title = (COMMON[baseTitle] && COMMON[baseTitle][lang]) || baseTitle; }
    translateCommon(root);
    root.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    root.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    root.querySelectorAll('[data-i18n-ph]').forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
    root.querySelectorAll('[data-i18n-aria]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    root.querySelectorAll('[data-i18n-title]').forEach((el) => { el.title = t(el.dataset.i18nTitle); });
    const ttl = document.documentElement.dataset.titleKey;
    if (ttl) document.title = t(ttl);
    document.querySelectorAll('.lang-switch button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  }

  function setLang(l) {
    if (!D[l] || l === lang) return;
    lang = l;
    try { localStorage.setItem(KEY, l); } catch (e) {}
    apply();
    window.dispatchEvent(new CustomEvent('langchange', { detail: l }));
  }

  // Լեզվի փոխարկիչը ավելացվում է #langSwitch-ի մեջ (կամ՝ ավտոմատ header-ի վերջում)
  function mountSwitch() {
    let host = document.getElementById('langSwitch');
    if (!host) {
      const h = document.querySelector('header');
      if (!h) return;
      host = document.createElement('span'); host.id = 'langSwitch'; h.appendChild(host);
    }
    host.className = 'lang-switch';
    host.setAttribute('role', 'group');
    host.setAttribute('aria-label', 'Language');
    host.innerHTML = Object.keys(LANGS).map((k) => `<button type="button" data-lang="${k}" aria-pressed="${k === lang}" title="${LNAME[k]}" aria-label="${LNAME[k]}">${FLAGS[k]}</button>`).join('');
    host.onclick = (e) => { const b = e.target.closest('[data-lang]'); if (b) setLang(b.dataset.lang); };
  }

  // Ընդհանուր ոճ (փոխարկիչի համար), որպեսզի ամեն էջում նույն տեսքը լինի
  const st = document.createElement('style');
  st.textContent = '.lang-switch{display:inline-flex;gap:4px;background:rgba(255,255,255,.16);border-radius:999px;padding:3px;margin-left:8px}' +
    '.lang-switch button{display:inline-flex;align-items:center;justify-content:center;border:2px solid transparent;background:transparent;padding:3px;border-radius:999px;cursor:pointer;opacity:.6;line-height:0}' +
    '.lang-switch button:hover{opacity:.9}' +
    '.lang-switch button[aria-pressed=true]{opacity:1;border-color:#fff;background:rgba(255,255,255,.25)}' +
    '.lang-switch svg{width:26px;height:18px;border-radius:50%;object-fit:cover;display:block}';
  document.head.appendChild(st);

  const observer = new MutationObserver((records) => {
    if (lang === 'hy') return;
    for (const rec of records) {
      if (rec.type === 'childList') rec.addedNodes.forEach(n => {
        if (n.nodeType === 1) translateCommon(n);
        else if (n.nodeType === 3) {
          const raw = n.nodeValue, k = raw.trim(), core = coreKey(raw);
          const tr = (COMMON[k] && COMMON[k][lang]) || (COMMON[core] && COMMON[core][lang]);
          if (tr) n.nodeValue = raw.includes(k) ? raw.replace(k, tr) : raw.replace(core, tr);
        }
      });
    }
  });
  const startObserver = () => observer.observe(document.body, {childList:true,subtree:true});
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startObserver); else startObserver();

  // Սերվերի հայերեն սխալները՝ ընթացիկ լեզվով
  const ERRMAP = {
    'Սխալ email կամ գաղտնաբառ': 'wh_badCreds',
    'Չափից շատ փորձ․ սպասիր մեկ րոպե': 'wh_tooMany',
    'Մուտք գործիր': 'wh_needLogin',
    'Արգելված է': 'wh_forbidden',
    'Չգտնվեց': 'wh_notFound',
    'Նախ փաթեթավորիր': 'wh_packFirst',
    'Պատվերը դեռ ճանապարհին չէ': 'wh_notOnWay',
    'Քանակը սխալ է (0–100000)': 'wh_qtyBad',
    'Սխալ': 'wh_err'
  };
  const tErr = (m) => (m && ERRMAP[m] ? t(ERRMAP[m]) : m);
  window.I18N = { t, tErr, tCat, tName, tDesc, learnCats, tText, tNote, tLoc, tLocIn, tCountry, locale, apply, setLang, get lang() { return lang; } };
  window.t = t;

  const init = () => { mountSwitch(); apply(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
