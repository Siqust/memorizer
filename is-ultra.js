// Произведения для итогового сочинения — Ультракороткие (по конспекту Маши Птипцы).
// Поля: id, title, author, heroes (массив), summary (максимально краткий пересказ сюжета).

(() => {
  if (window.__IS_ULTRA_LOADED__) return;
  window.__IS_ULTRA_LOADED__ = true;

  const shuffleLocal = arr => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const IS_ULTRA_WORKS = [
    {
      id: 'solzhenitsyn-utenok',
      title: '«Утёнок»',
      author: 'А. И. Солженицын',
      heroes: ['Рассказчик', 'Маленький жёлтый утёнок'],
      summary: 'Рассказчик держит в ладонях крошечного живого утёнка и размышляет о том, что при всём своём могуществе человечество никогда не сможет создать в колбе такое совершенное живое существо.',
    },
    {
      id: 'bunin-lapti',
      title: '«Лапти»',
      author: 'И. А. Бунин',
      heroes: ['Нефёд', 'Барыня', 'Больной ребёнок'],
      summary: 'Крестьянин Нефёд в страшную вьюгу отправляется пешком за шесть вёрст за красными лаптями и фуксином для бредящего больного барского ребёнка, покупает их, но замерзает насмерть на обратном пути.',
    },
    {
      id: 'chekhov-razmaznya',
      title: '«Размазня»',
      author: 'А. П. Чехов',
      heroes: ['Хозяин дома (рассказчик)', 'Юлия Васильевна'],
      summary: 'Хозяин дома нарочно обсчитывает робкую гувернантку Юлию Васильевну, чтобы преподать ей урок умения постоять за себя, после чего отдаёт ей все честно заработанные деньги.',
    },
    {
      id: 'bunin-krasavica',
      title: '«Красавица»',
      author: 'И. А. Бунин',
      heroes: ['Чиновник казённой палаты', 'Вторая жена-красавица', 'Семилетний мальчик'],
      summary: 'Молодая мачеха невзлюбила семилетнего пасынка и выселила его спать на пол в гостиной, а робкий отец из страха перед женой притворяется, будто сына не существует, обрекая ребёнка на полное одиночество.',
    },
    {
      id: 'turgenev-russkiy-yazyk',
      title: '«Русский язык»',
      author: 'И. С. Тургенев',
      heroes: ['Лирический герой'],
      summary: 'В стихотворении в прозе автор в дни тягостных раздумий о судьбах родины находит единственную опору и надежду в великом и могучем русском языке.',
    },
    {
      id: 'savicheva-dnevnik',
      title: '«Дневники Тани Савичевой»',
      author: 'Таня Савичева',
      heroes: ['Таня Савичева', 'Семья Савичевых'],
      summary: 'Девять кратких трагических записей ленинградской школьницы в блокадном городе, фиксирующих смерть всех её близких одного за другим до последней строчки: «Осталась одна Таня».',
    },
    {
      id: 'solzhenitsyn-sharik',
      title: '«Шарик»',
      author: 'А. И. Солженицын',
      heroes: ['Рассказчик', 'Пёс Шарик'],
      summary: 'Посаженный с детства на цепь пёсик Шарик, впервые оказавшись на воле, отказывается от тёплых куриных костей и радостно носится по снегу, предпочитая свободу сытости.',
    },
    {
      id: 'solzhenitsyn-dyhanie',
      title: '«Дыхание»',
      author: 'А. И. Солженицын',
      heroes: ['Рассказчик'],
      summary: 'Герой стоит после ночного дождя под отцветающей яблоней и осознаёт, что возможность свободно дышать свежим воздухом важнее любых материальных благ и городского шума.',
    },
    {
      id: 'solzhenitsyn-sposob-dvigatsya',
      title: '«Способ двигаться»',
      author: 'А. И. Солженицын',
      heroes: ['Рассказчик'],
      summary: 'Автор противопоставляет живых, благородных животных — коня, верблюда и ишачка — безобразному железному автомобилю, отравляющему воздух дымом, как символу выбора человечества.',
    },
    {
      id: 'solzhenitsyn-kolokolnya',
      title: '«Колокольня»',
      author: 'А. И. Солженицын',
      heroes: ['Рассказчик'],
      summary: 'Одинокая белокаменная калязинская колокольня с уцелевшим крестом возвышается прямо из вод Волги над затопленным древним городом как символ духовной стойкости и исторической памяти.',
    },
    {
      id: 'turgenev-dva-bogacha',
      title: '«Два богача»',
      author: 'И. С. Тургенев',
      heroes: ['Ротшильд', 'Убогий крестьянин и его жена'],
      summary: 'Автор сравнивает благотворительность миллионера Ротшильда с поступком нищей крестьянской семьи, которая берёт к себе сироту-племянницу, отдавая ей последние гроши даже без денег на соль.',
    },
    {
      id: 'turgenev-nishchiy',
      title: '«Нищий»',
      author: 'И. С. Тургенев',
      heroes: ['Рассказчик', 'Дряхлый нищий старик'],
      summary: 'Не найдя в карманах денег для нищего старика, рассказчик крепко жмёт его руку и называет братом, а старик благодарит за это участие как за настоящее подаяние.',
    },
    {
      id: 'turgenev-vorobey',
      title: '«Воробей»',
      author: 'И. С. Тургенев',
      heroes: ['Рассказчик', 'Старый воробей', 'Молодой воробей', 'Собака Трезор'],
      summary: 'Старый воробей бросается с дерева прямо к пасти охотничьей собаки, чтобы заслонить выпавшего из гнезда птенца, доказывая, что любовь сильнее смерти и страха.',
    },
    {
      id: 'tolstoy-staryy-ded-i-vnuchek',
      title: '«Старый дед и внучек»',
      author: 'Л. Н. Толстой',
      heroes: ['Старый дед', 'Сын и невестка', 'Внук Миша'],
      summary: 'Сын и невестка решают кормить немощного старика из лоханки, но, увидев, как их маленький сын Миша мастерит такую же лоханку для них на старость, стыдятся и возвращают деда за общий стол.',
    },
    {
      id: 'tolstoy-otec-i-synovya',
      title: '«Отец и сыновья»',
      author: 'Л. Н. Толстой',
      heroes: ['Отец', 'Сыновья'],
      summary: 'Отец на примере веника, который не сломать целиком, но легко переломить по одному пруту, учит ссорящихся сыновей жить в согласии и единстве.',
    },
    {
      id: 'prishvin-zolotoy-lug',
      title: '«Золотой луг»',
      author: 'М. М. Пришвин',
      heroes: ['Рассказчик', 'Брат Серёжа'],
      summary: 'Наблюдая за лугом, который утром и вечером зеленеет, а днём становится золотым, мальчик открывает, что одуванчики закрывают лепестки на ночь и раскрывают их с солнцем.',
    },
    {
      id: 'prishvin-moya-rodina',
      title: '«Моя Родина»',
      author: 'М. М. Пришвин',
      heroes: ['Рассказчик', 'Мать'],
      summary: 'Вспоминая привычку вставать до солнца и исследовать природу, писатель призывает беречь леса, реки и зверей, ведь охранять природу — значит охранять Родину.',
    },
    {
      id: 'ushinskiy-nashe-otechestvo',
      title: '«Наше Отечество»',
      author: 'К. Д. Ушинский',
      heroes: ['Автор-рассказчик'],
      summary: 'Лирический очерк о величии России, которую называют Отечеством по предкам, Родиной по рождению и матерью за то, что она вскормила, выучила родному языку и бережёт своих детей.',
    },
  ];

  const ALL_AUTHORS = [...new Set(IS_ULTRA_WORKS.map(w => w.author))];
  const ALL_TITLES  = IS_ULTRA_WORKS.map(w => w.title);
  const ALL_HEROES  = [...new Set(IS_ULTRA_WORKS.flatMap(w => w.heroes))];

  function pickDistractors(pool, excludeSet, count) {
    return shuffleLocal(pool.filter(x => !excludeSet.has(x))).slice(0, count);
  }

  // 1. Произведение -> Автор
  const QUIZ_WORK_TO_AUTHOR = IS_ULTRA_WORKS.map(w => ({
    id: `is-ultra:w2a:${w.id}`,
    prompt: w.title,
    summary: w.summary,
    options: [w.author, ...pickDistractors(ALL_AUTHORS, new Set([w.author]), 3)],
    correct: w.author,
    multi: false,
  }));

  // 2. Автор -> Произведения (мультивыбор, без сюжета)
  const QUIZ_AUTHOR_TO_WORKS = ALL_AUTHORS.map(author => {
    const ownWorks = IS_ULTRA_WORKS.filter(w => w.author === author).map(w => w.title);
    const distractorsCount = Math.max(2, 5 - ownWorks.length);
    return {
      id: `is-ultra:a2w:${author}`,
      prompt: author,
      options: [...ownWorks, ...pickDistractors(ALL_TITLES, new Set(ownWorks), distractorsCount)],
      correct: ownWorks,
      multi: true,
    };
  });

  // 3. Произведение -> Главные герои (мультивыбор + краткий сюжет)
  const QUIZ_WORK_TO_HEROES = IS_ULTRA_WORKS.map(w => {
    const distractorsCount = Math.max(2, 5 - w.heroes.length);
    return {
      id: `is-ultra:w2h:${w.id}`,
      prompt: w.title,
      summary: w.summary,
      options: [...w.heroes, ...pickDistractors(ALL_HEROES, new Set(w.heroes), distractorsCount)],
      correct: w.heroes,
      multi: true,
    };
  });

  // 4. Главный герой -> Произведение (одиночный выбор + краткий сюжет)
  const HERO_TO_WORK_MAP = new Map();
  for (const w of IS_ULTRA_WORKS) {
    for (const h of w.heroes) {
      if (!HERO_TO_WORK_MAP.has(h)) HERO_TO_WORK_MAP.set(h, []);
      HERO_TO_WORK_MAP.get(h).push(w);
    }
  }

  const QUIZ_HERO_TO_WORK = [...HERO_TO_WORK_MAP.entries()]
    .filter(([, works]) => works.length === 1)
    .map(([hero, [w]]) => ({
      id: `is-ultra:h2w:${w.id}:${hero}`,
      prompt: hero,
      summary: w.summary,
      hint: `Автор: ${w.author}`,
      options: [w.title, ...pickDistractors(ALL_TITLES, new Set([w.title]), 3)],
      correct: w.title,
      multi: false,
    }));

  QUIZZES.push(
    {
      id: 'is-ultra-work-author',
      group: 'is-ultra',
      type: 'choice',
      tag: 'Выбор ответа',
      title: 'Произведение → Автор',
      subtitle: '18 миниатюр из марафона «Ультра-короткие ИС»',
      question: 'Кто написал это произведение?',
      unit: ['произведение', 'произведения', 'произведений'],
      items: QUIZ_WORK_TO_AUTHOR,
    },
    {
      id: 'is-ultra-author-works',
      group: 'is-ultra',
      type: 'choice',
      tag: 'Мультивыбор',
      title: 'Автор → Произведения',
      subtitle: 'Выберите все произведения автора из списка',
      question: 'Какие произведения написал этот автор?',
      unit: ['автор', 'автора', 'авторов'],
      items: QUIZ_AUTHOR_TO_WORKS,
    },
    {
      id: 'is-ultra-work-heroes',
      group: 'is-ultra',
      type: 'choice',
      tag: 'Мультивыбор',
      title: 'Произведение → Главные герои',
      subtitle: 'Персонажи ультракоротких произведений',
      question: 'Кто является героем этого произведения?',
      unit: ['произведение', 'произведения', 'произведений'],
      items: QUIZ_WORK_TO_HEROES,
    },
    {
      id: 'is-ultra-hero-work',
      group: 'is-ultra',
      type: 'choice',
      tag: 'Выбор ответа',
      title: 'Главный герой → Произведение',
      subtitle: 'Угадайте произведение по уникальному герою',
      question: 'Из какого произведения этот герой?',
      unit: ['герой', 'героя', 'героев'],
      items: QUIZ_HERO_TO_WORK,
    }
  );
})();
