export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  engine: string;
  fuel: string;
  transmission: string;
  mileage: string;
  plate: string;
  color: string;
  image: string;
  status: string;
  nextService: string;
  totalCosts: string;
  serviceCount: number;
  vin: string;
  lastService: string;
  recentActivity: { name: string; date: string; cost: string }[];
}

export const cars: Car[] = [
  {
    id: 'BMW',
    make: 'BMW',
    model: '330i',
    year: 2002,
    engine: '6-valcový 3.0L',
    fuel: 'Benzín',
    transmission: '6-stupňová automatická prevodovka',
    mileage: '330 000 km',
    plate: 'ZA-123AB',
    color: 'Mettalic Black',
    image: '/images/bmw-330i-e46.jpg',
    status: 'Búrané',
    nextService: '10.12.2026',
    totalCosts: '3200 €',
    serviceCount: 3,
    vin: 'WBA00000000000001',
    lastService: '9.2.2026',
    recentActivity: [
      { name: 'Výmena motorového oleja', date: '12. 09. 2026', cost: '189 €' },
      { name: 'Výmena brzdových doštičiek', date: '18. 04. 2026', cost: '320 €' },
      { name: 'Pravidelná servisná prehliadka', date: '03. 11. 2025', cost: '275 €' }
    ]
  },
  {
    id: 'GOLF;',
    make: 'Volkswagen',
    model: 'Golf 7',
    year: 2013,
    engine: '4-valcový 2.0L TDI',
    fuel: 'Diesel',
    transmission: '6-stupňová manualná prevodovka',
    mileage: '165 000 km',
    plate: 'CA-456CD',
    color: 'Strieborná metalíza',
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/43/VW_Golf_VII.jpg',
    status: 'Servisované',
    nextService: '10.3.2027',
    totalCosts: '305 €',
    serviceCount: 5,
    vin: 'TMB00000000000002',
    lastService: '15.10.2026',
    recentActivity: [
      { name: 'Výmena filtrov a oleja', date: '21. 06. 2026', cost: '164 €' },
      { name: 'Výmena pneumatík', date: '02. 04. 2026', cost: '48 €' },
      { name: 'Kontrola klimatizácie', date: '17. 07. 2025', cost: '95 €' }
    ]
  },
  {
    id: 'AUDI',
    make: 'AUDI',
    model: 'A3',
    year: 2010,
    engine: '4-valcový 1.6L TDI',
    fuel: 'Diesel',
    transmission: '5-stupňová manualná prevodovka',
    mileage: '216 000 km',
    plate: 'AA-207ZH',
    color: 'Black',
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Audi_A3_8P_III._Facelift_front_20100710.jpg',
    status: 'Top stav',
    nextService: '18.3.2027',
    totalCosts: '420 €',
    serviceCount: 3,
    vin: 'WAUZZZ8P8AB017943',
    lastService: '15.10.2026',
    recentActivity: [
      { name: 'Hybridná servisná prehliadka', date: '08. 08. 2026', cost: '210 €' },
      { name: 'Výmena kabínového filtra', date: '16. 02. 2026', cost: '62 €' },
      { name: 'Kontrola brzdovej sústavy', date: '16. 02. 2026', cost: '30 €' }
    ]
  }
];
