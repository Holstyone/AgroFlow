const $=(id)=>document.getElementById(id);
const screens=[['start','Start'],['fields','Pola'],['photos','Zdjęcia z pola'],['measure','Pomiar pola'],['plan','Plan'],['planning','Planowanie pracy'],['calendar','Kalendarz prac'],['inventory','Magazyn'],['shopping','Lista zakupów'],['machines','Park maszyn'],['report','Raport sezonu']];
const screenDescriptions= {
  start: {
    title:'Twój dzień pod kontrolą',description:'Na ekranie głównym szybko zobaczysz najważniejsze zadania, pilne terminy i kolejne kroki uprawy. Bez szukania informacji w kilku miejscach.',tags:['Plan dnia','Pilne zadania','Pogoda']
  },  fields: {
    title:'Wszystkie pola w jednym miejscu',description:'Przeglądaj zapisane pola, sprawdzaj uprawy i powierzchnie oraz przechodź od razu do planowania zabiegów lub dziennika zdjęć.',tags:['Lista pól','Uprawy','Strefy']
  },  photos: {
    title:'Dziennik zdjęć pola',description:'Zrób zdjęcie przy obchodzie pola i przypisz je do całego pola albo strefy. Data zapisuje się sama, a historia zdjęć pokazuje, jak zmienia się uprawa.',tags:['Zdjęcia','Strefy','Historia pola']
  },  measure: {
    title:'Wyznacz granice pola',description:'Wskaż kolejne punkty na mapie, aby określić granicę działki i obliczyć jej powierzchnię. Punkty można poprawić przed zapisaniem.',tags:['Mapa','Punkty granicy','Powierzchnia']
  },  plan: {
    title:'Prace uporządkowane',description:'Zaplanuj zabiegi, sprawdzaj ich status i monitoruj postęp. Z tego widoku szybko otworzysz też kalendarz i raport sezonu.',tags:['Zabiegi','Postęp','Historia']
  },  planning: {
    title:'Zaplanuj pracę krok po kroku',description:'Wybierz pole, cel zabiegu, etap rozwoju i termin. AgroFlow pomaga powiązać planowane prace z materiałami zapisanymi w magazynie.',tags:['Wybór pola','Cel pracy','Termin']
  },  calendar: {
    title:'Kalendarz, który porządkuje sezon',description:'W jednym widoku zobaczysz zaległe i nadchodzące prace, zalecenia sezonowe oraz podgląd prognozy pogody.',tags:['Kalendarz','Pogoda','Terminy']
  },  inventory: {
    title:'Materiały zawsze pod ręką',description:'Zapisuj środki i ich ilości, sprawdzaj aktualne zapasy oraz przechodź do listy zakupów lub historii operacji magazynowych.',tags:['Zapasy','Materiały','Operacje']
  },  shopping: {
    title:'Sprawdź, czego brakuje',description:'Lista zakupów zestawia zapotrzebowanie planowanych prac z dostępnymi zapasami, aby łatwiej przygotować się do kolejnych zabiegów.',tags:['Zapotrzebowanie','Braki','Zakupy']
  },  machines: {
    title:'Park maszyn bez chaosu',description:'Dodawaj maszyny, zapisuj stan motogodzin i planuj kolejne serwisy. Najważniejsze dane techniczne masz w jednym miejscu.',tags:['Maszyny','Motogodziny','Serwis']
  },  report: {
    title:'Cały sezon w liczbach',description:'Sprawdzaj realizację prac, zużycie materiałów oraz podsumowania według pól. Raport pomaga ocenić przebieg sezonu.',tags:['Postęp prac','Zużycie','Koszty']
  }
};
const tabs = [
  ['start', 'home', 'Start'], ['fields', 'landscape', 'Pola'],
  ['plan', 'assignment', 'Plan'], ['inventory', 'inventory', 'Magazyn']
];
const titles = {
  photos: 'Paszport pola', measure: 'Pomiar pola', planning: 'Planowanie pracy',
  calendar: 'Kalendarz prac', shopping: 'Lista zakupów', machines: '', report: 'Raport sezonu',
  'field-editor': 'Nowe pole'
};

