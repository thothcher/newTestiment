

export interface LiturgicalFeast {
  id: number;
  name: string;
  nameKa: string;
  nameRu: string;
  date: string; // MM-DD for fixed; 'moveable' for Paschalion-based
  paschalionOffset?: number; // days offset from Pascha (positive = after, negative = before)
  isGreatFeast: boolean;
  isFasting?: boolean;
  description: string;
  descriptionKa: string;
  color: string; // liturgical color
  icon: string;
  verseRef?: string;
}

/** The 12 Great Feasts of the Orthodox Church + Pascha */
export const GREAT_FEASTS: LiturgicalFeast[] = [
  {
    id: 1,
    name: 'Nativity of the Theotokos',
    nameKa: 'ყოვლადწმიდა ღვთისმშობლის შობა',
    nameRu: 'Рождество Пресвятой Богородицы',
    date: '09-08',
    isGreatFeast: true,
    description: 'The birth of the Virgin Mary, whose "yes" to God (Fiat) opened the door to the Incarnation.',
    descriptionKa: 'ყოვლადწმიდა ღვთისმშობლის შობა. მისი მორჩილებითა და ღვთისადმი წარმოთქმული "დაე მეყოს მე სიტყვისაებრ შენისა" (Fiat) კაცობრიობისათვის განხორციელების კარი გაიღო.',
    color: '#4A90C4',
    icon: '🌸',
    verseRef: 'Luke 1:26–38',
  },
  {
    id: 2,
    name: 'Exaltation of the Holy Cross',
    nameKa: 'მსოფლიო ამაღლება პატიოსნისა და ცხოველსმყოფელისა ჯვარისა',
    nameRu: 'Воздвижение Честного и Животворящего Креста Господня',
    date: '09-14',
    isGreatFeast: true,
    isFasting: true,
    description: 'The discovery of the True Cross by St Helena in 326 AD and its elevation for all to venerate, foretelling the Cross of Christ lifted up for the salvation of the world.',
    descriptionKa: 'წმიდა ელენე დედოფლის მიერ 326 წელს უფლის ცხოველსმყოფელი ჯვრის აღმოჩენა და მისი საყოველთაო თაყვანისცემისათვის აღმართვა.',
    color: '#8B2635',
    icon: '✝️',
    verseRef: 'John 3:14',
  },
  {
    id: 3,
    name: 'Presentation of the Theotokos',
    nameKa: 'ყოვლადწმიდა ღვთისმშობლის ტაძრად მიყვანება',
    nameRu: 'Введение во храм Пресвятой Богородицы',
    date: '11-21',
    isGreatFeast: true,
    description: 'At age three, the Virgin Mary was brought to the Temple in Jerusalem to be raised in its precincts, prefiguring herself as the living Temple of God.',
    descriptionKa: 'სამი წლის ასაკში ყოვლადწმიდა ქალწული მარიამი იერუსალიმის ტაძარში იქნა მიყვანილი აღსაზრდელად.',
    color: '#4A90C4',
    icon: '🕍',
    verseRef: 'Luke 2:22',
  },
  {
    id: 4,
    name: 'Nativity of Christ (Christmas)',
    nameKa: 'ქრისტეს შობა',
    nameRu: 'Рождество Христово',
    date: '12-25',
    isGreatFeast: true,
    description: 'The Incarnation of the eternal Son of God: "The Word became flesh and dwelt among us." God enters human history as a child in a manger.',
    descriptionKa: 'მარადიული ძის განკაცება: "სიტყუაი იგი ხორც იქმნა და დაემკვიდრა ჩუენ შორის".',
    color: '#C9A84C',
    icon: '⭐',
    verseRef: 'John 1:14',
  },
  {
    id: 5,
    name: 'Theophany (Epiphany)',
    nameKa: 'ნათლისღება (ღვთისგანცხადება)',
    nameRu: 'Крещение Господне (Богоявление)',
    date: '01-06',
    isGreatFeast: true,
    description: 'The Baptism of Christ in the Jordan. The Holy Trinity is revealed: The Father\'s voice, the Son in the water, the Spirit descending as a dove. The sanctification of all waters.',
    descriptionKa: 'უფლის ნათლისღება იორდანეში. წმიდა სამების გამოცხადება: მამის ხმა, ძე წყალში და სულიწმიდა ტრედის სახით.',
    color: '#4A90C4',
    icon: '🕊️',
    verseRef: 'Matthew 3:16–17',
  },
  {
    id: 6,
    name: 'Presentation of Christ (Candlemas)',
    nameKa: 'მირქმა (უფლის მიგებება)',
    nameRu: 'Сретение Господне',
    date: '02-02',
    isGreatFeast: true,
    description: 'Forty days after His birth, the infant Christ is brought to the Temple. The elder Simeon receives Him saying: "Lord, now lettest Thou Thy servant depart in peace." A meeting of the Old and New Testaments.',
    descriptionKa: 'შობიდან მეორმოცე დღეს ჩვილი იესო ტაძარში მიიყვანეს. მართალი სვიმეონ მიმრქმელი შეხვდა მას და წარმოთქვა: "აწ განუტევე მონა შენი, მეუფეო...".',
    color: '#C9A84C',
    icon: '🕯️',
    verseRef: 'Luke 2:22–38',
  },
  {
    id: 7,
    name: 'Annunciation',
    nameKa: 'ბლაგოვეშჩენება (ხარება)',
    nameRu: 'Благовещение',
    date: '03-25',
    isGreatFeast: true,
    description: 'The Archangel Gabriel\'s announcement to the Virgin Mary that she would conceive the Son of God. Her "Let it be to me according to your word" is the hinge of all salvation history.',
    descriptionKa: 'მთავარანგელოზ გაბრიელის ხარება ყოვლადწმინდა ქალწულთან. მისი "შეიქმნეს ჩემდა სიტყვა შენი" — ხსნის ისტორიის გარდამტეხი მომენტი.',
    color: '#4A90C4',
    icon: '✨',
    verseRef: 'Luke 1:26–38',
  },
  {
    id: 8,
    name: 'Pascha (Resurrection)',
    nameKa: 'პასქა — ქრისტეს აღდგომა',
    nameRu: 'Пасха — Воскресение Христово',
    date: 'moveable',
    paschalionOffset: 0,
    isGreatFeast: true,
    description: '"Christ is risen from the dead, trampling down death by death, and on those in the tombs bestowing life." The Feast of Feasts and King of all feasts.',
    descriptionKa: '"ქრისტე აღდგა მკვდრეთით, სიკვდილი სიკვდილით ეკვეთა, და საბოფ-ღობინ ყოველთა სიცოცხლე მოანიჭა."',
    color: '#C9A84C',
    icon: '☀️',
    verseRef: 'Mark 16:6',
  },
  {
    id: 9,
    name: 'Ascension',
    nameKa: 'ამაღლება',
    nameRu: 'Вознесение',
    date: 'moveable',
    paschalionOffset: 39,
    isGreatFeast: true,
    description: 'Forty days after Pascha, Christ ascends bodily into heaven and is seated at the right hand of the Father. His humanity is enthroned in heaven, opening paradise to all.',
    descriptionKa: 'პასქიდან 40 დღის შემდეგ ქრისტე ხორციელად ამაღლდება ცად. პარადისი გაიხსნა ყველასთვის.',
    color: '#C9A84C',
    icon: '⬆️',
    verseRef: 'Acts 1:9–11',
  },
  {
    id: 10,
    name: 'Pentecost',
    nameKa: 'სულთმოფენობა',
    nameRu: 'Пятидесятница',
    date: 'moveable',
    paschalionOffset: 49,
    isGreatFeast: true,
    description: 'The descent of the Holy Spirit upon the Apostles fifty days after Pascha. The birthday of the Church. The New Creation begins as the Spirit fills the world.',
    descriptionKa: 'სულიწმინდის მოფენა მოციქულებზე პასქიდან 50 დღის შემდეგ. ეკლესიის დაბადების დღე.',
    color: '#8B2635',
    icon: '🔥',
    verseRef: 'Acts 2:1–4',
  },
  {
    id: 11,
    name: 'Transfiguration',
    nameKa: 'ფერისცვლება',
    nameRu: 'Преображение',
    date: '08-06',
    isGreatFeast: true,
    description: 'On Mount Tabor, Christ was transfigured before Peter, James, and John — His face shining as the sun, His garments white as light. A revelation of the divine glory He always possessed and the deification offered to humanity.',
    descriptionKa: 'თაბორ მთაზე ქრისტე გარდაისახა პეტრეს, იაკობისა და იოანეს წინაშე.',
    color: '#C9A84C',
    icon: '✨',
    verseRef: 'Matthew 17:1–9',
  },
  {
    id: 12,
    name: 'Dormition of the Theotokos',
    nameKa: 'ღვთისმშობლის მიძინება',
    nameRu: 'Успение Богородицы',
    date: '08-15',
    isGreatFeast: true,
    isFasting: true,
    description: 'The "falling asleep" and bodily assumption of the Virgin Mary. The final triumph of her pure life — she who bore the Resurrection now herself passes through death to life.',
    descriptionKa: 'ყოვლადწმინდა ღვთისმშობლის "მიძინება" და სხეულებრივი ამაღლება.',
    color: '#4A90C4',
    icon: '🌙',
    verseRef: 'Luke 1:48',
  },
  {
    id: 13,
    name: 'Entry into Jerusalem (Palm Sunday)',
    nameKa: 'ბზობა',
    nameRu: 'Вход в Иерусалим (Вербное Воскресенье)',
    date: 'moveable',
    paschalionOffset: -7,
    isGreatFeast: true,
    description: 'Christ enters Jerusalem on a donkey as the crowds spread branches and cry "Hosanna!" He comes as the meek King of Peace, not a military conqueror. One week before Pascha.',
    descriptionKa: 'ქრისტე სახედარზე იერუსალიმში შედის, ხალხი ტოტებს ფარავს. "ოსანა!" — ერთი კვირა პასქამდე.',
    color: '#4A90C4',
    icon: '🌿',
    verseRef: 'Matthew 21:1–11',
  },
];

