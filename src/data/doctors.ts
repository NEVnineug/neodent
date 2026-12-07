import type { ImageMetadata } from 'astro';
import borodenko from '../assets/doctors/borodenko.jpg';
import popelo from '../assets/doctors/popelo.jpg';
import nechai from '../assets/doctors/nechai.jpg';

export type Doctor = {
  id: string;
  name: string;
  shortName: string;
  photo: ImageMetadata;
  badge?: string;
  role: string;
  roles: string[];
  experience: number;
  education: string;
  specialization: string[];
  services: string[];
};

/** Source: neodent.com.ua/doctors */
export const doctors: Doctor[] = [
  {
    id: 'borodenko',
    name: 'Бороденко Віктор Григорович',
    shortName: 'Віктор Бороденко',
    photo: borodenko,
    badge: 'Головний лікар · лікар вищої категорії',
    role: 'Стоматолог-терапевт, ортопед, хірург, імплантолог',
    roles: ['Терапевт', 'Ортопед', 'Хірург', 'Пародонтолог', 'Імплантолог', 'Дитячий стоматолог'],
    experience: 40,
    education: 'Харківський медичний інститут',
    specialization: [
      'Імплантологія',
      'Професійна чистка',
      'Відбілювання',
      'Лікування карієсу',
      'Лікування кореневих каналів',
      'Реставрація зубів',
      'Незнімне та знімне протезування',
    ],
    services: ['implantacija', 'terapevticheskaja-stomatologij', 'protezirovanie', 'parodontologija', 'teeth-whitening'],
  },
  {
    id: 'popelo',
    name: 'Попело Любов Федорівна',
    shortName: 'Любов Попело',
    photo: popelo,
    role: 'Стоматолог-терапевт, ортопед, пародонтолог',
    roles: ['Терапевт', 'Ортопед', 'Пародонтолог', 'Хірург', 'Дитячий стоматолог'],
    experience: 35,
    education: 'Українська медична стоматологічна академія',
    specialization: [
      'Професійна чистка',
      'Відбілювання',
      'Лікування карієсу',
      'Лікування кореневих каналів',
      'Реставрація зубів',
      'Незнімне та знімне протезування',
    ],
    services: ['terapevticheskaja-stomatologij', 'parodontologija', 'protezirovanie', 'detskaja-stomatologija', 'teeth-whitening'],
  },
  {
    id: 'nechai',
    name: 'Нечай Артем Андрійович',
    shortName: 'Артем Нечай',
    photo: nechai,
    role: 'Хірург-імплантолог, ортопед',
    roles: ['Хірург-імплантолог', 'Ортопед'],
    experience: 11,
    education: 'Харківський медичний університет',
    specialization: ['Дентальна імплантація', 'Одномоментна імплантація', 'Естетичне протезування'],
    services: ['implantacija', 'hirurgija', 'protezirovanie', 'jesteticheskaja-stomatologija'],
  },
];

export const getDoctor = (id: string) => doctors.find((d) => d.id === id);

export const yearsWord = (n: number) => {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return 'рік';
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'роки';
  return 'років';
};
