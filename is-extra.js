(() => {
  const shuffle = (array) => {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };

  const getRandomDistractors = (pool, excludeList, count) => {
    const filtered = pool.filter((item) => !excludeList.includes(item));
    return shuffle(filtered).slice(0, count);
  };

  const WORKS = [
    {
      id: 'strugatskie-shest-spichek',
      title: '«Шесть спичек»',
      author: 'А. и Б. Стругацкие',
      heroes: ['Комлин', 'Горчинский', 'Рыбников'],
      summary: 'Инспектор охраны труда расследует дело начальника лаборатории Комлина, который впал в нервное истощение, тайно испытывая на себе нейтринное облучение для развития телекинеза.'
    },
    {
      id: 'kattner-den-ne-v-schet',
      title: '«День не в счёт»',
      author: 'Г. Каттнер',
      heroes: ['Билл', 'Айрин'],
      summary: 'В мире будущего, переполненном навязчивой рекламой, Билл решает снова жениться на бывшей супруге Айрин, но наутро после свадьбы та крадёт все его деньги и сбегает в элитный район иллюзий.'
    },
    {
      id: 'shukshin-krepkiy-muzhik',
      title: '«Крепкий мужик»',
      author: 'В. М. Шукшин',
      heroes: ['Николай Сергеевич Шурыгин', 'Учитель'],
      summary: 'Сельский бригадир Шурыгин, несмотря на протесты жителей, учителя и собственной семьи, тракторами сносит старинную церковь ради кирпичей для свинарника и оказывается в полной изоляции от людей.'
    },
    {
      id: 'turgenev-ottsy-i-deti',
      title: '«Отцы и дети»',
      author: 'И. С. Тургенев',
      heroes: [
        'Евгений Базаров',
        'Аркадий Кирсанов',
        'Павел Петрович',
        'Николай Петрович',
        'Анна Одинцова',
        'Катя Локтева',
        'Фенечка'
      ],
      summary: 'Убеждённый нигилист Евгений Базаров приезжает в имение друга Аркадия Кирсанова, вступает в идейные споры со старшим поколением и проходит тяжёлое испытание неожиданной любовью к Анне Одинцовой.'
    },
    {
      id: 'o-genri-dary-volhvov',
      title: '«Дары волхвов»',
      author: 'О. Генри',
      heroes: ['Делла', 'Джим'],
      summary: 'Бедная молодая пара к Рождеству тайно продаёт свои главные сокровища — длинные волосы и золотые часы — чтобы купить друг другу подарки, которые в итоге оказываются бесполезными, но доказывают силу их любви.'
    },
    {
      id: 'chekhov-ionych',
      title: '«Ионыч»',
      author: 'А. П. Чехов',
      heroes: [
        'Дмитрий Ионыч Старцев',
        'Иван Петрович Туркин',
        'Вера Иосифовна Туркина',
        'Екатерина Ивановна Туркина (Котик)'
      ],
      summary: 'Молодой земский врач Старцев влюбляется в девушку из местной интеллигентной семьи, но после отказа в браке постепенно черствеет, толстеет и превращается в жадного обывателя, думающего только о деньгах.'
    },
    {
      id: 'pushkin-kapitanskaya-dochka',
      title: '«Капитанская дочка»',
      author: 'А. С. Пушкин',
      heroes: [
        'Пётр Гринёв',
        'Савельич',
        'Пугачёв',
        'Алексей Швабрин',
        'Маша Миронова',
        'Иван Кузмич Миронов',
        'Василиса Егоровна Миронова'
      ],
      summary: 'Молодой офицер Пётр Гринёв во время пугачёвского бунта сохраняет дворянскую честь, спасает возлюбленную Машу Миронову от предателя Швабрина, а затем сама девушка вымаливает для него прощение у императрицы.'
    }
  ];

  const allAuthors = [...new Set(WORKS.map((w) => w.author))];
  const allTitles = WORKS.map((w) => w.title);
  const allHeroes = [...new Set(WORKS.flatMap((w) => w.heroes))];

  const heroWorkMap = new Map();
  WORKS.forEach((work) => {
    work.heroes.forEach((hero) => {
      if (!heroWorkMap.has(hero)) {
        heroWorkMap.set(hero, []);
      }
      heroWorkMap.get(hero).push(work);
    });
  });

  const quizWorkToAuthor = {
    id: 'is-extra-work-author',
    group: 'is-extra',
    type: 'choice',
    tag: 'Выбор ответа',
    title: 'Произведение → Автор',
    subtitle: 'Определите автора по названию и сюжету произведения',
    question: 'Кто написал это произведение?',
    unit: ['произведение', 'произведения', 'произведений'],
    items: shuffle(WORKS).map((work) => {
      const distractors = getRandomDistractors(allAuthors, [work.author], 3);
      return {
        id: `wa-${work.id}`,
        prompt: work.title,
        summary: work.summary,
        options: shuffle([work.author, ...distractors]),
        correct: work.author,
        multi: false
      };
    })
  };

  const quizAuthorToWorks = {
    id: 'is-extra-author-works',
    group: 'is-extra',
    type: 'choice',
    tag: 'Мультивыбор',
    title: 'Автор → Произведения',
    subtitle: 'Выберите все произведения указанного писателя из списка',
    question: 'Какие произведения принадлежат этому автору?',
    unit: ['автор', 'автора', 'авторов'],
    items: shuffle(allAuthors).map((author, index) => {
      const authorWorks = WORKS.filter((w) => w.author === author).map((w) => w.title);
      const distractorsCount = Math.max(0, 6 - authorWorks.length);
      const distractors = getRandomDistractors(allTitles, authorWorks, distractorsCount);
      return {
        id: `aw-${index + 1}`,
        prompt: author,
        options: shuffle([...authorWorks, ...distractors]),
        correct: authorWorks,
        multi: true
      };
    })
  };

  const quizWorkToHeroes = {
    id: 'is-extra-work-heroes',
    group: 'is-extra',
    type: 'choice',
    tag: 'Мультивыбор',
    title: 'Произведение → Главные герои',
    subtitle: 'Отметьте всех персонажей указанного произведения',
    question: 'Кто является героями этого произведения?',
    unit: ['произведение', 'произведения', 'произведений'],
    items: shuffle(WORKS).map((work) => {
      const targetHeroes = work.heroes.slice(0, 6);
      const totalOptions = Math.min(6, Math.max(5, targetHeroes.length + 2));
      const distractorsCount = Math.max(1, totalOptions - targetHeroes.length);
      const distractors = getRandomDistractors(allHeroes, work.heroes, distractorsCount);
      return {
        id: `wh-${work.id}`,
        prompt: work.title,
        summary: work.summary,
        options: shuffle([...targetHeroes, ...distractors]),
        correct: targetHeroes,
        multi: true
      };
    })
  };

  const uniqueHeroItems = [];
  heroWorkMap.forEach((worksList, hero) => {
    if (worksList.length === 1) {
      const work = worksList[0];
      const distractors = getRandomDistractors(allTitles, [work.title], 3);
      uniqueHeroItems.push({
        id: `hw-${work.id}-${uniqueHeroItems.length + 1}`,
        prompt: hero,
        summary: work.summary,
        hint: `Автор: ${work.author}`,
        options: shuffle([work.title, ...distractors]),
        correct: work.title,
        multi: false
      });
    }
  });

  const quizHeroToWork = {
    id: 'is-extra-hero-work',
    group: 'is-extra',
    type: 'choice',
    tag: 'Выбор ответа',
    title: 'Главный герой → Произведение',
    subtitle: 'Вспомните, в каком произведении действует этот персонаж',
    question: 'Из какого произведения этот герой?',
    unit: ['герой', 'героя', 'героев'],
    items: shuffle(uniqueHeroItems)
  };

  if (typeof QUIZZES !== 'undefined' && Array.isArray(QUIZZES)) {
    QUIZZES.unshift(
      quizWorkToAuthor,
      quizAuthorToWorks,
      quizWorkToHeroes,
      quizHeroToWork
    );
  }
})();
