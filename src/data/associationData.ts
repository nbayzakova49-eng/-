export type Language = 'ky' | 'ru' | 'en';

export type SectorId = 'all' | 'agro' | 'tourism' | 'craft' | 'services';

export interface ImpactStat {
  value: string;
  label: string;
  context: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  deliverable: string;
  span: 'wide' | 'narrow';
}

export interface CaseStudy {
  id: string;
  kicker: string;
  title: string;
  company: string;
  sectorId: Exclude<SectorId, 'all'>;
  metricValue: string;
  metricLabel: string;
  image: string;
  imageAlt: string;
  summary: string;
  challenge: string;
  solution: string;
  outcomes: string[];
}

export interface MemberCompany {
  id: string;
  name: string;
  sectorId: Exclude<SectorId, 'all'>;
  sectorLabel: string;
  location: string;
  foundedYear: number;
  director: string;
  employees: number;
  products: string;
  capacity: string;
  phone: string;
  email: string;
  description: string;
}

export interface BusinessEvent {
  id: string;
  date: string;
  time: string;
  format: string;
  title: string;
  location: string;
  speaker: string;
  seatsLeft: number;
}

export interface MembershipTier {
  id: string;
  name: string;
  audience: string;
  monthlyFee: string;
  annualNote: string;
  features: string[];
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  organization: string;
  outcome: string;
}

export interface LocalizedContent {
  metaTitle: string;
  brandShort: string;
  brandFull: string;
  nav: {
    services: string;
    projects: string;
    directory: string;
    events: string;
    location: string;
    joinCta: string;
    openMenu: string;
    closeMenu: string;
    navAriaLabel: string;
  };
  hero: {
    kicker: string;
    headline: string;
    description: string;
    primaryCta: string;
    secondaryLink: string;
    imageAlt: string;
    imageFallback: string;
    languageLabel: string;
  };
  servicesSection: {
    kicker: string;
    heading: string;
    actionLabel: string;
  };
  projectsSection: {
    kicker: string;
    heading: string;
    subtext: string;
    detailsBtn: string;
  };
  directorySection: {
    kicker: string;
    heading: string;
    countLabel: (shown: number, total: number) => string;
    filterAriaLabel: string;
    searchPlaceholder: string;
    searchAriaLabel: string;
    clearSearchLabel: string;
    emptyTitle: string;
    emptyDesc: string;
    resetBtn: string;
    yearSuffix: string;
    sectorLabels: Record<SectorId, string>;
  };
  eventsSection: {
    kicker: string;
    heading: string;
    imageAlt: string;
    imageFallback: string;
    seatsLabel: string;
    registeredBadge: string;
    registerBtn: string;
  };
  membershipSection: {
    kicker: string;
    heading: string;
    description: string;
    perMonth: string;
    formTitle: string;
    selectedTierLabel: string;
    companyLabel: string;
    companyPlaceholder: string;
    directorLabel: string;
    directorPlaceholder: string;
    sectorLabel: string;
    sectorOptions: { value: string; label: string }[];
    phoneLabel: string;
    emailLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    successTitle: string;
    successBody: (companyName: string, tierName: string) => string;
    newApplicationBtn: string;
    errors: {
      company: string;
      director: string;
      phone: string;
      email: string;
    };
  };
  modals: {
    closeAria: string;
    closeBtn: string;
    challengeTitle: string;
    solutionTitle: string;
    outcomesTitle: string;
    startSimilarProject: string;
    foundedLabel: string;
    directorLabel: string;
    capacityLabel: string;
    employeesUnit: string;
    b2bTitle: string;
    b2bSent: (companyName: string) => string;
    yourNamePlaceholder: string;
    yourPhonePlaceholder: string;
    sendInquiryBtn: string;
    b2bValidationError: string;
    rsvpSpeakerPrefix: string;
    rsvpNameLabel: string;
    rsvpNamePlaceholder: string;
    rsvpPhoneLabel: string;
    rsvpCancelBtn: string;
    rsvpConfirmBtn: string;
    rsvpValidationError: string;
    serviceKickerSuffix: string;
    serviceDeliverablesTitle: string;
    serviceCtaBtn: string;
  };
  footer: {
    description: string;
    sectionsTitle: string;
    officeTitle: string;
    address: string;
    hours: string;
    copyright: string;
    legal: string;
  };
  locationSection: {
    kicker: string;
    heading: string;
    description: string;
    addressLabel: string;
    addressValue: string;
    hoursLabel: string;
    hoursValue: string;
    phoneLabel: string;
    openInMapsBtn: string;
    recenterBtn: string;
    loadingText: string;
    errorText: string;
    noKeyText: string;
    markerTitle: string;
  };
  impactStats: ImpactStat[];
  services: ServiceItem[];
  caseStudies: CaseStudy[];
  members: MemberCompany[];
  events: BusinessEvent[];
  tiers: MembershipTier[];
  testimonial: Testimonial;
}

export const HERO_IMAGE_SRC = '/src/assets/images/hero_kochkor_valley_1796205990198.jpg';
export const FORUM_IMAGE_SRC = '/src/assets/images/association_forum_meeting_1796205991083.jpg';

const CASE_STUDY_IMAGES = {
  agro: '/src/assets/images/sector_agro_processing_1796205990305.jpg',
  tourism: '/src/assets/images/sector_tourism_yurt_1796205990972.jpg',
  craft: '/src/assets/images/sector_craft_workshop_1796205991162.jpg',
};

