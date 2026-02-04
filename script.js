
(() => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile menu
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');
  const toggleMobile = () => {
    if (!mobileMenu) return;
    const isHidden = mobileMenu.hasAttribute('hidden');
    if (isHidden) mobileMenu.removeAttribute('hidden');
    else mobileMenu.setAttribute('hidden', '');
  };
  if (burger) burger.addEventListener('click', toggleMobile);
  if (mobileMenu) mobileMenu.addEventListener('click', (e) => {
    if (e.target && e.target.matches('a.mobile__link')) mobileMenu.setAttribute('hidden','');
  });

  // Modal openers
  const modal = document.getElementById('requestModal');
  const openers = [
    'openRequestTop','openRequestHero','openRequestCard','openRequestContacts','openRequestMobile','openRequestVideo'
  ].map(id => document.getElementById(id)).filter(Boolean);

  const openModal = () => {
    if (modal && typeof modal.showModal === 'function') modal.showModal();
    else alert('Ваш браузер не поддерживает модальные окна.');
  };
  openers.forEach(btn => btn.addEventListener('click', openModal));

  // Mailto submission (temporary)
  const mailTo = (data) => {
    const to = "masterbeton@example.com"; // TODO: replace later
    const subject = encodeURIComponent("Заявка с сайта MasterBeton.am");
    const body = encodeURIComponent(
      `Имя: ${data.name || "-"}\n` +
      `Площадь: ${data.area || "-"} м²\n` +
      `Толщина: ${data.thickness || "-"} см\n` +
      `Комментарий: ${data.msg || "-"}\n`
    );
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  };

  const grabFormData = (form) => {
    const fd = new FormData(form);
    return {
      name: fd.get('name') || '',
      area: fd.get('area') || '',
      thickness: fd.get('thickness') || '',
      msg: fd.get('msg') || ''
    };
  };

  const modalForm = document.getElementById('modalForm');
  const sendModal = document.getElementById('sendModal');
  if (sendModal && modalForm) {
    sendModal.addEventListener('click', (e) => {
      e.preventDefault();
      mailTo(grabFormData(modalForm));
      if (modal && modal.open) modal.close();
    });
  }

  // Lightbox gallery
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const closeLightbox = document.getElementById('closeLightbox');
  document.querySelectorAll('.thumb').forEach(btn => {
    btn.addEventListener('click', () => {
      const src = btn.getAttribute('data-img');
      if (!src) return;
      if (lightboxImg) lightboxImg.src = src;
      if (lightbox && typeof lightbox.showModal === 'function') lightbox.showModal();
    });
  });
  if (closeLightbox) closeLightbox.addEventListener('click', () => lightbox && lightbox.close());

  // i18n dictionary
  const dict = {
    ru: {
      nav_services:"Услуги", nav_equipment:"Оборудование", nav_video:"Видео", nav_process:"Процесс", nav_gallery:"Фото", nav_contacts:"Контакты",
      cta_request:"Оставить заявку",
      hero_kicker:"Пневмонагнетатель • Механизированная стяжка",
      hero_h1:"Стяжка пола пневмонагнетателем в Ереване",
      hero_lead:"Быстро • Ровно • По технологии. Квартиры, дома, склады и цеха. Большие объёмы и понятные сроки.",
      chip_1:"Большие объёмы", chip_2:"По уровню", chip_3:"Реальные фото",
      hero_btn1:"Рассчитать стоимость", hero_btn2:"Смотреть видео",
      hero_note:"Телефон и WhatsApp добавите позже — кнопки можно быстро включить.",
      card_title:"Быстрый расчёт", card_text:"Оставьте заявку — рассчитаем стоимость по площади и толщине слоя.",
      card_btn:"Оставить заявку", card_small:"Пока без телефона — заявки можно получать на email.",
      stat_1:"дня на объект (в среднем)", stat_2:"работаем с большими площадями", stat_3:"Ереван и область",
      services_h2:"Наши услуги", services_sub:"Механизированная стяжка пола для жилых и промышленных объектов в Ереване.",
      s1_title:"Механизированная стяжка ЦПС", s1_text:"Цементно-песчаная стяжка с подачей раствора пневмонагнетателем — быстро и равномерно.",
      s2_title:"Стяжка по маякам", s2_text:"Точная геометрия по уровню и ровная поверхность под финишное покрытие.",
      s3_title:"Под тёплый пол", s3_text:"Подготовка основания под водяные и электрические системы тёплого пола.",
      s4_title:"Склады и цеха", s4_text:"Большие площади: склады, ангары, производственные помещения, коммерческие объекты.",
      eq_h2:"Профессиональный пневмонагнетатель",
      eq_sub:"Раствор подаётся по шлангу прямо в зону работ — меньше переносов, стабильное качество слоя.",
      eq_b1:"Равномерная плотность смеси", eq_b2:"Высокая скорость выполнения", eq_b3:"Минимальные потери материала", eq_b4:"Стабильный результат по толщине",
      video_h2:"Как работает пневмонагнетатель",
      video_sub:"Видео демонстрирует подачу раствора и процесс механизированной стяжки.",
      video_side_title:"Почему это важно",
      video_t1:"Видно реальное качество подачи смеси",
      video_t2:"Понятно, как быстро закрываются объёмы",
      video_t3:"Наглядно — без «обещаний на словах»",
      video_btn:"Хочу такой результат",
      proc_h2:"Как мы работаем", proc_sub:"Понятный процесс — от заявки до сдачи готовой стяжки.",
      p1_title:"Заявка", p1_text:"Оставляете заявку, уточняем площадь и задачу.",
      p2_title:"Расчёт", p2_text:"Считаем стоимость по площади и толщине слоя. При необходимости — выезд.",
      p3_title:"Подготовка", p3_text:"Готовим основание под стяжку по технологии.",
      p4_title:"Подача и выравнивание", p4_text:"Пневмонагнетатель подаёт смесь — выравниваем по маякам.",
      p5_title:"Сдача", p5_text:"Сдаём готовую стяжку и даём рекомендации по уходу/сушке.",
      gal_h2:"Фото техники и работ", gal_sub:"Реальные фотографии с объектов.",
      c_h2:"Контакты", c_sub:"Телефон и WhatsApp добавите позже. Сейчас можно принимать заявки через форму.",
      c_citycap:"Город", c_workcap:"График", c_work:"Ежедневно 09:00–20:00",
      c_muted:"Позже подключим WhatsApp: кнопка будет вести сразу в чат.",
      map_txt:"Ереван", map_sub:"Здесь можно вставить Google Maps позже",
      to_top:"Наверх",
      m_title:"Оставить заявку", m_send:"Отправить", m_cancel:"Отмена",
      f_name:"Имя", f_area:"Площадь (м²)", f_thick:"Толщина (см)", f_msg:"Комментарий",
      m_small:"Сейчас откроется письмо (mailto). Email замените позже в script.js."
    },
    am: {
      nav_services:"Ծառայություններ", nav_equipment:"Սարքավորում", nav_video:"Տեսանյութ", nav_process:"Գործընթաց", nav_gallery:"Լուսանկարներ", nav_contacts:"Կապ",
      cta_request:"Թողնել հայտ",
      hero_kicker:"Պնևմոնագնետատոր • Մեխանizացված ստяжկա",
      hero_h1:"Հատակի մեխանizացված ստяжկա Երևանում",
      hero_lead:"Արագ • Հարթ • Տեխնոլոգիայով։ Բնակարաններ, տներ, պահեստներ և արտադրական տարածքներ։",
      chip_1:"Մեծ ծավալներ", chip_2:"Ըստ մակարդակի", chip_3:"Իրական լուսանկարներ",
      hero_btn1:"Հաշվել արժեքը", hero_btn2:"Դիտել տեսանյութը",
      hero_note:"Հեռախոսը և WhatsApp-ը կարող եք ավելացնել հետո՝ արագ կարգավորումներով։",
      card_title:"Արագ հաշվարկ", card_text:"Թողեք հայտ՝ կհաշվենք արժեքը մակերեսի և հաստության հիման վրա։",
      card_btn:"Թողնել հայտ", card_small:"Այս պահին՝ առանց հեռախոսի․ հայտերը կարող եք ստանալ email-ով։",
      stat_1:"օր (միջինում)", stat_2:"աշխատում ենք մեծ մակերեսներով", stat_3:"Երևան և մարզեր",
      services_h2:"Մեր ծառայությունները", services_sub:"Մեխանizացված հատակի ստяжկա բնակարանային և արտադրական օբյեկտների համար Երևանում։",
      s1_title:"Մեխանizացված ՑԱՍ ստяжկա", s1_text:"Ցեմենտա-ավազային ստяжկա՝ պնևմոնագնետատորով մատակարարմամբ՝ արագ և հավասարաչափ։",
      s2_title:"Ստяжկա маяակներով", s2_text:"Ճշգրիտ հարթություն ըստ մակարդակի՝ վերջնական ծածկի համար։",
      s3_title:"Տաք հատակի համար", s3_text:"Հիմքի պատրաստում ջրային և էլեկտրական տաք հատակի համակարգերի համար։",
      s4_title:"Պահեստներ և արտադրական տարածքներ", s4_text:"Մեծ մակերեսներ՝ պահեստներ, անգարներ, արտադրական և առևտրային տարածքներ։",
      eq_h2:"Մասնագիտական պնևմոնագնետատոր",
      eq_sub:"Խառնուրդը մատակարարվում է խողովակով անմիջապես աշխատանքային գոտի՝ կայուն շերտի որակ։",
      eq_b1:"Հավասար խտություն", eq_b2:"Արագ կատարում", eq_b3:"Նվազագույն կորուստ", eq_b4:"Կայուն հաստություն",
      video_h2:"Ինչպես է աշխատում պնևմոնագնետատորը",
      video_sub:"Տեսանյութում ցուցադրվում է խառնուրդի մատակարարումը և մեխանizացված ստяжկայի գործընթացը։",
      video_side_title:"Ինչու է կարևոր",
      video_t1:"Տեսանելի է խառնուրդի իրական մատակարարումը",
      video_t2:"Պարզ է՝ որքան արագ են փակվում ծավալները",
      video_t3:"Տեսանելի արդյունք՝ առանց խոստումների",
      video_btn:"Ուզում եմ նման արդյունք",
      proc_h2:"Ինչպես ենք աշխատում", proc_sub:"Պարզ գործընթաց՝ հայտից մինչև պատրաստ աշխատանքի հանձնում։",
      p1_title:"Հայտ", p1_text:"Թողնում եք հայտ, հստակեցնում ենք մակերեսը և խնդիրը։",
      p2_title:"Հաշվարկ", p2_text:"Հաշվում ենք արժեքը մակերեսի և հաստության հիման վրա։ Անհրաժեշտ হলে՝ այց։",
      p3_title:"Պատրաստում", p3_text:"Պատրաստում ենք հիմքը տեխնոլոգիայով։",
      p4_title:"Մատակարարում և հարթեցում", p4_text:"Պնևմոնագնետատորը մատակարարում է խառնուրդը՝ հարթեցնում ենք маяակներով։",
      p5_title:"Հանձնում", p5_text:"Հանձնում ենք պատրաստ ստяжկան և տալիս խնամքի/չորացման խորհուրդներ։",
      gal_h2:"Տեխնիկայի և աշխատանքի լուսանկարներ", gal_sub:"Իրական լուսանկարներ օբյեկտներից։",
      c_h2:"Կապ", c_sub:"Հեռախոսը և WhatsApp-ը կարող եք ավելացնել հետո։ Այս պահին՝ հայտերը՝ ձևի միջոցով։",
      c_citycap:"Քաղաք", c_workcap:"Ժամեր", c_work:"Ամեն օր 09:00–20:00",
      c_muted:"Հետո կկապենք WhatsApp-ը՝ կոճակը կբացի անմիջապես չատը։",
      map_txt:"Երևան", map_sub:"Հետո կարող եք տեղադրել Google Maps",
      to_top:"Վերև",
      m_title:"Թողնել հայտ", m_send:"Ուղարկել", m_cancel:"Չեղարկել",
      f_name:"Անուն", f_area:"Մակերես (մ²)", f_thick:"Հաստություն (սմ)", f_msg:"Մեկնաբանություն",
      m_small:"Այս պահին կբացվի նամակ (mailto)։ Հետո փոխեք email-ը script.js-ում։"
    }
  };

  const langToggle = document.getElementById('langToggle');
  const thumb = langToggle ? langToggle.querySelector('.lang__thumb') : null;

  const applyLang = (lang) => {
    document.documentElement.lang = (lang === 'am') ? 'hy' : 'ru';
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[lang] && dict[lang][key]) el.textContent = dict[lang][key];
    });

    if (thumb) thumb.style.transform = (lang === 'am') ? 'translateX(38px)' : 'translateX(0)';
    if (langToggle){
      const pills = langToggle.querySelectorAll('.lang__pill');
      pills.forEach(p => p.style.color = 'rgba(169,179,192,.95)');
      const active = langToggle.querySelector(`.lang__pill[data-lang="${lang}"]`);
      if (active) active.style.color = '#111317';
    }
    localStorage.setItem('mb_lang', lang);
  };

  applyLang(localStorage.getItem('mb_lang') || 'ru');

  if (langToggle){
    langToggle.addEventListener('click', () => {
      const current = localStorage.getItem('mb_lang') || 'ru';
      applyLang(current === 'ru' ? 'am' : 'ru');
    });
  }
})();