// Landscape and Engineering are Google Material Icons. See assets/material-icons-LICENSE.txt.
const icons = {
  home: 'M10 20v-6h4v6h5v-9h3L12 2 2 11h3v9z',
  landscape: 'M14 6l-3.75 5 2.85 3.8-1.6 1.2C9.81 13.75 7 10 7 10l-6 8h22L14 6z',
  assignment: 'M19 3h-4.18A3 3 0 0 0 12 1a3 3 0 0 0-2.82 2H5c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2ZM12 3c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1Zm5 16H7v-2h10Zm0-4H7v-2h10Zm0-4H7V9h10Z',
  inventory: 'M20 2H4c-1.1 0-2 .9-2 2v4c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2Zm-6 5h-4V5h4ZM4 11v9c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2v-9Z',
  eco: 'M6.05 8.05A7 7 0 0 0 5 16.6c1.52-2.98 4.34-5.31 7.83-6.17C9.87 11.94 7.57 14.66 6.6 18a7 7 0 0 0 11.45-5.4c0-4 3-6 3-6S10.2 3.9 6.05 8.05Z',
  notifications: 'M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2Zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4a1.5 1.5 0 0 0-3 0v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1Z',
  settings: 'M19.43 12.98a7.2 7.2 0 0 0 0-1.96l2.11-1.65-2-3.46-2.49 1a7.9 7.9 0 0 0-1.69-.98L15 3h-6l-.36 2.93c-.61.25-1.17.58-1.69.98l-2.49-1-2 3.46 2.11 1.65a7.2 7.2 0 0 0 0 1.96l-2.11 1.65 2 3.46 2.49-1c.52.4 1.08.73 1.69.98L9 21h6l.36-2.93c.61-.25 1.17-.58 1.69-.98l2.49 1 2-3.46ZM12 15a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z',
  back: 'M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.42-1.41L7.83 13H20z',
  forward: 'M4 11h12.17l-5.59-5.59L12 4l8 8-8 8-1.42-1.41L16.17 13H4z',
  right: 'm9.29 6.71 4.59 4.59-4.59 4.59L10.7 17.3l6-6-6-6z',
  down: 'm7.41 8.59 4.59 4.58 4.59-4.58L18 10l-6 6-6-6z',
  add: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z',
  minus: 'M5 11h14v2H5z',
  calendar: 'M19 3h-1V1h-2v2H8V1H6v2H5a2 2 0 0 0-2 2v16c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5a2 2 0 0 0-2-2ZM5 9h14v12H5zm2 2h2v2H7zm4 0h2v2h-2zm4 0h2v2h-2zm-8 4h2v2H7zm4 0h2v2h-2zm4 0h2v2h-2z',
  today: 'M19 3h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2Zm0 18H5V8h14zm-7-11H7v5h5z',
  engineering: [
    'M9,15c-2.67,0-8,1.34-8,4v2h16v-2C17,16.34,11.67,15,9,15z',
    'M22.1,6.84c0.01-0.11,0.02-0.22,0.02-0.34c0-0.12-0.01-0.23-0.03-0.34l0.74-0.58c0.07-0.05,0.08-0.15,0.04-0.22l-0.7-1.21',
    'c-0.04-0.08-0.14-0.1-0.21-0.08L21.1,4.42c-0.18-0.14-0.38-0.25-0.59-0.34l-0.13-0.93C20.36,3.06,20.29,3,20.2,3h-1.4',
    'c-0.09,0-0.16,0.06-0.17,0.15L18.5,4.08c-0.21,0.09-0.41,0.21-0.59,0.34l-0.87-0.35c-0.08-0.03-0.17,0-0.21,0.08l-0.7,1.21',
    'c-0.04,0.08-0.03,0.17,0.04,0.22l0.74,0.58c-0.02,0.11-0.03,0.23-0.03,0.34c0,0.11,0.01,0.23,0.03,0.34l-0.74,0.58',
    'c-0.07,0.05-0.08,0.15-0.04,0.22l0.7,1.21c0.04,0.08,0.14,0.1,0.21,0.08l0.87-0.35c0.18,0.14,0.38,0.25,0.59,0.34l0.13,0.93',
    'C18.64,9.94,18.71,10,18.8,10h1.4c0.09,0,0.16-0.06,0.17-0.15l0.13-0.93c0.21-0.09,0.41-0.21,0.59-0.34l0.87,0.35',
    'c0.08,0.03,0.17,0,0.21-0.08l0.7-1.21c0.04-0.08,0.03-0.17-0.04-0.22L22.1,6.84z M19.5,7.75c-0.69,0-1.25-0.56-1.25-1.25',
    's0.56-1.25,1.25-1.25s1.25,0.56,1.25,1.25S20.19,7.75,19.5,7.75z',
    'M19.92,11.68l-0.5-0.87c-0.03-0.06-0.1-0.08-0.15-0.06l-0.62,0.25c-0.13-0.1-0.27-0.18-0.42-0.24l-0.09-0.66',
    'C18.12,10.04,18.06,10,18,10h-1c-0.06,0-0.11,0.04-0.12,0.11l-0.09,0.66c-0.15,0.06-0.29,0.15-0.42,0.24l-0.62-0.25',
    'c-0.06-0.02-0.12,0-0.15,0.06l-0.5,0.87c-0.03,0.06-0.02,0.12,0.03,0.16l0.53,0.41c-0.01,0.08-0.02,0.16-0.02,0.24',
    'c0,0.08,0.01,0.17,0.02,0.24l-0.53,0.41c-0.05,0.04-0.06,0.11-0.03,0.16l0.5,0.87c0.03,0.06,0.1,0.08,0.15,0.06l0.62-0.25',
    'c0.13,0.1,0.27,0.18,0.42,0.24l0.09,0.66C16.89,14.96,16.94,15,17,15h1c0.06,0,0.12-0.04,0.12-0.11l0.09-0.66',
    'c0.15-0.06,0.29-0.15,0.42-0.24l0.62,0.25c0.06,0.02,0.12,0,0.15-0.06l0.5-0.87c0.03-0.06,0.02-0.12-0.03-0.16l-0.52-0.41',
    'c0.01-0.08,0.02-0.16,0.02-0.24c0-0.08-0.01-0.17-0.02-0.24l0.53-0.41C19.93,11.81,19.94,11.74,19.92,11.68z M17.5,13.33',
    'c-0.46,0-0.83-0.38-0.83-0.83c0-0.46,0.38-0.83,0.83-0.83s0.83,0.38,0.83,0.83C18.33,12.96,17.96,13.33,17.5,13.33z',
    'M4.74,9h8.53c0.27,0,0.49-0.22,0.49-0.49V8.49c0-0.27-0.22-0.49-0.49-0.49H13c0-1.48-0.81-2.75-2-3.45V5.5',
    'C11,5.78,10.78,6,10.5,6S10,5.78,10,5.5V4.14C9.68,4.06,9.35,4,9,4S8.32,4.06,8,4.14V5.5C8,5.78,7.78,6,7.5,6S7,5.78,7,5.5V4.55',
    'C5.81,5.25,5,6.52,5,8H4.74C4.47,8,4.25,8.22,4.25,8.49v0.03C4.25,8.78,4.47,9,4.74,9z',
    'M9,13c1.86,0,3.41-1.28,3.86-3H5.14C5.59,11.72,7.14,13,9,13z'
  ].join(' '),
  edit: 'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75ZM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75z',
  delete: 'M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zm2-10h8v10H8zm7.5-5-1-1h-5l-1 1H5v2h14V4z',
  photo: 'M18 20H4V6h9V4H4a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-9h-2Zm-8-7-3 4h10l-4-5-2.5 3ZM22 4h-3V1h-2v3h-3v2h3v3h2V6h3z',
  camera: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm8-4h-3.17L15 3H9L7.17 5H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2Zm-8 12a5 5 0 1 1 0-10 5 5 0 0 1 0 10Z',
  gallery: 'M22 16V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2ZM11 12l2 2.5 3-3.5 4 5H8l3-4ZM2 6v14a2 2 0 0 0 2 2h14v-2H4V6H2Z',
  more: 'M12 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm0 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm0 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
  undo: 'M12.5 8c-2.65 0-5.05 1-6.9 2.6L2 7v9h9l-3.6-3.6a7.9 7.9 0 0 1 5.1-1.9c3.4 0 6.3 2.2 7.4 5.2l2.4-.8A10.4 10.4 0 0 0 12.5 8Z',
  search: 'M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 5L20.5 19zm-6 0a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9Z',
  pin: 'M13 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm4 8h-3v3h-2v-3H9V8h3V5h2v3h3Z',
  locate: 'M11 2h2v2.06A8 8 0 0 1 19.94 11H22v2h-2.06A8 8 0 0 1 13 19.94V22h-2v-2.06A8 8 0 0 1 4.06 13H2v-2h2.06A8 8 0 0 1 11 4.06zm1 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm0 2a4 4 0 1 1 0 8 4 4 0 0 1 0-8z',
  info: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 15h-2v-6h2zm0-8h-2V7h2z',
  check: 'm9 16.17-4.17-4.17L3.41 13.41 9 19 21 7l-1.41-1.41z',
  checkCircle: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8Z',
  cart: 'M7 18a2 2 0 1 0 .01 4A2 2 0 0 0 7 18Zm10 0a2 2 0 1 0 .01 4 2 2 0 0 0-.01-4ZM7.17 15l1.1-2h7.45c.75 0 1.41-.41 1.75-1.03L21 5h-5l-2 2h3.76l-2.03 4H8.53L5.27 4H2v2h2l3.6 7.59-1.35 2.45A2 2 0 0 0 8 19h11v-2H8z M13 2v3h-3v2h3v3l4-4z',
  history: 'M13 3a9 9 0 0 0-9 9H1l3.89 3.89L5 16l4-4H6a7 7 0 1 1 1.94 4.84l-1.42 1.42A9 9 0 1 0 13 3Zm-1 5v5l4.25 2.52 1-1.65L14 12V8z',
  report: 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2ZM9 17H7v-5h2zm4 0h-2V7h2zm4 0h-2v-7h2z',
  cloud: 'M19.36 10.04A7.49 7.49 0 0 0 5 8a6 6 0 0 0 1 12h13a5 5 0 0 0 .36-9.96Z',
  gas: 'M19.77 7.23 16 3.46l-1.06 1.06 2.14 2.14A2.5 2.5 0 0 0 19 11v6a1 1 0 0 1-2 0v-2c0-1.65-1.35-3-3-3h-1V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v16h10v-7h1c.55 0 1 .45 1 1v2a3 3 0 0 0 6 0V10c0-1.07-.43-2.05-1.23-2.77ZM11 10H5V5h6z',
  farm: 'M4 9V4h7v5h3V6h2v5h2l1 3h2v3h-1a3 3 0 0 1-6 0H9a4 4 0 1 1-5-5V9zm2 3c1.86 0 3.43 1.28 3.87 3H13v-4h-7zm0-3h3V6H6zm0 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm11 1a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z',
  pdf: 'M20 2H8a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4a2 2 0 0 0-2-2ZM8 7h3v4H9v2H8zm1 1v2h1V8zm3-1h3v6h-3zm1 1v4h1V8zm3-1h4v1h-3v2h2v1h-2v2h-1zM2 6h2v14h14v2H4a2 2 0 0 1-2-2z'
};

const icon = (name, size = 24) => '<svg aria-hidden="true" width="' + size + '" height="' + size +
  '" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="' + icons[name] + '"/></svg>';
const fieldData = [
  { name: 'Drugie', crop: 'Pszenica', area: '2,60', zones: 6, progress: 100 },
  { name: 'gdhg', crop: 'Kukurydza', area: '34 632,00', zones: 2, progress: 100 },
  { name: 'Pierwsze', crop: 'Kukurydza', area: '5,14', zones: 1, progress: 0, work: 1 },
  { name: 'Trzecie', crop: 'Ziemniaki', area: '4,59', zones: 4, progress: 75, work: 1 }
];
const materials = [
  ['Azoguard AZT 250 SC', '29 997,9 L', '1,0 L'],
  ['BioBit', '4,0 kg', '1,0 kg'],
  ['Xilon', '4,0 kg', '1,0 kg']
];
const tasks = [
  ['Pierwsze', 'Oprysk · BioBit · 5 listopada 2026', 0, 'Zaplanowana', '0,00 / 5,14 ha'],
  ['Trzecie', 'Oprysk · Xilon · 19 listopada 2026', 75, 'W trakcie', '3,44 / 4,59 ha']
];
let current = 'start';
const history = [];
let chosenField = fieldData[0];
let chosenGoal = '';
let chosenPhase = '';
let planTab = 0;
let shoppingFilter = 'missing';
let calendarDay = '';
let points = [];
const baseZoom = 17;
const tileSize = 256;
const mapWorldSize = tileSize * 2 ** baseZoom;
const latitude = 52.2297 * Math.PI / 180;
const mapOrigin = [
  (21.0122 + 180) / 360 * mapWorldSize,
  (1 - Math.asinh(Math.tan(latitude)) / Math.PI) / 2 * mapWorldSize
];
let mapCenter = [...mapOrigin];
let mapZoom = baseZoom;
const fieldPhotos = new Map();
let fieldDraft;
let passportTab = 0;
let pendingPhoto = '';
let plannedDate = '2026-11-15';
let toastTimer;