export const LOCALIZED_CONTENT: Record<Language, LocalizedContent> = {
  ky: {
    metaTitle: 'Кочкор Бизнес Ассоциациясы — Аймактык ишкердик аянтчасы',
    brandShort: 'Кочкор Бизнес',
    brandFull: 'Кочкор Бизнес Ассоциациясы',
    nav: {
      services: 'Багыттар',
      projects: 'Долбоорлор',
      directory: 'Резиденттер',
      events: 'Иш-чаралар',
      location: 'Локация',
      joinCta: 'Мүчө болуу',
      openMenu: 'Менюну ачуу',
      closeMenu: 'Менюну жабуу',
      navAriaLabel: 'Негизги навигация',
    },
    hero: {
      kicker: 'Кочкор району · Нарын облусу · 2025-жылдан бери',
      headline: 'Кочкор ишкерлерин бириктирген туруктуу экономикалык аянтча',
      description:
        'Айыл чарба кайра иштетүү, экотуризм, кол өнөрчүлүк жана соода тармагындагы жергиликтүү ишканаларды экспорттук рынокторго, жеңилдетилген каржылоого жана укуктук колдоого багыттайбыз.',
      primaryCta: 'Ассоциацияга кошулуу',
      secondaryLink: 'Резиденттер реестри',
      imageAlt: 'Кочкор өрөөнүндөгү заманбап аймактык бизнес борбору жана Теңир-Тоо тоолору',
      imageFallback: 'Кочкор Бизнес Борбору',
      languageLabel: 'Тилди тандоо',
    },
    servicesSection: {
      kicker: 'Ишмердүүлүк багыттары',
      heading: 'Ишкерлерге так практикалык кызматтарды көрсөтөбүз',
      actionLabel: 'Кеңеш алуу',
    },
    projectsSection: {
      kicker: 'Ишке ашкан долбоорлор',
      heading: 'Кочкордогу өндүрүш жана туризм тармагындагы реалдуу натыйжалар',
      subtext:
        'Ар бир долбоор боюнча тартылган каржы көлөмү жана өндүрүштүк көрсөткүчтөр менен таанышыңыз.',
      detailsBtn: 'Толугураак',
    },
    directorySection: {
      kicker: 'Ишенимдүү өнөктөштөр',
      heading: 'Ассоциациянын мүчө-резиденттеринин реестри',
      countLabel: (shown, total) => `Көрсөтүлдү: ${shown} / ${total} ишкана`,
      filterAriaLabel: 'Тармак боюнча чыпкалоо',
      searchPlaceholder: 'Ишкана, өнүм же айыл боюнча издөө...',
      searchAriaLabel: 'Резиденттерден издөө',
      clearSearchLabel: 'Издөөнү тазалоо',
      emptyTitle: 'Сурам боюнча ишкана табылган жок',
      emptyDesc: 'Издөө сөзүн өзгөртүп көрүңүз же бардык тармактарды тандаңыз.',
      resetBtn: 'Чыпканы тазалоо',
      yearSuffix: '-ж.',
      sectorLabels: {
        all: 'Баары',
        agro: 'Айыл чарба',
        tourism: 'Туризм',
        craft: 'Кол өнөрчүлүк',
        services: 'Кызмат көрсөтүү',
      },
    },
    eventsSection: {
      kicker: 'Ишкерлер форуму жана окутуулар',
      heading: 'Жакынкы иш-чаралар жана B2B жолугушуулар',
      imageAlt: 'Кочкор ишкерлеринин кезектеги аймактык кеңешмеси',
      imageFallback: 'Кочкор ишкерлер кеңешмеси',
      seatsLabel: 'Бош орун',
      registeredBadge: 'Катталдыңыз',
      registerBtn: 'Катталуу',
    },
    membershipSection: {
      kicker: 'Ассоциацияга мүчөлүк',
      heading: 'Ишканаңыздын масштабына ылайык пакетти тандаңыз',
      description:
        'Мүчөлүк төгүмдөр аймактык аналитикага, юридикалык коштоого жана Кочкордун экспорттук потенциалын илгерилетүүгө жумшалат.',
      perMonth: '/ ай',
      formTitle: 'Мүчөлүккө арыз калтыруу',
      selectedTierLabel: 'Тандалган тариф:',
      companyLabel: 'Ишкананын аталышы',
      companyPlaceholder: 'Мис: «Тоо-Бал» ЖЧК',
      directorLabel: 'Жетекчинин аты-жөнү',
      directorPlaceholder: 'Мис: Асанова Гүлмира',
      sectorLabel: 'Ишмердүүлүк тармагы',
      sectorOptions: [
        { value: 'agro', label: 'Айыл чарба жана кайра иштетүү' },
        { value: 'tourism', label: 'Экотуризм жана конок үйү' },
        { value: 'craft', label: 'Кол өнөрчүлүк' },
        { value: 'services', label: 'Соода, логистика жана кызмат' },
      ],
      phoneLabel: 'Байланыш телефону',
      emailLabel: 'Электрондук почта',
      messageLabel: 'Кыскача сурам же максат (милдеттүү эмес)',
      messagePlaceholder: 'Кайсы багытта колдоо же өнөктөштүк издеп жатасыз?',
      submitBtn: 'Арызды жөнөтүү',
      successTitle: 'Арызыңыз кабыл алынды',
      successBody: (company, tier) =>
        `«${company}» ишканасынан «${tier}» пакети боюнча келип түшкөн арыз катталды. Биздин координатор 1 жумуш күнү ичинде сиз менен байланышат.`,
      newApplicationBtn: 'Жаңы арыз жөнөтүү',
      errors: {
        company: 'Ишкананын аталышын жазыңыз',
        director: 'Жетекчинин аты-жөнүн жазыңыз',
        phone: 'Туура телефон номерин киргизиңиз (мис: +996 700 123 456)',
        email: 'Электрондук почта дарегин туура жазыңыз',
      },
    },
    modals: {
      closeAria: 'Терезени жабуу',
      closeBtn: 'Жабуу',
      challengeTitle: 'Негизги маселе',
      solutionTitle: 'Ассоциациянын чечими',
      outcomesTitle: 'Так жыйынтыктар',
      startSimilarProject: 'Ушундай долбоор баштоо',
      foundedLabel: 'Негизделген жылы',
      directorLabel: 'Жетекчи',
      capacityLabel: 'Өндүрүш кубаттуулугу',
      employeesUnit: 'кызматкер',
      b2bTitle: 'Өнөктөштүк байланышын суроо',
      b2bSent: (company) =>
        `B2B сурамыңыз ${company} өкүлүнө жөнөтүлдү. Жакында байланышабыз.`,
      yourNamePlaceholder: 'Аты-жөнүңүз',
      yourPhonePlaceholder: '+996 700 000 000',
      sendInquiryBtn: 'Сурам жөнөтүү',
      b2bValidationError: 'Аты-жөнүңүздү жана туура телефон номериңизди жазыңыз',
      rsvpSpeakerPrefix: 'Спикер:',
      rsvpNameLabel: 'Катышуучунун аты-жөнү',
      rsvpNamePlaceholder: 'Мис: Касымов Бекзат',
      rsvpPhoneLabel: 'Телефон номери (SMS-чакыруу үчүн)',
      rsvpCancelBtn: 'Жокко чыгаруу',
      rsvpConfirmBtn: 'Орун брондоо',
      rsvpValidationError: 'Катышуучунун аты-жөнүн жана туура телефонун киргизиңиз',
      serviceKickerSuffix: 'Кызмат багыты',
      serviceDeliverablesTitle: 'Көрсөтүлүүчү негизги иштер:',
      serviceCtaBtn: 'Кеңеш алууга арыз берүү',
    },
    footer: {
      description:
        'Нарын облусунун Кочкор районундагы ишкерлерди бириктирген, аймактык өндүрүштү, экспортту жана туризмди өнүктүрүүчү көз карандысыз бирикме.',
      sectionsTitle: 'Бөлүмдөр',
      officeTitle: 'Кеңсе жана байланыш',
      address: 'Нарын облусу, Кочкор району, Кочкор айылы, Б. Исакеев көч., 25',
      hours: 'Дүйшөмбү – Жума, 09:00 – 18:00',
      copyright: '© 2026 Кочкор Бизнес Ассоциациясы. Бардык укуктар корголгон.',
      legal: 'Кыргыз Республикасы · Юстиция министрлигинде катталган',
    },
    locationSection: {
      kicker: 'Биздин дарек жана карта',
      heading: 'Ассоциациянын кеңсесине келиңиз',
      description:
        'Кочкор районунун борборунда жайгашкан кеңсебизде жеке консультациялар, мүчөлүк документтерди кабыл алуу жана ишкерлердин жумушчу жолугушуулары өткөрүлөт.',
      addressLabel: 'Дареги',
      addressValue: 'Кочкор айылы, Б. Исакеев көч., 25',
      hoursLabel: 'Иш убактысы',
      hoursValue: 'Дүйшөмбү – Жума, 09:00 – 18:00',
      phoneLabel: 'WhatsApp',
      openInMapsBtn: 'Google Картадан ачуу',
      recenterBtn: 'Кеңсени көрсөтүү',
      loadingText: 'Карта жүктөлүүдө...',
      errorText: 'Картаны жүктөө мүмкүн болгон жок. Интернет байланышын текшериңиз.',
      noKeyText: 'Кеңсенин так жайгашкан жерин жана маршрутту Google Картадан ачыңыз.',
      markerTitle: 'Кочкор Бизнес Ассоциациясы · Б. Исакеев көч., 25',
    },
    impactStats: [
      { value: '142 ишкана', label: 'Активдүү мүчө-резиденттер', context: '2026-жылдын абалы боюнча' },
      { value: '480 млн сом', label: 'Тартылган инвестиция', context: '2025–2026-жж. жеңилдетилген насыя жана гранттар' },
      { value: '18 өнөктөш', label: 'Экспорттук жана банктык келишим', context: 'ЕАЭБ, Кытай жана Европа багыттары' },
      { value: '640+ орун', label: 'Түзүлгөн туруктуу жумуш орду', context: 'Кочкор районунун 11 айыл аймагында' },
    ],
    services: [
      {
        id: "accounting",
        number: '01.',
        title: "Бухгалтердик эсеп жана салык отчеттуулугу",
        summary:
          "Ишканаңыздын бухгалтериясын жүргүзүп, салык жана статистикалык отчетторду өз убагында тапшырабыз, сиз болсо бизнесиңизди өнүктүрүүгө көңүл бурасыз.",
        deliverable: "Эсеп жүргүзүү · Отчеттор · Декларация тапшыруу",
        span: 'wide',
      },
      {
        id: "esf",
        number: '02.',
        title: "Электрондук эсеп-фактуралар (ЭЭФ)",
        summary:
          "ЭЭФ системасына туташтырып, электрондук эсеп-фактураларды салык кызматынын талаптарына ылайык жазып, коштоп турабыз.",
        deliverable: "Туташтыруу · Жазып берүү · Коштоо",
        span: 'narrow',
      },
      {
        id: "tax-consult",
        number: '03.',
        title: "Салык жана бухгалтердик эсеп боюнча кеңештер",
        summary:
          "Салык режимдери, жеңилдиктер, салык төлөөнүн мөөнөттөрү жана тартиби боюнча суроолоруңузга жооп берип, айып пулдардан сактанууга жардам беребиз.",
        deliverable: "Салык режимдери · Жеңилдиктер · Мөөнөттөр",
        span: 'narrow',
      },
      {
        id: "business-plan",
        number: '04.',
        title: "Бизнес-пландарды иштеп чыгуу",
        summary:
          "Насыя, грант алуу жана инвесторлорду тартуу үчүн эсептөөлөрү жана каржылык модели менен бизнес-пландарды даярдайбыз.",
        deliverable: "Эсептөөлөр · Каржылык модель · Банк жана грант үчүн",
        span: 'narrow',
      },
      {
        id: "ecp",
        number: '05.',
        title: "ЭСК берүү (Рутокен)",
        summary:
          "Салык кызматы, банктар жана мамлекеттик порталдар менен иштөө үчүн Рутокен ташыгычындагы электрондук санариптик кол тамганы тариздөөгө жардам беребиз.",
        deliverable: "Тариздөө · Рутокен · Орнотуу",
        span: 'narrow',
      },
      {
        id: "design",
        number: '06.',
        title: "Логотип жана этикетка дизайны",
        summary:
          "Продукцияңыз текчеде жана рынокто айырмаланып турушу үчүн логотип, фирмалык стиль жана этикеткаларды иштеп чыгабыз.",
        deliverable: "Логотип · Этикетка · Фирмалык стиль",
        span: 'narrow',
      },
      {
        id: "tenders",
        number: '07.',
        title: "Тендерлерге катышуу",
        summary:
          "Мамлекеттик сатып алууларга катышууну коштойбуз: порталда каттоо, документтерди жана тендердик арыздарды даярдоо.",
        deliverable: "Каттоо · Документтер · Арыздар",
        span: 'narrow',
      },
      {
        id: "osago",
        number: '08.',
        title: "ОСАГО",
        summary:
          "Автоунаа ээлеринин жарандык жоопкерчилигин милдеттүү камсыздандырууну тез жана ашыкча убара жок тариздейбиз.",
        deliverable: "Полис тариздөө · Кеңеш",
        span: 'narrow',
      },
      {
        id: "trainings",
        number: '09.',
        title: "Акылуу бизнес-тренингдер",
        summary:
          "Райондун ишкерлери үчүн бухгалтерия, салык, маркетинг жана бизнести башкаруу боюнча практикалык тренингдерди өткөрөбүз.",
        deliverable: "Салык · Маркетинг · Башкаруу",
        span: 'narrow',
      },
      {
        id: "advocacy",
        number: '10.',
        title: "Ишкерлердин кызыкчылыгын коргоо",
        summary:
          "Жергиликтүү бийлик жана мамлекеттик органдар менен диалогдо бизнестин кызыкчылыгын коргоп, талаштуу маселелерди чечүүгө жардам беребиз.",
        deliverable: "Бийлик менен диалог · Медиация",
        span: 'narrow',
      },
      {
        id: "markets",
        number: '11.',
        title: "Жаңы рынокторго чыгуу",
        summary:
          "Сатып алуучуларды жана өнөктөштөрдү табууга, Бишкек, ЕАЭБ жана башка өлкөлөрдүн рынокторуна чыгууга, продукцияны экспортко даярдоого жардам беребиз.",
        deliverable: "Өнөктөш издөө · ЕАЭБ · Экспорт",
        span: 'narrow',
      },
    ],
    caseStudies: [
      {
        id: 'ak-talaa-sut',
        kicker: 'Айыл чарба кайра иштетүү · 2025–2026',
        title: '«Кочкор-Сүт» кооперативинин сүт заводун модернизациялоо',
        company: '«Кочкор-Сүт» кооперативи',
        sectorId: 'agro',
        metricValue: '+165% экспорт',
        metricLabel: 'Суткасына 12 тонна сүт кайра иштетилет',
        image: CASE_STUDY_IMAGES.agro,
        imageAlt: 'Кочкордогу сүт кайра иштетүүчү кооператив цехи',
        summary:
          'Ассоциациянын көмөгү менен 28 млн сомдук жеңилдетилген жабдуу лизинги тартылып, катуу сыр жана сары май өндүрүшү ISO стандарттарына өткөрүлдү.',
        challenge:
          '2025-жылга чейин ишкана чийки сүттү муздатуу мүмкүнчүлүгү чектелүү болгондуктан сезон маалында күнүнө 3,5 тонна гана кабыл алып, даяр продукцияны район чегинен тышкары туруктуу жеткире албай келген.',
        solution:
          'Ассоциациянын аналитиктери долбоорду Кепилдик фондунун колдоосу менен агро-өнөр жай лизингине даярдады. Пастеризациялоочу 3 жаңы линия орнотулуп, Бишкектеги 14 соода түйүнү менен түз келишим түзүлдү.',
        outcomes: [
          'Сүт кабыл алуу кубаттуулугу суткасына 3,5 тоннадан 12 тоннага өстү',
          'Кочкордун 4 айылынан 190 фермердик үй-бүлөнүн сүтү келишимдик негизде сатып алынат',
          'Кайра иштетилген сыр жана майдын көлөмү 18 айда 165% га жогорулады',
        ],
      },
      {
        id: 'son-kul-cluster',
        kicker: 'Экотуризм кластери · 2025–2026',
        title: 'Соң-Көл багытындагы конок үйлөрүнүн бирдиктүү стандарты',
        company: '«Соң-Көл Көчмөн» туристтик бирикмеси',
        sectorId: 'tourism',
        metricValue: '4 800+ турист',
        metricLabel: '+110% сезондук киреше (2025-ж. жыйынтыгы)',
        image: CASE_STUDY_IMAGES.tourism,
        imageAlt: 'Соң-Көл жээгиндеги заманбап боз үй лагери жана жыгач павильону',
        summary:
          'Кочкордон Соң-Көлгө кеткен багыттагы 14 боз үй лагери жана конок үйлөрү бирдиктүү санитардык, коопсуздук жана онлайн-брондоо системасына кошулду.',
        challenge:
          'Туристтердин көбү Кочкордо токтобой түз Ысык-Көлгө өтүп кетчү, ал эми жергиликтүү конок үйлөрү эл аралык туроператорлор менен эсептешүү жана коопсуздук талаптарына жооп бере албай жаткан.',
        solution:
          'Ассоциация гиддерди англис тили жана тоо коопсуздугу боюнча окутуп, күн энергиясы менен жылытылуучу санитардык блокторду курууга чакан гранттарды уюштурду.',
        outcomes: [
          'Туристтердин Кочкордо түнөп калуу узактыгы орточо 1,2 күндөн 2,8 күнгө узарды',
          'Кластерге кирген конок үйлөрүнүн сезондук орточо кирешеси 110% га өстү',
          'Европа жана Кореядан келген 9 туроператор менен жылдык келишим бекитилди',
        ],
      },
      {
        id: 'kochkor-kiyiz',
        kicker: 'Кол өнөрчүлүк жана экспорт · 2025–2026',
        title: 'Кочкор шырдагынын Европа жана Япония рыногуна чыгышы',
        company: '«Кочкор Кийиз» уз-чеберлер кооперативи',
        sectorId: 'craft',
        metricValue: '14 өлкөгө экспорт',
        metricLabel: '85 айылдык уз-чебер туруктуу иштейт',
        image: CASE_STUDY_IMAGES.craft,
        imageAlt: 'Кочкордогу табигый жүндөн шырдак жасоочу чеберкана',
        summary:
          'Меринос жүнүн табигый боёктор менен иштетүүчү цех ачылып, шырдак жана кийиз буюмдарын эл аралык электрондук соода аянтчаларына жеткирүү жолго коюлду.',
        challenge:
          'Чеберлер продукцияны жайкы туристтик сезондо гана арзан баада сатып, кыш айларында буйрутмасыз калышчу; эл аралык почта логистикасы кымбат болгон.',
        solution:
          'Ассоциация табигый боёо технологиясын стандартташтырууга көмөктөшүп, Бишкектеги логистикалык хаб аркылуу биргелешкен экспорттук жөнөтүүлөрдү түздү.',
        outcomes: [
          'Продукция Германия, Швейцария, Япония баштаган 14 өлкөгө түз жөнөтүлөт',
          'Чеберлердин орточо айлык кирешеси жыл бою туруктуу болуп 2,1 эсеге артты',
          'Жергиликтүү кой жүнүн кайра иштетүү көлөмү жылына 18 тоннага жетти',
        ],
      },
    ],
    members: [
      {
        id: 'm1',
        name: '«Кочкор-Сүт» кооперативи',
        sectorId: 'agro',
        sectorLabel: 'Айыл чарба',
        location: 'Кочкор айылы',
        foundedYear: 2019,
        director: 'Токтогулов Мирлан',
        employees: 34,
        products: 'Катуу сыр, сары май, каймак, курут',
        capacity: '12 т сүт / суткасына',
        phone: '+996 702 41-18-90',
        email: 'mirlan@kochkorsut.kg',
        description:
          'Нарын облусундагы ири сүт кайра иштетүүчү ишканалардын бири. Продукция Бишкек жана Каракол соода түйүндөрүнө жеткирилет.',
      },
      {
        id: 'm2',
        name: '«Тоо-Бал» аарычылык чарбасы',
        sectorId: 'agro',
        sectorLabel: 'Айыл чарба',
        location: 'Чолпон айылы',
        foundedYear: 2017,
        director: 'Асанова Гүлмира',
        employees: 14,
        products: 'Эспарцет балы, тоо чөптөрүнүн балы, прополис',
        capacity: '22 т таза бал / жылына',
        phone: '+996 555 83-22-10',
        email: 'info@toobal.kg',
        description:
          '2 200 метр бийиктиктеги жайыттардан чогултулган органикалык тоо балын айнек идиштерге куюп, БАЭ жана Казакстанга экспорттойт.',
      },
      {
        id: 'm3',
        name: '«Соң-Көл Көчмөн» туристтик комплекси',
        sectorId: 'tourism',
        sectorLabel: 'Туризм',
        location: 'Кара-Суу айылы / Соң-Көл',
        foundedYear: 2020,
        director: 'Бектуров Эрмек',
        employees: 22,
        products: 'Боз үй лагери, ат минүү турлары, улуттук ашкана',
        capacity: '65 конок / бир учурда',
        phone: '+996 772 19-44-05',
        email: 'ermek@sonkulnomad.kg',
        description:
          'Күн энергиясы менен камсыздалган заманбап боз үй комплекси жана эл аралык треккинг маршруттары боюнча гиддер кызматы.',
      },
      {
        id: 'm4',
        name: '«Кочкор Кийиз» уз-чеберлер бирикмеси',
        sectorId: 'craft',
        sectorLabel: 'Кол өнөрчүлүк',
        location: 'Кочкор айылы',
        foundedYear: 2016,
        director: 'Жумалиева Каныкей',
        employees: 85,
        products: 'Шырдак, ала кийиз, табигый жүн кездемелер',
        capacity: '450+ даана шырдак / жылына',
        phone: '+996 708 64-09-31',
        email: 'craft@kochkorkiyiz.kg',
        description:
          'Салттуу оюу-чийүүлөрдү сактап, табигый боёктор менен колго тигилген шырдактарды дүйнөлүк галереяларга сунуштайт.',
      },
      {
        id: 'm5',
        name: '«Көл-Үкөк Тур» конок үйү',
        sectorId: 'tourism',
        sectorLabel: 'Туризм',
        location: 'Төлөк айылы',
        foundedYear: 2021,
        director: 'Сыдыков Алмаз',
        employees: 11,
        products: 'Тоо туризми, фото-турлар, трансфер кызматы',
        capacity: '32 конок / күнүнө',
        phone: '+996 500 31-75-42',
        email: 'almaz@kolukok.kg',
        description:
          'Көл-Үкөк көлүнө жөө жана ат үстүндөгү маршруттарды уюштурган сертификатталган конок үйү.',
      },
      {
        id: 'm6',
        name: '«Сары-Булак Эт» фермердик чарбасы',
        sectorId: 'agro',
        sectorLabel: 'Айыл чарба',
        location: 'Сары-Булак айылы',
        foundedYear: 2018,
        director: 'Исаков Нурбек',
        employees: 27,
        products: 'Экологиялык таза эт, муздатылган козу эти, тери',
        capacity: '180 т эт / жылына',
        phone: '+996 701 92-11-64',
        email: 'nurbek@sarybulak.kg',
        description:
          'Бордоп семиртүү комплекси жана ветеринардык талаптарга жооп берген заманбап муздаткыч кампасы бар ишкана.',
      },
      {
        id: 'm7',
        name: '«Теңир-Тоо Транс» логистикалык борбору',
        sectorId: 'services',
        sectorLabel: 'Кызмат көрсөтүү',
        location: 'Кочкор айылы (Айланма жол)',
        foundedYear: 2022,
        director: 'Мамбетов Данияр',
        employees: 19,
        products: 'Жүк ташуу, муздаткыч фуралар, кампа кызматы',
        capacity: '14 жүк унаасы (Бишкек–Нарын–Торугарт)',
        phone: '+996 550 47-80-15',
        email: 'logistics@tenirttoo.kg',
        description:
          'Айыл чарба продукциясын температуралык режимде Бишкекке жана чек ара өткөрүү пункттарына үзгүлтүксүз жеткирет.',
      },
      {
        id: 'm8',
        name: '«Ак-Мөңгү» устаканасы',
        sectorId: 'craft',
        sectorLabel: 'Кол өнөрчүлүк',
        location: 'Семиз-Бел айылы',
        foundedYear: 2020,
        director: 'Керимов Талант',
        employees: 16,
        products: 'Боз үй жыгачы (кереге, уук, түндүк), эмерек',
        capacity: '60 боз үй комплекти / жылына',
        phone: '+996 778 25-60-98',
        email: 'talant@akmongu.kg',
        description:
          'Жергиликтүү тал жана карагайдан сапаттуу боз үй сөөгүн жасап, республика боюнча этно-комплекстерге жеткирет.',
      },
    ],
    events: [
      {
        id: 'ev1',
        date: '14 Декабрь, 2026',
        time: '10:00 – 15:30',
        format: 'Практикалык семинар',
        title: 'ЕАЭБ рынокторуна сүт жана эт азыктарын экспорттоо талаптары',
        location: 'Кочкор Бизнес Борбору, Чоң зал',
        speaker: 'Сапарова Айжан · Экспорт боюнча эл аралык эксперт',
        seatsLeft: 14,
      },
      {
        id: 'ev2',
        date: '21 Декабрь, 2026',
        time: '14:00 – 17:00',
        format: 'Финансылык форум',
        title: '2027-жылдагы агро-лизинг жана Кепилдик фондунун жаңы программалары',
        location: 'Кочкор райондук маданият үйү',
        speaker: 'Өнөктөш банктардын кредиттик департамент жетекчилери',
        seatsLeft: 28,
      },
      {
        id: 'ev3',
        date: '16 Январь, 2027',
        time: '11:00 – 16:00',
        format: 'B2B жолугушуу',
        title: 'Соң-Көл туризм сезону 2027: Бишкек туроператорлору менен келишим түзүү',
        location: 'Кочкор Бизнес Борбору, 2-кабат',
        speaker: 'Кыргыз Туроператорлор Ассоциациясынын өкүлдөрү',
        seatsLeft: 9,
      },
    ],
    tiers: [
      {
        id: 'small',
        name: 'Кичи бизнес',
        audience: 'Жеке ишкерлер, фермердик чарбалар жана конок үйлөрү (1–10 кызматкер)',
        monthlyFee: '1 500 сом',
        annualNote: 'Жылдык төлөмдө 15 000 сом (2 ай акысыз)',
        features: [
          'Ай сайынкы салык жана укуктук консультациялар',
          'Ассоциациянын расмий реестрине киргизүү',
          'Семинарларга жана B2B жолугушууларга акысыз катышуу',
        ],
      },
      {
        id: 'medium',
        name: 'Орто бизнес',
        audience: 'Кооперативдер, кайра иштетүү цехтери жана тур-компаниялар (11–40 кызматкер)',
        monthlyFee: '3 500 сом',
        annualNote: 'Жылдык төлөмдө 35 000 сом (2 ай акысыз)',
        features: [
          'Банктык насыя жана грантка бизнес-план даярдап берүү',
          'Сертификация жана экспорттук таңгактоо боюнча жеке коштоо',
          'Республикалык жана эл аралык көргөзмөлөрдө стенд орундугу',
        ],
      },
      {
        id: 'enterprise',
        name: 'Ири ишкана',
        audience: 'Агро-өнөр жай комплекстери, логистика жана курулуш компаниялары (40+ кызматкер)',
        monthlyFee: '7 000 сом',
        annualNote: 'Индивидуалдуу өнөктөштүк келишими каралган',
        features: [
          'Ассоциациянын Байкоочу кеңешинде добуш берүү укугу',
          'Инвесторлор менен жеке сүйлөшүүлөрдү уюштуруу',
          'Аймактык экономикалык демилгелерди илгерилетүү',
        ],
      },
    ],
    testimonial: {
      quote:
        '2025-жылга чейин цехибиздеги жабдууну жаңыртууга күрөө жетишпей, банктардан 3 жолу баш тартуу алганбыз. Ассоциация Кепилдик фонду аркылуу документтерди туура түзүп берип, 14 млн сомдук жеңилдетилген насыя ачылды. Азыр күнүнө 3,5 эсе көп сүт иштетип, Бишкектин 14 дүкөнүнө сыр жеткирип жатабыз.',
      author: 'Мирлан Токтогулов',
      role: 'Төрага',
      organization: '«Кочкор-Сүт» кооперативи',
      outcome: 'Суткалык өндүрүш 3,5 тоннадан 12 тоннага жогорулады',
    },
  },

  ru: {
    metaTitle: 'Бизнес-ассоциация Кочкор — Региональная деловая платформа',
    brandShort: 'Кочкор Бизнес',
    brandFull: 'Бизнес-ассоциация Кочкор',
    nav: {
      services: 'Направления',
      projects: 'Проекты',
      directory: 'Резиденты',
      events: 'События',
      location: 'Локация',
      joinCta: 'Вступить',
      openMenu: 'Открыть меню',
      closeMenu: 'Закрыть меню',
      navAriaLabel: 'Основная навигация',
    },
    hero: {
      kicker: 'Кочкорский район · Нарынская область · С 2025 года',
      headline: 'Устойчивая деловая платформа, объединяющая предпринимателей Кочкора',
      description:
        'Помогаем местным предприятиям в сфере агропереработки, экотуризма, ремесел и торговли выходить на экспортные рынки, привлекать льготное финансирование и получать юридическое сопровождение.',
      primaryCta: 'Вступить в ассоциацию',
      secondaryLink: 'Реестр резидентов',
      imageAlt: 'Современный региональный бизнес-центр в Кочкорской долине на фоне гор Тянь-Шаня',
      imageFallback: 'Бизнес-центр Кочкор',
      languageLabel: 'Выбор языка',
    },
    servicesSection: {
      kicker: 'Направления работы',
      heading: 'Практические инструменты для роста вашего бизнеса',
      actionLabel: 'Консультация',
    },
    projectsSection: {
      kicker: 'Реализованные проекты',
      heading: 'Измеримые результаты в производстве и туризме Кочкора',
      subtext:
        'Изучите показатели привлеченного финансирования и производственного роста по ключевым проектам.',
      detailsBtn: 'Подробнее',
    },
    directorySection: {
      kicker: 'Надежные партнеры',
      heading: 'Реестр компаний-резидентов ассоциации',
      countLabel: (shown, total) => `Показано: ${shown} из ${total} компаний`,
      filterAriaLabel: 'Фильтрация по отрасли',
      searchPlaceholder: 'Поиск по компании, продукции или селу...',
      searchAriaLabel: 'Поиск среди резидентов',
      clearSearchLabel: 'Очистить поиск',
      emptyTitle: 'По вашему запросу компании не найдены',
      emptyDesc: 'Попробуйте изменить поисковый запрос или выберите все отрасли.',
      resetBtn: 'Сбросить фильтр',
      yearSuffix: ' г.',
      sectorLabels: {
        all: 'Все',
        agro: 'Сельское хозяйство',
        tourism: 'Туризм',
        craft: 'Ремесла',
        services: 'Услуги и логистика',
      },
    },
    eventsSection: {
      kicker: 'Деловой форум и обучение',
      heading: 'Ближайшие мероприятия и B2B-встречи',
      imageAlt: 'Рабочее совещание предпринимателей Кочкорской бизнес-ассоциации',
      imageFallback: 'Совещание предпринимателей Кочкора',
      seatsLabel: 'Свободных мест',
      registeredBadge: 'Вы записаны',
      registerBtn: 'Записаться',
    },
    membershipSection: {
      kicker: 'Членство в ассоциации',
      heading: 'Выберите формат участия под масштаб вашей компании',
      description:
        'Членские взносы направляются на региональную аналитику, правовую защиту предпринимателей и продвижение экспортного потенциала Кочкора.',
      perMonth: '/ мес',
      formTitle: 'Заявка на вступление',
      selectedTierLabel: 'Выбранный тариф:',
      companyLabel: 'Название компании',
      companyPlaceholder: 'Напр.: ОсОО «Тоо-Бал»',
      directorLabel: 'ФИО руководителя',
      directorPlaceholder: 'Напр.: Асанова Гульмира',
      sectorLabel: 'Отрасль деятельности',
      sectorOptions: [
        { value: 'agro', label: 'Сельское хозяйство и переработка' },
        { value: 'tourism', label: 'Экотуризм и гостевые дома' },
        { value: 'craft', label: 'Ремесленное производство' },
        { value: 'services', label: 'Торговля, логистика и услуги' },
      ],
      phoneLabel: 'Контактный телефон',
      emailLabel: 'Электронная почта',
      messageLabel: 'Краткий запрос или цель (необязательно)',
      messagePlaceholder: 'Какая поддержка или партнерство вам интересны?',
      submitBtn: 'Отправить заявку',
      successTitle: 'Заявка принята',
      successBody: (company, tier) =>
        `Заявка от компании «${company}» по тарифу «${tier}» зарегистрирована. Наш координатор свяжется с вами в течение 1 рабочего дня.`,
      newApplicationBtn: 'Отправить новую заявку',
      errors: {
        company: 'Укажите название компании',
        director: 'Укажите ФИО руководителя',
        phone: 'Введите корректный номер телефона (напр.: +996 700 123 456)',
        email: 'Введите корректный адрес электронной почты',
      },
    },
    modals: {
      closeAria: 'Закрыть окно',
      closeBtn: 'Закрыть',
      challengeTitle: 'Исходная задача',
      solutionTitle: 'Решение ассоциации',
      outcomesTitle: 'Ключевые результаты',
      startSimilarProject: 'Запустить похожий проект',
      foundedLabel: 'Год основания',
      directorLabel: 'Руководитель',
      capacityLabel: 'Производственная мощность',
      employeesUnit: 'сотрудников',
      b2bTitle: 'Запросить деловой контакт',
      b2bSent: (company) =>
        `Ваш B2B-запрос передан представителю ${company}. Мы свяжемся с вами в ближайшее время.`,
      yourNamePlaceholder: 'Ваше имя',
      yourPhonePlaceholder: '+996 700 000 000',
      sendInquiryBtn: 'Отправить запрос',
      b2bValidationError: 'Укажите имя и корректный номер телефона',
      rsvpSpeakerPrefix: 'Спикер:',
      rsvpNameLabel: 'ФИО участника',
      rsvpNamePlaceholder: 'Напр.: Касымов Бекзат',
      rsvpPhoneLabel: 'Номер телефона (для SMS-приглашения)',
      rsvpCancelBtn: 'Отмена',
      rsvpConfirmBtn: 'Забронировать место',
      rsvpValidationError: 'Укажите ФИО участника и корректный номер телефона',
      serviceKickerSuffix: 'Направление поддержки',
      serviceDeliverablesTitle: 'Основные форматы работы:',
      serviceCtaBtn: 'Подать заявку на консультацию',
    },
    footer: {
      description:
        'Независимое объединение предпринимателей Кочкорского района Нарынской области, развивающее местное производство, экспорт и устойчивый туризм.',
      sectionsTitle: 'Разделы',
      officeTitle: 'Офис и контакты',
      address: 'Нарынская область, Кочкорский район, с. Кочкор, ул. Б. Исакеева, 25',
      hours: 'Понедельник – Пятница, 09:00 – 18:00',
      copyright: '© 2026 Бизнес-ассоциация Кочкор. Все права защищены.',
      legal: 'Кыргызская Республика · Зарегистрировано в Минюсте КР',
    },
    locationSection: {
      kicker: 'Адрес и карта проезда',
      heading: 'Офис ассоциации в центре Кочкора',
      description:
        'В нашем офисе проводятся очные консультации по финансированию и экспорту, прием заявок на вступление и рабочие встречи предпринимателей района.',
      addressLabel: 'Адрес офиса',
      addressValue: 'с. Кочкор, ул. Б. Исакеева, 25',
      hoursLabel: 'График работы',
      hoursValue: 'Понедельник – Пятница, 09:00 – 18:00',
      phoneLabel: 'WhatsApp',
      openInMapsBtn: 'Открыть в Google Картах',
      recenterBtn: 'Показать офис',
      loadingText: 'Загрузка карты...',
      errorText: 'Не удалось загрузить данные карты. Проверьте подключение к сети.',
      noKeyText: 'Точное расположение офиса и маршрут откройте в Google Картах.',
      markerTitle: 'Бизнес-ассоциация Кочкор · ул. Б. Исакеева, 25',
    },
    impactStats: [
      { value: '142 компании', label: 'Активные компании-резиденты', context: 'По данным на 2026 год' },
      { value: '480 млн сом', label: 'Привлечено инвестиций', context: 'Льготные кредиты и гранты за 2025–2026 гг.' },
      { value: '18 партнеров', label: 'Экспортные и банковские соглашения', context: 'Направления ЕАЭС, Китай и Европа' },
      { value: '640+ мест', label: 'Создано постоянных рабочих мест', context: 'В 11 айыльных аймаках района' },
    ],
    services: [
      {
        id: "accounting",
        number: '01.',
        title: "Бухгалтерский учёт и налоговая отчётность",
        summary:
          "Ведём бухгалтерию вашего предприятия и вовремя сдаём налоговую и статистическую отчётность, чтобы вы могли сосредоточиться на развитии бизнеса.",
        deliverable: "Ведение учёта · Отчётность · Сдача деклараций",
        span: 'wide',
      },
      {
        id: "esf",
        number: '02.',
        title: "Электронные счета-фактуры (ЭСФ)",
        summary:
          "Подключаем к системе ЭСФ, выписываем и сопровождаем электронные счета-фактуры в соответствии с требованиями налоговой службы.",
        deliverable: "Подключение · Выписка · Сопровождение",
        span: 'narrow',
      },
      {
        id: "tax-consult",
        number: '03.',
        title: "Консультации по налогам и бухучёту",
        summary:
          "Отвечаем на вопросы о режимах налогообложения, льготах, сроках и порядке уплаты налогов, помогаем избежать штрафов.",
        deliverable: "Налоговые режимы · Льготы · Сроки",
        span: 'narrow',
      },
      {
        id: "business-plan",
        number: '04.',
        title: "Разработка бизнес-планов",
        summary:
          "Готовим бизнес-планы для получения кредитов, грантов и привлечения инвесторов с расчётами и финансовой моделью.",
        deliverable: "Расчёты · Финмодель · Для банков и грантов",
        span: 'narrow',
      },
      {
        id: "ecp",
        number: '05.',
        title: "Выдача ЭЦП (Рутокен)",
        summary:
          "Помогаем оформить электронную цифровую подпись на носителе Рутокен для работы с налоговой, банками и госпорталами.",
        deliverable: "Оформление · Рутокен · Настройка",
        span: 'narrow',
      },
      {
        id: "design",
        number: '06.',
        title: "Логотипы и дизайн этикеток",
        summary:
          "Разрабатываем логотипы, фирменный стиль и этикетки для вашей продукции, чтобы она выделялась на полке и рынке.",
        deliverable: "Логотип · Этикетка · Фирменный стиль",
        span: 'narrow',
      },
      {
        id: "tenders",
        number: '07.',
        title: "Участие в тендерах",
        summary:
          "Сопровождаем участие в государственных закупках: регистрация на портале, подготовка документов и тендерных заявок.",
        deliverable: "Регистрация · Документы · Заявки",
        span: 'narrow',
      },
      {
        id: "osago",
        number: '08.',
        title: "ОСАГО",
        summary:
          "Оформляем обязательное страхование гражданской ответственности владельцев автотранспорта быстро и без лишних поездок.",
        deliverable: "Оформление полиса · Консультация",
        span: 'narrow',
      },
      {
        id: "trainings",
        number: '09.',
        title: "Платные бизнес-тренинги",
        summary:
          "Проводим практические тренинги по бухгалтерии, налогам, маркетингу и управлению бизнесом для предпринимателей района.",
        deliverable: "Налоги · Маркетинг · Управление",
        span: 'narrow',
      },
      {
        id: "advocacy",
        number: '10.',
        title: "Защита интересов предпринимателей",
        summary:
          "Представляем интересы бизнеса в диалоге с органами местной власти и государственными структурами, помогаем решать спорные вопросы.",
        deliverable: "Диалог с властью · Медиация",
        span: 'narrow',
      },
      {
        id: "markets",
        number: '11.',
        title: "Выход на новые рынки",
        summary:
          "Помогаем найти покупателей и партнёров, выйти на рынки Бишкека, ЕАЭС и других стран, подготовить продукцию к экспорту.",
        deliverable: "Поиск партнёров · ЕАЭС · Экспорт",
        span: 'narrow',
      },
    ],
    caseStudies: [
      {
        id: 'ak-talaa-sut',
        kicker: 'Агропереработка · 2025–2026',
        title: 'Модернизация молочного завода кооператива «Кочкор-Сут»',
        company: 'Кооператив «Кочкор-Сут»',
        sectorId: 'agro',
        metricValue: '+165% экспорт',
        metricLabel: 'Переработка до 12 тонн молока в сутки',
        image: CASE_STUDY_IMAGES.agro,
        imageAlt: 'Цех молочного кооператива по переработке молока в Кочкоре',
        summary:
          'При содействии ассоциации привлечен льготный лизинг оборудования на 28 млн сомов, а производство твердых сыров и масла переведено на стандарты ISO.',
        challenge:
          'До 2025 года из-за нехватки холодильных мощностей предприятие принимало лишь 3,5 тонны сырья в сутки в сезон и не могло стабильно поставлять готовую продукцию за пределы района.',
        solution:
          'Аналитики ассоциации подготовили заявку на агролизинг при поддержке Гарантийного фонда. Установлены 3 линии пастеризации и заключены прямые контракты с 14 торговыми сетями Бишкека.',
        outcomes: [
          'Мощность приемки выросла с 3,5 до 12 тонн молока в сутки',
          'Налажена контрактная закупка молока у 190 фермерских семей из 4 сел района',
          'Объем выпуска сыра и сливочного масла вырос на 165% за 18 месяцев',
        ],
      },
      {
        id: 'son-kul-cluster',
        kicker: 'Туристический кластер · 2025–2026',
        title: 'Единый стандарт гостевых домов маршрута Сон-Куль',
        company: 'Объединение «Сон-Куль Кочмон»',
        sectorId: 'tourism',
        metricValue: '4 800+ туристов',
        metricLabel: '+110% сезонной выручки (итоги 2025 г.)',
        image: CASE_STUDY_IMAGES.tourism,
        imageAlt: 'Юрточный лагерь и деревянный туристический павильон на берегу озера Сон-Куль',
        summary:
          '14 юрточных лагерей и гостевых домов на направлении Кочкор–Сон-Куль объединились под едиными стандартами сервиса, безопасности и онлайн-бронирования.',
        challenge:
          'Большинство туристов проезжали Кочкор транзитом в сторону Иссык-Куля, а локальные гостевые дома не соответствовали требованиям безопасности международных туроператоров.',
        solution:
          'Ассоциация организовала курсы английского языка и горной безопасности для гидов, а также помогла получить мини-гранты на солнечные санитарные блоки.',
        outcomes: [
          'Среднее время пребывания туристов в районе выросло с 1,2 до 2,8 суток',
          'Сезонный доход участников кластера увеличился в среднем на 110%',
          'Подписаны годовые контракты с 9 туроператорами из Европы и Южной Кореи',
        ],
      },
      {
        id: 'kochkor-kiyiz',
        kicker: 'Ремесла и экспорт · 2025–2026',
        title: 'Выход кочкорских шырдаков на рынки Европы и Японии',
        company: 'Кооператив мастериц «Кочкор Кийиз»',
        sectorId: 'craft',
        metricValue: 'Экспорт в 14 стран',
        metricLabel: 'Постоянная занятость для 85 сельских мастериц',
        image: CASE_STUDY_IMAGES.craft,
        imageAlt: 'Мастерская по изготовлению традиционных войлочных ковров шырдак в Кочкоре',
        summary:
          'Открыт цех натурального окрашивания мериносовой шерсти, налажена системная отправка войлочных ковров и изделий на международные маркетплейсы.',
        challenge:
          'Мастерицы продавали изделия только в короткий летний сезон и оставались без заказов зимой из-за высокой стоимости индивидуальной международной доставки.',
        solution:
          'Ассоциация стандартизировала технологию натурального окрашивания и организовала консолидированные экспортные отправки через логистический хаб в Бишкеке.',
        outcomes: [
          'Продукция напрямую экспортируется в 14 стран, включая Германию, Швейцарию и Японию',
          'Средний годовой доход мастериц вырос в 2,1 раза благодаря круглогодичным заказам',
          'Объем переработки местной овечьей шерсти достиг 18 тонн в год',
        ],
      },
    ],
    members: [
      {
        id: 'm1',
        name: 'Кооператив «Кочкор-Сут»',
        sectorId: 'agro',
        sectorLabel: 'Сельское хозяйство',
        location: 'с. Кочкор',
        foundedYear: 2019,
        director: 'Токтогулов Мирлан',
        employees: 34,
        products: 'Твердые сыры, сливочное масло, сметана, курут',
        capacity: '12 т молока / сутки',
        phone: '+996 702 41-18-90',
        email: 'mirlan@kochkorsut.kg',
        description:
          'Одно из ведущих молокоперерабатывающих предприятий Нарынской области с прямыми поставками в торговые сети Бишкека и Каракола.',
      },
      {
        id: 'm2',
        name: 'Пасечное хозяйство «Тоо-Бал»',
        sectorId: 'agro',
        sectorLabel: 'Сельское хозяйство',
        location: 'с. Чолпон',
        foundedYear: 2017,
        director: 'Асанова Гульмира',
        employees: 14,
        products: 'Эспарцетовый мед, высокогорное разнотравье, прополис',
        capacity: '22 т меда / год',
        phone: '+996 555 83-22-10',
        email: 'info@toobal.kg',
        description:
          'Собирает органический горный мед на пастбищах на высоте 2 200 м, фасует в экспортную тару и поставляет в ОАЭ и Казахстан.',
      },
      {
        id: 'm3',
        name: 'Туркомплекс «Сон-Куль Кочмон»',
        sectorId: 'tourism',
        sectorLabel: 'Туризм',
        location: 'с. Кара-Суу / оз. Сон-Куль',
        foundedYear: 2020,
        director: 'Бектуров Эрмек',
        employees: 22,
        products: 'Юрточный лагерь, конные маршруты, национальная кухня',
        capacity: '65 гостей одновременно',
        phone: '+996 772 19-44-05',
        email: 'ermek@sonkulnomad.kg',
        description:
          'Современный юрточный комплекс с автономным солнечным энергоснабжением и сертифицированными гидами для треккинга.',
      },
      {
        id: 'm4',
        name: 'Объединение «Кочкор Кийиз»',
        sectorId: 'craft',
        sectorLabel: 'Ремесла',
        location: 'с. Кочкор',
        foundedYear: 2016,
        director: 'Жумалиева Каныкей',
        employees: 85,
        products: 'Шырдаки, ала-кийиз, изделия из натуральной шерсти',
        capacity: '450+ ковров / год',
        phone: '+996 708 64-09-31',
        email: 'craft@kochkorkiyiz.kg',
        description:
          'Объединяет сельских мастериц, создающих традиционные войлочные ковры с природными красителями для международных галерей.',
      },
      {
        id: 'm5',
        name: 'Гостевой дом «Кель-Укок Тур»',
        sectorId: 'tourism',
        sectorLabel: 'Туризм',
        location: 'с. Телек',
        foundedYear: 2021,
        director: 'Сыдыков Алмаз',
        employees: 11,
        products: 'Горный туризм, фототуры, трансфер по региону',
        capacity: '32 гостя / день',
        phone: '+996 500 31-75-42',
        email: 'almaz@kolukok.kg',
        description:
          'Сертифицированный гостевой дом, организующий пешие и конные туры к высокогорному озеру Кель-Укок.',
      },
      {
        id: 'm6',
        name: 'Фермерское хозяйство «Сары-Булак Эт»',
        sectorId: 'agro',
        sectorLabel: 'Сельское хозяйство',
        location: 'с. Сары-Булак',
        foundedYear: 2018,
        director: 'Исаков Нурбек',
        employees: 27,
        products: 'Экологически чистое мясо, охлажденная ягнятина, сырье',
        capacity: '180 т мяса / год',
        phone: '+996 701 92-11-64',
        email: 'nurbek@sarybulak.kg',
        description:
          'Откормочный комплекс с современным холодильным терминалом, соответствующим ветеринарным требованиям ЕАЭС.',
      },
      {
        id: 'm7',
        name: 'Логистический центр «Тенир-Тоо Транс»',
        sectorId: 'services',
        sectorLabel: 'Услуги и логистика',
        location: 'с. Кочкор (Объездная)',
        foundedYear: 2022,
        director: 'Мамбетов Данияр',
        employees: 19,
        products: 'Грузоперевозки, рефрижераторы, складское хранение',
        capacity: '14 фур (Бишкек–Нарын–Торугарт)',
        phone: '+996 550 47-80-15',
        email: 'logistics@tenirttoo.kg',
        description:
          'Обеспечивает бесперебойную доставку сельхозпродукции в температурном режиме в Бишкек и к пограничным пунктам.',
      },
      {
        id: 'm8',
        name: 'Мастерская «Ак-Монгу»',
        sectorId: 'craft',
        sectorLabel: 'Ремесла',
        location: 'с. Семиз-Бел',
        foundedYear: 2020,
        director: 'Керимов Талант',
        employees: 16,
        products: 'Деревянный каркас юрт (кереге, уук, тундук), мебель',
        capacity: '60 комплектов юрт / год',
        phone: '+996 778 25-60-98',
        email: 'talant@akmongu.kg',
        description:
          'Производит прочные деревянные конструкции юрт из местной ивы и сосны для этно-комплексов по всей стране.',
      },
    ],
    events: [
      {
        id: 'ev1',
        date: '14 декабря 2026',
        time: '10:00 – 15:30',
        format: 'Практический семинар',
        title: 'Требования к экспорту молочной и мясной продукции на рынки ЕАЭС',
        location: 'Бизнес-центр Кочкор, Большой зал',
        speaker: 'Сапарова Айжан · Международный эксперт по экспорту',
        seatsLeft: 14,
      },
      {
        id: 'ev2',
        date: '21 декабря 2026',
        time: '14:00 – 17:00',
        format: 'Финансовый форум',
        title: 'Агролизинг 2027 и новые программы Гарантийного фонда',
        location: 'Районный дом культуры, Кочкор',
        speaker: 'Руководители кредитных департаментов банков-партнеров',
        seatsLeft: 28,
      },
      {
        id: 'ev3',
        date: '16 января 2027',
        time: '11:00 – 16:00',
        format: 'B2B-встреча',
        title: 'Туристический сезон Сон-Куль 2027: контракты с туроператорами Бишкека',
        location: 'Бизнес-центр Кочкор, 2 этаж',
        speaker: 'Представители Ассоциации туроператоров Кыргызстана',
        seatsLeft: 9,
      },
    ],
    tiers: [
      {
        id: 'small',
        name: 'Малый бизнес',
        audience: 'ИП, фермерские хозяйства и гостевые дома (1–10 сотрудников)',
        monthlyFee: '1 500 сом',
        annualNote: 'При оплате за год 15 000 сом (2 месяца бесплатно)',
        features: [
          'Ежемесячные налоговые и юридические консультации',
          'Включение в официальный реестр резидентов ассоциации',
          'Бесплатное участие в семинарах и B2B-встречах',
        ],
      },
      {
        id: 'medium',
        name: 'Средний бизнес',
        audience: 'Кооперативы, перерабатывающие цеха и туркомпании (11–40 сотрудников)',
        monthlyFee: '3 500 сом',
        annualNote: 'При оплате за год 35 000 сом (2 месяца бесплатно)',
        features: [
          'Подготовка бизнес-планов под банковский кредит и гранты',
          'Персональное сопровождение по сертификации и экспортной упаковке',
          'Выставочное место на республиканских и зарубежных ярмарках',
        ],
      },
      {
        id: 'enterprise',
        name: 'Крупный бизнес',
        audience: 'Агропромышленные комплексы, логистика и строительство (40+ сотрудников)',
        monthlyFee: '7 000 сом',
        annualNote: 'Предусмотрено индивидуальное партнерское соглашение',
        features: [
          'Право голоса в Наблюдательном совете ассоциации',
          'Организация прямых переговоров с профильными инвесторами',
          'Продвижение региональных экономических инициатив',
        ],
      },
    ],
    testimonial: {
      quote:
        'До 2025 года нам не хватало залога для обновления цеха, и банки трижды отказывали в кредите. Ассоциация помогла грамотно оформить заявку через Гарантийный фонд, и мы получили льготное финансирование на 14 млн сомов. Сейчас перерабатываем в 3,5 раза больше молока и поставляем сыр в 14 магазинов Бишкека.',
      author: 'Мирлан Токтогулов',
      role: 'Председатель',
      organization: 'Кооператив «Кочкор-Сут»',
      outcome: 'Суточная переработка выросла с 3,5 до 12 тонн',
    },
  },

  en: {
    metaTitle: 'Kochkor Business Association — Regional Enterprise Network',
    brandShort: 'Kochkor Business',
    brandFull: 'Kochkor Business Association',
    nav: {
      services: 'Services',
      projects: 'Projects',
      directory: 'Directory',
      events: 'Events',
      location: 'Location',
      joinCta: 'Join Us',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      navAriaLabel: 'Main navigation',
    },
    hero: {
      kicker: 'Kochkor District · Naryn Region · Since 2025',
      headline: 'A resilient economic platform uniting Kochkor entrepreneurs',
      description:
        'We connect local agribusinesses, eco-tourism operators, artisan cooperatives, and logistics firms with export markets, concessional financing, and practical legal advocacy.',
      primaryCta: 'Become a Member',
      secondaryLink: 'Member Directory',
      imageAlt: 'Modern regional business hub nestled in the Kochkor mountain valley beneath the Tien Shan peaks',
      imageFallback: 'Kochkor Business Hub',
      languageLabel: 'Select language',
    },
    servicesSection: {
      kicker: 'Core Capabilities',
      heading: 'Practical support built for local business growth',
      actionLabel: 'Request Advice',
    },
    projectsSection: {
      kicker: 'Proven Impact',
      heading: 'Measurable outcomes across Kochkor production and tourism',
      subtext:
        'Explore verified financing volumes and operational growth across our flagship district projects.',
      detailsBtn: 'Case Details',
    },
    directorySection: {
      kicker: 'Trusted Partners',
      heading: 'Verified Association Member Directory',
      countLabel: (shown, total) => `Showing ${shown} of ${total} companies`,
      filterAriaLabel: 'Filter by industry sector',
      searchPlaceholder: 'Search by company, product, or village...',
      searchAriaLabel: 'Search member directory',
      clearSearchLabel: 'Clear search',
      emptyTitle: 'No member companies match your search',
      emptyDesc: 'Try adjusting your search keywords or selecting all sectors.',
      resetBtn: 'Reset Filters',
      yearSuffix: '',
      sectorLabels: {
        all: 'All',
        agro: 'Agribusiness',
        tourism: 'Tourism',
        craft: 'Crafts & Textiles',
        services: 'Logistics & Services',
      },
    },
    eventsSection: {
      kicker: 'Business Forum & Workshops',
      heading: 'Upcoming Workshops and B2B Matchmaking',
      imageAlt: 'Kochkor entrepreneurs collaborating during an association council meeting',
      imageFallback: 'Kochkor Business Forum Meeting',
      seatsLabel: 'Seats left',
      registeredBadge: 'Registered',
      registerBtn: 'Register',
    },
    membershipSection: {
      kicker: 'Association Membership',
      heading: 'Select a tier tailored to your company scale',
      description:
        'Membership dues directly fund regional market research, legal defense, and export promotion for Kochkor producers.',
      perMonth: '/ mo',
      formTitle: 'Membership Application',
      selectedTierLabel: 'Selected tier:',
      companyLabel: 'Company Name',
      companyPlaceholder: 'e.g. Too-Bal LLC',
      directorLabel: 'Director Full Name',
      directorPlaceholder: 'e.g. Gulmira Asanova',
      sectorLabel: 'Primary Sector',
      sectorOptions: [
        { value: 'agro', label: 'Agriculture & Food Processing' },
        { value: 'tourism', label: 'Eco-Tourism & Hospitality' },
        { value: 'craft', label: 'Artisan Crafts & Wool' },
        { value: 'services', label: 'Trade, Logistics & Services' },
      ],
      phoneLabel: 'Phone Number',
      emailLabel: 'Email Address',
      messageLabel: 'Brief Inquiry or Goal (optional)',
      messagePlaceholder: 'What support or B2B partnerships are you looking for?',
      submitBtn: 'Submit Application',
      successTitle: 'Application Received',
      successBody: (company, tier) =>
        `Your application from "${company}" for the "${tier}" tier has been logged. Our coordinator will reach out within 1 business day.`,
      newApplicationBtn: 'Submit Another Application',
      errors: {
        company: 'Please enter your company name',
        director: 'Please enter the director’s full name',
        phone: 'Enter a valid phone number (e.g. +996 700 123 456)',
        email: 'Enter a valid email address',
      },
    },
    modals: {
      closeAria: 'Close modal',
      closeBtn: 'Close',
      challengeTitle: 'Operational Challenge',
      solutionTitle: 'Association Intervention',
      outcomesTitle: 'Verified Outcomes',
      startSimilarProject: 'Start a Similar Project',
      foundedLabel: 'Founded',
      directorLabel: 'Director',
      capacityLabel: 'Annual / Daily Capacity',
      employeesUnit: 'employees',
      b2bTitle: 'Request B2B Introduction',
      b2bSent: (company) =>
        `Your B2B inquiry has been forwarded to ${company}. Our team will follow up shortly.`,
      yourNamePlaceholder: 'Your full name',
      yourPhonePlaceholder: '+996 700 000 000',
      sendInquiryBtn: 'Send Request',
      b2bValidationError: 'Please enter your name and a valid phone number',
      rsvpSpeakerPrefix: 'Speaker:',
      rsvpNameLabel: 'Participant Full Name',
      rsvpNamePlaceholder: 'e.g. Bekzat Kasymov',
      rsvpPhoneLabel: 'Phone Number (for SMS confirmation)',
      rsvpCancelBtn: 'Cancel',
      rsvpConfirmBtn: 'Confirm Seat',
      rsvpValidationError: 'Please enter your full name and a valid phone number',
      serviceKickerSuffix: 'Service Area',
      serviceDeliverablesTitle: 'Key Deliverables:',
      serviceCtaBtn: 'Apply for Consultation',
    },
    footer: {
      description:
        'An independent business association uniting entrepreneurs of Kochkor District, Naryn Region to advance local manufacturing, exports, and sustainable tourism.',
      sectionsTitle: 'Navigation',
      officeTitle: 'Office & Contact',
      address: '25 B. Isakeev St, Kochkor Village, Naryn Region, Kyrgyzstan',
      hours: 'Monday – Friday, 09:00 – 18:00',
      copyright: '© 2026 Kochkor Business Association. All rights reserved.',
      legal: 'Kyrgyz Republic · Officially Registered Non-Profit Union',
    },
    locationSection: {
      kicker: 'Office Location & Map',
      heading: 'Visit our office in central Kochkor',
      description:
        'Our district office hosts in-person financing and export consultations, membership onboarding, and working sessions for local business owners.',
      addressLabel: 'Office Address',
      addressValue: '25 B. Isakeev St, Kochkor Village',
      hoursLabel: 'Office Hours',
      hoursValue: 'Monday – Friday, 09:00 – 18:00',
      phoneLabel: 'WhatsApp',
      openInMapsBtn: 'Open in Google Maps',
      recenterBtn: 'Center on Office',
      loadingText: 'Loading map...',
      errorText: 'Unable to load map data. Please check your network or API quota.',
      noKeyText: 'Open Google Maps for the exact office location and directions.',
      markerTitle: 'Kochkor Business Association · 25 B. Isakeev St',
    },
    impactStats: [
      { value: '142 firms', label: 'Active Member Residents', context: 'Verified directory as of 2026' },
      { value: '480M KGS', label: 'Capital Mobilized', context: 'Concessional loans & grants (2025–2026)' },
      { value: '18 partners', label: 'Export & Banking Agreements', context: 'EAEU, China, and European corridors' },
      { value: '640+ jobs', label: 'Permanent Local Jobs Created', context: 'Across all 11 rural municipalities' },
    ],
    services: [
      {
        id: "accounting",
        number: '01.',
        title: "Accounting & tax reporting",
        summary:
          "We keep your company’s books and file tax and statistical reports on time, so you can focus on growing the business.",
        deliverable: "Bookkeeping · Reporting · Tax returns",
        span: 'wide',
      },
      {
        id: "esf",
        number: '02.',
        title: "Electronic invoices (ESF)",
        summary:
          "We connect you to the ESF system and issue and maintain electronic invoices in line with Tax Service requirements.",
        deliverable: "Setup · Issuing · Support",
        span: 'narrow',
      },
      {
        id: "tax-consult",
        number: '03.',
        title: "Tax & accounting consultations",
        summary:
          "Answers on tax regimes, exemptions, deadlines and payment procedures, helping you avoid penalties.",
        deliverable: "Tax regimes · Exemptions · Deadlines",
        span: 'narrow',
      },
      {
        id: "business-plan",
        number: '04.',
        title: "Business plans",
        summary:
          "We prepare business plans with calculations and a financial model for loans, grants and investors.",
        deliverable: "Calculations · Financial model · For banks & grants",
        span: 'narrow',
      },
      {
        id: "ecp",
        number: '05.',
        title: "Digital signature (Rutoken)",
        summary:
          "We help you obtain an electronic digital signature on a Rutoken device for working with the Tax Service, banks and government portals.",
        deliverable: "Application · Rutoken · Setup",
        span: 'narrow',
      },
      {
        id: "design",
        number: '06.',
        title: "Logo & label design",
        summary:
          "We design logos, brand identity and product labels that make your goods stand out on the shelf and in the market.",
        deliverable: "Logo · Labels · Brand identity",
        span: 'narrow',
      },
      {
        id: "tenders",
        number: '07.',
        title: "Tender participation",
        summary:
          "Support for public procurement: portal registration and preparation of documents and bids.",
        deliverable: "Registration · Documents · Bids",
        span: 'narrow',
      },
      {
        id: "osago",
        number: '08.',
        title: "Motor liability insurance (OSAGO)",
        summary:
          "We arrange compulsory motor third-party liability insurance quickly and without extra trips.",
        deliverable: "Policy · Advice",
        span: 'narrow',
      },
      {
        id: "trainings",
        number: '09.',
        title: "Paid business trainings",
        summary:
          "Practical trainings on accounting, taxes, marketing and business management for local entrepreneurs.",
        deliverable: "Taxes · Marketing · Management",
        span: 'narrow',
      },
      {
        id: "advocacy",
        number: '10.',
        title: "Protecting business interests",
        summary:
          "We represent business in dialogue with local and state authorities and help resolve disputes.",
        deliverable: "Dialogue with authorities · Mediation",
        span: 'narrow',
      },
      {
        id: "markets",
        number: '11.',
        title: "Access to new markets",
        summary:
          "We help you find buyers and partners, enter the markets of Bishkek, the EAEU and beyond, and prepare products for export.",
        deliverable: "Partner search · EAEU · Export",
        span: 'narrow',
      },
    ],
    caseStudies: [
      {
        id: 'ak-talaa-sut',
        kicker: 'Agro-Processing · 2025–2026',
        title: 'Modernizing the Kochkor-Sut Dairy Cooperative Plant',
        company: 'Kochkor-Sut Cooperative',
        sectorId: 'agro',
        metricValue: '+165% exports',
        metricLabel: '12 metric tons of milk processed daily',
        image: CASE_STUDY_IMAGES.agro,
        imageAlt: 'Modern highland dairy processing cooperative facility in Kochkor',
        summary:
          'Secured 28M KGS in concessional equipment leasing to upgrade aged cheese and butter production lines to ISO quality standards.',
        challenge:
          'Prior to 2025, limited cold-storage capacity capped peak-season milk intake at 3.5 tons per day and prevented reliable shipments beyond Naryn.',
        solution:
          'Our analysts structured an agro-industrial leasing package backed by the Guarantee Fund, installing three pasteurization lines and signing direct retail supply contracts with 14 Bishkek stores.',
        outcomes: [
          'Daily milk intake capacity expanded from 3.5 to 12 metric tons',
          'Contracted daily milk procurement from 190 smallholder families across 4 villages',
          'Processed cheese and butter output rose by 165% within 18 months',
        ],
      },
      {
        id: 'son-kul-cluster',
        kicker: 'Eco-Tourism Cluster · 2025–2026',
        title: 'Unified Hospitality Standards for the Son-Kul Route',
        company: 'Son-Kul Kochmon Tourism Alliance',
        sectorId: 'tourism',
        metricValue: '4,800+ guests',
        metricLabel: '+110% seasonal guesthouse revenue (2025)',
        image: CASE_STUDY_IMAGES.tourism,
        imageAlt: 'Upscale yurt camp and timber visitor pavilion overlooking Son-Kul lake',
        summary:
          'Fourteen yurt camps and guesthouses along the Kochkor–Son-Kul corridor adopted unified sanitation, safety, and online booking protocols.',
        challenge:
          'Most travelers bypassed Kochkor en route to Issyk-Kul because local camps lacked standardized hygiene facilities and international tour billing.',
        solution:
          'The association delivered English and mountain-safety training for guides and coordinated micro-grants for solar-heated sanitation blocks.',
        outcomes: [
          'Average tourist stay in Kochkor extended from 1.2 nights to 2.8 nights',
          'Cluster member seasonal revenue grew by an average of 110%',
          'Signed annual supply contracts with 9 European and South Korean tour operators',
        ],
      },
      {
        id: 'kochkor-kiyiz',
        kicker: 'Crafts & Export · 2025–2026',
        title: 'Bringing Kochkor Shyrdak Rugs to Europe & Japan',
        company: 'Kochkor Kiyiz Artisan Cooperative',
        sectorId: 'craft',
        metricValue: '14 export markets',
        metricLabel: 'Year-round income for 85 rural artisans',
        image: CASE_STUDY_IMAGES.craft,
        imageAlt: 'Artisan felt shyrdak wool workshop in Kochkor',
        summary:
          'Established a natural-dye wool workshop and consolidated international fulfillment for hand-stitched felt carpets on global marketplaces.',
        challenge:
          'Artisans relied solely on brief summer tourist foot traffic and lacked orders in winter due to high solo international parcel costs.',
        solution:
          'The association standardized botanical dyeing processes and launched weekly consolidated air-freight shipments via a Bishkek logistics hub.',
        outcomes: [
          'Direct exports established to 14 countries including Germany, Switzerland, and Japan',
          'Artisans’ average annual income increased 2.1x through winter pre-orders',
          'Local merino and sheep wool processing reached 18 metric tons annually',
        ],
      },
    ],
    members: [
      {
        id: 'm1',
        name: 'Kochkor-Sut Cooperative',
        sectorId: 'agro',
        sectorLabel: 'Agribusiness',
        location: 'Kochkor Village',
        foundedYear: 2019,
        director: 'Mirlan Toktogulov',
        employees: 34,
        products: 'Aged cheese, cultured butter, sour cream, kurut',
        capacity: '12 t milk / day',
        phone: '+996 702 41-18-90',
        email: 'mirlan@kochkorsut.kg',
        description:
          'A flagship dairy processor in Naryn Region supplying retail grocery chains in Bishkek and Karakol.',
      },
      {
        id: 'm2',
        name: 'Too-Bal Apiary Farm',
        sectorId: 'agro',
        sectorLabel: 'Agribusiness',
        location: 'Cholpon Village',
        foundedYear: 2017,
        director: 'Gulmira Asanova',
        employees: 14,
        products: 'Sainfoin honey, alpine wildflower honey, propolis',
        capacity: '22 t pure honey / year',
        phone: '+996 555 83-22-10',
        email: 'info@toobal.kg',
        description:
          'Harvests organic mountain honey from 2,200m alpine pastures, jarred for export to the UAE and Kazakhstan.',
      },
      {
        id: 'm3',
        name: 'Son-Kul Kochmon Resort',
        sectorId: 'tourism',
        sectorLabel: 'Tourism',
        location: 'Kara-Suu / Son-Kul Lake',
        foundedYear: 2020,
        director: 'Ermek Bekturov',
        employees: 22,
        products: 'Solar yurt camp, horseback trekking, traditional cuisine',
        capacity: '65 guests simultaneously',
        phone: '+996 772 19-44-05',
        email: 'ermek@sonkulnomad.kg',
        description:
          'Solar-powered eco-yurt camp offering certified multilingual trekking guides across the Son-Kul basin.',
      },
      {
        id: 'm4',
        name: 'Kochkor Kiyiz Cooperative',
        sectorId: 'craft',
        sectorLabel: 'Crafts & Textiles',
        location: 'Kochkor Village',
        foundedYear: 2016,
        director: 'Kanykei Zhumalieva',
        employees: 85,
        products: 'Shyrdak felt rugs, ala-kiyiz, natural wool textiles',
        capacity: '450+ rugs / year',
        phone: '+996 708 64-09-31',
        email: 'craft@kochkorkiyiz.kg',
        description:
          'Women-led craft cooperative preserving heritage Kyrgyz felt patterns with botanical dyes for global design galleries.',
      },
      {
        id: 'm5',
        name: 'Kol-Ukok Tour Guesthouse',
        sectorId: 'tourism',
        sectorLabel: 'Tourism',
        location: 'Tolok Village',
        foundedYear: 2021,
        director: 'Almaz Sydykov',
        employees: 11,
        products: 'Mountain trekking, photo expeditions, 4x4 transfers',
        capacity: '32 guests / day',
        phone: '+996 500 31-75-42',
        email: 'almaz@kolukok.kg',
        description:
          'Certified alpine guesthouse organizing guided hiking and horse expeditions to Kol-Ukok alpine lake.',
      },
      {
        id: 'm6',
        name: 'Sary-Bulak Meat Farm',
        sectorId: 'agro',
        sectorLabel: 'Agribusiness',
        location: 'Sary-Bulak Village',
        foundedYear: 2018,
        director: 'Nurbek Isakov',
        employees: 27,
        products: 'Pasture-raised beef, chilled lamb, hides',
        capacity: '180 t meat / year',
        phone: '+996 701 92-11-64',
        email: 'nurbek@sarybulak.kg',
        description:
          'Modern livestock finishing operation equipped with EAEU-compliant cold-chain storage.',
      },
      {
        id: 'm7',
        name: 'Tenir-Too Trans Logistics',
        sectorId: 'services',
        sectorLabel: 'Logistics & Services',
        location: 'Kochkor Bypass Road',
        foundedYear: 2022,
        director: 'Daniyar Mambetov',
        employees: 19,
        products: 'Refrigerated freight, regional warehousing, customs transit',
        capacity: '14 trucks (Bishkek–Naryn–Torugart)',
        phone: '+996 550 47-80-15',
        email: 'logistics@tenirttoo.kg',
        description:
          'Temperature-controlled cargo fleet connecting Kochkor farms and plants to Bishkek and border hubs.',
      },
      {
        id: 'm8',
        name: 'Ak-Mongu Woodcraft',
        sectorId: 'craft',
        sectorLabel: 'Crafts & Textiles',
        location: 'Semiz-Bel Village',
        foundedYear: 2020,
        director: 'Talant Kerimov',
        employees: 16,
        products: 'Traditional wooden yurt frames (kerege, uuk, tunduk)',
        capacity: '60 yurt frames / year',
        phone: '+996 778 25-60-98',
        email: 'talant@akmongu.kg',
        description:
          'Crafts steamed willow and pine yurt frames supplied to eco-resorts throughout Kyrgyzstan.',
      },
    ],
    events: [
      {
        id: 'ev1',
        date: 'December 14, 2026',
        time: '10:00 – 15:30',
        format: 'Practical Workshop',
        title: 'EAEU Export Compliance for Dairy and Meat Producers',
        location: 'Kochkor Business Center, Main Hall',
        speaker: 'Aizhan Saparova · International Export Advisor',
        seatsLeft: 14,
      },
      {
        id: 'ev2',
        date: 'December 21, 2026',
        time: '14:00 – 17:00',
        format: 'Finance Forum',
        title: '2027 Agro-Leasing & State Guarantee Fund Credit Briefing',
        location: 'Kochkor District Cultural Center',
        speaker: 'Credit Department Heads from Partner Commercial Banks',
        seatsLeft: 28,
      },
      {
        id: 'ev3',
        date: 'January 16, 2027',
        time: '11:00 – 16:00',
        format: 'B2B Matchmaking',
        title: 'Son-Kul 2027 Season: Direct Contracting with Bishkek Tour Operators',
        location: 'Kochkor Business Center, 2nd Floor',
        speaker: 'Representatives of Kyrgyz Association of Tour Operators',
        seatsLeft: 9,
      },
    ],
    tiers: [
      {
        id: 'small',
        name: 'Small Business',
        audience: 'Sole proprietors, family farms & guesthouses (1–10 staff)',
        monthlyFee: '1,500 KGS',
        annualNote: '15,000 KGS billed annually (2 months free)',
        features: [
          'Monthly tax filing and legal clinic access',
          'Verified listing in the Association Member Directory',
          'Complimentary entry to workshops and B2B sessions',
        ],
      },
      {
        id: 'medium',
        name: 'Medium Enterprise',
        audience: 'Cooperatives, processing plants & tour agencies (11–40 staff)',
        monthlyFee: '3,500 KGS',
        annualNote: '35,000 KGS billed annually (2 months free)',
        features: [
          'Full business-plan preparation for bank loans and grants',
          'Dedicated certification and export packaging advisory',
          'Booth space at national and international trade expos',
        ],
      },
      {
        id: 'enterprise',
        name: 'Corporate Partner',
        audience: 'Agro-industrial complexes, logistics & construction (40+ staff)',
        monthlyFee: '7,000 KGS',
        annualNote: 'Custom partnership agreement available',
        features: [
          'Voting seat on the Association Supervisory Board',
          'Private investor matchmaking and roundtables',
          'Co-leadership in district-wide policy initiatives',
        ],
      },
    ],
    testimonial: {
      quote:
        'Before 2025 we lacked sufficient collateral to modernize our dairy plant and were rejected by banks three times. The association structured our Guarantee Fund application and unlocked a 14M KGS concessional loan. Today we process 3.5x more milk daily and supply 14 stores in Bishkek.',
      author: 'Mirlan Toktogulov',
      role: 'Chairman',
      organization: 'Kochkor-Sut Cooperative',
      outcome: 'Daily milk processing grew from 3.5 to 12 metric tons',
    },
  },
};
