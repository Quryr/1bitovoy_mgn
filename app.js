/* ==========================================================================
   «ПЕРВЫЙ БЫТОВОЙ СЕРВИС» — Магнитогорск, ул. Маяковского, 6 · 24/7
   Dark Titanium & Copper Engine:
   - Full-Bleed Hero Scene Switcher (Studio Washer + Real Master Cases)
   - Photorealistic X-Ray 6-Zone Diagnostic + Real Internals + Macro Loupe 2.15x
   - 6-Brand Error Code Decoder -> Order Builder Auto-Fill
   - 10 Real VK Repair Cases Bento + Dark Glass Lightbox
   - 24/7 VK Order Builder + On-Demand Map
   ========================================================================== */

(() => {
  'use strict';

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const CHECK_SVG = `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 10.5l3.5 3.5 7.5-8"/></svg>`;

  if (!reducedMotion) document.documentElement.classList.add('js-anim');

  /* 1. Scroll Progress, Nav Glass, Blur-In Reveals & Spotlight Cards */
  const siteNav = document.getElementById('siteNav');
  const progressBar = document.getElementById('scrollProgressBar');
  const heroEl = document.getElementById('top');
  if (heroEl) requestAnimationFrame(() => heroEl.classList.add('is-ready'));

  const onScroll = () => {
    const y = window.scrollY || 0;
    if (siteNav) siteNav.classList.toggle('is-scrolled', y > 26);
    if (progressBar) {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progressBar.style.transform = `scaleX(${Math.min(1, y / max)})`;
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (!reducedMotion && 'IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-shown'); obs.unobserve(en.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });
    document.querySelectorAll('[data-reveal]').forEach((el) => obs.observe(el));
  } else {
    document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-shown'));
  }

  if (finePointer && !reducedMotion) {
    const ring = document.getElementById('cursorRing');
    if (ring) {
      let cx = -100, cy = -100, tx = -100, ty = -100;
      window.addEventListener('pointermove', (e) => { tx = e.clientX; ty = e.clientY; ring.classList.add('is-visible'); }, { passive: true });
      window.addEventListener('pointerleave', () => ring.classList.remove('is-visible'));
      const sel = 'a, button, .case-media, label[for]';
      document.addEventListener('pointerover', (e) => { if (e.target && e.target.closest(sel)) ring.classList.add('is-hover'); });
      document.addEventListener('pointerout', (e) => { if (e.target && e.target.closest(sel)) ring.classList.remove('is-hover'); });
      const tick = () => {
        cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18;
        ring.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
    document.querySelectorAll('.spot-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      }, { passive: true });
    });
    document.querySelectorAll('.btn-magnetic').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - r.left - r.width / 2) * 0.13;
        const dy = (e.clientY - r.top - r.height / 2) * 0.16;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
    });
  }

  /* Mobile Drawer (with auto-close on desktop resize) */
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (burgerBtn && mobileDrawer) {
    const setDrawer = (open) => {
      mobileDrawer.classList.toggle('is-open', open);
      burgerBtn.setAttribute('aria-expanded', String(open));
      burgerBtn.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
      document.body.style.overflow = open ? 'hidden' : '';
    };
    burgerBtn.addEventListener('click', () => setDrawer(!mobileDrawer.classList.contains('is-open')));
    mobileDrawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setDrawer(false)));
    window.addEventListener('resize', () => { if (window.innerWidth > 820 && mobileDrawer.classList.contains('is-open')) setDrawer(false); }, { passive: true });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) { setDrawer(false); burgerBtn.focus(); }
    });
  }

  /* 2. Full-Bleed Hero Scene Switcher */
  const HERO_SCENES = [
    { img: './img/hero-washer.jpg', alt: 'Флагманская стиральная машина — сервис 24/7 в Магнитогорске', pos: '64% center' },
    { img: './img/vk/arena-master.jpg', alt: 'Мастер на обслуживании промышленной машины на Арене Металлург', pos: 'center 26%' },
    { img: './img/vk/bathroom-repair.jpg', alt: 'Выездной ремонт стиральной машины с мультиметром', pos: 'center 30%' },
    { img: './img/vk/aeg-lavamat.jpg', alt: 'AEG Lavamat — ремонт подшипников и крестовины за 1 день', pos: 'center 35%' }
  ];
  const heroBgImg = document.getElementById('heroBgImg');
  const sceneBtns = document.querySelectorAll('.scene-btn');
  sceneBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const sc = HERO_SCENES[Number(btn.dataset.scene)];
      if (!sc || !heroBgImg) return;
      heroBgImg.src = sc.img;
      heroBgImg.alt = sc.alt;
      heroBgImg.style.objectPosition = sc.pos;
      sceneBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
    });
  });

  /* 3. Photorealistic X-Ray 6-Zone Diagnostic + View Switcher + Macro Loupe */
  const XRAY_ZONES = {
    board: {
      num: 'Узел 01 / Электроника',
      title: 'Модуль управления (плата)',
      desc: 'Управляет циклами, нагревом, замком и оборотами. Александр ремонтирует платы на компонентном уровне — не навязывая покупку нового модуля целиком.',
      checks: [
        'Прозвонка цепей питания, симисторов, реле ТЭНа и дорожек платы',
        'Восстановление после скачков напряжения и попадания влаги',
        'Сброс сервисных ошибок и тестовый прогон программ',
        '12 лет практики по механике и электронике'
      ],
      term: 'Диагностика на месте',
      stock: 'Компоненты в наличии'
    },
    lock: {
      num: 'Узел 02 / Дверца люка',
      title: 'УБЛ (замок люка) и манжета',
      desc: 'Блокирует дверцу во время стирки и удерживает воду. При износе люк не открывается после цикла, машина не стартует или подтекает спереди.',
      checks: [
        'Аккуратная разблокировка люка с бельём без повреждений',
        'Замена замка УБЛ, петли, ручки или резиновой манжеты',
        'Проверка управляющего сигнала с платы на замок',
        'Выезд 24/7 — спасём бельё даже ночью'
      ],
      term: 'За 1 выезд (30–60 мин)',
      stock: 'Популярные УБЛ с собой'
    },
    bearings: {
      num: 'Узел 03 / Механика бака',
      title: 'Подшипники, сальник и крестовина',
      desc: 'Гул при отжиме, удары и люфт барабана. Меняем подшипники, сальник и крестовину за 1 день (как на реальном кейсе AEG Lavamat) — без ожидания деталей под заказ.',
      checks: [
        'Подшипники всех ходовых размеров и сальники на складе',
        'Замена разрушенной крестовины за 1 день',
        'Водостойкая смазка и герметичная сборка бака',
        'Гарантия на выполненные работы до 2 лет'
      ],
      term: 'За 1 день (без ожидания)',
      stock: 'Все размеры в наличии'
    },
    heater: {
      num: 'Узел 04 / Нагрев воды',
      title: 'ТЭН и датчик температуры (NTC)',
      desc: 'Из-за накипи и перегрева перегорает спираль или появляется пробой на корпус — бельё стирается в холодной воде или выбивает автомат.',
      checks: [
        'Замер сопротивления ТЭНа, пробоя на корпус и датчика NTC',
        'Аккуратное извлечение прикипевшего ТЭНа и чистка посадки',
        'Установка нового нагревателя нужной мощности и длины',
        'Проверка реального нагрева и герметичности до оплаты'
      ],
      term: 'За 1 выезд на дому',
      stock: 'ТЭНы в наличии'
    },
    pump: {
      num: 'Узел 05 / Слив воды',
      title: 'Сливной насос (помпа) и фильтр',
      desc: 'Когда крыльчатка клинит от монет или изнашивается втулка — машина встаёт с водой в баке и выдаёт ошибку OE / 5E / F05 / F18.',
      checks: [
        'Чистка фильтра, улитки и сливного патрубка',
        'Проверка обмотки и люфта крыльчатки насоса мультиметром',
        'Установка надёжной помпы Askoll / аналога со своего склада',
        'Тестовый прогон слива и отжима при вас'
      ],
      term: 'За 1 выезд (30–50 мин)',
      stock: 'Насосы Askoll в наличии'
    },
    motor: {
      num: 'Узел 06 / Привод и подвеска',
      title: 'Двигатель, щётки и амортизаторы',
      desc: 'При износе щёток барабан перестаёт вращаться; при просевших амортизаторах машина бьётся о корпус и скачет по ванной.',
      checks: [
        'Замена угольных щёток и проверка таходатчика двигателя',
        'Диагностика инверторных моторов и приводного ремня',
        'Парная замена амортизаторов (Bosch, LG, Samsung, пром. машины)',
        'Чиним бытовые и промышленные машины (Арена «Металлург»)'
      ],
      term: 'За 1 выезд на дому',
      stock: 'Щётки, ремни, амортизаторы'
    }
  };

  const XRAY_VIEWS = {
    body: { img: './img/xray-washer.jpg', alt: 'Фронтальный вид стиральной машины с 6 диагностическими узлами', hotspots: true },
    arena: { img: './img/vk/arena-parts.jpg', alt: 'Разобранная промышленная стиральная машина и снятые амортизаторы на Арене Металлург', hotspots: false },
    internals: { img: './img/vk/dishwasher-internals.jpg', alt: 'Внутренние узлы, помпа, электронный модуль и мультиметр мастера', hotspots: false }
  };

  const xrayStage = document.getElementById('xrayStage');
  const xrayStageImg = document.getElementById('xrayStageImg');
  const xrayHotspots = document.getElementById('xrayHotspots');
  const loupeLens = document.getElementById('loupeLens');
  const xviewBtns = document.querySelectorAll('.xview-btn');
  const xrayNodes = document.querySelectorAll('.xray-node');
  const xrayKicker = document.getElementById('xrayKicker');
  const xrayTitle = document.getElementById('xrayTitle');
  const xrayDesc = document.getElementById('xrayDesc');
  const xrayChecks = document.getElementById('xrayChecks');
  const xrayTerm = document.getElementById('xrayTerm');
  const xrayStock = document.getElementById('xrayStock');
  const xrayOrderBtn = document.getElementById('xrayOrderBtn');
  let activeXrayKey = 'pump';
  let currentXrayImg = './img/xray-washer.jpg';

  const setXrayView = (key) => {
    const v = XRAY_VIEWS[key];
    if (!v) return;
    currentXrayImg = v.img;
    if (xrayStage) xrayStage.setAttribute('data-view', key);
    if (xrayStageImg) { xrayStageImg.src = v.img; xrayStageImg.alt = v.alt; }
    if (loupeLens) loupeLens.style.backgroundImage = `url('${v.img}')`;
    if (xrayHotspots) xrayHotspots.classList.toggle('is-hidden', !v.hotspots);
    xviewBtns.forEach((b) => {
      const active = b.dataset.xview === key;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
  };
  xviewBtns.forEach((b) => b.addEventListener('click', () => setXrayView(b.dataset.xview)));

  if (xrayStage && loupeLens && finePointer) {
    xrayStage.addEventListener('pointermove', (e) => {
      if (e.target.closest('.xray-node')) { loupeLens.classList.remove('is-active'); return; }
      const r = xrayStage.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      loupeLens.style.left = `${x - 80}px`;
      loupeLens.style.top = `${y - 80}px`;
      loupeLens.style.backgroundImage = `url('${currentXrayImg}')`;
      loupeLens.style.backgroundSize = `${r.width * 2.15}px ${r.height * 2.15}px`;
      loupeLens.style.backgroundPosition = `${(x / r.width) * 100}% ${(y / r.height) * 100}%`;
      loupeLens.classList.add('is-active');
    });
    xrayStage.addEventListener('pointerleave', () => loupeLens.classList.remove('is-active'));
  }

  const selectXray = (key) => {
    const z = XRAY_ZONES[key];
    if (!z) return;
    activeXrayKey = key;
    if (xrayKicker) xrayKicker.textContent = z.num;
    if (xrayTitle) xrayTitle.textContent = z.title;
    if (xrayDesc) xrayDesc.textContent = z.desc;
    if (xrayTerm) xrayTerm.textContent = z.term;
    if (xrayStock) xrayStock.textContent = z.stock;
    if (xrayChecks) xrayChecks.innerHTML = z.checks.map((c) => `<li>${CHECK_SVG}<span>${c}</span></li>`).join('');
    xrayNodes.forEach((n) => {
      const active = n.dataset.zone === key;
      n.classList.toggle('is-active', active);
      n.setAttribute('aria-pressed', String(active));
    });
  };
  xrayNodes.forEach((n) => n.addEventListener('click', () => selectXray(n.dataset.zone)));
  if (xrayOrderBtn) {
    xrayOrderBtn.addEventListener('click', () => {
      const z = XRAY_ZONES[activeXrayKey];
      if (z) setPickedIssue(`Узел: ${z.title}`, 'washer');
    });
  }

  /* 4. 6-Brand Error Code Decoder */
  const ERROR_DB = {
    Samsung: [
      { code: '5E / SE', short: 'Нет слива', title: 'Ошибка слива воды', desc: 'Вода не уходит из бака: засор фильтра или патрубка, износ сливной помпы либо сбой датчика уровня.', diy: 'Откройте нижний лючок, слейте воду через аварийный шланг и очистите фильтр. Если крыльчатка не вращается — нужен мастер.' },
      { code: 'UE / UB', short: 'Дисбаланс', title: 'Дисбаланс при отжиме', desc: 'Машина не может разложить бельё для отжима. Часто указывает на просевшие амортизаторы или износ подшипников.', diy: 'Остановите цикл и расправьте сбившееся бельё. Если ошибка повторяется на полупустом баке — изношены амортизаторы.' },
      { code: '4E / 4C', short: 'Нет залива', title: 'Не набирает воду', desc: 'Вода не поступает в бак: засор сеточки заливного клапана или обрыв катушки клапана.', diy: 'Проверьте кран подачи и шланг на перегиб. Если напор в трубе хороший — заменим заливной клапан.' },
      { code: 'HE / H1', short: 'Нет нагрева', title: 'Неисправность цепи нагрева', desc: 'Перегорел ТЭН, вышел из строя датчик температуры NTC или реле нагрева на плате управления.', diy: 'Отключите машину от сети на 10 минут. Если код вернулся — требуется прозвонка ТЭНа мультиметром.' },
      { code: 'dE / dC', short: 'Люк открыт', title: 'Дверца люка не заблокирована', desc: 'Не сработал замок УБЛ, перекос петли или поломка язычка дверцы.', diy: 'Убедитесь, что бельё не попало в манжету, и плотно прижмите люк. При повторе заменим УБЛ.' },
      { code: 'LE / LC', short: 'Протечка', title: 'Сработала защита от протечки', desc: 'Вода попала в поддон или зафиксирован самослив воды из бака.', diy: 'Перекройте кран, обесточьте машину и вызовите мастера — найдём и устраним течь на месте.' }
    ],
    LG: [
      { code: 'OE', short: 'Нет слива', title: 'Вода не сливается из бака', desc: 'Помпа не откачивает воду в течение 5 минут: засор фильтра, перегиб шланга или изношенный насос.', diy: 'Очистите фильтр внизу справа. Если насос гудит, но вода стоит — заменим помпу за один визит.' },
      { code: 'UE', short: 'Отжим', title: 'Дисбаланс барабана', desc: 'Прямой привод не может разогнать барабан на отжим из-за сильных колебаний или износа подвески.', diy: 'Расправьте тяжёлые вещи. При стуке и люфте барабана необходима замена амортизаторов или подшипников.' },
      { code: 'LE', short: 'Блок мотора', title: 'Блокировка двигателя', desc: 'Перегрузка мотора прямого привода, неисправность датчика Холла или заклинивание подшипников.', diy: 'Прокрутите барабан рукой при выключенной машине. Если идёт туго или с хрустом — зовите мастера.' },
      { code: 'dE', short: 'Замок люка', title: 'Не блокируется дверца люка', desc: 'Неисправен замок УБЛ, петля дверцы или цепь управления замком на электронном модуле.', diy: 'Проверьте закрытие дверцы. Если щелчка нет и стирка не стартует — заменим УБЛ.' },
      { code: 'IE', short: 'Нет воды', title: 'Ошибка набора воды', desc: 'Бак не наполнился за положенное время: засор входной сетки, слабый напор или неисправный клапан.', diy: 'Проверьте напор в кране и входную сеточку. Если не помогло — заменим клапан или прессостат.' },
      { code: 'tE', short: 'Нагрев', title: 'Ошибка датчика температуры', desc: 'Неверные показания датчика NTC, обрыв проводки к ТЭНу или пробой нагревательного элемента.', diy: 'Обесточьте технику и вызовите мастера для проверки ТЭНа и термодатчика мультиметром.' }
    ],
    Bosch: [
      { code: 'F18 / E18', short: 'Нет слива', title: 'Превышено время слива воды', desc: 'Забит сливной фильтр, патрубок или изношена крыльчатка сливного насоса.', diy: 'Откройте нижний клапан, слейте воду и проверьте фильтр. При износе насоса установим новый из наличия.' },
      { code: 'F21 / E21', short: 'Двигатель', title: 'Сбой привода барабана', desc: 'Чаще всего у Bosch это изношенные угольные щётки двигателя, реже — таходатчик или симистор на плате.', diy: 'Не сбрасывайте ошибку многократно — можно повредить коллектор. Заменим щётки на дому.' },
      { code: 'F16 / E16', short: 'Люк', title: 'Дверца люка не закрыта', desc: 'Не сработал концевик или замок УБЛ, возможен перекос крючка дверцы.', diy: 'Прижмите дверцу в районе замка. Если ошибка не уходит — заменим УБЛ или отремонтируем ручку.' },
      { code: 'F17 / E17', short: 'Залив', title: 'Превышено время набора воды', desc: 'Засор сеточки AquaStop, низкое давление в системе или выход из строя заливного клапана.', diy: 'Проверьте кран и входную сеточку. Если сработал AquaStop — проверим на протечки.' },
      { code: 'F23 / E23', short: 'AquaStop', title: 'Вода в поддоне (протечка)', desc: 'Сработал поплавковый датчик в поддоне из-за течи патрубка, манжеты или помпы.', diy: 'Выключите машину из сети и перекройте воду. Найдём источник течи и восстановим герметичность.' },
      { code: 'F19 / E19', short: 'Нагрев', title: 'Слишком долгий нагрев воды', desc: 'Сгорел ТЭН, толстый слой накипи или неисправен датчик температуры NTC.', diy: 'Требуется замер сопротивления ТЭНа и замена нагревателя с очисткой бака.' }
    ],
    'Indesit / Ariston': [
      { code: 'F05', short: 'Нет слива', title: 'Не работает слив или датчик уровня', desc: 'Заклинила или сгорела сливная помпа, засор в тракте слива либо залип прессостат.', diy: 'Очистите сливной фильтр внизу корпуса. Если вода не уходит — заменим насос Askoll (в наличии).' },
      { code: 'F01 / F02', short: 'Мотор', title: 'Нет сигнала от двигателя / КЗ цепи', desc: 'Износ щёток мотора, попадание влаги на разъём двигателя или сбой таходатчика.', diy: 'Отключите от сети. Проверим щётки, колодку двигателя и цепь на модуле управления.' },
      { code: 'F08', short: 'ТЭН / утечка', title: 'Утечка на корпус или реле ТЭНа', desc: 'Пробой ТЭНа на корпус, высокая влажность или залипание контактов реле.', diy: 'Опасно стирать дальше! Прозвоним ТЭН на утечку мультиметром и заменим.' },
      { code: 'F06 / F17', short: 'Люк', title: 'Ошибка блокировки дверцы', desc: 'Неисправен замок УБЛ, сломана ручка люка или нарушен контакт проводки.', diy: 'Проверьте плотность закрытия дверцы. Заменим замок на месте за 30 минут.' },
      { code: 'F12', short: 'Связь плат', title: 'Нет связи между дисплеем и модулем', desc: 'Окисление шлейфа или сбой на основной плате управления.', diy: 'Отключите от розетки на 10 мин. Если мигают все индикаторы — восстановим модуль.' },
      { code: 'H2O', short: 'Нет воды', title: 'Вода не поступает в машину', desc: 'Забит входной фильтр, закрыт кран или неисправен впускной клапан.', diy: 'Проверьте напор воды в кране. При исправном водопроводе заменим впускной клапан.' }
    ],
    Beko: [
      { code: 'H5 / E05', short: 'Нет слива', title: 'Проблема со сливным насосом', desc: 'Засор фильтра, блокировка крыльчатки помпы или обрыв питания насоса.', diy: 'Проверьте нижний фильтр. При износе насоса заменим его за 1 выезд.' },
      { code: 'H1 / E01', short: 'Датчик NTC', title: 'Обрыв или КЗ термодатчика', desc: 'Плата не получает данные о температуре воды от датчика NTC на ТЭНе.', diy: 'Проверим датчик и разъём проводки — при необходимости заменим узел.' },
      { code: 'H2 / E02', short: 'ТЭН', title: 'Неисправность нагревателя (ТЭНа)', desc: 'Перегорел нагревательный элемент или сгорело реле включения нагрева.', diy: 'Заменим ТЭН на дому — запчасти держим в наличии.' },
      { code: 'H6 / E06', short: 'Двигатель', title: 'Сбой симистора / мотора', desc: 'Износ щёток, неисправность двигателя или симистора управления оборотами.', diy: 'Диагностируем двигатель и плату управления на выезде.' },
      { code: 'H7 / E07', short: 'Уровень', title: 'Ошибка датчика уровня воды', desc: 'Сбой прессостата, засор трубки камеры отбора давления или клапана.', diy: 'Прочистим камеру отбора давления и проверим прессостат.' },
      { code: 'H11 / E11', short: 'Обрыв мотора', title: 'Обрыв в цепи двигателя', desc: 'Полностью стёрлись угольные щётки, отошёл разъём или обрыв таходатчика.', diy: 'Заменим щётки и проверим состояние ламелей ротора.' }
    ],
    'AEG / Electrolux': [
      { code: 'E20 / E21', short: 'Нет слива', title: 'Сбой системы слива воды', desc: 'Засор сливного тракта, износ помпы или неисправность симистора слива на плате.', diy: 'Очистите фильтр. Если помпа шумит, но не качает — заменим насос на дому.' },
      { code: 'E40 / E41', short: 'Люк', title: 'Неисправность блокировки люка', desc: 'Дверца не закрыта, изношен замок УБЛ или повреждена проводка.', diy: 'Проверьте закрытие дверцы. Если код остаётся — заменим замок УБЛ.' },
      { code: 'E10 / E11', short: 'Залив', title: 'Затруднён набор воды', desc: 'Слабый напор, забит фильтр на входе или неисправен клапан залива.', diy: 'Проверьте кран и входную сетку. Если вода идёт хорошо — проверим клапан и прессостат.' },
      { code: 'E50 / E52', short: 'Привод', title: 'Нет сигнала с таходатчика / мотора', desc: 'Износ щёток, сбой таходатчика или перегрев инверторного модуля.', diy: 'Обесточьте технику и вызовите мастера — проверим двигатель и электронику.' },
      { code: 'E60 / E66', short: 'Нагрев', title: 'Ошибка нагрева / реле ТЭНа', desc: 'Перегорел ТЭН, утечка на корпус или неисправность реле на плате.', diy: 'Прозвоним ТЭН и плату — устраним без накруток.' },
      { code: 'EF0 / EF3', short: 'Протечка', title: 'Сработала защита Aqua Control', desc: 'Вода в поддоне машины или сбой системы контроля протечек.', diy: 'Перекройте кран и отключите от сети. Приедем 24/7 и найдём место течи.' }
    ]
  };

  const brandTabs = document.querySelectorAll('.brand-tab');
  const codesRack = document.getElementById('codesRack');
  const decBadge = document.getElementById('decBadge');
  const decBrand = document.getElementById('decBrand');
  const decTitle = document.getElementById('decTitle');
  const decText = document.getElementById('decText');
  const decDiy = document.getElementById('decDiy');
  const decOrderBtn = document.getElementById('decOrderBtn');
  let activeBrand = 'Samsung';
  let activeErrorIdx = 0;

  const renderErrorDetail = (idx) => {
    const list = ERROR_DB[activeBrand] || [];
    const item = list[idx] || list[0];
    if (!item) return;
    activeErrorIdx = idx;
    if (decBadge) decBadge.textContent = item.code;
    if (decBrand) decBrand.textContent = `${activeBrand} · расшифровка мастера`;
    if (decTitle) decTitle.textContent = item.title;
    if (decText) decText.textContent = item.desc;
    if (decDiy) decDiy.innerHTML = `<strong>Что проверить до приезда мастера: </strong>${item.diy}`;
    if (codesRack) {
      codesRack.querySelectorAll('.code-key').forEach((b, i) => {
        const active = i === idx;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
    }
  };

  const renderBrandErrors = (brand) => {
    activeBrand = brand;
    const list = ERROR_DB[brand] || [];
    if (codesRack) {
      codesRack.innerHTML = list.map((item, i) => `
        <button type="button" class="code-key ${i === 0 ? 'is-active' : ''}" data-eidx="${i}" aria-pressed="${i === 0}">
          <span class="code-key-val">${item.code}</span>
          <span class="code-key-lbl">${item.short}</span>
        </button>
      `).join('');
      codesRack.querySelectorAll('.code-key').forEach((b) => b.addEventListener('click', () => renderErrorDetail(Number(b.dataset.eidx))));
    }
    brandTabs.forEach((b) => {
      const active = b.dataset.brand === brand;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    renderErrorDetail(0);
  };
  brandTabs.forEach((b) => b.addEventListener('click', () => renderBrandErrors(b.dataset.brand)));
  if (decOrderBtn) {
    decOrderBtn.addEventListener('click', () => {
      const item = (ERROR_DB[activeBrand] || [])[activeErrorIdx];
      if (item) setPickedIssue(`${activeBrand} · ошибка ${item.code} (${item.short})`, 'washer');
    });
  }

  /* 5. 10 Real VK Repair Cases Bento + Lightbox */
  const CASES = [
    { id: 'arena-master', cat: 'arena', tag: 'Арена «Металлург»', title: 'Обслуживание промышленных стиральных машин', desc: 'Регулярное сотрудничество с Ареной «Металлург» — ремонт и обслуживание промышленной прачечной техники в Магнитогорске.', badge: 'Промышленная техника', img: './img/vk/arena-master.jpg', pos: 'center 22%' },
    { id: 'aeg-lavamat', cat: 'washer', tag: 'Ремонт за 1 день', title: 'AEG Lavamat: подшипники и крестовина за 1 день', desc: 'Сильный шум и удары внутри бака. Заменили подшипники и крестовину в день обращения — запчасти со своего склада.', badge: 'Запчасти в наличии', img: './img/vk/aeg-lavamat.jpg', pos: 'center center' },
    { id: 'bathroom-repair', cat: 'washer', tag: 'Выезд на дом 24/7', title: 'Диагностика и ремонт на месте с мультиметром', desc: 'Называем точную стоимость до начала ремонта — без лишних деталей и накруток. Делаем на совесть.', badge: 'Опыт 12 лет', img: './img/vk/bathroom-repair.jpg', pos: 'center 25%' },
    { id: 'bosch-master', cat: 'washer', tag: 'Bosch · Готово', title: 'Ремонт стиральной машины Bosch на дому', desc: 'Быстрая диагностика механики и электроники, тестовый запуск на месте и гарантия до 2 лет.', badge: 'Гарантия до 2 лет', img: './img/vk/bosch-master.jpg', pos: 'center 20%' },
    { id: 'arena-parts', cat: 'arena', tag: 'Арена «Металлург»', title: 'Замена амортизаторов и клапанов на пром. машине', desc: 'Полная ревизия ходовой части промышленной машины: снятие узлов, дефектовка и сборка.', badge: 'Сложный ремонт', img: './img/vk/arena-parts.jpg', pos: 'center center' },
    { id: 'beko-dishwasher', cat: 'other', tag: 'Посудомойка Beko', title: 'Устранение протечки встроенной посудомойки', desc: 'Начала подтекать через 2 года после покупки. Разобрали узел, заменили сальник — снова работает идеально.', badge: 'Замена сальника', img: './img/vk/beko-dishwasher.jpg', pos: 'center 25%' },
    { id: 'dishwasher-internals', cat: 'other', tag: 'Электроника и помпа', title: 'Полная диагностика поддона, помпы и платы', desc: 'Проверка циркуляционного насоса, проводки и электронного модуля мультиметром перед сборкой.', badge: 'Точная проверка', img: './img/vk/dishwasher-internals.jpg', pos: 'center center' },
    { id: 'pump-impeller', cat: 'other', tag: 'Разбор узла', title: 'Дефектовка циркуляционного насоса и крыльчатки', desc: 'Восстановление насосного узла без навязывания покупки нового блока целиком, когда можно починить надёжно.', badge: 'Честный подход', img: './img/vk/pump-impeller.jpg', pos: 'center center' },
    { id: 'handle-soldered', cat: 'other', tag: 'Отзыв 5★ · Плита', title: 'Ювелирная пайка редкой ручки духового шкафа', desc: 'Новая ручка на старую плиту стоила 8 500 ₽. Мастер аккуратно запаял родную — клиентка оставила отзыв 5★ в ВК.', badge: 'Экономия клиенту', img: './img/vk/handle-soldered.jpg', pos: 'center center' },
    { id: 'handle-installed', cat: 'other', tag: 'Результат', title: 'Установленная восстановленная ручка плиты', desc: 'Чистый незаметный шов и крепкая посадка на дверце духовки — тонкая работа, которую другие сервисы не берут.', badge: 'Ювелирная работа', img: './img/vk/handle-installed.jpg', pos: 'center center' }
  ];

  const casesGrid = document.getElementById('casesGrid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  let activeCaseFilter = 'all';

  const renderCases = () => {
    if (!casesGrid) return;
    const list = activeCaseFilter === 'all' ? CASES : CASES.filter((c) => c.cat === activeCaseFilter);
    casesGrid.classList.toggle('is-all', activeCaseFilter === 'all');
    casesGrid.innerHTML = list.map((c) => `
      <article class="case-tile">
        <div class="case-media" data-open-lb="${c.id}" role="button" tabindex="0" aria-label="Открыть фото: ${c.title}">
          <img src="${c.img}" alt="${c.title}" loading="lazy" style="object-position:${c.pos}">
          <span class="case-tag mono">${c.tag}</span>
        </div>
        <div class="case-body">
          <div>
            <h3 class="case-title">${c.title}</h3>
            <p class="case-desc">${c.desc}</p>
          </div>
          <div class="case-foot">
            <span class="case-badge mono">${c.badge}</span>
            <a class="case-act" href="#order" data-case-order="${c.title}">Похожая задача →</a>
          </div>
        </div>
      </article>
    `).join('');

    casesGrid.querySelectorAll('[data-open-lb]').forEach((el) => {
      el.addEventListener('click', () => openLightbox(el.dataset.openLb));
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(el.dataset.openLb); } });
    });
    casesGrid.querySelectorAll('[data-case-order]').forEach((a) => {
      a.addEventListener('click', () => setPickedIssue(`Похожий случай: ${a.dataset.caseOrder}`, 'washer'));
    });
  };
  filterBtns.forEach((b) => {
    b.addEventListener('click', () => {
      activeCaseFilter = b.dataset.filter || 'all';
      filterBtns.forEach((x) => {
        const active = x === b;
        x.classList.toggle('is-active', active);
        x.setAttribute('aria-pressed', String(active));
      });
      renderCases();
    });
  });

  /* Lightbox */
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCat = document.getElementById('lbCat');
  const lbTitle = document.getElementById('lbTitle');
  const lbDesc = document.getElementById('lbDesc');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');
  const lbOrderBtn = document.getElementById('lbOrderBtn');
  let lbIndex = 0;

  const updateLightbox = () => {
    const c = CASES[lbIndex];
    if (!c) return;
    if (lbImg) { lbImg.src = c.img; lbImg.alt = c.title; }
    if (lbCat) lbCat.textContent = `${c.tag} · ${lbIndex + 1} / ${CASES.length}`;
    if (lbTitle) lbTitle.textContent = c.title;
    if (lbDesc) lbDesc.textContent = c.desc;
  };
  const openLightbox = (id) => {
    const idx = CASES.findIndex((c) => c.id === id);
    lbIndex = idx >= 0 ? idx : 0;
    updateLightbox();
    if (lightbox) {
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (lbClose) lbClose.focus();
    }
  };
  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => { lbIndex = (lbIndex - 1 + CASES.length) % CASES.length; updateLightbox(); });
  if (lbNext) lbNext.addEventListener('click', () => { lbIndex = (lbIndex + 1) % CASES.length; updateLightbox(); });
  if (lightbox) lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') { lbIndex = (lbIndex - 1 + CASES.length) % CASES.length; updateLightbox(); }
    if (e.key === 'ArrowRight') { lbIndex = (lbIndex + 1) % CASES.length; updateLightbox(); }
  });
  if (lbOrderBtn) {
    lbOrderBtn.addEventListener('click', () => {
      const c = CASES[lbIndex];
      closeLightbox();
      if (c) setPickedIssue(`Похожий случай: ${c.title}`, 'washer');
    });
  }

  /* 6. 24/7 Order Builder */
  const order = { appliance: 'washer', urgency: 'urgent', pensioner: false, pickedIssue: '', photos: [] };
  const APPLIANCE_LABELS = {
    washer: 'Стиральная машина',
    dishwasher: 'Посудомоечная машина',
    fridge: 'Холодильник',
    oven: 'Плита / духовой шкаф',
    other: 'ТВ / водонагреватель / другая техника',
    refurb: 'Восстановленная техника (от 6 000 ₽)'
  };
  const URGENCY_LABELS = {
    urgent: 'Срочно (работаем 24/7)',
    today: 'Сегодня в удобное время',
    consult: 'Уточнить ориентир по телефону / в ВК'
  };

  const pickedDiag = document.getElementById('pickedDiag');
  const pickedDiagVal = document.getElementById('pickedDiagVal');
  const pickedDiagClear = document.getElementById('pickedDiagClear');
  const appBtns = document.querySelectorAll('[data-app]');
  const urgBtns = document.querySelectorAll('[data-urg]');
  const pensionToggle = document.getElementById('pensionToggle');
  const sumHeadTitle = document.getElementById('sumHeadTitle');
  const sumHeadSub = document.getElementById('sumHeadSub');
  const sumLines = document.getElementById('sumLines');
  const brandInput = document.getElementById('brandInput');
  const addressInput = document.getElementById('addressInput');
  const vkOrderBtn = document.getElementById('vkOrderBtn');
  const copyOrderBtn = document.getElementById('copyOrderBtn');
  const copyToast = document.getElementById('copyToast');
  const photoInput = document.getElementById('photoInput');
  const photoPreviews = document.getElementById('photoPreviews');

  const setPickedIssue = (txt, appType) => {
    order.pickedIssue = txt;
    if (appType) order.appliance = appType;
    updateOrderUI();
  };
  if (pickedDiagClear) pickedDiagClear.addEventListener('click', () => { order.pickedIssue = ''; updateOrderUI(); });

  const buildOrderSummary = () => {
    const lines = [];
    lines.push({ k: 'Техника', v: APPLIANCE_LABELS[order.appliance] });
    if (order.pickedIssue) lines.push({ k: 'Неисправность', v: order.pickedIssue });
    lines.push({ k: 'Срочность', v: URGENCY_LABELS[order.urgency] });
    if (order.pensioner) lines.push({ k: 'Льгота', v: 'Скидка 20% пенсионерам' });
    lines.push({ k: 'Гарантия', v: 'до 2 лет · запчасти в наличии' });
    const head = order.appliance === 'refurb'
      ? 'Восстановленная техника от 6 000 ₽'
      : 'Точная цена — после диагностики до начала работ';
    const sub = order.urgency === 'urgent'
      ? 'Отвечаем и выезжаем круглосуточно 24/7 по Магнитогорску'
      : 'Без скрытых накруток · мастер Александр Нестеров (12 лет опыта)';
    return { lines, head, sub };
  };

  const buildOrderText = () => {
    const { lines } = buildOrderSummary();
    const out = ['Здравствуйте! Заявка в «Первый бытовой сервис» (Магнитогорск):', ...lines.map((l) => `• ${l.k}: ${l.v}`)];
    const br = brandInput ? brandInput.value.trim() : '';
    const adr = addressInput ? addressInput.value.trim() : '';
    if (br) out.push(`• Марка / модель: ${br}`);
    if (adr) out.push(`• Район / адрес и комментарий: ${adr}`);
    if (order.photos.length) out.push(`• Приложено фото: ${order.photos.length} шт. (отправлю в чат)`);
    return out.join('\n');
  };

  const updateOrderUI = () => {
    if (pickedDiag) {
      pickedDiag.classList.toggle('is-visible', Boolean(order.pickedIssue));
      if (pickedDiagVal) pickedDiagVal.textContent = order.pickedIssue;
    }
    appBtns.forEach((b) => {
      const active = b.dataset.app === order.appliance;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    urgBtns.forEach((b) => {
      const active = b.dataset.urg === order.urgency;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    if (pensionToggle) {
      pensionToggle.classList.toggle('is-active', order.pensioner);
      pensionToggle.setAttribute('aria-pressed', String(order.pensioner));
      pensionToggle.textContent = order.pensioner ? 'Скидка −20%' : 'Применить';
    }
    const { lines, head, sub } = buildOrderSummary();
    if (sumHeadTitle) sumHeadTitle.textContent = head;
    if (sumHeadSub) sumHeadSub.textContent = sub;
    if (sumLines) sumLines.innerHTML = lines.map((l) => `<div class="sum-line"><span>${l.k}</span><strong>${l.v}</strong></div>`).join('');
  };

  appBtns.forEach((b) => b.addEventListener('click', () => { order.appliance = b.dataset.app; updateOrderUI(); }));
  urgBtns.forEach((b) => b.addEventListener('click', () => { order.urgency = b.dataset.urg; updateOrderUI(); }));
  if (pensionToggle) pensionToggle.addEventListener('click', () => { order.pensioner = !order.pensioner; updateOrderUI(); });
  document.querySelectorAll('[data-jump-app]').forEach((el) => el.addEventListener('click', () => { order.appliance = el.dataset.jumpApp; updateOrderUI(); }));

  const renderPhotos = () => {
    if (!photoPreviews) return;
    photoPreviews.innerHTML = '';
    order.photos.forEach((item, idx) => {
      const wrap = document.createElement('div');
      wrap.className = 'photo-thumb';
      const img = document.createElement('img');
      img.src = item.url; img.alt = `Фото ${idx + 1}`;
      const del = document.createElement('button');
      del.type = 'button'; del.className = 'photo-thumb-del';
      del.setAttribute('aria-label', `Удалить фото ${idx + 1}`); del.textContent = '×';
      del.addEventListener('click', () => { URL.revokeObjectURL(item.url); order.photos.splice(idx, 1); renderPhotos(); });
      wrap.appendChild(img); wrap.appendChild(del); photoPreviews.appendChild(wrap);
    });
  };
  if (photoInput) {
    photoInput.addEventListener('change', () => {
      Array.from(photoInput.files || []).slice(0, 4 - order.photos.length).forEach((f) => {
        if (!f.type.startsWith('image/')) return;
        order.photos.push({ file: f, url: URL.createObjectURL(f) });
      });
      photoInput.value = ''; renderPhotos();
    });
  }

  let toastTimer = null;
  const showToast = (msg) => {
    if (!copyToast) return;
    copyToast.textContent = msg; copyToast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => copyToast.classList.remove('is-visible'), 4500);
  };
  const copyText = async (txt) => {
    try { if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(txt); return true; } } catch (_) {}
    const ta = document.createElement('textarea');
    ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (_) {}
    document.body.removeChild(ta); return ok;
  };
  if (vkOrderBtn) {
    vkOrderBtn.addEventListener('click', async () => {
      const ok = await copyText(buildOrderText());
      showToast(ok ? 'Заявка скопирована — вставьте её в диалог ВКонтакте (Ctrl+V).' : 'Открываю диалог ВКонтакте.');
    });
  }
  if (copyOrderBtn) {
    copyOrderBtn.addEventListener('click', async () => {
      const ok = await copyText(buildOrderText());
      showToast(ok ? 'Текст заявки скопирован в буфер обмена.' : 'Скопируйте параметры вручную или позвоните мастеру.');
    });
  }

  const loadMapBtn = document.getElementById('loadMapBtn');
  const mapIframeWrap = document.getElementById('mapIframeWrap');
  if (loadMapBtn && mapIframeWrap) {
    loadMapBtn.addEventListener('click', () => {
      if (!mapIframeWrap.querySelector('iframe')) {
        const iframe = document.createElement('iframe');
        iframe.title = 'Первый бытовой сервис — г. Магнитогорск, ул. Маяковского, 6';
        iframe.loading = 'lazy';
        iframe.src = 'https://yandex.ru/map-widget/v1/?text=%D0%9C%D0%B0%D0%B3%D0%BD%D0%B8%D1%82%D0%BE%D0%B3%D0%BE%D1%80%D1%81%D0%BA%2C%20%D1%83%D0%BB.%20%D0%9C%D0%B0%D1%8F%D0%BA%D0%BE%D0%B2%D1%81%D0%BA%D0%BE%D0%B3%D0%BE%2C%206&z=16';
        mapIframeWrap.appendChild(iframe);
      }
      mapIframeWrap.classList.add('is-loaded');
    });
  }

  /* Init */
  setXrayView('body');
  selectXray('pump');
  renderBrandErrors('Samsung');
  renderCases();
  updateOrderUI();
})();