const rowText = (title, body = '', heading = 'a-title-medium') =>
  '<span class="a-column a-grow"><span class="' + heading + '">' + title + '</span>' +
  (body ? '<span class="a-muted">' + body + '</span>' : '') + '</span>';
const boxIcon = (name, tone = '', size = 24) =>
  '<span class="a-icon-box ' + tone + '">' + icon(name, size) + '</span>';
const button = (label, attributes, style = '', symbol = '') =>
  '<button type="button" class="a-button ' + style + '" ' + attributes + '>' +
  (symbol ? icon(symbol, 20) : '') + label + '</button>';
const go = (label, target, style = '', symbol = '') =>
  button(label, 'data-go="' + target + '"', style, symbol);
const iconButton = (label, symbol, attributes, extra = '') =>
  '<button type="button" class="a-icon-button ' + extra + '" aria-label="' + label + '" ' +
  attributes + '>' + icon(symbol) + '</button>';
const card = (content, extra = '') => '<div class="a-card ' + extra + '">' + content + '</div>';
const section = title => '<h3 class="a-title-large">' + title + '</h3>';
const hero = (title, description, symbol, content) =>
  '<div class="a-hero a-dashboard"><div class="a-row">' + rowText(title, description, 'a-headline') +
  (symbol ? boxIcon(symbol) : '') + '</div>' + content + '</div>';
const heroLink = (label, symbol, attributes) =>
  '<button type="button" class="a-hero-link a-row" ' + attributes + '>' +
  icon(symbol) + '<span class="a-grow">' + label + '</span>' + icon('forward') + '</button>';
const metric = (label, value, extra = '') =>
  '<div class="a-metric ' + extra + '"><strong>' + value + '</strong><span>' + label + '</span></div>';
const meter = value => '<div class="a-meter" role="progressbar" aria-label="Postęp" aria-valuenow="' +
  value + '"><span style="width:' + value + '%"></span></div>';
const note = text => '<div class="a-note a-row">' + icon('info', 20) + '<span>' + text + '</span></div>';
const fieldInput = (label, attributes = '', prefix = '') =>
  '<label class="a-input"><span>' + label + '</span>' + (prefix ? icon(prefix, 20) : '') +
  '<input ' + attributes + '></label>';
const chip = (label, action, value, selected = false, markSelected = false) =>
  '<button type="button" class="a-chip' + (selected ? ' selected' : '') + '" data-action="' +
  action + '" data-value="' + value + '" aria-pressed="' + selected + '">' +
  (selected && markSelected ? icon('check', 18) : '') + label + '</button>';

function priority(title, body, symbol, target, urgent = false, neutral = false) {
  return '<button type="button" class="a-priority a-row' + (urgent ? ' urgent' : '') +
    (neutral ? ' neutral' : '') + '" data-go="' + target + '">' + boxIcon(symbol, '', 21) +
    '<span class="a-column a-grow"><span class="a-row a-priority-title">' + title +
    (urgent ? '<small>TERAZ</small>' : '') + '</span><span class="a-priority-body">' + body +
    '</span></span>' + (target === 'planning' ? '<small>Przygotuj</small>' : icon('right', 20)) + '</button>';
}

function start() {
  return hero('Plan dnia', '', '', '<div class="a-grid a-home-metrics">' +
    metric('do zrobienia', '1') + metric('wkrótce', '5') + '</div>' +
    go('Otwórz kalendarz', 'calendar', 'lime home-cta', 'calendar')) +
    card('<div class="a-row a-spread">' + section('Co zrobić teraz?') + boxIcon('today') + '</div>' +
      priority('Popraw termin pracy', 'Pierwsze · termin 5 listopada 2026', 'calendar', 'calendar', true) +
      priority('Sprawdź warunki', 'Wysoka wilgotność · sprawdź ryzyko chorób', 'cloud', 'calendar', false, true) +
      priority('Następny krok uprawy', 'Sprawdź potrzebę podlewania · Trzecie · 28 listopada 2026', 'eco', 'planning'),
      'a-stack priorities') +
    '<button type="button" class="a-card a-row a-card-button a-machinery-entry" data-go="machines">' + boxIcon('engineering') +
    rowText('Park maszyn') + icon('forward') + '</button>';
}

function fields() {
  return hero('Moje pola', 'Zapisane pola: ' + fieldData.length, 'landscape',
    button('Dodaj pole', 'data-action="new-field"', 'lime', 'add')) +
    fieldData.map((field, index) => {
      const recent = fieldPhotos.get(field)?.[0];
      return card(
      '<div class="a-row a-field-heading">' + boxIcon('eco', 'solid') +
      '<button type="button" class="a-field-name a-column a-grow" data-action="field-passport" data-value="' + index + '">' +
      '<span class="a-title-large">' + field.name + '</span><span class="a-muted">' + field.crop + ' · ' + field.area +
      ' ha</span><span class="a-label a-green">Otwórz paszport pola</span></button>' +
      iconButton('Edytuj pole', 'edit', 'data-action="edit-field" data-value="' + index + '"', 'quiet') +
      iconButton('Usuń pole', 'delete', 'data-action="delete-field" data-value="' + index + '"', 'danger') + '</div>' +
      (recent ? '<button type="button" class="a-row a-field-photo" data-action="field-passport" data-value="' + index +
        '"><img src="' + recent.url + '" alt="">' + rowText('Ostatnie zdjęcie', recent.date, 'a-small') + icon('right') + '</button>' : '') +
      (field.work ? '<div class="a-stack compact"><div class="a-row a-spread a-label"><span>Aktywne prace: 1</span>' +
        '<span class="a-green">' + field.progress + '%</span></div>' + meter(field.progress) + '</div>' : '') +
      '<div class="a-grid">' + button('Zaplanuj pracę', 'data-go="planning" data-field="' + index + '"', 'field-cta') +
      button('Dodaj zdjęcie', 'data-go="photos" data-field="' + index + '"', 'tonal field-cta') + '</div>',
      'a-stack field-card');
    }).join('');
}

function fieldEditor() {
  const { field, step, measured, sown } = fieldDraft;
  const cropOptions = ['Pszenica', 'Kukurydza', 'Ziemniaki', 'Rzepak', 'Jęczmień', 'Inna uprawa'];
  return '<p class="a-label a-green">Krok ' + (step + 1) + ' z 2</p>' +
    '<div class="a-row a-editor-intro">' + boxIcon('landscape', 'solid') +
    rowText(field ? 'Zaktualizuj dane pola' : 'Utwórz kartę pola', 'Na podstawie pola przygotujemy plan prac na sezon.') + '</div>' +
    (step === 0 ? card(fieldInput('Nazwa pola', 'id="field-draft-name" maxlength="80"', 'landscape') +
      '<label class="a-input"><span>Uprawa domyślna</span><select id="field-draft-crop">' +
      cropOptions.map(crop => '<option' + (crop === fieldDraft.crop ? ' selected' : '') + '>' + crop + '</option>').join('') + '</select>' +
      icon('down', 20) + '</label>' + (field ? '' : '<div class="a-stack compact"><strong class="a-label">Czy pole jest już obsiane?</strong>' +
      '<div class="a-row">' + chip('Jeszcze nie', 'sown', 'no', !sown) + chip('Tak, już rośnie', 'sown', 'yes', sown) +
      '</div></div>') + fieldInput('Całkowita powierzchnia pola (ha)', 'id="field-draft-area" inputmode="decimal" maxlength="12"') +
      '<label class="a-input"><span>Notatki (opcjonalnie)</span><textarea rows="3" maxlength="500" id="field-draft-notes"></textarea></label>',
    'a-stack a-editor-card') + card('<div class="a-row">' + boxIcon('locate') +
      rowText('Pomiar granicy pola', measured ? 'Kontur GPS jest zapisany. Możesz go otworzyć i poprawić.' :
        'Opcjonalnie zmierz pole punktami GPS i oblicz powierzchnię automatycznie.') + '</div>' +
      go(measured ? 'Otwórz i popraw granicę' : 'Rozpocznij pomiar GPS', 'measure'), 'a-stack a-editor-card') :
      card(section('Mapa stref pola') + '<p class="a-green a-label">3 wiersze · 4 kolumny · 12 stref</p>' +
      '<h3 class="a-title-medium">Podział pola</h3><div class="a-zone-grid a-editor-zones">' +
      Array.from({ length: 12 }, (_, index) => '<span class="a-label">Strefa ' + (index + 1) + '</span>').join('') +
      '</div>', 'a-stack a-editor-card'));
}

