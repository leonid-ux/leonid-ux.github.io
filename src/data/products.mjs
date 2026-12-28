export const owner='Leonid-ux';
export const products=[
  {
    "id": "dashboard",
    "repo": "lets-dashboard",
    "name": "Let's Dashboard",
    "cat": [
      "SIM RACING",
      "СИМРЕЙСИНГ"
    ],
    "accent": "#b9ee72",
    "image": "dashboard-banner.png",
    "platforms": [
      "Windows"
    ],
    "title": [
      "Make every lap count.",
      "Каждый круг имеет значение."
    ],
    "desc": [
      "A Windows companion app for iRacing that brings live telemetry, a driver dashboard, customizable overlays and local session history into one workspace. Analyze lap times, sectors, pace and results, configure custom Dashboard XL layouts, and personalize supported SIMAGIC lighting and SIMSONN vibration hardware. Telemetry is read from shared memory; no iRacing credentials are required. Initial RaceRoom telemetry is experimental.",
      "Приложение-компаньон для iRacing на Windows, объединяющее телеметрию в реальном времени, дашборд пилота, настраиваемые оверлеи и локальную историю сессий. Анализируйте время кругов, секторы, темп и результаты, создавайте собственные приборные панели Dashboard XL, настраивайте RGB-подсветку SIMAGIC и хаптическую обратную связь SIMSONN. Телеметрия считывается из общей памяти без доступа к учётной записи iRacing. Поддержка RaceRoom пока экспериментальная."
    ],
    "features": [
      [
        "Race history, iRating and Safety Rating statistics",
        "Lap, sector and pace analysis; session import and export",
        "Configurable overlays and Dashboard XL with 25 block types",
        "Supported SIMAGIC lighting and SIMSONN vibration",
        "Local data, Russian and English, light and dark themes"
      ],
      [
        "История заездов, статистика iRating и Safety Rating",
        "Анализ кругов, секторов и темпа, импорт и экспорт сессий",
        "Настраиваемые оверлеи и Dashboard XL с 25 типами блоков",
        "Управление поддерживаемой подсветкой SIMAGIC и вибрацией SIMSONN",
        "Локальные данные, русский и английский языки, светлая и тёмная темы"
      ]
    ]
  },
  {
    "id": "play",
    "repo": "lets-play",
    "name": "Let's Play",
    "cat": [
      "MUSIC",
      "МУЗЫКА"
    ],
    "accent": "#ff7468",
    "image": "play-library.png",
    "mobile": "play-mobile.png",
    "icon": "play-icon.png",
    "platforms": [
      "Windows",
      "Android"
    ],
    "title": [
      "Your music. Your way.",
      "Твоя музыка. Твои правила."
    ],
    "desc": [
      "A local-first music player for Windows and Android that keeps your own collection available offline. Organize tracks, artists, albums, favorites and playlists, discover music with My Wave, edit track metadata and tune the sound with an equalizer. Pair up to five devices via QR to share music and switch playback across a local network without an account or cloud music service. Android Auto support remains experimental.",
      "Локальный музыкальный плеер для Windows и Android, в котором собственная музыкальная коллекция доступна без интернета. Управляйте треками, исполнителями, альбомами, избранным и плейлистами, открывайте музыку с помощью Моей волны, редактируйте метаданные и настраивайте звучание эквалайзером. Подключайте до пяти устройств по QR-коду, передавайте музыку и переключайте воспроизведение по локальной сети без аккаунта и облачного музыкального сервиса. Поддержка Android Auto пока экспериментальная."
    ],
    "features": [
      [
        "Offline music library, favorites, artists, albums and playlists",
        "My Wave recommendations, equalizer presets and metadata editing",
        "QR pairing, file sharing and playback handoff between devices",
        "Windows tray controls, hotkeys and optional audio ducking",
        "Android background playback, home-screen widgets and experimental Android Auto"
      ],
      [
        "Офлайн-библиотека, избранное, исполнители, альбомы и плейлисты",
        "Моя волна, пресеты эквалайзера и редактирование метаданных",
        "QR-подключение, передача файлов и переключение воспроизведения",
        "Управление из трея Windows, хоткеи и автоприглушение звука",
        "Фоновое воспроизведение, виджеты Android и экспериментальный Android Auto"
      ]
    ]
  },
  {
    "id": "todo",
    "repo": "lets-todo",
    "name": "Let's Todo",
    "cat": [
      "PRODUCTIVITY",
      "ПРОДУКТИВНОСТЬ"
    ],
    "accent": "#a2afff",
    "image": "todo-home.png",
    "mobile": "todo-mobile.png",
    "icon": "todo-icon.png",
    "platforms": [
      "Windows",
      "Android"
    ],
    "title": [
      "One line. One task.",
      "Одна строка. Одна задача."
    ],
    "desc": [
      "A minimalist task manager, habit tracker and time tracker for Windows and Android, all in one workspace. Capture tasks in a single line with natural-language recognition of dates, times, recurrence, priorities and tags. Track habits, timers, events and personal states, review activity history and keep your information on your own devices. Sync locally without a cloud account.",
      "Минималистичный менеджер задач, трекер привычек и учёта времени для Windows и Android в едином рабочем пространстве. Создавайте задачи одной строкой: умный ввод распознаёт даты, время, повторения, приоритеты и теги. Отслеживайте привычки, таймеры, события и состояния, анализируйте историю активности и храните данные на собственных устройствах. Синхронизация работает в локальной сети без облачного аккаунта."
    ],
    "features": [
      [
        "Smart one-line task input, subtasks, reminders and recurring tasks",
        "Habit tracking, timers, events and customizable state scales",
        "Activity calendars, statistics, archives and tag management",
        "Local sync for up to five Windows and Android devices; JSON backups",
        "Private entries, PIN protection and Android home-screen widgets"
      ],
      [
        "Умный ввод задач одной строкой, подзадачи, напоминания и повторения",
        "Привычки, таймеры, события и настраиваемые шкалы состояний",
        "Календарь активности, статистика, архив и управление тегами",
        "Локальная синхронизация до пяти устройств Windows и Android, резервные копии JSON",
        "Личные записи, защита PIN-кодом и виджеты Android"
      ]
    ]
  }
];
export const pathFor=(lang,id)=> (lang==='ru'?'/ru':'')+(id?'/apps/'+id+'/':'/');
