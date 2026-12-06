import { COMPANY_NAME } from './appConfig';

export interface SiteSettings {
  heroBannerUrl: string;
  heroTitle: string;
  heroSubtitle: string;
  aboutBannerUrl: string;
  phone: string;
  email: string;
  address: string;
  workingHours: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  priceFrom: number;
  duration: string;
  imageUrl?: string;
  featured: boolean;
  sortOrder: number;
}

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  sku: string;
  description: string;
  price: number;
  inStock: boolean;
  imageUrl?: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  car: string;
  service: string;
  date: string;
  text: string;
}

export interface AdvantageItem {
  id: string;
  index: string;
  title: string;
  metric: string;
  description: string;
}

export const GENERATED_IMAGE_PRESETS = [
  {
    label: 'Главный цех и подъёмники (16:9)',
    url: '/src/assets/images/hero_workshop_1796579181408.jpg',
  },
  {
    label: 'Регулировка сход-развала (16:9)',
    url: '/src/assets/images/about_bay_1796579181883.jpg',
  },
  {
    label: 'Балансировочный стенд Hunter (4:3)',
    url: '/src/assets/images/service_tire_fitting_1796579181891.jpg',
  },
  {
    label: 'Компьютерная диагностика OBD (4:3)',
    url: '/src/assets/images/service_diagnostics_1796579181790.jpg',
  },
  {
    label: 'Шина и кованый диск (4:3)',
    url: '/src/assets/images/product_tire_sport_1796579182393.jpg',
  },
  {
    label: 'Синтетическое масло и тормозной диск (4:3)',
    url: '/src/assets/images/product_oil_brake_1796579183424.jpg',
  },
];

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  heroBannerUrl: '/src/assets/images/hero_workshop_1796579181408.jpg',
  heroTitle: `Точное обслуживание и шиномонтаж в техцентре ${COMPANY_NAME}`,
  heroSubtitle:
    'Лазерная балансировка, дилерская компьютерная диагностика, регламентное ТО и оригинальные расходники с гарантией на работы до 12 месяцев.',
  aboutBannerUrl: '/src/assets/images/about_bay_1796579181883.jpg',
  phone: '+7 (495) 842-19-30',
  email: 'service@shina-cto.ru',
  address: 'г. Москва, ул. Автомоторная, д. 14, стр. 2',
  workingHours: 'Ежедневно с 08:00 до 22:00 без выходных',
};

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: 'svc_tire_fitting',
    title: 'Шиномонтаж и 3D-балансировка',
    category: 'Шиномонтаж',
    description:
      'Комплексная переобувка колёс R13–R22 на стендах Hunter с измерением силовой неоднородности, бережный монтаж RunFlat и проверка вентилей.',
    priceFrom: 2400,
    duration: '40 мин',
    imageUrl: '/src/assets/images/service_tire_fitting_1796579181891.jpg',
    featured: true,
    sortOrder: 1,
  },
  {
    id: 'svc_diagnostics',
    title: 'Компьютерная диагностика OBD-II',
    category: 'Диагностика',
    description:
      'Глубокое сканирование электронных блоков управления, чтение осциллограмм зажигания и датчиков, проверка АКБ и генератора под нагрузкой.',
    priceFrom: 1800,
    duration: '45 мин',
    imageUrl: '/src/assets/images/service_diagnostics_1796579181790.jpg',
    featured: true,
    sortOrder: 2,
  },
  {
    id: 'svc_oil_change',
    title: 'Замена масла ДВС и всех фильтров',
    category: 'Плановое ТО',
    description:
      'Слив отработанного масла через сливную пробку с заменой уплотнительного кольца, установка масляного, воздушного и салонного фильтров, сброс межсервисного интервала.',
    priceFrom: 1500,
    duration: '35 мин',
    imageUrl: '/src/assets/images/product_oil_brake_1796579183424.jpg',
    featured: true,
    sortOrder: 3,
  },
  {
    id: 'svc_alignment',
    title: 'Развал-схождение на 3D-стенде',
    category: 'Ходовая часть',
    description:
      'Высокоточная регулировка углов установки колёс передней и задней осей с распечаткой геометрии до и после калибровки.',
    priceFrom: 2900,
    duration: '50 мин',
    imageUrl: '/src/assets/images/about_bay_1796579181883.jpg',
    featured: true,
    sortOrder: 4,
  },
  {
    id: 'svc_brakes',
    title: 'Замена тормозных дисков и колодок',
    category: 'Тормозная система',
    description:
      'Очистка ступицы от коррозии, смазка направляющих суппортов высокотемпературным составом, измерение биения диска индикатором и замена тормозной жидкости.',
    priceFrom: 2200,
    duration: '60 мин',
    imageUrl: '',
    featured: false,
    sortOrder: 5,
  },
  {
    id: 'svc_ac_service',
    title: 'Заправка и диагностика кондиционера',
    category: 'Климат-контроль',
    description:
      'Вакуумирование контура на автоматической станции, проверка герметичности УФ-красителем, дозаправка хладагентом R134a / R1234yf и компрессорным маслом.',
    priceFrom: 2600,
    duration: '45 мин',
    imageUrl: '',
    featured: false,
    sortOrder: 6,
  },
];