function openFieldEditor(field = null) {
  fieldDraft = { field, step: 0, name: field?.name || '', crop: field?.crop || 'Pszenica', area: field?.area || '', notes: '', measured: false, sown: false };
  points = [];
  navigate('field-editor');
}

function fieldDraftValid() {
  const area = Number(fieldDraft.area.replace(/\s/g, '').replace(',', '.'));
  return fieldDraft.name.trim() !== '' && Number.isFinite(area) && area > 0;
}

const stepProgress = () => '<div class="a-step-progress"><span></span><span></span><span></span></div>';
const dateLabel = new Intl.DateTimeFormat('pl-PL', { dateStyle: 'long', timeZone: 'UTC' });

function photos() {
  const journal = fieldPhotos.get(chosenField) || [];
  const recent = journal[0];
  const fieldIndex = fieldData.indexOf(chosenField);
  const photoCard = recent
    ? card('<div class="a-row a-spread a-label"><span class="a-muted">Zdjęcia: ' + journal.length +
      '</span><span class="a-green">Ostatnie: ' + recent.date + '</span></div><div class="a-chip-scroll a-journal-strip">' +
      '<button class="a-journal-add" type="button" data-action="photo-source">' + icon('photo', 26) + 'Zdjęcie</button>' +
      journal.map((photo, index) => '<button class="a-journal-tile" type="button" data-action="view-photo" data-value="' +
        index + '"><img src="' + photo.url + '" alt=""><small>' + photo.date + '</small></button>').join('') + '</div>', 'a-stack')
    : '<button type="button" class="a-card a-card-button a-row a-photos-empty" data-action="photo-source">' +
      boxIcon('camera', '', 22) + rowText('Dziennik zdjęć', 'Zrób zdjęcie przy każdym obchodzie: wschody, stan po zimie, chwasty, skutki zabiegu. Data zapisze się sama, a później łatwo porównasz pole w czasie.') + '</button>';

  const details = [
    () => '<div class="a-grid a-passport-actions">' +
      button('Zaplanuj pracę', 'data-go="planning"', '', 'assignment') +
      button('Zdjęcie', 'data-action="photo-source"', 'outlined', 'photo') + '</div>' +
      photoCard + section('Podsumowanie pola') +
      card('<div class="a-grid">' + miniValue('Powierzchnia', chosenField.area + ' ha') +
        miniValue('Strefy', chosenField.zones) + '</div>') +
      section('Aktywne prace') + (chosenField.work ? tasks.filter(task => task[0] === chosenField.name).map(workCard).join('') :
        card(rowText('Wszystko pod kontrolą', 'Na tym polu nie ma aktywnych prac.'))),
    () => section('Strefy i uprawy') +
      card('<div class="a-zone-grid">' + Array.from({ length: chosenField.zones }, (_, index) =>
        '<span class="a-label">Strefa ' + (index + 1) + '</span>').join('') +
        '</div><p class="a-title-medium">Legenda upraw</p><p class="a-muted">' + chosenField.crop + '</p>', 'a-stack') + photoCard,
    () => photoCard + section('Historia pola') +
      card(rowText('Historia jest jeszcze pusta', 'Zakończone prace pojawią się w historii pola.'))
  ];

  return '<div class="a-hero a-passport-hero"><div class="a-row"><div class="a-column a-grow">' +
    '<small>CYFROWY PASZPORT POLA</small><h3 class="a-headline-small">' + chosenField.name + '</h3><span>' +
    chosenField.crop + ' · ' + chosenField.area + ' ha</span></div>' +
    iconButton('Edytuj pole', 'edit', 'data-action="edit-field" data-value="' + fieldIndex + '"') +
    iconButton('Więcej opcji', 'more', 'data-action="field-options"') + '</div>' +
    (recent ? '<button type="button" class="a-hero-link a-row" data-action="view-photo" data-value="0"><img src="' +
      recent.url + '" alt="">' + rowText('Ostatnie zdjęcie', recent.date) + icon('right') + '</button>' :
      '<p>Dodaj pierwsze zdjęcie, aby zacząć historię tego pola.</p>') + '</div>' +
    '<div class="a-grid three a-filter-chips">' +
    ['Przegląd', 'Strefy', 'Historia'].map((name, index) => chip(name, 'passport-tab', index, index === passportTab)).join('') +
    '</div>' + details[passportTab]() +
    '<input type="file" accept="image/*" id="photo-input" hidden><input type="file" accept="image/*" capture="environment" id="camera-input" hidden>';
}

function measure() {
  return '<div class="a-map" id="map-panel"><div class="a-map-backdrop" id="map-backdrop">' +
    '<div class="a-map-tiles" id="map-tiles" aria-hidden="true"></div></div>' +
    '<svg class="a-map-points" id="map-points" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg>' +
    '<form class="a-map-search a-row" id="map-search">' + icon('search') +
    '<input aria-label="Wyszukaj adres" placeholder="Wpisz miasto, wieś lub adres">' +
    '<button type="submit" class="a-icon-button" aria-label="Szukaj">' + icon('search') + '</button></form>' +
    '<span class="a-map-pin">' + icon('pin', 38) + '</span><div class="a-map-zoom">' +
    iconButton('Powiększ mapę', 'add', 'data-action="zoom-map" data-value="1"') +
    iconButton('Pomniejsz mapę', 'minus', 'data-action="zoom-map" data-value="-1"') + '</div>' +
    '<div class="a-map-panel a-stack"><div class="a-grid">' +
    '<div class="a-boundary-stat"><small>Punkty granicy</small><strong id="point-count">0</strong></div>' +
    '<div class="a-boundary-stat"><small>Obliczona powierzchnia</small><strong id="map-area">0 m²</strong></div></div>' +
    '<p class="a-muted a-small">Przesuń mapę jednym palcem. Znacznik pośrodku pokazuje miejsce, w którym dodasz kolejny punkt granicy.</p>' +
    button('Dodaj punkt w tym miejscu', 'data-action="add-point"', '', 'pin') +
    '<div class="a-grid">' + button('Moja lokalizacja', 'data-action="locate"', 'outlined', 'locate') +
    button('Wpisz punkt', 'data-action="manual-point"', 'outlined', 'pin') + '</div>' +
    '<div class="a-grid">' + button('Cofnij', 'id="undo-point" data-action="undo-point" disabled', 'text', 'undo') +
    button('Wyczyść', 'id="clear-points" data-action="clear-points" disabled', 'text', 'delete') + '</div></div>' +
    '<span class="a-map-credit" id="map-credit">Mapa poglądowa</span></div>';
}

function workCard([name, body, percent, status, area]) {
  return card('<div class="a-row">' + rowText(name, '<small>' + body + '</small>') +
    '<span class="a-label ' + (percent ? 'a-green' : 'a-orange') + '">' + status + '</span></div>' +
    meter(percent) + '<p>' + area + '</p>', 'a-stack compact');
}

function plan() {
  return hero('Plan', 'Prace do wykonania: 2', 'assignment',
    go('Zaplanuj nową pracę', 'planning', 'lime', 'add') +
    heroLink('Kalendarz prac', 'calendar', 'data-go="calendar"') +
    heroLink('Raport sezonu', 'report', 'data-go="report"')) +
    '<div class="a-grid three a-filter-chips">' +
    ['Prace', 'Sezon', 'Rejestr'].map((name, index) => chip(name, 'plan-tab', index, index === planTab)).join('') + '</div>' +
    [
      () => tasks.map(workCard).join(''),
      () => section('Plan sezonu') + '<p class="a-muted">Zalecenia po siewie dopasowane do uprawy i pogody.</p>' + seasonEntries(),
      () => section('Automatyczny rejestr zabiegów') + '<p class="a-muted">Zakończone zabiegi pojawiają się tu automatycznie.</p>' +
        go('Raport sezonu', 'report', 'tonal')
    ][planTab]();
}

