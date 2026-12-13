/**
 * Single place to edit the roadmap and links.
 * Images live in public/images/. Replace the preview files with your own photos
 * and update `image` below. No backend is needed.
 */
export type Category = 'Музыканты' | 'Блогеры' | 'Спортсмены' | 'Аниме' | 'Игры' | 'Фильмы и сериалы' | 'Авторские';
export type ProjectPhoto = { id: string; label: string; alt: string };
export type ProjectDetails = {
  subject: string;
  photos: [ProjectPhoto, ...ProjectPhoto[]];
  heightCm?: number;
  profile?: { label: string; url: string };
};

export type Project = {
  id: string;
  title: string;
  code?: string;
  category: Category;
  image: string;
  imagePosition?: string;
  imageScale?: number;
  imageFit?: 'cover' | 'contain';
  imageAlt: string;
  description?: string;
  details?: ProjectDetails;
};

export type ActiveProject = Project & {
  imageBackdrop?: 'burgundy';
  /** Set a number from 0 to 100 to show a progress bar. Leave unset until verified. */
  progressPercent?: number;
  /** Optional confirmed current stage, e.g. '3D-модель' or 'Покраска'. */
  currentStage?: string;
};

/**
 * Explicit site-wide data shape. Array entries are intentionally typed as
 * Project/ActiveProject so optional fields can be added or omitted without
 * making React infer incompatible unions.
 */
export type SiteContent = {
  brand: string;
  heading: string;
  intro: string;
  social: {
    telegram: string;
    instagram: string;
    youtube: string;
  };
  completed: Project[];
  active: ActiveProject[];
  planned: Project[];
};

export const site: SiteContent = {
  brand: 'DN Collectibles',
  heading: 'Роадмап',
  intro: 'Актуальные проекты: что уже завершено, над чем работаем сейчас и какие фигурки появятся дальше.',
  /** Official DN Collectibles social media links. */
  social: {
    telegram: 'https://t.me/DeNoctisHome',
    instagram: 'https://www.instagram.com/denoctiss/',
    youtube: 'https://www.youtube.com/@denoctis9378',
  },
  /** Latest first. The UI displays a maximum of 3 completed projects. */
  completed: [
    {
      id: 'utopiashow',
      title: 'UtopiaShow',
      code: 'BLG-001',
      category: 'Блогеры',
      image: '/images/utopiashow-preview.webp',
      imageScale: 1.16,
      imageAlt: 'Фигурка Евгения Попадинца с гитарой и скейтбордом на красном фоне',
      description: 'Евгений Попадинец, известный как Топа, создал и ведёт научно-популярный YouTube-канал Utopia Show. Вместе с командой он проверяет популярные мифы, выясняет, откуда взялись городские легенды, и разбирает истории о паранормальном. Среди рубрик канала — «Топ Сикрет» и «Мифы, в которые мы верим».',
      details: {
        subject: 'Евгений Попадинец',
        heightCm: 12,
        profile: {
          label: 'Utopia Show на YouTube',
          url: 'https://www.youtube.com/@UtopiaShow',
        },
        photos: [
          { id: 'front', label: 'Спереди', alt: 'Фигурка Евгения Попадинца анфас, с синей гитарой и скейтбордом' },
          { id: 'right', label: 'Справа', alt: 'Фигурка в профиль со стороны синей гитары' },
          { id: 'back', label: 'Сзади', alt: 'Задняя сторона фигурки, джинсовой куртки, гитары и скейтборда' },
          { id: 'left', label: 'Слева', alt: 'Фигурка в профиль со стороны наручных часов и скейтборда' },
        ],
      },
    },
    {
      id: 'david-belle',
      title: 'David Belle',
      code: 'SPT-001',
      category: 'Спортсмены',
      image: '/images/david-belle-preview.webp',
      imageScale: 1.2,
      imageAlt: 'Фигурка Давида Белля в худи, с руками в карманах, на бирюзовом фоне',
    },
    {
      id: 'tritia',
      title: 'TRITIA',
      code: 'MUS-0001 — MUS-0003',
      category: 'Музыканты',
      image: '/images/tritia-preview.webp',
      imagePosition: 'center 45%',
      imageAlt: 'Готовые фигурки TRITIA: Иван с гитарой, Слава с микрофоном и Андрей с барабанными палочками',
    },
  ],
  active: [
    {
      id: 'hatters',
      title: 'The Hatters',
      code: 'MUS-004 — MUS-008',
      category: 'Музыканты',
      image: '/images/hatters-group-preview.webp',
      imageAlt: 'Пять фигурок The Hatters с барабанными палочками, микрофоном, скрипкой, аккордеоном и бас-гитарой',
      currentStage: 'В печати',
    },
    {
      id: 'punkdepo',
      title: 'PUNKDEPO',
      code: 'MUS-0009 — MUS-0010',
      category: 'Музыканты',
      image: '/images/punkdepo-preview.webp',
      imageBackdrop: 'burgundy',
      imageAlt: 'Концепты фигурок PUNKDEPO: Игорь с бирюзовой гитарой и Руслан с микрофоном',
      currentStage: 'Создание 3D-модели',
    },
  ],
  planned: [
    {
      id: 'gojo',
      title: 'Сатору Годжо',
      category: 'Аниме',
      image: '/images/gojo-preview.webp',
      imagePosition: 'center 42%',
      imageAlt: 'Сатору Годжо в повязке на глазах',
    },
    {
      id: 'tdd',
      title: 'Три Дня Дождя',
      code: 'MUS-0011 — MUS-0014',
      category: 'Музыканты',
      image: '/images/tdd-preview.webp',
      imageFit: 'contain',
      imageAlt: 'Логотип Три Дня Дождя',
    },
  ],
};
