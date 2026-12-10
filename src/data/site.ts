export const site = {
  name: 'Břitva',
  tag: 'holičství',
  phone: '+420 777 842 915',
  tel: '+420777842915',
  street: 'Korunní 94',
  city: '120 00 Praha 2 – Vinohrady',
  mapQuery: 'Korunní 94, Praha 2',
  rating: '4,9',
  reviewCount: '120+',
};

export const groups = [
  { name: 'Vlasy', items: [
    { id: 'strih', name: 'Pánský střih', desc: 'Nůžky nebo strojek, mytí, styling. Dělá se podle tvaru hlavy, ne podle fotky z internetu.', min: 40, price: 590 },
    { id: 'stroj', name: 'Strojek na jednu délku', desc: 'Rychlý a čistý. Kontury a krk včetně.', min: 20, price: 350 },
    { id: 'deti', name: 'Dětský střih do 12 let', desc: 'Trpělivě a bez křiku. Rodič může sedět vedle.', min: 30, price: 400 },
  ]},
  { name: 'Vousy a holení', items: [
    { id: 'vousy', name: 'Úprava vousů', desc: 'Tvar, kontura, olej. Na konci horký ručník.', min: 30, price: 390 },
    { id: 'britva', name: 'Klasické holení břitvou', desc: 'Horký ručník, pěna, jedna pořádná holba. Žádné spěchání.', min: 40, price: 490 },
    { id: 'hlava', name: 'Holení hlavy', desc: 'Břitvou, s ručníkem a péčí po holení.', min: 35, price: 450 },
  ]},
  { name: 'Kombinace', items: [
    { id: 'kombi', name: 'Střih a vousy', desc: 'Nejčastější volba. Odejdete hotový na celý týden.', min: 60, price: 890 },
    { id: 'plny', name: 'Střih a holení břitvou', desc: 'Celé křeslo, od mytí po ručník.', min: 75, price: 990 },
  ]},
];

export const allServices = groups.flatMap((g) => g.items);

export const barbers = [
  { id: 'tomas', name: 'Tomáš Veselý', role: 'Majitel', note: '14 let za křeslem, specialista na břitvu.' },
  { id: 'dan', name: 'Daniel Kovář', role: 'Barber', note: 'Klasické střihy a fade do ztracena.' },
  { id: 'marek', name: 'Marek Šebesta', role: 'Barber', note: 'Vousy, tvary, dlouhé vlasy.' },
];

export const reviews = [
  { name: 'Jan K.', text: 'Chodím už třetím rokem. Vždycky přesně na čas, vždycky stejný výsledek. Tomáš si pamatuje, jak mám rád boky.' },
  { name: 'Martin P.', text: 'Holení břitvou jsem zkusil poprvé a nechápu, proč jsem čekal tak dlouho. Klid, čisto, žádné řeči navíc.' },
  { name: 'Ondřej S.', text: 'Přivedl jsem syna na první pořádný střih. Daniel s ním byl trpělivý a je vidět, že ho to baví.' },
];

export const hours = [
  { days: 'Pondělí – pátek', time: '9:00 – 19:00' },
  { days: 'Sobota, neděle', time: 'Zavřeno' },
];

export const windows = [
  { id: 'dopo', label: 'Dopoledne', range: '9–12' },
  { id: 'poledne', label: 'Poledne', range: '12–15' },
  { id: 'odpo', label: 'Odpoledne', range: '15–19' },
];

export const img = {
  hero: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=2000&q=70',
  craft: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1400&q=70',
  tools: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1400&q=70',
};