export const DEFAULT_PRODUCTS: ProductItem[] = [
  {
    id: 'prod_michelin_ps4s',
    name: 'Michelin Pilot Sport 4S 245/40 R18 97Y',
    category: 'Шины',
    sku: 'MCH-PS4S-2454018',
    description:
      'Летняя высокоскоростная шина класса UHP с двухкомпонентной резиновой смесью для точного отклика руля на сухом и мокром асфальте.',
    price: 18900,
    inStock: true,
    imageUrl: '/src/assets/images/product_tire_sport_1796579182393.jpg',
  },
  {
    id: 'prod_oil_5w40',
    name: 'Полностью синтетическое масло 5W-40 Ultra, 4 л',
    category: 'Масла и жидкости',
    sku: 'OIL-5W40-ULT4L',
    description:
      'Синтетическое моторное масло спецификации API SP / ACEA A3/B4 для бензиновых и дизельных двигателей с турбонаддувом.',
    price: 4650,
    inStock: true,
    imageUrl: '/src/assets/images/product_oil_brake_1796579183424.jpg',
  },
  {
    id: 'prod_brembo_rotor',
    name: 'Тормозной диск перфорированный Brembo Xtra 340 мм',
    category: 'Тормозная система',
    sku: 'BRM-XTR-340F',
    description:
      'Вентилируемый передний тормозной диск с УФ-покрытием ступицы и отводом газов при интенсивном торможении.',
    price: 9400,
    inStock: true,
    imageUrl: '/src/assets/images/product_oil_brake_1796579183424.jpg',
  },
  {
    id: 'prod_forged_wheel',
    name: 'Кованый легкосплавный диск Graphite R18 8.5J',
    category: 'Диски',
    sku: 'WHL-FRG-1885',
    description:
      'Облегчённый кованый диск цвета антрацит (5x112, ET35, DIA 66.6) с повышенной ударной стойкостью.',
    price: 26500,
    inStock: true,
    imageUrl: '/src/assets/images/product_tire_sport_1796579182393.jpg',
  },
  {
    id: 'prod_ngk_iridium',
    name: 'Свеча зажигания иридиевая NGK Laser Iridium',
    category: 'Зажигание и фильтры',
    sku: 'NGK-LFR6AIX-11',
    description:
      'Сверхтонкий иридиевый центральный электрод 0.6 мм для стабильного воспламенения смеси и ресурса до 90 000 км.',
    price: 1450,
    inStock: true,
    imageUrl: '',
  },
  {
    id: 'prod_mann_filter',
    name: 'Фильтр масляный MANN-FILTER HU 719/7 x',
    category: 'Зажигание и фильтры',
    sku: 'MANN-HU719-7X',
    description:
      'Оригинальный фильтрующий элемент с высокой грязеёмкостью и комплектом термостойких уплотнительных колец.',
    price: 1180,
    inStock: false,
    imageUrl: '',
  },
];

export const ADVANTAGES_DATA: AdvantageItem[] = [
  {
    id: 'adv_1',
    index: '01',
    title: 'Лазерная точность стендов',
    metric: '±0.5 г дисбаланс',
    description:
      'Используем откалиброванные станки Hunter GSP9700 и 3D-стенды сход-развала с ежеквартальной метрологической поверкой.',
  },
  {
    id: 'adv_2',
    index: '02',
    title: 'Прозрачная смета до начала работ',
    metric: '0 ₽ скрытых доплат',
    description:
      'Фиксируем стоимость запчастей и нормо-часов в заказ-наряде до подъёма автомобиля. Любые допработы — только после звонка.',
  },
  {
    id: 'adv_3',
    index: '03',
    title: 'Собственный склад комплектующих',
    metric: '1 400+ позиций в наличии',
    description:
      'Сертифицированные шины, масла и тормозные узлы находятся на нашем складе — не нужно ждать доставку несколько дней.',
  },
  {
    id: 'adv_4',
    index: '04',
    title: 'Гарантия на выполненный ремонт',
    metric: '12 мес / 20 000 км',
    description:
      'Предоставляем официальный акт выполненных работ и несём гарантийную ответственность за каждую затяжку и установленный узел.',
  },
];

export const REVIEWS_DATA: ReviewItem[] = [
  {
    id: 'rev_1',
    author: 'Алексей Морозов',
    car: 'Audi A6 C8 3.0 TDI',
    service: 'Шиномонтаж + сход-развал',
    date: 'Ноябрь 2026',
    text: 'После переобувки на другом сервисе била рулевая на 110 км/ч. В техцентре проверили колёса на виброконтроле, провернули шину по диску и выставили сход-развал — вибрация ушла полностью.',
  },
  {
    id: 'rev_2',
    author: 'Екатерина Власова',
    car: 'Mazda CX-5 2.5',
    service: 'Плановое ТО и тормозные диски',
    date: 'Октябрь 2026',
    text: 'Записывалась на замену масла и передних колодок. Мастер при осмотре показал износ диска с замером микрометром, согласовали замену комплекта Brembo со склада. Сделали за 1 час 20 минут.',
  },
  {
    id: 'rev_3',
    author: 'Дмитрий Соколов',
    car: 'Volkswagen Tiguan 2.0 TSI',
    service: 'Компьютерная диагностика',
    date: 'Октябрь 2026',
    text: 'Выскочила ошибка по наддуву. За полчаса нашли микротрещину патрубка опрессовкой дымогенератором и заменили уплотнитель, не навязывая замену турбины.',
  },
];