export interface WeeklyReading {
  id: number;
  date: string;
  epistle?: string;
  gospel?: string;
  tone?: number;
  saint?: string;
  color: string;
}

/** Sample liturgical readings for a typical post-Paschal week */
export const WEEKLY_READINGS: WeeklyReading[] = [
  {
    id: 1,
    date: 'Bright Monday',
    epistle: 'Acts 1:12–17, 21–26',
    gospel: 'John 1:18–28',
    tone: 1,
    saint: 'Afterfeast of Pascha',
    color: '#C9A84C',
  },
  {
    id: 2,
    date: 'Bright Tuesday',
    epistle: 'Acts 2:14–21',
    gospel: 'Luke 24:12–35',
    tone: 1,
    saint: 'Afterfeast of Pascha',
    color: '#C9A84C',
  },
  {
    id: 3,
    date: 'Bright Wednesday',
    epistle: 'Acts 2:22–36',
    gospel: 'John 1:35–51',
    tone: 1,
    saint: 'Afterfeast of Pascha',
    color: '#C9A84C',
  },
  {
    id: 4,
    date: 'Bright Thursday',
    epistle: 'Acts 2:38–43',
    gospel: 'John 3:1–15',
    tone: 1,
    saint: 'Afterfeast of Pascha',
    color: '#C9A84C',
  },
  {
    id: 5,
    date: 'Bright Friday',
    epistle: 'Acts 3:1–8',
    gospel: 'John 2:12–22',
    tone: 1,
    saint: 'Life-giving Spring (Theotokos)',
    color: '#C9A84C',
  },
  {
    id: 6,
    date: 'Bright Saturday',
    epistle: 'Acts 3:11–16',
    gospel: 'John 3:22–33',
    tone: 1,
    saint: 'Afterfeast of Pascha',
    color: '#C9A84C',
  },
  {
    id: 7,
    date: 'Thomas Sunday (2nd Sunday of Pascha)',
    epistle: 'Acts 5:12–20',
    gospel: 'John 20:19–31',
    tone: 2,
    saint: 'St Thomas the Apostle',
    color: '#C9A84C',
  },
];

export const LITURGICAL_COLORS = [
  { color: '#C9A84C', name: 'Gold', usage: 'Pascha, other great feasts, Sundays' },
  { color: '#8B2635', name: 'Crimson / Red', usage: 'Martyrs, feasts of the Cross, Pentecost' },
  { color: '#4A90C4', name: 'Blue', usage: 'Feasts of the Theotokos, weekdays' },
  { color: '#6A5ACD', name: 'Purple / Violet', usage: 'Great Lent, Holy Week, Advent' },
  { color: '#2E7D32', name: 'Green', usage: 'Palm Sunday, Pentecost in some traditions, monastic feasts' },
  { color: '#333333', name: 'Black', usage: 'Strict fast days, Good Friday' },
  { color: '#FAFAFA', name: 'White', usage: 'Christmas, Theophany, Transfiguration, Ascension' },
];