function planning() {
  const goals = ['Siew lub sadzenie', 'Nawożenie i odżywianie', 'Chwasty', 'Choroba', 'Szkodniki', 'Inna praca'];
  const phases = ['Przed siewem', 'Wschody', 'Wzrost', 'Kwitnienie', 'Dojrzewanie'];
  return '<div class="a-hero a-step-hero">' + stepProgress() +
    '<h3 class="a-headline-small">Krok 1 z 3 · Pole</h3>' +
    '<p>Wybierz pole, cel zabiegu i fazę rozwoju. AgroFlow przygotuje dalszy plan.</p></div>' +
    card('<h3 class="a-title-medium">Wybierz zapisane pole</h3><div class="a-chip-scroll a-field-picker">' +
      fieldData.map((field, index) => chip(field.name, 'select-field', index, chosenField === field)).join('') + '</div>' +
      '<div class="a-field-summary a-column"><div class="a-row a-spread">' +
      rowText(chosenField.name, '<small>' + chosenField.area + ' ha · ' + chosenField.zones + ' stref</small>') +
      '<small class="a-green">Strefy: ' + chosenField.zones + '/' + chosenField.zones + '</small></div>' +
      '<div class="a-row"><span class="a-crop-dot"></span><span class="a-grow">' + chosenField.crop +
      '</span><small>' + chosenField.area + ' ha</small></div></div><hr class="a-divider">' +
      '<h3 class="a-title-medium">Co chcesz zrobić?</h3><p class="a-muted">Wybierz cel, a aplikacja ustawi typ pracy i pokaże pasujące materiały z Twojego magazynu.</p>' +
      '<div class="a-goal-grid">' + goals.map(goal => chip(goal, 'goal', goal, chosenGoal === goal, true)).join('') + '</div>' +
      '<h3 class="a-title-medium">Faza rozwoju</h3><div class="a-chip-scroll a-phase-row">' +
      phases.map(phase => chip(phase, 'phase', phase, chosenPhase === phase)).join('') + '</div>' +
      '<label class="a-date-row a-row">' + boxIcon('calendar', 'solid') +
      '<span class="a-column a-grow"><small>Planowany termin</small><strong class="a-title-medium">' +
      dateLabel.format(new Date(plannedDate)) + '</strong></span><span class="a-label a-green">Zmień</span>' +
      '<input type="date" id="planned-date" aria-label="Planowany termin" value="' + plannedDate + '"></label>',
    'a-stack planning-card');
}

const seasonWork = [
  ['Sprawdź potrzebę podlewania', '28 listopada 2026'],
  ['Lustracja roślin', '7 grudnia 2026'],
  ['Oceń potrzebę nawożenia', '19 grudnia 2026']
];
function seasonEntries() {
  return seasonWork.map(([title, date]) => '<button type="button" class="a-card a-card-button a-row" data-go="planning">' +
    boxIcon('eco') + rowText(title, date) + icon('right') + '</button>').join('');
}
function calendar() {
  const week = [
    ['NIEDZ.', '15', '7° · 0%'], ['PON.', '16', '7° · 10%'], ['WT.', '17', '8° · 75%'],
    ['ŚR.', '18', '6° · 65%'], ['CZW.', '19', '6° · 20%', '1'], ['PT.', '20', '5° · 20%'], ['SOB.', '21', '7° · 35%']
  ];
  const selected = week.find(day => day[1] === calendarDay) || week[0];
  return '<div class="a-hero a-inset-hero calendar-hero"><h3 class="a-headline-small">Terminy prac</h3>' +
    '<div class="a-grid three">' + metric('Zaległe', '1', 'alert') + metric('Dzisiaj', '0') + metric('Następne', '5') +
    '</div>' + go('Zaplanuj nową pracę', 'planning', 'lime', 'add') + '</div>' +
    '<div class="a-stack compact"><div class="a-row a-spread"><h3 class="a-title-medium">Najbliższe 7 dni</h3>' +
    button('Cały plan', 'data-action="calendar-day" data-value=""', 'text') + '</div><div class="a-week" id="calendar-week">' +
    week.map(([day, number, weather, count]) => '<button type="button" data-action="calendar-day" data-value="' + number +
      '" aria-pressed="' + (calendarDay === number) + '"><span>' + day + '</span><strong>' + number +
      '</strong><small>' + weather + '</small><span class="a-day-count' + (count ? ' present' : '') + '">' +
      (count || '') + '</span></button>').join('') + '</div></div>' +
    card('<div class="a-row">' + boxIcon('cloud') + rowText('Pogoda dla prac', 'Bydgoszcz · ' + selected[1] +
      ' listopada 2026') + '</div><p>1–' + selected[2].split('°')[0] +
      '°C · opady ' + selected[2].split(' · ')[1] + ' · wiatr 17 km/h</p>' +
      '<p class="a-green a-small">' + (selected[3] ? 'Zaplanowane prace nie mają obecnie istotnych ostrzeżeń.' :
        'Brak prac na ten dzień — prognoza jest tylko podglądem.') + '</p>', 'a-stack compact') +
    (calendarDay ? (selected[3] ? workCard(tasks[1]) : card('Brak zaplanowanych prac na ten dzień.')) :
      '<div class="a-row a-error">' + section('Zaległe') + '<span class="a-tag">1</span></div>' + workCard(tasks[0]) +
      '<div class="a-row">' + section('Nadchodzące') + '<span class="a-tag">1</span></div>' + workCard(tasks[1]) +
      '<div class="a-row">' + section('Plan sezonu') + '<span class="a-tag">3</span></div>' + seasonEntries());
}
function inventory() {
  return hero('Magazyn', 'Zapisane materiały: ' + materials.length, 'inventory',
    button('Dodaj materiał', 'data-action="add-material"', 'lime', 'add') +
    heroLink('Lista zakupów', 'cart', 'data-go="shopping"') +
    heroLink('Historia magazynu', 'history', 'data-action="history"')) +
    '<details class="a-disclosure"><summary class="a-row">' + icon('info', 20) +
    '<span class="a-grow">Dawka z etykiety</span>' + icon('down') + '</summary><p>' +
    'Wpisz dawkę z etykiety produktu albo zalecenia agronoma. AgroFlow oblicza ilość, ale nie ustala dawki.</p></details>' +
    '<div class="a-card a-ledger"><div class="a-ledger-row a-table-header"><span>Materiał</span><span>Zapas</span>' +
    '<span>Opakowanie</span><span></span></div>' +
    materials.map(([name, quantity, pack], index) =>
      '<button type="button" class="a-ledger-row" data-action="material-edit" data-value="' + index +
      '" aria-label="Edytuj materiał: ' + name + '">' + rowText(name, 'Środek ochrony roślin') +
      '<strong class="a-label a-green">' + quantity + '</strong><strong class="a-label">' + pack +
      '</strong>' + boxIcon('edit', '', 19) + '</button>').join('') + '</div>';
}

const miniValue = (label, value) => '<div class="a-mini a-column"><span>' + label + '</span><strong>' + value + '</strong></div>';

function shopping() {
  const all = shoppingFilter === 'all';
  const rows = [['BioBit', '3,4 kg', '4,0 kg'], ['Xilon', '2,3 kg', '4,0 kg']];
  const content = all
    ? rows.map(([name, needed, stock]) => card('<div class="a-row">' + boxIcon('checkCircle') +
      rowText(name, '<small>Zaplanowano w 1 pracach</small>') + '<span class="a-tag">Wystarczy</span></div>' +
      '<div class="a-grid three">' + miniValue('Potrzeba', needed) + miniValue('Magazyn', stock) +
      miniValue('Brakuje', '0,0 kg') + '</div>', 'a-stack')).join('') + go('Przejdź do magazynu', 'inventory', 'outlined', 'inventory')
    : card(boxIcon('checkCircle') + '<h3 class="a-title-medium">Nic nie musisz dokupować</h3>' +
      '<p class="a-muted">Aktualny zapas pokrywa wszystkie niezrealizowane prace.</p>' +
      button('Pokaż pełne zapotrzebowanie', 'data-action="shop-filter" data-value="all"', 'tonal'), 'a-stack empty-card');
  return '<div class="a-hero a-inset-hero shopping-hero"><div class="a-row">' + boxIcon('cart') +
    '<h3 class="a-headline-small">Materiały do uzupełnienia: 0</h3></div><div class="a-grid">' +
    metric('Opakowania', '0') + metric('Szacowany koszt', '0,00 zł') + '</div></div>' +
    note('Lista łączy niezrealizowane części wszystkich planów. Najpierw sumuje potrzebny materiał, a następnie jeden raz odejmuje aktualny stan magazynu.') +
    '<div class="a-grid a-segments">' + chip('Do kupienia · 0', 'shop-filter', 'missing', !all) +
    chip('Wszystkie · 2', 'shop-filter', 'all', all) + '</div>' + content;
}

