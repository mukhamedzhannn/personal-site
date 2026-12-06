/* Non-translatable data. Replace every [FILL IN ...] value, or set it to "" to hide it.
   Items that are empty, not https://, or still contain [FILL IN are never rendered. */
window.SITE = {
  school: "178 Specialized Lyceum",
  skills: ["React", "TypeScript", "Vite", "Python", "UML"],
  projects: [
    { url: "https://github.com/mukhamedzhannn/SmartCampus_SE" }, // Smart Campus Room Availability Checker
    { url: "https://github.com/Bekzhanym/bis-kbtu" }, // Family Budget Tracker
    { url: "" }  // Heart Disease Data Science Project
  ],
  links: [
    { label: "GitHub", url: "https://github.com/mukhamedzhannn" },
    { label: "LinkedIn", url: "[FILL IN: https://www.linkedin.com/in/your-handle or empty]" },
    { label: "Telegram", url: "[FILL IN: https://t.me/muhaamedzhannn or empty]" }
  ]
};

/* Translations. Every language must have exactly the same keys
   (checked by: node scripts/check-i18n.js). */
window.I18N = {
  en: {
    langName: "English",
    brand: "M. Kystaubekov",
    name: "Mukhamejan Kystaubekov",
    meta: {
      title: "Mukhamejan Kystaubekov – Information Systems student at KBTU",
      description: "Personal website of Mukhamejan Kystaubekov, an Information Systems student at Kazakh-British Technical University: education, subjects, projects, interests and plans."
    },
    a11y: { skip: "Skip to content", external: "(opens in a new tab)", langChanged: "Language: English", noscript: "This website needs JavaScript to show its content and switch languages." },
    nav: { label: "Main navigation", menu: "Toggle menu", intro: "About", education: "Education", subjects: "Subjects", projects: "Projects", interests: "Interests", future: "Plans", contact: "Contact" },
    lang: { label: "Choose language" },
    hero: {
      hello: "Hello, I am",
      role: "Information Systems student at KBTU",
      lead: "I am learning to build practical web systems and to work with data. This site presents my studies, coursework, projects and plans.",
      cta: "See my projects"
    },
    edu: {
      title: "Education",
      university: { label: "University", value: "Kazakh-British Technical University (KBTU)" },
      major: { label: "Major", value: "Information Systems" },
      school: { label: "Previous school" }
    },
    subjects: {
      title: "Completed subjects",
      intro: "Courses I have taken, described briefly.",
      items: [
        { t: "Software Engineering", d: "Applying AI-assisted workflows, requirements, UML design, testing and deployment." },
        { t: "Data Analysis & Python", d: "Data cleaning, exploratory analysis and classification workflows in Python." },
        { t: "Computer Networks & Cybersecurity", d: "Practical networking configuration and security fundamentals." },
        { t: "Elementary Spanish (A1)", d: "Basic vocabulary, verb conjugations and descriptive writing." }
      ]
    },
    projects: {
      title: "Projects",
      intro: "Selected work. Links appear only where it is safe to publish them.",
      open: "Open project",
      skills: "Tools and technologies",
      items: [
        { t: "Smart Campus Room Availability Checker", d: "Web prototype built with React, TypeScript and Vite, together with UML diagrams." },
        { t: "Family Budget Tracker (team project)", d: "Collaborative software and security project developed in a team." },
        { t: "Heart Disease Data Science Project", d: "Team data science project: analysis, report and presentation." }
      ]
    },
    interests: { title: "Interests and activities" },
    hobbies: { title: "Hobbies", items: ["Walking in Almaty parks", "Logic and word puzzles", "Traveling", "Dark chocolate"] },
    achievements: { title: "Achievements", items: ["Completed the Summer Work and Travel exchange program in the USA (2026)"] },
    extra: { title: "Extracurricular activities", items: ["Team software and data projects at university", "Promoting student events"] },
    future: {
      title: "Future plans",
      body: "I want to grow as a software engineer and data analyst, build practical web systems, and keep learning."
    },
    contact: {
      title: "Contact",
      intro: "Reach me through the public profiles below.",
      empty: "Contact links will be added soon."
    },
    privacy: {
      title: "Privacy",
      body: "This site publishes only information I chose to make public. It does not show my address, phone number, ID numbers, grades or documents. It collects no personal data and has no login or forms. Your language choice is stored only in your browser."
    },
    footer: { top: "Back to top", note: "© 2026 Mukhamejan Kystaubekov. Built for TSIS #01, Software Engineering, KBTU." }
  },

  ru: {
    langName: "Русский",
    brand: "M. Kystaubekov",
    name: "Mukhamejan Kystaubekov",
    meta: {
      title: "Mukhamejan Kystaubekov – студент специальности «Информационные системы», КБТУ",
      description: "Личный сайт Mukhamejan Kystaubekov, студента специальности «Информационные системы» Казахстанско-Британского технического университета: образование, предметы, проекты, интересы и планы."
    },
    a11y: { skip: "Перейти к содержимому", external: "(откроется в новой вкладке)", langChanged: "Язык: русский", noscript: "Для отображения содержимого и смены языка сайту нужен JavaScript." },
    nav: { label: "Основная навигация", menu: "Открыть или закрыть меню", intro: "Обо мне", education: "Образование", subjects: "Предметы", projects: "Проекты", interests: "Интересы", future: "Планы", contact: "Контакты" },
    lang: { label: "Выбор языка" },
    hero: {
      hello: "Привет, я",
      role: "Студент специальности «Информационные системы» в КБТУ",
      lead: "Я учусь создавать практичные веб-системы и работать с данными. На сайте представлены моё обучение, курсы, проекты и планы.",
      cta: "Смотреть проекты"
    },
    edu: {
      title: "Образование",
      university: { label: "Университет", value: "Казахстанско-Британский технический университет (КБТУ)" },
      major: { label: "Специальность", value: "Информационные системы" },
      school: { label: "Предыдущая школа" }
    },
    subjects: {
      title: "Пройденные предметы",
      intro: "Курсы, которые я прошёл, с краткими описаниями.",
      items: [
        { t: "Программная инженерия", d: "Рабочие процессы с применением ИИ, требования, проектирование на UML, тестирование и развёртывание." },
        { t: "Анализ данных и Python", d: "Очистка данных, разведочный анализ и задачи классификации на Python." },
        { t: "Компьютерные сети и кибербезопасность", d: "Практическая настройка сетей и основы безопасности." },
        { t: "Испанский язык, начальный уровень (A1)", d: "Базовая лексика, спряжение глаголов и описательные тексты." }
      ]
    },
    projects: {
      title: "Проекты",
      intro: "Избранные работы. Ссылки показаны только там, где их безопасно публиковать.",
      open: "Открыть проект",
      skills: "Инструменты и технологии",
      items: [
        { t: "Smart Campus Room Availability Checker", d: "Веб-прототип на React, TypeScript и Vite, а также UML-диаграммы." },
        { t: "Family Budget Tracker (командный проект)", d: "Совместный проект по разработке ПО и безопасности, выполненный в команде." },
        { t: "Heart Disease Data Science Project", d: "Командный проект по анализу данных: анализ, отчёт и презентация." }
      ]
    },
    interests: { title: "Интересы и деятельность" },
    hobbies: { title: "Хобби", items: ["Прогулки по паркам Алматы", "Логические задачи и словесные головоломки", "Путешествия", "Тёмный шоколад"] },
    achievements: { title: "Достижения", items: ["Прошёл программу обмена Summer Work and Travel в США (2026)"] },
    extra: { title: "Внеучебная деятельность", items: ["Командные проекты по разработке ПО и анализу данных в университете", "Продвижение студенческих мероприятий"] },
    future: {
      title: "Планы на будущее",
      body: "Я хочу развиваться как инженер-программист и аналитик данных, создавать практичные веб-системы и продолжать учиться."
    },
    contact: {
      title: "Контакты",
      intro: "Свяжитесь со мной через публичные профили ниже.",
      empty: "Ссылки для связи скоро появятся."
    },
    privacy: {
      title: "Конфиденциальность",
      body: "На сайте опубликована только та информация, которую я решил сделать публичной. Здесь нет моего адреса, телефона, номеров документов, оценок и самих документов. Сайт не собирает персональные данные и не содержит входа или форм. Выбранный язык сохраняется только в вашем браузере."
    },
    footer: { top: "Наверх", note: "© 2026 Mukhamejan Kystaubekov. Создано для TSIS #01 по курсу «Программная инженерия», КБТУ." }
  },

  kk: {
    langName: "Қазақша",
    brand: "M. Kystaubekov",
    name: "Mukhamejan Kystaubekov",
    meta: {
      title: "Mukhamejan Kystaubekov – ҚБТУ «Ақпараттық жүйелер» мамандығының студенті",
      description: "Mukhamejan Kystaubekov жеке сайты. Қазақстан-Британ техникалық университетінің «Ақпараттық жүйелер» студенті: білімі, пәндері, жобалары, қызығушылықтары мен жоспарлары."
    },
    a11y: { skip: "Негізгі мазмұнға өту", external: "(жаңа қойындыда ашылады)", langChanged: "Тіл: қазақша", noscript: "Мазмұнды көрсету және тілді ауыстыру үшін сайтқа JavaScript қажет." },
    nav: { label: "Негізгі навигация", menu: "Мәзірді ашу немесе жабу", intro: "Мен туралы", education: "Білім", subjects: "Пәндер", projects: "Жобалар", interests: "Қызығушылықтар", future: "Жоспарлар", contact: "Байланыс" },
    lang: { label: "Тілді таңдау" },
    hero: {
      hello: "Сәлем, мен",
      role: "ҚБТУ-дағы «Ақпараттық жүйелер» мамандығының студенті",
      lead: "Мен практикалық веб-жүйелер құруды және деректермен жұмыс істеуді үйреніп жатырмын. Бұл сайтта оқуым, пәндерім, жобаларым және жоспарларым ұсынылған.",
      cta: "Жобаларды көру"
    },
    edu: {
      title: "Білім",
      university: { label: "Университет", value: "Қазақстан-Британ техникалық университеті (ҚБТУ)" },
      major: { label: "Мамандық", value: "Ақпараттық жүйелер" },
      school: { label: "Бұрынғы мектеп" }
    },
    subjects: {
      title: "Өтілген пәндер",
      intro: "Өткен пәндерім және олардың қысқаша сипаттамасы.",
      items: [
        { t: "Бағдарламалық инженерия", d: "Жасанды интеллект көмегімен жұмыс процестері, талаптар, UML жобалау, тестілеу және жариялау." },
        { t: "Деректерді талдау және Python", d: "Python-да деректерді тазалау, барлау талдауы және жіктеу тапсырмалары." },
        { t: "Компьютерлік желілер және киберқауіпсіздік", d: "Желілерді практикалық баптау және қауіпсіздік негіздері." },
        { t: "Испан тілі, бастапқы деңгей (A1)", d: "Негізгі лексика, етістік жіктелуі және сипаттама мәтіндер жазу." }
      ]
    },
    projects: {
      title: "Жобалар",
      intro: "Таңдаулы жұмыстар. Сілтемелер тек жариялауға қауіпсіз жерде көрсетіледі.",
      open: "Жобаны ашу",
      skills: "Құралдар мен технологиялар",
      items: [
        { t: "Smart Campus Room Availability Checker", d: "React, TypeScript және Vite көмегімен жасалған веб-прототип және UML диаграммалары." },
        { t: "Family Budget Tracker (командалық жоба)", d: "Командада орындалған бағдарламалық қамтамасыз ету және қауіпсіздік жобасы." },
        { t: "Heart Disease Data Science Project", d: "Деректер ғылымы бойынша командалық жоба: талдау, есеп және презентация." }
      ]
    },
    interests: { title: "Қызығушылықтар мен қызметі" },
    hobbies: { title: "Хобби", items: ["Алматы саябақтарында серуендеу", "Логикалық есептер мен сөз жұмбақтары", "Саяхат", "Қою шоколад"] },
    achievements: { title: "Жетістіктер", items: ["АҚШ-тағы Summer Work and Travel алмасу бағдарламасынан өттім (2026)"] },
    extra: { title: "Сабақтан тыс қызмет", items: ["Университеттегі бағдарламалық қамтамасыз ету және деректер бойынша командалық жобалар", "Студенттік іс-шараларды насихаттау"] },
    future: {
      title: "Болашақ жоспарлары",
      body: "Мен бағдарламалық инженер және деректер талдаушысы ретінде дамып, практикалық веб-жүйелер құрып, оқуды жалғастырғым келеді."
    },
    contact: {
      title: "Байланыс",
      intro: "Төмендегі ашық профильдер арқылы хабарласыңыз.",
      empty: "Байланыс сілтемелері жақында қосылады."
    },
    privacy: {
      title: "Құпиялылық",
      body: "Сайтта тек өзім жариялауға шешім қабылдаған ақпарат берілген. Мұнда мекенжайым, телефон нөмірім, құжат нөмірлері, бағаларым және құжаттарым көрсетілмейді. Сайт жеке деректерді жинамайды, кіру жүйесі мен формалары жоқ. Таңдалған тіл тек сіздің браузеріңізде сақталады."
    },
    footer: { top: "Жоғары", note: "© 2026 Mukhamejan Kystaubekov. ҚБТУ «Бағдарламалық инженерия» пәнінің TSIS #01 тапсырмасы үшін жасалған." }
  }
};