function machines() {
  return hero('Park maszyn', 'Maszyny: 0 · wymagają uwagi: 0', 'engineering',
    button('Dodaj maszynę', 'data-action="show-machine-form"', 'lime', 'add')) +
    '<button type="button" class="a-card a-card-button a-row" data-action="fuel-price">' + icon('gas') +
    rowText('Cena paliwa', '<span class="a-error">Nie ustawiono — wpisz, aby liczyć koszt prac</span>', 'a-label') +
    icon('edit') + '</button>' +
    card(icon('engineering', 42) + '<h3 class="a-title-medium">Brak zapisanych maszyn</h3>' +
      '<p class="a-muted">Zacznij od ciągnika, opryskiwacza lub innej maszyny.</p>', 'a-stack empty-card');
}

function machineForm() {
  const machineTypes = ['Ciągnik', 'Kombajn', 'Opryskiwacz', 'Siewnik', 'Inna'];
  return '<h3 class="a-headline-small">Nowa maszyna</h3>' +
    '<p class="a-muted">Zapisz tylko dane potrzebne do planowania pracy, paliwa i serwisu.</p>' +
    fieldInput('Nazwa maszyny', 'id="machine-name"') + '<span class="a-label">Rodzaj maszyny</span>' +
    '<div class="a-chip-scroll">' + machineTypes.map((type, index) => chip(type, 'machine-type', index, !index)).join('') + '</div>' +
    fieldInput('Aktualny licznik motogodzin', 'inputmode="decimal"') +
    fieldInput('Następny serwis przy liczniku', 'inputmode="decimal"') +
    '<p class="a-muted a-small">Np. 1250 h. Pozostaw puste, jeśli termin nie jest znany.</p>' +
    fieldInput('Orientacyjne spalanie', 'inputmode="decimal"') +
    '<h4 class="a-title-medium">Wydajność i koszty</h4><p class="a-muted a-small">Dzięki tym danym aplikacja policzy czas pracy, paliwo, napełnienia zbiornika i koszt każdej pracy.</p>' +
    '<div class="a-grid">' + fieldInput('Szerokość robocza', 'inputmode="decimal"') +
    fieldInput('Prędkość robocza', 'inputmode="decimal"') + '</div>' +
    fieldInput('Pojemność zbiornika', 'inputmode="decimal"') + fieldInput('Koszt pracy na godzinę', 'inputmode="decimal"') +
    '<span class="a-label">Stan techniczny</span><div class="a-chip-scroll">' +
    ['Gotowa', 'Do serwisu', 'Niesprawna'].map((status, index) => chip(status, 'machine-status', index, !index)).join('') +
    '</div><label class="a-input"><span>Notatki (opcjonalnie)</span><textarea rows="2"></textarea></label>' +
    button('Zapisz zmiany', 'data-action="save-machine"');
}

function report() {
  const photoCount = [...fieldPhotos.values()].reduce((total, photos) => total + photos.length, 0);
  const stats = [
    ['landscape', 'Powierzchnia gospodarstwa', '34 644,33 ha'], ['eco', 'Pola', '4'],
    ['photo', 'Zdjęcia', photoCount], ['checkCircle', 'Zakończone prace', '2 z 4']
  ];
  return '<div class="a-hero a-inset-hero report-hero"><span class="a-year">SEZON 2026</span>' +
    '<p class="a-small">Sezon 2026 = zbiory 2026. Prace na uprawach ozimych od sierpnia 2025 liczą się do tego sezonu.</p>' +
    button('Eksportuj raport PDF', 'data-action="export"', 'lime', 'pdf') + '</div>' +
    card('<div class="a-row">' + boxIcon('farm') + '<h3 class="a-title-medium">Które pole zarabia?</h3></div>' +
      '<p class="a-muted">Wpisz plon i cenę przy polach — AgroFlow odejmie koszty materiałów i techniki i pokaże wynik każdego pola.</p>' +
      button('Wpisz zbiór: Drugie', 'data-action="harvest"'), 'a-stack compact') +
    section('Przegląd sezonu') + '<div class="a-grid a-report-stats">' +
    stats.map(([symbol, label, value]) => card(boxIcon(symbol, '', 21) + '<strong class="a-title-large a-green">' + value +
      '</strong><small class="a-muted">' + label + '</small>', 'a-stack compact')).join('') + '</div>' +
    card('<div class="a-row">' + rowText('Realizacja planu prac', '<small>Wykonane strefy: 11 z 13</small>') +
      '<strong class="a-headline-small a-green">85%</strong></div>' + meter(85) +
      '<div class="a-grid">' + miniValue('Obrobiona powierzchnia', '34 636,90 ha') +
      miniValue('Wszystkie prace', '4') + '</div>', 'a-stack') +
    section('Materiały i koszty') + card('<h3 class="a-title-medium">Faktyczne zużycie</h3><div class="a-grid">' +
      miniValue('Materiały stałe', '5 194 823 kg') + miniValue('Materiały płynne', '2,1 L') + '</div>' +
      note('Koszt zużytych materiałów: <strong>0,00 zł</strong>'), 'a-stack') +
    section('Koszty i wyniki według pola') + fieldData.map(field => card(
      '<div class="a-row">' + boxIcon('eco') + rowText(field.name, field.crop + ' · ' + field.area + ' ha') +
      '<strong class="a-green">' + field.progress + '%</strong></div>' + meter(field.progress) + '<div class="a-grid">' +
      miniValue('Koszt pola', '0,00 zł') + miniValue('Koszt 1 ha', field.progress ? '0,00 zł/ha' : 'Brak danych') + '</div>',
    'a-stack')).join('');
}

const views = { start, fields, photos, measure, plan, planning, calendar, inventory, shopping, machines, report, 'field-editor': fieldEditor };
const footers = {
  measure: () => button('Zapisz granicę i powierzchnię', 'id="save-boundary" data-action="save-boundary" disabled', '', 'check'),
  planning: () => button('Dalej', 'data-action="next-plan"'),
  'field-editor': () => fieldDraft.step ? button('Zapisz pole', 'data-action="save-field"') :
    button('Dalej: strefy pola', 'data-action="field-zones"' + (fieldDraftValid() ? '' : ' disabled'))
};

function navigate(to, back = false) {
  if (!Object.hasOwn(views, to) || to === current) return;
  if (!back) history.push(current);
  current = to;
  clearTimeout(toastTimer);
  $('app-toast').hidden = true;
  render();
}

function render(preservePosition = false) {
  const screen = $('app-screen');
  const previousScroll = screen.scrollTop;
  const active = document.activeElement;
  const activeAction = active?.dataset.action;
  const activeValue = active?.dataset.value;
  const horizontalScroll = Object.fromEntries(
    [...screen.querySelectorAll('.a-chip-scroll, .a-week')].map((row, index) => [index, row.scrollLeft])
  );

  closeOverlay(false);
  const topbar = $('app-topbar');
  topbar.hidden = !Object.hasOwn(titles, current);
  const title = current === 'field-editor' && fieldDraft.field ? 'Edytuj pole' : titles[current];
  topbar.innerHTML = topbar.hidden ? '' : iconButton('Wróć', 'back', 'data-back') +
    (title ? '<h2 class="a-title-large">' + title + '</h2>' : '');
  screen.dataset.screen = current;
  screen.innerHTML = views[current]();
  screen.scrollTop = preservePosition ? previousScroll : 0;

  const bottom = $('app-bottom');
  bottom.hidden = !footers[current];
  bottom.innerHTML = footers[current]?.() || '';
  const navigation = $('bottom-nav');
  const mainTab = current === 'photos' ? 'fields' : current;
  navigation.hidden = !tabs.some(([id]) => id === mainTab);
  navigation.innerHTML = navigation.hidden ? '' : tabs.map(([id, symbol, label]) =>
    '<button type="button" data-go="' + id + '"' + (id === mainTab ? ' aria-current="page"' : '') +
    '><span>' + icon(symbol) + '</span>' + label + '</button>').join('');

  const showcase = current === 'field-editor' ? 'fields' : current;
  const index = screens.findIndex(([id]) => id === showcase);
  const [ , label ] = screens[index];
  const description = screenDescriptions[showcase];
  $('phone-location').textContent = label;
  $('screen-title').textContent = description.title;
  $('screen-description').textContent = description.description;
  $('screen-counter').textContent = String(index + 1).padStart(2, '0') + ' / ' + String(screens.length).padStart(2, '0');
  $('screen-menu').querySelectorAll('[data-go]').forEach(btn => {
    const selected = btn.dataset.go === showcase;
    btn.classList.toggle('active', selected);
    btn.setAttribute('aria-pressed', selected);
  });

  if (current === 'measure') setupMap();
  if (current === 'field-editor' && fieldDraft.step === 0) {
    $('field-draft-name').value = fieldDraft.name;
    $('field-draft-area').value = fieldDraft.area;
    $('field-draft-notes').value = fieldDraft.notes;
  }
  if (!preservePosition) return;
  screen.querySelectorAll('.a-chip-scroll, .a-week').forEach((row, index) => { row.scrollLeft = horizontalScroll[index] || 0; });
  const restored = [...screen.querySelectorAll('[data-action]')].find(btn =>
    btn.dataset.action === activeAction && btn.dataset.value === activeValue);
  restored?.focus({ preventScroll: true });
}

function toast(message) {
  const target = $('app-toast');
  target.textContent = message;
  target.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { target.hidden = true; }, 2300);
}

let overlayTrigger;
function openOverlay(content, centered = false) {
  const overlay = $('app-overlays');
  if (overlay.hidden) overlayTrigger = document.activeElement;
  overlay.hidden = false;
  overlay.classList.toggle('centered', centered);
  overlay.innerHTML = '<button type="button" class="a-scrim" aria-label="Zamknij" data-action="dismiss-overlay"></button>' +
    '<section class="a-sheet a-stack" role="dialog" aria-modal="true" aria-labelledby="a-sheet-title" tabindex="-1">' +
    (centered ? '' : '<div class="a-sheet-handle"><button type="button" data-action="dismiss-overlay" aria-label="Zamknij"></button></div>') + content + '</section>';
  const sheet = overlay.querySelector('.a-sheet');
  sheet.querySelector('h3').id = 'a-sheet-title';
  sheet.focus();
}

function closeOverlay(restoreFocus = true) {
  const overlay = $('app-overlays');
  if (overlay.hidden) return;
  if (pendingPhoto) {
    URL.revokeObjectURL(pendingPhoto);
    pendingPhoto = '';
  }
  overlay.hidden = true;
  overlay.replaceChildren();
  if (restoreFocus) overlayTrigger?.focus({ preventScroll: true });
  overlayTrigger = undefined;
}

function refreshMap() {
  const map = $('map-panel');
  const width = map.clientWidth;
  const height = map.clientHeight;
  const scale = 2 ** (mapZoom - baseZoom);
  const [centerX, centerY] = mapCenter;
  const pixels = points.map(([x, y]) => [(x - centerX) * scale + width / 2, (y - centerY) * scale + height / 2]);
  const boundary = $('map-points');
  boundary.setAttribute('viewBox', '0 0 ' + width + ' ' + height);
  boundary.innerHTML = (pixels.length >= 2
    ? '<polygon points="' + pixels.map(point => point.join(',')).join(' ') + '"/>' : '') +
    pixels.map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="5"/>').join('');

  const metersPerPixel = 40075017 * Math.cos(latitude) / mapWorldSize;
  const area = Math.abs(points.reduce((sum, [x, y], index) => {
    const [nextX, nextY] = points[(index + 1) % points.length];
    return sum + (x - centerX) * (nextY - centerY) - (nextX - centerX) * (y - centerY);
  }, 0)) / 2 * metersPerPixel ** 2;
  $('point-count').textContent = points.length;
  $('map-area').textContent = area < 10000 ? Math.round(area) + ' m²' :
    (area / 10000).toLocaleString('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ha';
  $('save-boundary').disabled = area <= 0;
  $('save-boundary').dataset.area = area / 10000;
  $('undo-point').disabled = points.length === 0;
  $('clear-points').disabled = points.length === 0;

  const backdrop = $('map-backdrop');
  backdrop.style.setProperty('--map-zoom', scale);
  backdrop.style.setProperty('--map-x', (mapOrigin[0] - centerX) * scale + 'px');
  backdrop.style.setProperty('--map-y', (mapOrigin[1] - centerY) * scale + 'px');
}

function placeMapTiles() {
  if (!['http:', 'https:'].includes(location.protocol)) return;
  const map = $('map-panel');
  const layer = $('map-tiles');
  const scale = 2 ** (mapZoom - baseZoom);
  const left = mapCenter[0] * scale - map.clientWidth / 2;
  const top = mapCenter[1] * scale - map.clientHeight / 2;
  const maxX = Math.floor((left + map.clientWidth) / tileSize);
  const maxY = Math.floor((top + map.clientHeight) / tileSize);
  const active = new Set();
  for (let y = Math.floor(top / tileSize); y <= maxY; y++) {
    for (let x = Math.floor(left / tileSize); x <= maxX; x++) {
      const key = [mapZoom, x, y].join('/');
      active.add(key);
      let tile = layer.querySelector('[data-tile="' + key + '"]');
      if (!tile) {
        tile = document.createElement('img');
        tile.dataset.tile = key;
        tile.alt = '';
        tile.addEventListener('load', () => {
          if (!tile.isConnected || $('map-credit').querySelector('a')) return;
          $('map-credit').innerHTML = '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors';
        });
        tile.src = 'https://tile.openstreetmap.org/' + key + '.png';
        layer.append(tile);
      }
      tile.style.left = x * tileSize - left + 'px';
      tile.style.top = y * tileSize - top + 'px';
    }
  }
  [...layer.children].forEach(tile => { if (!active.has(tile.dataset.tile)) tile.remove(); });
}

function setupMap() {
  const map = $('map-panel');
  const backdrop = $('map-backdrop');
  let pointer;
  backdrop.addEventListener('pointerdown', event => {
    pointer = [event.clientX, event.clientY];
    backdrop.setPointerCapture(event.pointerId);
  });
  backdrop.addEventListener('pointermove', event => {
    if (!pointer) return;
    const scale = map.getBoundingClientRect().width / map.clientWidth * 2 ** (mapZoom - baseZoom);
    mapCenter[0] -= (event.clientX - pointer[0]) / scale;
    mapCenter[1] -= (event.clientY - pointer[1]) / scale;
    pointer = [event.clientX, event.clientY];
    refreshMap();
    placeMapTiles();
  });
  backdrop.addEventListener('lostpointercapture', () => { pointer = null; });
  $('map-search').addEventListener('submit', event => {
    event.preventDefault();
    toast('Wyszukiwanie miejsca dostępne w aplikacji Android');
  });
  refreshMap();
  placeMapTiles();
}

function selectSheetChip(target) {
  target.parentElement.querySelectorAll('.a-chip').forEach(chip => {
    chip.classList.toggle('selected', chip === target);
    chip.setAttribute('aria-pressed', chip === target);
  });
}

const actions = {
  'select-field': value => { chosenField = fieldData[value]; render(true); },
  'goal': value => { chosenGoal = value; render(true); },
  'phase': value => { chosenPhase = value; render(true); },
  'plan-tab': value => { planTab = Number(value); render(true); },
  'calendar-day': value => { calendarDay = value; render(true); },
  'shop-filter': value => { shoppingFilter = value; render(true); },
  'field-picker': () => openOverlay('<h3 class="a-headline-small">Wybierz zapisane pole</h3>' +
    '<p class="a-muted">Nazwa, uprawa i powierzchnia zostaną uzupełnione automatycznie.</p>' +
    fieldData.map((field, index) => '<button type="button" class="a-card a-card-button a-row field-option" data-action="select-field" data-value="' +
      index + '">' + boxIcon('eco', field === chosenField ? 'solid' : '') + rowText(field.name, field.crop + ' · ' + field.area + ' ha') +
      (field === chosenField ? icon('check') : '') + '</button>').join('')),
  'show-machine-form': () => openOverlay(machineForm()),
  'dismiss-overlay': () => closeOverlay(),
  'machine-type': (_value, target) => selectSheetChip(target),
  'machine-status': (_value, target) => selectSheetChip(target),
  'save-machine': () => {
    const name = $('machine-name').value.trim();
    if (name) closeOverlay();
    toast(name ? 'Zapis demonstracyjny: ' + name : 'Wpisz nazwę maszyny');
  },
  'new-field': () => openFieldEditor(),
  'sown': value => { fieldDraft.sown = value === 'yes'; render(true); },
  'field-zones': () => { fieldDraft.step = 1; render(); },
  'save-field': () => toast('Zapis pola dostępny w aplikacji Android'),
  'next-plan': () => toast(chosenGoal ? 'Kolejny krok dostępny w aplikacji' : 'Najpierw wybierz cel pracy'),
  'add-point': () => {
    points.push([...mapCenter]);
    refreshMap();
    toast('Dodano punkt: ' + points.length);
  },
  'undo-point': () => { points.pop(); refreshMap(); },
  'clear-points': () => { points = []; refreshMap(); },
  'zoom-map': value => {
    mapZoom = Math.max(15, Math.min(19, mapZoom + Number(value)));
    refreshMap();
    placeMapTiles();
  },
  'save-boundary': (_value, target) => {
    if (history.at(-1) !== 'field-editor') {
      toast('Obliczono powierzchnię: ' + $('map-area').textContent);
      return;
    }
    fieldDraft.area = Number(target.dataset.area).toLocaleString('pl-PL', { maximumFractionDigits: 4, useGrouping: false });
    fieldDraft.measured = true;
    navigate(history.pop(), true);
  },
  'manual-point': () => toast('Ręczne wpisywanie punktów w aplikacji Android'),
  'locate': () => toast('Lokalizacja dostępna w aplikacji Android'),
  'fuel-price': () => toast('Ustaw cenę paliwa w aplikacji Android'),
  'field-passport': value => {
    chosenField = fieldData[value];
    passportTab = 0;
    navigate('photos');
  },
  'passport-tab': value => { passportTab = Number(value); render(true); },
  'field-options': () => openOverlay('<h3 class="a-headline-small">Więcej opcji</h3>' +
    button('Usuń pole', 'data-action="delete-field" data-value="' + fieldData.indexOf(chosenField) + '"', 'outlined', 'delete')),
  'edit-field': value => openFieldEditor(fieldData[value]),
  'delete-field': value => toast('Usuń pole: ' + fieldData[value].name),
  'add-material': () => toast('Podgląd: dodawanie materiału'),
  'material-edit': value => toast('Edytuj materiał: ' + materials[value][0]),
  'history': () => toast('Historia operacji magazynowych'),
  'export': () => toast('Eksport PDF dostępny w aplikacji Android'),
  'photo-source': () => openOverlay('<h3 class="a-headline-small">Dodaj zdjęcie</h3>' +
    '<p class="a-muted">Zdjęcie trafi do historii tego pola z datą wykonania.</p>' +
    button('Zrób zdjęcie aparatem', 'data-action="pick-photo" data-value="camera-input"', 'a-source', 'camera') +
    button('Wybierz z galerii', 'data-action="pick-photo" data-value="photo-input"', 'a-source', 'gallery')),
  'pick-photo': value => $(value).click(),
  'photo-zone': (_value, target) => selectSheetChip(target),
  'save-photo': () => {
    if (!pendingPhoto) return;
    const journal = fieldPhotos.get(chosenField) || [];
    journal.unshift({
      url: pendingPhoto,
      date: dateLabel.format(new Date()),
      zone: $('app-overlays').querySelector('.a-chip.selected')?.dataset.value || 'Całe pole',
      note: $('photo-note').value.trim()
    });
    fieldPhotos.set(chosenField, journal);
    pendingPhoto = '';
    render(true);
    toast('Zdjęcie zapisane w dzienniku pola');
  },
  'view-photo': value => {
    const photo = fieldPhotos.get(chosenField)?.[value];
    if (!photo) return;
    openOverlay('<h3 class="a-title-large">' + photo.date + '</h3><img class="a-dialog-photo" src="' + photo.url +
      '" alt="Zdjęcie pola"><p class="a-muted">' + photo.zone + '</p><p id="photo-view-note"></p>' +
      button('Zamknij', 'data-action="dismiss-overlay"', 'text'), true);
    $('photo-view-note').textContent = photo.note;
  },
  'harvest': () => toast('Wpisanie zbiorów dostępne w aplikacji Android'),
  'alerts': () => toast('Powiadomienia dostępne w aplikacji Android'),
  'settings': () => toast('Ustawienia dostępne w aplikacji Android')
};

document.addEventListener('click', event => {
  const target = event.target.closest('[data-open-screen], [data-back], [data-go], [data-action]');
  if (!target) return;
  if (target.hasAttribute('data-back')) {
    if (current === 'field-editor' && fieldDraft.step === 1) {
      fieldDraft.step = 0;
      render();
      return;
    }
    navigate(history.pop() || 'start', true);
    return;
  }
  if (target.dataset.go || target.dataset.openScreen) {
    if (target.dataset.field !== undefined) chosenField = fieldData[target.dataset.field];
    const destination = target.dataset.go || target.dataset.openScreen;
    if (destination === 'photos') passportTab = 0;
    navigate(destination);
    if (destination === 'photos' && target.dataset.field !== undefined) actions['photo-source']();
    return;
  }
  actions[target.dataset.action]?.(target.dataset.value, target);
});

document.addEventListener('input', event => {
  if (current !== 'field-editor' || !event.target.id.startsWith('field-draft-')) return;
  fieldDraft[event.target.id.slice('field-draft-'.length)] = event.target.value;
  $('app-bottom').querySelector('[data-action="field-zones"]').disabled = !fieldDraftValid();
});

document.addEventListener('change', event => {
  if (event.target.id === 'planned-date') {
    plannedDate = event.target.value || plannedDate;
    render(true);
    return;
  }
  if (!['photo-input', 'camera-input'].includes(event.target.id) || !event.target.files[0]) return;
  pendingPhoto = URL.createObjectURL(event.target.files[0]);
  event.target.value = '';
  const zones = ['Całe pole', ...Array.from({ length: chosenField.zones }, (_, index) => 'Strefa ' + (index + 1))];
  openOverlay('<h3 class="a-title-large">Nowe zdjęcie</h3><img class="a-dialog-photo" src="' + pendingPhoto +
    '" alt="Podgląd zdjęcia">' + (chosenField.zones > 1 ?
      '<p class="a-label">Gdzie zrobione?</p><div class="a-chip-scroll">' +
      zones.map((zone, index) => chip(zone, 'photo-zone', zone, index === 0)).join('') + '</div>' : '') +
    '<label class="a-input"><span>Notatka (opcjonalnie)</span><textarea id="photo-note" rows="2" maxlength="300"></textarea></label>' +
    '<div class="a-row a-dialog-actions">' + button('Anuluj', 'data-action="dismiss-overlay"', 'text') +
    button('Zapisz', 'data-action="save-photo"') + '</div>', true);
});
document.addEventListener('keydown', event => {
  const overlay = $('app-overlays');
  if (overlay.hidden) return;
  if (event.key === 'Escape') closeOverlay();
  if (event.key !== 'Tab') return;
  const fields = [...overlay.querySelectorAll('.a-sheet button, .a-sheet input, .a-sheet textarea')];
  const first = fields[0];
  const last = fields[fields.length - 1];
  if (event.shiftKey && (document.activeElement === first || !fields.includes(document.activeElement))) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});
function stepScreen(offset) {
  const index = screens.findIndex(([id]) => id === (current === 'field-editor' ? 'fields' : current));
  navigate(screens[(index + offset + screens.length) % screens.length][0]);
}
$('back-screen').addEventListener('click', () => stepScreen(-1));
$('next-screen').addEventListener('click', () => stepScreen(1));

$('screen-menu').innerHTML = screens.map(([id, name]) =>
  '<button type="button" data-go="' + id + '">' + name + '</button>').join('');
$('app-header').innerHTML = '<img class="a-brand-mark" src="favicon.svg" alt="">' + '<span class="a-grow a-title-large">AgroFlow</span>' +
  '<button class="a-icon-button a-theme-toggle" type="button" data-theme-toggle="app" aria-label="Włącz ciemny motyw"></button>' +
  '<button class="a-icon-button a-notifications" type="button" data-action="alerts" aria-label="Powiadomienia (2)">' +
  icon('notifications') + '<span class="a-alert-badge" aria-hidden="true">2</span></button>' +
  iconButton('Ustawienia', 'settings', 'data-action="settings"');
const phone = document.querySelector('.phone-screen');
new ResizeObserver(([entry]) => {
  const scale = entry.contentRect.width / 360;
  if (!scale) return;
  phone.style.setProperty('--android-scale', scale);
  phone.style.setProperty('--android-height', entry.contentRect.height / scale + 'px');
  if (current === 'measure') {
    refreshMap();
    placeMapTiles();
  }
}).observe(phone);
render();
