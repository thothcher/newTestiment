export interface KeyVerse {
  ref: string;
  text: string;
  note?: string;
}

export interface OutlineSection {
  section: string;
  chapters: string;
  brief: string;
}

export interface PatristicQuote {
  quote: string;
  father: string;
  work?: string;
}

export interface BookExtra {
  historicalContext: string;
  keyVerses: KeyVerse[];
  outline: OutlineSection[];
  patristicQuote: PatristicQuote;
  liturgicalNotes: string;
  feastConnection?: string;
}

export const BOOK_EXTRA: Record<string, BookExtra> = {

  // ── GOSPELS ────────────────────────────────────────────────────────────────

  matthew: {
    historicalContext:
      'Written for Jewish-Christian communities, likely in Antioch of Syria around 80–90 AD. ' +
      'Matthew structures his Gospel into five great discourses, mirroring the five books of Moses, ' +
      'to show Jesus as the New Lawgiver who fulfills all the Scriptures and the Prophets.',
    keyVerses: [
      {
        ref: 'Matthew 5:3',
        text: '"Blessed are the poor in spirit, for theirs is the kingdom of heaven."',
        note: 'The first of the Beatitudes, opening the Sermon on the Mount — the charter of the Kingdom',
      },
      {
        ref: 'Matthew 16:18',
        text: '"You are Peter, and on this rock I will build My Church, and the gates of Hades will not prevail against it."',
        note: 'The foundation of the Church on the confession of faith',
      },
      {
        ref: 'Matthew 28:19',
        text: '"Go therefore and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit."',
        note: 'The Great Commission — the Church\'s mission until the end of the age',
      },
      {
        ref: 'Matthew 11:28',
        text: '"Come to Me, all who labor and are heavy laden, and I will give you rest."',
        note: 'Christ\'s universal invitation to all who are weary',
      },
    ],
    outline: [
      { section: 'Birth & Preparation', chapters: '1–4', brief: 'Genealogy, Virgin Birth, visit of the Magi, flight to Egypt, baptism by John, temptation in the desert' },
      { section: 'Sermon on the Mount', chapters: '5–7', brief: 'The first great discourse: the Beatitudes, the Lord\'s Prayer, the Golden Rule, the two ways' },
      { section: 'Ministry in Galilee', chapters: '8–12', brief: 'Ten miracles, calling of the Twelve, mission discourse, rejection by the Pharisees' },
      { section: 'Kingdom Parables', chapters: '13', brief: 'Seven parables: Sower, Wheat and Tares, Mustard Seed, Leaven, Hidden Treasure, Pearl, Dragnet' },
      { section: 'Church and Forgiveness', chapters: '14–20', brief: 'Feeding of 5,000, Transfiguration, discourse on the Church, parable of the Prodigal Son (in Luke), question on greatness' },
      { section: 'Jerusalem Ministry', chapters: '21–25', brief: 'Triumphal Entry, temple cleansing, five controversies, woes on the Pharisees, Olivet Discourse on the end times' },
      { section: 'Passion & Resurrection', chapters: '26–28', brief: 'The Last Supper, Gethsemane, trial, crucifixion, burial, and the Resurrection appearances' },
    ],
    patristicQuote: {
      quote:
        'Matthew first preached the Gospel to the Hebrews in their own tongue, and when he was about to go to other peoples, he transmitted in writing, in his native language, the Gospel he had proclaimed orally.',
      father: 'St. Irenaeus of Lyon',
      work: 'Against Heresies, III.1.1',
    },
    liturgicalNotes:
      'Matthew is the primary Gospel for the Sundays after Pentecost in the Byzantine rite. ' +
      'The Sermon on the Mount (chapters 5–7) is read during Great Lent. ' +
      'Matthew 28:16–20 (the Great Commission) is read at holy Theophany.',
    feastConnection: 'Feast of St. Matthew the Apostle (November 16)',
  },

  mark: {
    historicalContext:
      'The earliest of the four Gospels (c. 65–70 AD), written in Rome for Gentile Christians ' +
      'facing Neronian persecution. Mark\'s urgent, action-packed style — using the word "immediately" ' +
      'more than 40 times — emphasizes Jesus as the powerful Son of God who suffers and serves.',
    keyVerses: [
      {
        ref: 'Mark 1:15',
        text: '"The time is fulfilled, and the Kingdom of God is at hand; repent and believe in the Gospel."',
        note: 'The programmatic summary of Christ\'s entire ministry',
      },
      {
        ref: 'Mark 8:34',
        text: '"If anyone would come after Me, let him deny himself and take up his cross and follow Me."',
        note: 'The cost of discipleship — the center of Mark\'s theology',
      },
      {
        ref: 'Mark 9:24',
        text: '"I believe; help my unbelief!"',
        note: 'The honest prayer of a desperate father — prayer for all of us',
      },
      {
        ref: 'Mark 10:45',
        text: '"The Son of Man came not to be served but to serve, and to give His life as a ransom for many."',
        note: 'The key verse of the Suffering Servant — the heart of Mark\'s Christology',
      },
    ],
    outline: [
      { section: 'Prologue & Baptism', chapters: '1:1–13', brief: 'John the Baptist, Jesus\' baptism, and temptation — the briefest beginning of any Gospel' },
      { section: 'Galilean Ministry', chapters: '1:14–8:26', brief: 'Rapid sequence of miracles, exorcisms, healings, and conflicts with the religious authorities' },
      { section: 'The Way to Jerusalem', chapters: '8:27–10:52', brief: 'Three passion predictions framing three lectures on service and discipleship' },
      { section: 'Jerusalem Ministry', chapters: '11–13', brief: 'Entry, temple cleansing, controversies, apocalyptic discourse on the Mount of Olives' },
      { section: 'Passion & Resurrection', chapters: '14–16', brief: 'Last Supper, Gethsemane, trials, crucifixion, burial, and the empty tomb' },
    ],
    patristicQuote: {
      quote:
        'Mark, the disciple and interpreter of Peter, wrote down in writing what was preached by Peter — not in order, but as he remembered it — for he had not himself heard the Lord, nor had he followed Him.',
      father: 'St. Papias of Hierapolis',
      work: 'Exposition of the Dominical Oracles (preserved in Eusebius, Church History III.39)',
    },
    liturgicalNotes:
      'Mark is read selectively in the Byzantine rite: the opening of Mark (1:1–8) is read at the Royal Hours of Theophany. ' +
      'Several Markan pericopes are read on weekdays during Great Lent. ' +
      'The crucifixion narrative is read at Holy Friday Matins.',
    feastConnection: 'Feast of St. Mark the Apostle (April 25)',
  },

  luke: {
    historicalContext:
      'Written c. 80–90 AD by Luke the Physician (Col 4:14) as the first of a two-volume work ' +
      '(Luke-Acts), dedicated to "Theophilus." Luke\'s Gospel uniquely emphasizes God\'s mercy to ' +
      'the poor, women, outcasts, Samaritans, and sinners — the "Gospel of the Dispossessed."',
    keyVerses: [
      {
        ref: 'Luke 1:28',
        text: '"Hail, full of grace! The Lord is with you."',
        note: 'The Archangel Gabriel\'s salutation to the Theotokos — the Annunciation',
      },
      {
        ref: 'Luke 2:14',
        text: '"Glory to God in the highest, and on earth peace among those with whom He is pleased."',
        note: 'The angelic hymn at the Nativity — the source of the Christian doxology',
      },
      {
        ref: 'Luke 15:20',
        text: '"When he was yet a great way off, his father saw him, and ran and fell on his neck and kissed him."',
        note: 'The Parable of the Prodigal Son — the icon of divine mercy',
      },
      {
        ref: 'Luke 23:34',
        text: '"Father, forgive them, for they know not what they do."',
        note: 'The first word from the Cross — Christ\'s prayer for His persecutors',
      },
    ],
    outline: [
      { section: 'Prologue & Infancy', chapters: '1–2', brief: 'Annunciation, Visitation, Nativity, Presentation in the Temple, finding the boy Jesus in the Temple' },
      { section: 'Preparation for Ministry', chapters: '3–4', brief: 'John the Baptist, genealogy, baptism, temptation, inaugural sermon in Nazareth' },
      { section: 'Galilean Ministry', chapters: '4:14–9:50', brief: 'Preaching, healings, calling of disciples, raising the widow\'s son, the Transfiguration' },
      { section: 'Journey to Jerusalem', chapters: '9:51–19:27', brief: 'Long journey narrative unique to Luke: Good Samaritan, Mary & Martha, Prodigal Son, Lazarus & the Rich Man, Zacchaeus' },
      { section: 'Jerusalem Ministry', chapters: '19:28–21', brief: 'Triumphal Entry, temple cleansing, controversy, the widow\'s mite, apocalyptic discourse' },
      { section: 'Passion & Resurrection', chapters: '22–24', brief: 'Last Supper, Gethsemane, trials, the women at the cross, burial, Resurrection, Emmaus, Ascension' },
    ],
    patristicQuote: {
      quote:
        'Luke, who was by race an Antiochene and by profession a physician, was for long periods a companion of Paul. He wrote his Gospel clearly for Gentile converts, that they might know the certainty of the traditions they had received.',
      father: 'Eusebius of Caesarea',
      work: 'Church History, III.4',
    },
    liturgicalNotes:
      'Luke\'s Gospel provides the readings for major Marian feasts in the Byzantine rite: ' +
      'the Annunciation (Luke 1:24–38), the Visitation, and the Dormition. ' +
      'Luke 18 (the Pharisee and the Tax Collector) opens the Triodion — the pre-Lenten season. ' +
      'The Beatitudes parables are widely distributed through the liturgical year.',
    feastConnection: 'Feast of St. Luke the Apostle & Physician (October 18)',
  },

  john: {
    historicalContext:
      'The last of the four Gospels (c. 90–100 AD), written in Ephesus by the Beloved Disciple. ' +
      'St. Clement of Alexandria called it "a spiritual Gospel," for while the Synoptics describe ' +
      'the Lord\'s outer actions, John unveils the inner mystery — the divine Word dwelling in human flesh.',
    keyVerses: [
      {
        ref: 'John 1:1',
        text: '"In the beginning was the Word, and the Word was with God, and the Word was God."',
        note: 'The Prologue\'s opening — an echo of Genesis proclaiming Christ\'s eternal divinity',
      },
      {
        ref: 'John 1:14',
        text: '"And the Word became flesh and dwelt among us, and we have seen His glory — glory as of the only Son from the Father, full of grace and truth."',
        note: 'The Incarnation — the most theologically dense verse in the NT',
      },
      {
        ref: 'John 3:16',
        text: '"For God so loved the world, that He gave His only Son, that whoever believes in Him should not perish but have eternal life."',
        note: 'The Gospel in a single verse',
      },
      {
        ref: 'John 11:25',
        text: '"I am the Resurrection and the Life. Whoever believes in Me, though he die, yet shall he live."',
        note: 'Christ\'s words before the raising of Lazarus — read at every Orthodox burial service',
      },
      {
        ref: 'John 14:6',
        text: '"I am the Way, and the Truth, and the Life. No one comes to the Father except through Me."',
        note: 'The fifth "I AM" saying — read on the Sunday of the Myrrh-Bearing Women',
      },
    ],
    outline: [
      { section: 'The Prologue', chapters: '1:1–18', brief: 'The Logos hymn: Word, Light, Life — Incarnation and the witness of John the Baptist' },
      { section: 'The Book of Signs', chapters: '1:19–12:50', brief: 'Seven signs: water into wine, healing of official\'s son, lame man, feeding 5,000, walking on water, man born blind, Lazarus — each revealing a facet of Christ\'s glory' },
      { section: 'The Upper Room Discourse', chapters: '13–17', brief: 'Washing of feet, Farewell Discourse (the Holy Spirit, "I AM the Vine"), the High Priestly Prayer' },
      { section: 'The Hour of Glory', chapters: '18–19', brief: 'Arrest in Gethsemane, trials before Pilate, the crucifixion — John\'s "passion as coronation"' },
      { section: 'Resurrection Appearances', chapters: '20–21', brief: 'Mary Magdalene, Thomas (Doubting), appearance in Galilee, commissioning of Peter' },
    ],
    patristicQuote: {
      quote:
        'Last of all, John, perceiving that the external facts had been made plain in the other Gospels, urged by his close friends and divinely moved by the Spirit, composed a spiritual Gospel.',
      father: 'St. Clement of Alexandria',
      work: 'Hypotyposeis (preserved in Eusebius, Church History VI.14)',
    },
    liturgicalNotes:
      'The entire Gospel of John is solemnly read during the Paschal season in the Byzantine rite. ' +
      'John 1:1–17 begins Paschal Matins and is proclaimed in multiple languages as a sign of universal mission. ' +
      'John 20:1–10 is read at Pascha; John 20:19–31 ("Doubting Thomas") is read on Bright Sunday. ' +
      'The Prologue (1:1–18) is also read at the end of every Orthodox Divine Liturgy.',
    feastConnection: 'Feast of St. John the Theologian (May 8 & September 26)',
  },

  // ── ACTS ───────────────────────────────────────────────────────────────────

  acts: {
    historicalContext:
      'Written c. 80–90 AD as the second volume of Luke-Acts, Acts links the Jesus story to the ' +
      'birth of the universal Church. Beginning in Jerusalem and ending in Rome, it traces how the ' +
      'risen Christ, through the Holy Spirit, expands His Kingdom to all nations.',
    keyVerses: [
      {
        ref: 'Acts 1:8',
        text: '"You will receive power when the Holy Spirit has come upon you, and you will be My witnesses in Jerusalem and in all Judea and Samaria, and to the end of the earth."',
        note: 'The thesis statement of the entire book — a journey from local to universal',
      },
      {
        ref: 'Acts 2:38',
        text: '"Repent and be baptized every one of you in the name of Jesus Christ for the forgiveness of your sins, and you will receive the gift of the Holy Spirit."',
        note: 'Peter\'s Pentecost sermon — the first Christian call to baptism',
      },
      {
        ref: 'Acts 2:42',
        text: '"They devoted themselves to the apostles\' teaching and the fellowship, to the breaking of bread and the prayers."',
        note: 'The four pillars of early Church life — still the pattern of Orthodox worship',
      },
      {
        ref: 'Acts 17:28',
        text: '"In Him we live and move and have our being."',
        note: 'Paul\'s Areopagus speech in Athens — connecting Greek philosophy to Christian faith',
      },
    ],
    outline: [
      { section: 'The Church in Jerusalem', chapters: '1–7', brief: 'Ascension, Pentecost, early community, healing, martyrdom of Stephen' },
      { section: 'Mission to Judea & Samaria', chapters: '8–12', brief: 'Philip in Samaria, conversion of Saul, Peter\'s vision, first Gentile converts (Cornelius), Antioch' },
      { section: 'First Missionary Journey', chapters: '13–14', brief: 'Barnabas and Paul in Cyprus and Asia Minor; the Council of Jerusalem (ch. 15)' },
      { section: 'Second Missionary Journey', chapters: '15:36–18:22', brief: 'Macedonia, Athens, Corinth — the Gospel enters Europe' },
      { section: 'Third Missionary Journey', chapters: '18:23–21:16', brief: 'Ephesus (3 years), Troas, Miletus farewell, return to Jerusalem' },
      { section: 'Paul\'s Imprisonment & Trial', chapters: '21:17–28', brief: 'Arrest in Jerusalem, trials before Felix, Festus, Agrippa, voyage to Rome' },
    ],
    patristicQuote: {
      quote:
        'When you read the Acts of the Apostles you think you are no longer reading words, but seeing living men and a living Church. Paul runs, Peter runs, and the Holy Spirit cries out in both of them.',
      father: 'St. John Chrysostom',
      work: 'Homilies on the Acts of the Apostles, Preface',
    },
    liturgicalNotes:
      'Acts is the appointed reading for the entire Paschal season in the Byzantine rite — from Bright Week through Pentecost Sunday. ' +
      'The Pentecost narrative (Acts 2) is read at the Divine Liturgy on Pentecost. ' +
      'The conversion of Cornelius (Acts 10) is read as the foundational text for the mission to the Gentiles.',
    feastConnection: 'Feast of the Holy Pentecost',
  },

  // ── PAULINE EPISTLES ───────────────────────────────────────────────────────

  romans: {
    historicalContext:
      'Written from Corinth c. 56–57 AD, before Paul\'s first visit to Rome. ' +
      'Romans is Paul\'s most ambitious letter — a comprehensive systematic presentation of the Gospel ' +
      'of grace, written to a mixed Jewish-Gentile community he had not yet personally visited.',
    keyVerses: [
      {
        ref: 'Romans 1:16',
        text: '"For I am not ashamed of the Gospel, for it is the power of God for salvation to everyone who believes, to the Jew first and also to the Greek."',
        note: 'The theme verse of the entire letter',
      },
      {
        ref: 'Romans 3:23–24',
        text: '"All have sinned and fall short of the glory of God, and are justified by His grace as a gift, through the redemption that is in Christ Jesus."',
        note: 'The diagnosis and the cure — the heart of Pauline soteriology',
      },
      {
        ref: 'Romans 5:8',
        text: '"God shows His love for us in that while we were still sinners, Christ died for us."',
        note: 'The unexpected, undeserved nature of divine love',
      },
      {
        ref: 'Romans 8:38–39',
        text: '"Neither death nor life, nor angels nor rulers... nor anything else in all creation, will be able to separate us from the love of God in Christ Jesus our Lord."',
        note: 'The climax of chapter 8 — an ascending hymn to invincible divine love',
      },
    ],
    outline: [
      { section: 'Greeting & Gospel Theme', chapters: '1:1–17', brief: 'Paul\'s apostolic calling and the thesis: the Gospel as God\'s saving power' },
      { section: 'Universal Human Sin', chapters: '1:18–3:20', brief: 'Gentile idolatry, Jewish law-breaking — all, without exception, stand guilty before God' },
      { section: 'Justification by Faith', chapters: '3:21–5:21', brief: 'Abraham as model, peace with God through Christ, Adam and Christ contrasted' },
      { section: 'Life in the Spirit', chapters: '6–8', brief: 'Dead to sin in baptism, the struggle of flesh vs. Spirit, no condemnation, Rom 8\'s triumph of grace' },
      { section: 'Israel and the Gentiles', chapters: '9–11', brief: 'The mystery of Israel\'s unbelief, the olive tree metaphor, all Israel will be saved' },
      { section: 'Practical Christian Ethics', chapters: '12–16', brief: 'Living sacrifices, use of gifts, love your enemies, obedience to authority, welcome the weak' },
    ],
    patristicQuote: {
      quote:
        'The Epistle to the Romans rises above every other writing and contains within it the whole doctrine of Christianity, both in its theoretical and practical aspects. The reading of it, rightly understood, is able to turn a person of stone into an angel.',
      father: 'St. John Chrysostom',
      work: 'Homilies on Romans, Preface',
    },
    liturgicalNotes:
      'Romans is read extensively during the Sundays of the Paschal season and early weeks after Pentecost. ' +
      'Romans 6:3–11 (buried and risen with Christ in baptism) is the Epistle reading at Paschal Liturgy. ' +
      'Romans 13:11–14 ("put on the armor of light") is read on the Sunday of the Last Judgment.',
    feastConnection: 'Feast of the Holy Apostle Paul (June 29)',
  },

  '1-corinthians': {
    historicalContext:
      'Written from Ephesus c. 53–54 AD to address a deeply divided and ethically troubled Greek church. ' +
      'Paul responds both to oral reports of scandals and to a letter from the Corinthians containing their questions. ' +
      'First Corinthians is the richest single source of information about early Christian worship and community life.',
    keyVerses: [
      {
        ref: '1 Corinthians 2:2',
        text: '"I decided to know nothing among you except Jesus Christ and Him crucified."',
        note: 'Paul\'s ministry principle — the Cross as the center of all proclamation',
      },
      {
        ref: '1 Corinthians 11:24–25',
        text: '"This is My body, which is broken for you; do this in remembrance of Me... This cup is the new covenant in My blood."',
        note: 'The earliest written account of the Eucharistic institution',
      },
      {
        ref: '1 Corinthians 13:13',
        text: '"So now faith, hope, and love abide, these three; but the greatest of these is love."',
        note: 'The conclusion of the great Hymn to Love — chapter 13 is read at Orthodox weddings',
      },
      {
        ref: '1 Corinthians 15:55',
        text: '"O death, where is your victory? O death, where is your sting?"',
        note: 'The triumphant Paschal cry — read and sung at the Orthodox Pascha service',
      },
    ],
    outline: [
      { section: 'Divisions & True Wisdom', chapters: '1–4', brief: 'The folly of factions; Christ crucified as God\'s wisdom and power' },
      { section: 'Sexual Ethics & Marriage', chapters: '5–7', brief: 'Church discipline, lawsuits, sexual immorality, principles for marriage' },
      { section: 'Food Offered to Idols', chapters: '8–10', brief: 'The tension between Christian freedom and love for the weaker brother' },
      { section: 'Worship & the Eucharist', chapters: '11', brief: 'Head coverings, the Last Supper narrative, worthiness to receive Communion' },
      { section: 'Spiritual Gifts & Love', chapters: '12–14', brief: 'The Body of Christ, distribution of gifts, the supreme excellence of love (chapter 13), tongues and prophecy' },
      { section: 'The Resurrection', chapters: '15–16', brief: 'The earliest creedal statement of faith; the reality and nature of the bodily resurrection' },
    ],
    patristicQuote: {
      quote:
        'Paul shows us in this letter what it means to truly love. Love, he says, is the fulfillment of the whole law, the bond of perfection, the mother of all good things, the head and the crown of every virtue.',
      father: 'St. John Chrysostom',
      work: 'Homilies on First Corinthians',
    },
    liturgicalNotes:
      '1 Corinthians 11:23–32 (the Eucharistic institution) is read at the Divine Liturgy on Holy Thursday. ' +
      '1 Corinthians 13 is read at Orthodox marriage services. ' +
      '1 Corinthians 15 is read at Pascha and at all Orthodox funeral services.',
    feastConnection: 'Holy Thursday & Feast of the Holy Pascha',
  },

  '2-corinthians': {
    historicalContext:
      'Written from Macedonia c. 55–56 AD, this is Paul\'s most personal and emotionally charged letter. ' +
      'Responding to attacks on his apostolic authority from rival "super-apostles," Paul unexpectedly ' +
      'reveals that suffering, weakness, and hardship are not signs of failure but the very vessels ' +
      'in which God\'s power is displayed.',
    keyVerses: [
      {
        ref: '2 Corinthians 4:7',
        text: '"We have this treasure in clay jars, so that it may be made clear that this extraordinary power belongs to God and does not come from us."',
        note: 'The paradox of the Gospel: divine treasure in fragile human vessels',
      },
      {
        ref: '2 Corinthians 5:17',
        text: '"If anyone is in Christ, he is a new creation. The old has passed away; behold, the new has come."',
        note: 'The core meaning of baptism and conversion — read at Orthodox baptisms',
      },
      {
        ref: '2 Corinthians 5:20',
        text: '"We are ambassadors for Christ, God making His appeal through us. We implore you on behalf of Christ: be reconciled to God."',
        note: 'The ministry of reconciliation — the Church\'s role in the world',
      },
      {
        ref: '2 Corinthians 12:9',
        text: '"My grace is sufficient for you, for My power is made perfect in weakness."',
        note: 'God\'s answer to Paul\'s prayer concerning the "thorn in the flesh"',
      },
    ],
    outline: [
      { section: 'Comfort in Suffering', chapters: '1–2', brief: 'Thanksgiving for God\'s comfort; Paul\'s change of travel plans explained' },
      { section: 'The New Covenant Ministry', chapters: '3–5', brief: 'Ministers of the New Covenant; the image of God in us; the ministry of reconciliation' },
      { section: 'Appeals & Entreaties', chapters: '6–9', brief: 'Hardships catalog, holiness, the Jerusalem collection (the theology of generosity)' },
      { section: 'Paul\'s Defense of Apostleship', chapters: '10–13', brief: 'The "fool\'s speech": Paul\'s sufferings as credentials; thorn in the flesh; final appeals' },
    ],
    patristicQuote: {
      quote:
        'Let us understand what Paul teaches: that the very weakness which our enemies use to mock us is the source of our greatest strength. For when we are stripped of our own ability, the power of God fills us completely.',
      father: 'St. John Chrysostom',
      work: 'Homilies on Second Corinthians',
    },
    liturgicalNotes:
      '2 Corinthians 4:6–15 is read on several Sundays after Pentecost in the Byzantine rite. ' +
      '2 Corinthians 5:1–10 ("our earthly house of flesh") is read at Orthodox memorial (Panikhida) services. ' +
      'This letter\'s theology of suffering is foundational to the Orthodox understanding of asceticism.',
  },

  galatians: {
    historicalContext:
      'Paul\'s most urgent letter (c. 48–55 AD), fired off in response to Judaizing missionaries ' +
      'who were compelling Gentile converts to be circumcised and observe the Torah. ' +
      'Written with uncharacteristic sharpness, Galatians is the Magna Carta of Christian freedom ' +
      'and the foundational text for the doctrine of justification by grace through faith.',
    keyVerses: [
      {
        ref: 'Galatians 2:20',
        text: '"I have been crucified with Christ. It is no longer I who live, but Christ who lives in me. And the life I now live in the flesh I live by faith in the Son of God, who loved me and gave Himself for me."',
        note: 'The most crystalline expression of the mystical union of the believer with Christ',
      },
      {
        ref: 'Galatians 3:27–28',
        text: '"As many of you as were baptized into Christ have put on Christ. There is neither Jew nor Greek, neither slave nor free, no male and female, for you are all one in Christ Jesus."',
        note: 'Read at every Orthodox baptism — the new creation transcends all social divisions',
      },
      {
        ref: 'Galatians 5:1',
        text: '"For freedom Christ has set us free; stand firm therefore, and do not submit again to a yoke of slavery."',
        note: 'The battle cry of the letter — true freedom is freedom for holiness, not license',
      },
      {
        ref: 'Galatians 5:22–23',
        text: '"The fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, self-control."',
        note: 'The nine fruits of life in the Holy Spirit',
      },
    ],
    outline: [
      { section: 'No Other Gospel', chapters: '1–2', brief: 'Paul\'s autobiography: his apostolic call, independence from Jerusalem, confrontation with Peter at Antioch' },
      { section: 'The Gospel of Abraham', chapters: '3–4', brief: 'Scripture testifies: Abraham was justified by faith, not law; we are children of the free woman, not the slave' },
      { section: 'Freedom & the Spirit', chapters: '5–6', brief: 'Live by the Spirit, not the flesh; the fruits of the Spirit; bear one another\'s burdens; glory in the Cross' },
    ],
    patristicQuote: {
      quote:
        'In the words "as many as have been baptized into Christ have put on Christ," Paul contains the whole of doctrine. Baptism is our garment, and Christ Himself is our garment — not a mere robe on the outside but woven into the soul itself.',
      father: 'St. Cyril of Jerusalem',
      work: 'Mystagogical Catechesis',
    },
    liturgicalNotes:
      'Galatians 3:23–29 is the Epistle reading at every Orthodox baptism. ' +
      'Galatians 4:4–7 ("God sent His Son, born of a woman") is read at the Feast of the Nativity of the Theotokos. ' +
      'Galatians 5 (on the fruits of the Spirit) is widely cited in Orthodox ascetic literature.',
    feastConnection: 'Holy Feast of the Nativity of Our Lord',
  },

  ephesians: {
    historicalContext:
      'Written c. 60–62 AD during Paul\'s first Roman imprisonment, Ephesians may have been ' +
      'a circular letter distributed to multiple churches in Asia Minor. ' +
      'It develops the most expansive ecclesiology in Paul\'s letters: the Church as the cosmic ' +
      'Body and Bride of Christ, unifying all things in heaven and on earth.',
    keyVerses: [
      {
        ref: 'Ephesians 2:8–9',
        text: '"For by grace you have been saved through faith. And this is not your own doing; it is the gift of God, not a result of works, so that no one may boast."',
        note: 'Salvation is entirely God\'s initiative — the foundation of Christian humility',
      },
      {
        ref: 'Ephesians 2:14',
        text: '"For He Himself is our peace, who has made us both one and has broken down in His flesh the dividing wall of hostility."',
        note: 'Christ as peace between Jew and Gentile — the mystery of the Church',
      },
      {
        ref: 'Ephesians 4:4–6',
        text: '"There is one body and one Spirit, one Lord, one faith, one baptism, one God and Father of all, who is over all and through all and in all."',
        note: 'The great creedal summary of Christian unity',
      },
      {
        ref: 'Ephesians 6:10–11',
        text: '"Finally, be strong in the Lord and in the strength of His might. Put on the whole armor of God, that you may be able to stand against the schemes of the devil."',
        note: 'The famous metaphor of spiritual warfare',
      },
    ],
    outline: [
      { section: 'Praise for God\'s Plan of Salvation', chapters: '1', brief: 'The great berakah — God\'s eternal election, redemption, and sealing with the Holy Spirit' },
      { section: 'The Mystery of the Church', chapters: '2–3', brief: 'Dead to alive in Christ, Jew and Gentile united, the cosmic mystery hidden since the ages' },
      { section: 'The Unity of the Body', chapters: '4:1–16', brief: 'Worthy walk, gifts of ministry for building up the one Body of Christ' },
      { section: 'The New Life', chapters: '4:17–5:20', brief: 'Put off the old self, speaking truth, no immorality, be filled with the Spirit' },
      { section: 'Household Ethics', chapters: '5:21–6:9', brief: 'Marriage as icon of Christ and the Church; children, parents, slaves and masters' },
      { section: 'The Armor of God', chapters: '6:10–24', brief: 'The full armor of God against spiritual powers; prayer as the final weapon' },
    ],
    patristicQuote: {
      quote:
        'Of all Paul\'s letters, this one descends into the deepest depths, gathering together the whole of divine doctrine. Here he speaks of the Church, the mystery of the ages, the new creation, and the armor of the faithful.',
      father: 'St. Jerome',
      work: 'Commentary on Ephesians, Prologue',
    },
    liturgicalNotes:
      'Ephesians is read on Sundays in late summer and early autumn in the Byzantine rite. ' +
      'Ephesians 5:20–33 (marriage as the image of Christ and the Church) is the Epistle at Orthodox wedding ceremonies. ' +
      'Ephesians 6:10–17 (the Armor of God) has long been used in Orthodox prayers of protection.',
    feastConnection: 'Orthodox Marriage Service',
  },

  philippians: {
    historicalContext:
      'Written c. 60–62 AD from prison in Rome, addressed to Paul\'s closest and most beloved ' +
      'community in Philippi, Macedonia — the first European church. ' +
      'Despite imprisonment and the threat of death, this is the "Epistle of Joy." ' +
      'It contains the most ancient christological hymn (the Kenosis), possibly sung in early worship.',
    keyVerses: [
      {
        ref: 'Philippians 2:5–8',
        text: '"Have this mind among yourselves, which is yours in Christ Jesus, who, though He was in the form of God, did not count equality with God a thing to be grasped, but emptied Himself, taking the form of a servant, being born in the likeness of men."',
        note: 'The Kenosis Hymn — Christ\'s voluntary self-emptying as the model of all Christian humility',
      },
      {
        ref: 'Philippians 4:4',
        text: '"Rejoice in the Lord always; again I will say, Rejoice."',
        note: 'Written from prison — joy that is independent of earthly circumstances',
      },
      {
        ref: 'Philippians 4:7',
        text: '"And the peace of God, which surpasses all understanding, will guard your hearts and your minds in Christ Jesus."',
        note: 'The divine peace that is beyond human reasoning',
      },
      {
        ref: 'Philippians 4:13',
        text: '"I can do all things through Him who strengthens me."',
        note: 'Paul\'s personal confession — strength not from self but from the indwelling Christ',
      },
    ],
    outline: [
      { section: 'Greetings & Joy in Chains', chapters: '1', brief: 'Thanksgiving, prayer, Paul\'s situation — chains have advanced the Gospel; to live is Christ, to die is gain' },
      { section: 'The Kenosis Hymn', chapters: '2:1–18', brief: 'Unity in humility; the great christological hymn of Christ\'s self-emptying and exaltation' },
      { section: 'Timothy & Epaphroditus', chapters: '2:19–30', brief: 'Two models of selfless ministry who embody the Kenosis in their own lives' },
      { section: 'True Righteousness', chapters: '3', brief: 'Warnings against Judaizers; Paul\'s credentials counted as loss for Christ; pressing toward the goal' },
      { section: 'Peace of God', chapters: '4', brief: 'Reconciliation of Euodia and Syntyche; the secret of contentment in all circumstances; Paul\'s thanks' },
    ],
    patristicQuote: {
      quote:
        'I have read the letters of Paul, and I see a man who is in prison yet more free than any king, who is poor yet enriches all, who suffers yet gives joy to all. He is writing from chains, and yet he fills his letter with joy, because his chains are for Christ.',
      father: 'St. John Chrysostom',
      work: 'Homilies on Philippians',
    },
    liturgicalNotes:
      'Philippians 2:5–11 (the Kenosis Hymn) is read on several major feasts, including the Nativity. ' +
      'Philippians 4:4–9 ("Rejoice in the Lord always") is read on the Sunday before the Nativity. ' +
      'The Kenosis theology of Philippians is foundational to the Orthodox understanding of the Incarnation.',
    feastConnection: 'Feast of the Holy Nativity of Our Lord Jesus Christ',
  },

  colossians: {
    historicalContext:
      'Written c. 60–62 AD from Roman imprisonment to combat syncretistic "philosophy" ' +
      'and veneration of elemental spirits in Colossae. Paul responds with the most exalted ' +
      'Christology in all his letters: Jesus is not one spiritual power among many but the ' +
      'supreme Lord of all creation and Head of the Church.',
    keyVerses: [
      {
        ref: 'Colossians 1:15–16',
        text: '"He is the image of the invisible God, the firstborn of all creation. For by Him all things were created, in heaven and on earth, visible and invisible... all things were created through Him and for Him."',
        note: 'The cosmic Christ — creation\'s Lord and goal',
      },
      {
        ref: 'Colossians 1:18',
        text: '"He is the head of the body, the Church. He is the beginning, the firstborn from the dead, that in everything He might be preeminent."',
        note: 'Christ\'s preeminence over both creation and the Church',
      },
      {
        ref: 'Colossians 2:9',
        text: '"For in Him the whole fullness of deity dwells bodily."',
        note: 'The Incarnation\'s total claim — all of God embodied in Jesus',
      },
      {
        ref: 'Colossians 3:11',
        text: '"Here there is not Greek and Jew, circumcised and uncircumcised, barbarian, Scythian, slave, free; but Christ is all, and in all."',
        note: 'The radical universality of Christ — surpassing all cultural and social divisions',
      },
    ],
    outline: [
      { section: 'The Christ Hymn', chapters: '1:1–23', brief: 'Greetings, intercession, the great hymn exalting Christ as Lord of creation and Church' },
      { section: 'Paul\'s Ministry', chapters: '1:24–2:5', brief: 'Paul\'s sufferings for the Church; the mystery of Christ in you, the hope of glory' },
      { section: 'Fullness in Christ', chapters: '2:6–23', brief: 'Warnings against empty philosophy, false asceticism, and angel-worship; dead and risen with Christ' },
      { section: 'New Life in Christ', chapters: '3:1–4:6', brief: 'Raised with Christ: put off the old self, put on the new; household ethics; prayer as armor' },
    ],
    patristicQuote: {
      quote:
        'Look how Paul has compressed into a few words the whole mystery of the Incarnation. He says Christ is "the image of the invisible God" — what the Father is in His invisible nature, Christ makes visible. He is not a likeness only, but the perfect image, sharing the very essence.',
      father: 'St. John Chrysostom',
      work: 'Homilies on Colossians',
    },
    liturgicalNotes:
      'Colossians 1:12–18 is read on the feast of the Exaltation of the Holy Cross and other Christocentric feasts. ' +
      'Colossians 3:4–11 ("put on the new man") is read on Sundays in the Byzantine lectionary. ' +
      'The Christ Hymn (1:15–20) is frequently cited in patristic theology of the Incarnation.',
    feastConnection: 'Feast of the Exaltation of the Holy Cross (September 14)',
  },

  '1-thessalonians': {
    historicalContext:
      'Paul\'s earliest surviving letter (c. 50–52 AD), written from Corinth to the young church ' +
      'at Thessalonica, Macedonia — a community he had founded and been forced to flee. ' +
      'Filled with pastoral warmth and encouragement, it addresses grief over the Christian dead ' +
      'and corrects misunderstandings about the Second Coming of Christ.',
    keyVerses: [
      {
        ref: '1 Thessalonians 4:16–17',
        text: '"The Lord Himself will descend from heaven with a cry of command, with the voice of an archangel, and with the sound of the trumpet of God. And the dead in Christ will rise first."',
        note: 'The resurrection at the Second Coming — read at Orthodox memorial and burial services',
      },
      {
        ref: '1 Thessalonians 5:17',
        text: '"Pray without ceasing."',
        note: 'The shortest but most demanding command in Scripture — the foundation of hesychast prayer',
      },
      {
        ref: '1 Thessalonians 5:18',
        text: '"Give thanks in all circumstances; for this is the will of God in Christ Jesus for you."',
        note: 'The eucharistic (thanksgiving) disposition that should characterize all Christian life',
      },
    ],
    outline: [
      { section: 'Greetings & Thanksgiving', chapters: '1', brief: 'Paul\'s gratitude; the Thessalonians as models for the whole region' },
      { section: 'Paul\'s Ministry Recalled', chapters: '2:1–3:13', brief: 'Defense of Paul\'s conduct in Thessalonica; Timothy\'s mission; fervent prayer for the church' },
      { section: 'Sanctification & Love', chapters: '4:1–12', brief: 'Sexual holiness, brotherly love, working quietly with one\'s own hands' },
      { section: 'The Second Coming', chapters: '4:13–5:11', brief: 'The dead in Christ will rise; the Day of the Lord comes like a thief; we are children of light' },
      { section: 'Final Exhortations', chapters: '5:12–28', brief: 'Honor leaders, pray without ceasing, test everything, quench not the Spirit, greet all with a holy kiss' },
    ],
    patristicQuote: {
      quote:
        'The Apostle writes this letter entirely out of love. There is no rebuke, no accusation from beginning to end — only praise, encouragement, and gentle correction. This is how a father speaks to children he has given birth to through the Gospel.',
      father: 'St. John Chrysostom',
      work: 'Homilies on First Thessalonians',
    },
    liturgicalNotes:
      '1 Thessalonians 4:13–17 is read at every Orthodox Christian burial and memorial (Panikhida) service. ' +
      '1 Thessalonians 5:14–23 is read on a Sunday in early autumn. ' +
      '"Pray without ceasing" (5:17) is the inscription over the entry of many Orthodox monasteries.',
    feastConnection: 'Orthodox Burial and Memorial Services',
  },

  '2-thessalonians': {
    historicalContext:
      'Written c. 51–52 AD, shortly after 1 Thessalonians, in response to a false claim that ' +
      '"the Day of the Lord has already come." Paul corrects the error with a description of ' +
      'the "man of lawlessness" and rebukes those who stopped working while waiting for the end.',
    keyVerses: [
      {
        ref: '2 Thessalonians 2:3',
        text: '"Let no one deceive you in any way. For that day will not come unless the rebellion comes first, and the man of lawlessness is revealed, the son of destruction."',
        note: 'Warning against false teaching about the end times',
      },
      {
        ref: '2 Thessalonians 3:10',
        text: '"If anyone is not willing to work, let him not eat."',
        note: 'A strong correction to those using eschatological expectation as an excuse for idleness',
      },
      {
        ref: '2 Thessalonians 3:16',
        text: '"Now may the Lord of peace Himself give you peace at all times in every way. The Lord be with you all."',
        note: 'The benediction — Christ Himself as our peace',
      },
    ],
    outline: [
      { section: 'Greetings & Encouragement', chapters: '1', brief: 'Thanksgiving for perseverance; God\'s righteous judgment will vindicate the persecuted' },
      { section: 'Signs Before the End', chapters: '2:1–12', brief: 'The rebellion, the man of lawlessness, the restrainer — events that must precede Christ\'s return' },
      { section: 'Stand Firm', chapters: '2:13–3:5', brief: 'Chosen from the beginning for salvation; stand firm in apostolic tradition' },
      { section: 'Work and Wait', chapters: '3:6–18', brief: 'Warning against idleness; imitate Paul who worked night and day; do not grow weary in doing good' },
    ],
    patristicQuote: {
      quote:
        'Paul does not leave them in fear, but corrects their misunderstanding with teaching. He shows that just because they are expecting Christ does not mean their hands should be idle. The Christian waits for God with active hope, not passive withdrawal.',
      father: 'St. Theodoret of Cyrrhus',
      work: 'Commentary on Second Thessalonians',
    },
    liturgicalNotes:
      '2 Thessalonians is read on select weekdays in the Byzantine rite. ' +
      'Its eschatological warnings form part of the background for the Orthodox prayers read on the Sundays of the Triodion (pre-Lent), which focus on judgment and the end times.',
  },

  '1-timothy': {
    historicalContext:
      'Written c. 62–65 AD to Timothy, Paul\'s closest disciple and representative, ' +
      'left in Ephesus to guard the church against false teachers. ' +
      'One of the "Pastoral Epistles," it provides the most extensive NT instruction on ' +
      'church order, the qualities of bishops and deacons, and the dangers of greed and heresy.',
    keyVerses: [
      {
        ref: '1 Timothy 2:5–6',
        text: '"There is one God, and there is one mediator between God and men, the man Christ Jesus, who gave Himself as a ransom for all."',
        note: 'The uniqueness of Christ as the one mediator — foundational to Orthodox Christology',
      },
      {
        ref: '1 Timothy 4:12',
        text: '"Let no one despise you for your youth, but set the believers an example in speech, in conduct, in love, in faith, in purity."',
        note: 'Paul\'s charge to Timothy — equally applicable to all who lead by example',
      },
      {
        ref: '1 Timothy 6:10',
        text: '"For the love of money is a root of all kinds of evils."',
        note: 'One of Scripture\'s most quoted warnings on materialism',
      },
    ],
    outline: [
      { section: 'Guard the Deposit of Faith', chapters: '1', brief: 'Warning against false teachers; Paul\'s own conversion as a model of grace' },
      { section: 'Instructions on Prayer & Worship', chapters: '2', brief: 'Pray for all people and leaders; Christ the one mediator; orderly worship' },
      { section: 'Qualities of Church Leaders', chapters: '3', brief: 'Detailed qualifications for bishops (overseers) and deacons; the mystery of godliness' },
      { section: 'False Asceticism & Godliness', chapters: '4', brief: 'Warning against those who forbid marriage and food; train yourself in godliness' },
      { section: 'Care for the Community', chapters: '5–6', brief: 'Honoring widows and elders; the danger of greed; fight the good fight of faith' },
    ],
    patristicQuote: {
      quote:
        'This letter is Paul\'s handbook for those who lead the Church. He says: choose bishops who are above reproach, not lovers of money, managing their own households well — for how can a man care for God\'s Church if he cannot govern his own family?',
      father: 'St. John Chrysostom',
      work: 'Homilies on First Timothy',
    },
    liturgicalNotes:
      '1 Timothy 2:1–7 (prayer for all people) is read on many feasts and as the Apostolos at the Divine Liturgy for civil authorities. ' +
      '1 Timothy 3:1–7 (qualities of a bishop) is read at Orthodox episcopal consecrations. ' +
      '1 Timothy 1:15–17 is widely used in Orthodox penitential prayers.',
    feastConnection: 'Service of Episcopal Consecration',
  },

  '2-timothy': {
    historicalContext:
      'Paul\'s last letter (c. 65–67 AD), written from his final Roman imprisonment shortly ' +
      'before martyrdom under Emperor Nero. Addressed to his spiritual son Timothy, it is a ' +
      'profoundly moving farewell — combining urgent instruction, personal reminiscence, and ' +
      'the final confession of a man who has finished his race.',
    keyVerses: [
      {
        ref: '2 Timothy 1:12',
        text: '"I know whom I have believed, and I am convinced that He is able to guard until that Day what has been entrusted to me."',
        note: 'Confident faith in God\'s faithfulness, even facing death',
      },
      {
        ref: '2 Timothy 3:16–17',
        text: '"All Scripture is breathed out by God and profitable for teaching, for reproof, for correction, and for training in righteousness, that the man of God may be complete, equipped for every good work."',
        note: 'The foundational Orthodox principle of Holy Scripture\'s divine inspiration',
      },
      {
        ref: '2 Timothy 4:7–8',
        text: '"I have fought the good fight, I have finished the race, I have kept the faith. Henceforth there is laid up for me the crown of righteousness."',
        note: 'Paul\'s final testimony written near his martyrdom',
      },
    ],
    outline: [
      { section: 'Greeting & Call to Courage', chapters: '1', brief: 'Thanksgiving for Timothy\'s faith; do not be ashamed of the Gospel or of Paul in chains' },
      { section: 'Endure as a Soldier', chapters: '2', brief: 'Entrust the Gospel to faithful men; suffer for the Gospel; flee youthful passions, pursue righteousness' },
      { section: 'Perilous Times & Holy Scripture', chapters: '3', brief: 'Warning about apostasy in the last days; Paul\'s sufferings as model; authority of all Scripture' },
      { section: 'Paul\'s Farewell Charge', chapters: '4', brief: 'Preach the word in season and out; Paul\'s final confession; personal greetings and final plea' },
    ],
    patristicQuote: {
      quote:
        'Paul says: "I have kept the faith." What faith? The faith in Christ, the faith he did not hide under a bushel but proclaimed to the whole world. He is not boasting of his own virtue but witnessing that God was faithful to him to the very end.',
      father: 'St. John Chrysostom',
      work: 'Homilies on Second Timothy',
    },
    liturgicalNotes:
      '2 Timothy 2:1–10 is read on the feast of the Holy Apostle Paul and on feasts of holy confessors. ' +
      '2 Timothy 4:6–8 ("I have fought the good fight") is read on the feast days of martyred saint-bishops. ' +
      '2 Timothy 3:16–17 is cited in Orthodox apologetics for the authority of Holy Scripture.',
    feastConnection: 'Feast of the Holy Apostles Peter and Paul (June 29)',
  },

  titus: {
    historicalContext:
      'Written c. 62–65 AD to Titus, Paul\'s trusted disciple, who was left on the island of ' +
      'Crete to appoint elders and organize the young church there. ' +
      'Like 1 Timothy, this Pastoral Epistle grounds ecclesiastical order in the grace of God ' +
      'and insists that sound doctrine must be clothed in visible holy deeds.',
    keyVerses: [
      {
        ref: 'Titus 2:11',
        text: '"For the grace of God has appeared, bringing salvation for all people, training us to renounce ungodliness and worldly passions, and to live self-controlled, upright, and godly lives."',
        note: 'The grace-centered motive for holy living — this verse is read at the Nativity Liturgy',
      },
      {
        ref: 'Titus 3:4–5',
        text: '"When the goodness and loving kindness of God our Savior appeared, He saved us, not because of works done by us in righteousness, but according to His own mercy, through the washing of regeneration and renewing of the Holy Spirit."',
        note: 'Salvation by baptism and the Spirit — pure gift, not human achievement',
      },
    ],
    outline: [
      { section: 'Greeting & Task', chapters: '1:1–4', brief: 'Apostolic greeting — the faith of the elect in the hope of eternal life' },
      { section: 'Appointing Elders', chapters: '1:5–16', brief: 'Qualifications for elders/bishops; rebuke divisive teachers in Crete' },
      { section: 'Sound Doctrine for All Ages', chapters: '2', brief: 'What to teach older men, older women, young women, young men, and slaves; grace as motivation' },
      { section: 'Saved to Do Good', chapters: '3', brief: 'Saved by God\'s mercy, not works; baptism and the Spirit; avoid foolish controversies; do good deeds' },
    ],
    patristicQuote: {
      quote:
        'The whole wisdom of this short letter may be written in four words: doctrine must produce life. What is taught with the mouth must be lived with the hands, or the doctrine is empty noise.',
      father: 'St. Jerome',
      work: 'Commentary on the Epistle to Titus',
    },
    liturgicalNotes:
      'Titus 2:11–14 is the Epistle reading at the Divine Liturgy on the Feast of the Holy Nativity of Christ — ' +
      '"the grace of God has appeared, bringing salvation." ' +
      'Titus 3:4–7 is read at several liturgies in the Nativity cycle.',
    feastConnection: 'Feast of the Holy Nativity of Our Lord Jesus Christ',
  },

  philemon: {
    historicalContext:
      'The shortest of Paul\'s letters (c. 60–62 AD from Rome), a masterpiece of Christian ' +
      'intercession addressed to Philemon, a wealthy Christian whose slave Onesimus had run away. ' +
      'Now converted under Paul, Onesimus is being sent back — but Paul pleads for his reception ' +
      '"no longer as a slave, but as a dear brother," presenting himself as guarantor of any debt.',
    keyVerses: [
      {
        ref: 'Philemon 1:16',
        text: '"No longer as a slave, but better than a slave, as a dear brother. He is very dear to me but even dearer to you, both as a fellow man and as a brother in the Lord."',
        note: 'The Gospel\'s radical transformation of social relations — the most subversive verse in the letter',
      },
      {
        ref: 'Philemon 1:18–19',
        text: '"If he has wronged you at all, or owes you anything, charge that to my account. I, Paul, write this with my own hand: I will repay it."',
        note: 'Paul as guarantor — a striking image of Christ\'s intercession for us before the Father',
      },
    ],
    outline: [
      { section: 'Greeting & Thanksgiving', chapters: '1–7', brief: 'Greetings to Philemon and the house-church; warm commendation of Philemon\'s faith and love' },
      { section: 'Appeal for Onesimus', chapters: '8–16', brief: 'Paul refuses to command but appeals in love; Onesimus is now "my own heart"; receive him as a brother' },
      { section: 'Pledge & Confidence', chapters: '17–25', brief: 'Paul offers to repay any debt; confident Philemon will do even more than asked; final greetings' },
    ],
    patristicQuote: {
      quote:
        'This tiny letter reveals the whole mystery of Christian brotherhood. Paul does not command, though he could, but appealing in love, he shows us how the strong should intercede for the weak, just as Christ intercedes for all of us before the Father.',
      father: 'St. John Chrysostom',
      work: 'Homilies on Philemon',
    },
    liturgicalNotes:
      'Philemon is rarely read as a standalone lection in the Byzantine rite but is invoked frequently in Orthodox teaching ' +
      'on reconciliation, Christian brotherhood, and the theology of intercession. ' +
      'Its paradigm of Paul as guarantor is often used as an analogy for the Saints\' intercession on our behalf.',
  },

  // ── GENERAL EPISTLES ───────────────────────────────────────────────────────

  hebrews: {
    historicalContext:
      'Written c. 60–70 AD, likely before the destruction of the Jerusalem Temple, ' +
      'to Jewish-Christian communities tempted to abandon Christianity and return to Judaism. ' +
      'An anonymous masterpiece of Greek rhetoric and OT interpretation, Hebrews demonstrates ' +
      'that every element of the Mosaic system — priesthood, sacrifice, tabernacle — finds its ' +
      'true and eternal fulfillment in Jesus Christ the eternal High Priest.',
    keyVerses: [
      {
        ref: 'Hebrews 1:1–2',
        text: '"Long ago, at many times and in many ways, God spoke to our fathers by the prophets, but in these last days He has spoken to us by His Son."',
        note: 'The magnificent opening — progressive revelation culminating in the incarnate Word',
      },
      {
        ref: 'Hebrews 4:15–16',
        text: '"We do not have a high priest who is unable to sympathize with our weaknesses, but One who in every respect has been tempted as we are, yet without sin. Let us then with confidence draw near to the throne of grace."',
        note: 'Christ\'s full humanity as the ground of our confidence in prayer',
      },
      {
        ref: 'Hebrews 11:1',
        text: '"Now faith is the assurance of things hoped for, the conviction of things not seen."',
        note: 'The classic NT definition of faith — the beginning of the "Hall of Faith"',
      },
      {
        ref: 'Hebrews 13:8',
        text: '"Jesus Christ is the same yesterday and today and forever."',
        note: 'Eternal unchanging truth in the midst of a world that passes away',
      },
    ],
    outline: [
      { section: 'Christ Superior to the Angels', chapters: '1–2', brief: 'God\'s Son — greater than all angels; yet became human to share our death and free us from fear' },
      { section: 'Christ Superior to Moses', chapters: '3–4', brief: 'Jesus as the builder of the house; the promised Sabbath rest for God\'s people' },
      { section: 'The Eternal High Priest', chapters: '5–7', brief: 'Christ as High Priest in the order of Melchizedek — eternal, sinless, superseding the Levitical priesthood' },
      { section: 'The Better Sacrifice', chapters: '8–10', brief: 'The New Covenant; the heavenly Tabernacle; Christ\'s once-for-all sacrifice versus the repeated animal sacrifices' },
      { section: 'The Hall of Faith', chapters: '11', brief: 'The great roll call of OT heroes who lived by faith: Abel, Enoch, Noah, Abraham, Moses, Rahab, and many more' },
      { section: 'Endurance & Discipline', chapters: '12–13', brief: 'Run the race with endurance looking to Jesus; accept God\'s discipline; love, hospitality, final benediction' },
    ],
    patristicQuote: {
      quote:
        'In the Epistle to the Hebrews, the thought is worthy of Paul, but the language and style suggest someone of greater literary elegance, perhaps Apollos. But whether Paul or another wrote it, the Church has always regarded it as an apostolic letter, and rightly so.',
      father: 'Origen of Alexandria',
      work: 'Preserved in Eusebius, Church History VI.25',
    },
    liturgicalNotes:
      'Hebrews is read extensively during Great Lent in the Byzantine rite. ' +
      'Hebrews 9–10 (on the High Priest\'s eternal sacrifice) is central to Orthodox Eucharistic theology. ' +
      'Hebrews 11 (Hall of Faith) is read on the Sunday of the Forefathers. ' +
      'Hebrews 12:1–2 ("run the race looking to Jesus") is read at feasts of martyrs.',
    feastConnection: 'Sunday of the Holy Forefathers (two Sundays before Christmas)',
  },

  james: {
    historicalContext:
      'Written c. 45–62 AD by James the Brother of the Lord, leader of the Jerusalem church, ' +
      'to Jewish Christians throughout the Diaspora. ' +
      'The most "Jewish" of NT letters, it stands in the tradition of OT Wisdom literature — ' +
      'Proverbs, Sirach, and the Sermon on the Mount. Its insistence that "faith without works is dead" ' +
      'has shaped every generation\'s understanding of active Christian love.',
    keyVerses: [
      {
        ref: 'James 1:17',
        text: '"Every good gift and every perfect gift is from above, coming down from the Father of lights, with whom there is no variation or shadow due to change."',
        note: 'God as the immovable source of all goodness — used in Orthodox prayers of thanksgiving',
      },
      {
        ref: 'James 2:24',
        text: '"You see that a person is justified by works and not by faith alone."',
        note: 'James\' famous challenge — authentic faith must be visible in action',
      },
      {
        ref: 'James 5:14–15',
        text: '"Is anyone among you sick? Let him call for the elders of the church, and let them pray over him, anointing him with oil in the name of the Lord. And the prayer of faith will save the one who is sick."',
        note: 'The scriptural foundation of the Orthodox Sacrament of Holy Unction',
      },
    ],
    outline: [
      { section: 'Trials & Wisdom', chapters: '1', brief: 'Joy in testing; ask God for wisdom; the rich and poor; be doers of the word, not hearers only' },
      { section: 'Faith and Works', chapters: '2', brief: 'No favoritism; the story of Abraham and Rahab; true faith is always active' },
      { section: 'The Tongue', chapters: '3', brief: 'The tongue as fire, as a small rudder; the wisdom from above is pure, peaceable, gentle, merciful' },
      { section: 'Worldliness vs. Godliness', chapters: '4', brief: 'Quarrels from passions; draw near to God; do not boast about tomorrow; humble yourselves before God' },
      { section: 'Prayer, Healing & Restoration', chapters: '5', brief: 'Warning to the rich; patient endurance; the prayer of faith; restore the wandering brother' },
    ],
    patristicQuote: {
      quote:
        'James says "faith without works is dead" — like a body without a soul, which you would not call alive but a corpse. For just as the soul gives life to the body, faith is given life by deeds of love, or it ceases to truly be faith.',
      father: 'St. John Chrysostom',
      work: 'Homilies on the Epistle of James',
    },
    liturgicalNotes:
      'James 5:10–20 is read at the beginning of Great Lent. ' +
      'James 5:14–18 (anointing with oil) is the central Scripture reading at the Great Panagia of Holy Unction, ' +
      'performed on Holy Wednesday evening in Orthodox churches worldwide.',
    feastConnection: 'Holy Wednesday Evening — Sacrament of Holy Unction',
  },

  '1-peter': {
    historicalContext:
      'Written c. 60–65 AD from "Babylon" (a coded name for Rome) by Peter with Silvanus as secretary, ' +
      'to scattered Gentile Christians in five provinces of Asia Minor facing social hostility and persecution. ' +
      'Peter draws above all on the Exodus narrative to call these "resident aliens" to holy living ' +
      'as a people chosen, redeemed, and destined for glory.',
    keyVerses: [
      {
        ref: '1 Peter 1:8',
        text: '"Though you have not seen Him, you love Him. Though you do not now see Him, you believe in Him and rejoice with joy that is inexpressible and filled with glory."',
        note: 'The nature of Christian faith: love and joy for an unseen Lord',
      },
      {
        ref: '1 Peter 2:9',
        text: '"You are a chosen race, a royal priesthood, a holy nation, a people for His own possession, that you may proclaim the excellencies of Him who called you out of darkness into His marvelous light."',
        note: 'The Church\'s identity — drawn from Exodus 19:6 and applied to all Christians; read at ordinations',
      },
      {
        ref: '1 Peter 2:24',
        text: '"He Himself bore our sins in His body on the tree, that we might die to sin and live to righteousness. By His wounds you have been healed."',
        note: 'The Suffering Servant of Isaiah 53 fulfilled in the crucified Christ',
      },
      {
        ref: '1 Peter 5:7',
        text: '"Cast all your anxieties on Him, because He cares for you."',
        note: 'Pastoral comfort — God\'s personal love for each soul',
      },
    ],
    outline: [
      { section: 'Living Hope', chapters: '1:1–2:10', brief: 'New birth into a living hope; reverence in exile; the cornerstone Christ; royal priesthood' },
      { section: 'Holy Living Among Pagans', chapters: '2:11–3:12', brief: 'Live honorably; submit to authorities; Christ\'s suffering as example; holy marriage; bless those who curse' },
      { section: 'Suffering for Righteousness', chapters: '3:13–4:19', brief: 'Christ\'s descent to Hades; baptism saves; stewards of God\'s varied grace; judgment and glory' },
      { section: 'Shepherds & the Flock', chapters: '5', brief: 'Elders as shepherds; humble submission; resist the devil; the God of all grace' },
    ],
    patristicQuote: {
      quote:
        'Peter writes to those who are sojourners and exiles — that is, to all Christians, for we too are passing through this life as strangers. He shows us that our true homeland is not here but with God, and the suffering of this passing life is nothing compared to the eternal crown.',
      father: 'St. Theodoret of Cyrrhus',
      work: 'Commentary on First Peter',
    },
    liturgicalNotes:
      '1 Peter 2:9 ("royal priesthood") is read at Orthodox ordinations to the priesthood and diaconate. ' +
      '1 Peter 3:8–22 (baptism and Christ\'s preaching to the spirits in prison) is debated and used in theology ' +
      'of the Lord\'s descent into Hades. ' +
      '1 Peter is read on weekdays in the weeks after Pentecost.',
    feastConnection: 'Feast of the Holy Apostle Peter (June 29)',
  },

  '2-peter': {
    historicalContext:
      'Peter\'s farewell letter (c. 65–68 AD), written from Rome shortly before his crucifixion under Nero. ' +
      'Addressing false teachers who mock the idea of Christ\'s return, Peter anchors faith in the ' +
      'Transfiguration as a foretaste of the Second Coming, and in the divine promises by which ' +
      'believers become "partakers of the divine nature" — a phrase foundational to Orthodox theosis.',
    keyVerses: [
      {
        ref: '2 Peter 1:4',
        text: '"He has granted to us His precious and very great promises, so that through them you may become partakers of the divine nature."',
        note: 'The cornerstone text of the Orthodox doctrine of Theosis (deification)',
      },
      {
        ref: '2 Peter 1:21',
        text: '"No prophecy was ever produced by the will of man, but men spoke from God as they were carried along by the Holy Spirit."',
        note: 'The Orthodox doctrine of Holy Scripture\'s divine inspiration',
      },
      {
        ref: '2 Peter 3:9',
        text: '"The Lord is not slow to fulfill His promise as some count slowness, but is patient toward you, not wishing that any should perish, but that all should reach repentance."',
        note: 'God\'s patience as a form of mercy — the reason for the delay of the Second Coming',
      },
    ],
    outline: [
      { section: 'Grow in Divine Nature', chapters: '1:1–11', brief: 'Precious promises; the ladder of virtue (faith, virtue, knowledge... love); make your calling sure' },
      { section: 'The Transfiguration & Prophecy', chapters: '1:12–21', brief: 'Peter as eyewitness of the Transfiguration; apostolic testimony; Holy Spirit\'s inspiration of Scripture' },
      { section: 'Warning Against False Teachers', chapters: '2', brief: 'Angels, Sodom, Balaam — false teachers condemned; enslaved again after freedom is worse than never knowing it' },
      { section: 'The Day of the Lord', chapters: '3', brief: 'Mockers and God\'s patient mercy; the fiery dissolution of the world; new heavens and new earth' },
    ],
    patristicQuote: {
      quote:
        'What does it mean to be a "partaker of the divine nature"? It means that the Holy Spirit progressively transforms the soul until it bears the image and likeness of God — not in substance but in grace, light, and love. This is what the Fathers call Theosis.',
      father: 'St. Symeon the New Theologian',
      work: 'Discourses',
    },
    liturgicalNotes:
      '2 Peter 1:1–10 is read at services of ordination and tonsure in the monastic tradition. ' +
      '2 Peter 1:4 ("partakers of the divine nature") is the most-cited NT verse in Orthodox ascetic and mystical theology, ' +
      'appearing in the writings of St. Maximus the Confessor, St. Gregory Palamas, and St. Seraphim of Sarov.',
    feastConnection: 'Feast of the Transfiguration of Our Lord (August 6)',
  },

  '1-john': {
    historicalContext:
      'Written c. 90–100 AD from Ephesus by the Beloved Disciple, as a circular letter to churches ' +
      'facing early Gnostic teaching (Docetism) that denied Christ\'s real incarnation and human nature. ' +
      'John tests authentic Christianity not by speculative knowledge but by two simple measures: ' +
      'confessing Christ has come in the flesh, and loving one another.',
    keyVerses: [
      {
        ref: '1 John 1:9',
        text: '"If we confess our sins, He is faithful and just to forgive us our sins and to cleanse us from all unrighteousness."',
        note: 'The promise underlying the Orthodox Sacrament of Confession',
      },
      {
        ref: '1 John 4:8',
        text: '"Anyone who does not love does not know God, because God is love."',
        note: 'The most radical theological statement in the NT — God\'s very essence is love',
      },
      {
        ref: '1 John 4:19',
        text: '"We love because He first loved us."',
        note: 'The source and logic of all Christian love — love is response, not achievement',
      },
      {
        ref: '1 John 5:4',
        text: '"For everyone who has been born of God overcomes the world. And this is the victory that has overcome the world — our faith."',
        note: 'Baptism as new birth; faith as the victory over the world',
      },
    ],
    outline: [
      { section: 'Walking in the Light', chapters: '1:1–2:17', brief: 'Eyewitness testimony; God is light; walk in truth; the love-commandment; do not love the world' },
      { section: 'Testing True Faith', chapters: '2:18–4:21', brief: 'The antichrist spirit; abide in Christ; now we are children of God; test the spirits; God is love' },
      { section: 'Faith as Victory', chapters: '5', brief: 'Belief in the Son of God; the three witnesses; eternal life is in the Son; the sin unto death; prayer for the sinning brother' },
    ],
    patristicQuote: {
      quote:
        'Once for all, a short precept is given you: Love, and do what you will. Whether you keep silence, keep silence with love; whether you cry aloud, cry aloud with love; whether you correct, correct with love; whether you forbear, forbear with love.',
      father: 'St. Augustine of Hippo',
      work: 'Tractates on the First Epistle of John, 7.8',
    },
    liturgicalNotes:
      '1 John is read during the Paschal season — "the season of love." ' +
      '"God is love" (1 Jn 4:8) is cited in the Anaphora prayers and in Orthodox mystical theology. ' +
      '1 John 1:9 ("if we confess our sins") is the scriptural basis for the Orthodox exhortation before Confession.',
    feastConnection: 'Paschal Season (Bright Week through Pentecost)',
  },

  '2-john': {
    historicalContext:
      'Written c. 90–100 AD by "the elder" (St. John) to "the elect lady and her children" — ' +
      'likely a local church and its members. The briefest of John\'s letters urges faithfulness ' +
      'to the received Gospel and warns against offering hospitality to those who deny ' +
      'Christ\'s real incarnation, which would make the reader a participant in their error.',
    keyVerses: [
      {
        ref: '2 John 1:6',
        text: '"This is love, that we walk according to His commandments; this is the commandment, just as you have heard from the beginning, so that you should walk in it."',
        note: 'True love is not sentiment but obedient walking in the truth',
      },
      {
        ref: '2 John 1:9',
        text: '"Everyone who goes on ahead and does not abide in the teaching of Christ, does not have God. Whoever abides in the teaching has both the Father and the Son."',
        note: 'Doctrinal faithfulness as the condition of having God',
      },
    ],
    outline: [
      { section: 'Greeting in Truth and Love', chapters: '1–3', brief: 'Joy at finding the children walking in truth; love one another as commanded from the beginning' },
      { section: 'Warning', chapters: '7–11', brief: 'Many deceivers have gone out; the one who denies the incarnation is the antichrist; do not welcome false teachers' },
      { section: 'Closing', chapters: '12–13', brief: 'Hope to visit soon; greetings from sister church' },
    ],
    patristicQuote: {
      quote:
        'John wrote even this shortest of letters so that love and truth would never be separated. To have truth without love is arrogance; to have love without truth is sentimentality. Both together constitute authentic Christian life.',
      father: 'St. Cyril of Alexandria',
      work: 'Fragments on the Second Epistle of John',
    },
    liturgicalNotes:
      '2 John is among the less-frequently read NT books in the Byzantine lectionary ' +
      'but is included in the canon as a guardian of the true faith in the Incarnation — ' +
      'read on select weekdays in the season after Pentecost.',
  },

  '3-john': {
    historicalContext:
      'Written c. 90–100 AD, the shortest book in the NT, addressed personally to Gaius — ' +
      'a generous Christian who hosted traveling missionaries. ' +
      'John contrasts him with Diotrephes, who "loves to have the pre-eminence" and was ' +
      'actually casting faithful Christians out of the church — an early example of unauthorized ' +
      'ecclesiastical power.',
    keyVerses: [
      {
        ref: '3 John 1:4',
        text: '"I have no greater joy than to hear that my children are walking in the truth."',
        note: 'The pastoral heart — the joy of a spiritual father in his children\'s faithfulness',
      },
      {
        ref: '3 John 1:11',
        text: '"Beloved, do not imitate evil but imitate good. Whoever does good is from God; whoever does evil has not seen God."',
        note: 'The practical test — we come to know God by doing good',
      },
    ],
    outline: [
      { section: 'Greeting & Thanksgiving', chapters: '1–4', brief: 'Prayer for Gaius\'s health; great joy in hearing his children walk in truth' },
      { section: 'Praise for Gaius\'s Hospitality', chapters: '5–8', brief: 'Commendation for welcoming missionaries generously — all co-workers for the truth' },
      { section: 'Rebuke of Diotrephes', chapters: '9–10', brief: 'Diotrephes\'s tyranny denounced; he will be called to account' },
      { section: 'Commendation of Demetrius', chapters: '11–12', brief: 'A man commended by everyone and by the truth itself; John looks forward to a visit' },
    ],
    patristicQuote: {
      quote:
        'Even in this shortest letter we see the spirit of the Apostle of Love. He rejoices for those who walk in truth, grieves over those who grasp for power, and endorses those who humbly serve. In the Church, greatness belongs to those who serve.',
      father: 'St. Clement of Alexandria',
      work: 'Who Is the Rich Man That Shall Be Saved?',
    },
    liturgicalNotes:
      '3 John is the shortest canonical epistle and is read on select weekdays. ' +
      'Its depiction of Diotrephes is frequently cited in Orthodox canon law discussions ' +
      'about proper ecclesiastical authority, and the virtue of Gaius is held up as ' +
      'a model for the ministry of hospitality.',
  },

  jude: {
    historicalContext:
      'Written c. 65–80 AD by Jude, "brother of James and the Lord," to unnamed recipients ' +
      'facing antinomian false teachers who were turning God\'s grace into a license for immorality. ' +
      'Jude draws boldly on apocryphal Jewish sources and ends with one of the most magnificent ' +
      'doxologies in the entire New Testament.',
    keyVerses: [
      {
        ref: 'Jude 1:3',
        text: '"Beloved, although I was very eager to write to you about our common salvation, I found it necessary to write appealing to you to contend earnestly for the faith that was once for all delivered to the saints."',
        note: 'The once-delivered faith — Orthodoxy\'s call to preserve the original apostolic deposit',
      },
      {
        ref: 'Jude 1:20–21',
        text: '"Build yourselves up in your most holy faith; pray in the Holy Spirit; keep yourselves in the love of God, waiting for the mercy of our Lord Jesus Christ that leads to eternal life."',
        note: 'Four pillars of perseverance: build, pray, keep, wait',
      },
      {
        ref: 'Jude 1:24–25',
        text: '"Now to Him who is able to keep you from stumbling and to present you blameless before the presence of His glory with great joy — to the only God, our Savior, through Jesus Christ our Lord, be glory, majesty, dominion, and authority, before all time and now and forever. Amen."',
        note: 'One of the NT\'s greatest doxologies — used in Orthodox liturgy and prayer',
      },
    ],
    outline: [
      { section: 'Greeting & Purpose', chapters: '1–4', brief: 'Urgent appeal to contend for the faith; ungodly men have crept into the community' },
      { section: 'Judgment on False Teachers', chapters: '5–16', brief: 'Israel, fallen angels, Sodom and Gomorrah as warnings; Enoch\'s prophecy; they are grumblers and scoffers' },
      { section: 'Exhortation to the Faithful', chapters: '17–23', brief: 'Remember the apostles\' warnings; build in faith, pray in the Spirit, have mercy on the wavering' },
      { section: 'The Great Doxology', chapters: '24–25', brief: 'To the only God who keeps us — to Him be glory, majesty, dominion, and authority forever. Amen.' },
    ],
    patristicQuote: {
      quote:
        'The doxology of Jude is among the most beautiful words in all Scripture. It teaches us that God does not simply save us and leave us — He holds us, preserves us from falling, and will present us blameless at the last day. Our hope is not in our own strength but in His keeping power.',
      father: 'St. Origen of Alexandria',
      work: 'Commentary on Jude',
    },
    liturgicalNotes:
      'Jude 1:24–25 (the great doxology) is used in Orthodox prayer books and benedictions. ' +
      'Jude\'s call to "contend earnestly for the faith" is cited by Councils and Patristic writers ' +
      'defending Orthodox doctrine against heresy. ' +
      'The letter is read on select weekdays in autumn.',
    feastConnection: 'Feast of St. Jude the Apostle (June 19)',
  },

  // ── REVELATION ─────────────────────────────────────────────────────────────

  revelation: {
    historicalContext:
      'Written c. 90–96 AD by John the Theologian, exiled on the island of Patmos under Emperor Domitian. ' +
      'Addressed to seven churches in Asia Minor, Revelation uses richly symbolic apocalyptic language ' +
      'drawn from Daniel, Ezekiel, and Isaiah to proclaim the ultimate message: ' +
      'despite persecution, the Lamb who was slain is victorious, and God renews all of creation.',
    keyVerses: [
      {
        ref: 'Revelation 1:8',
        text: '"I am the Alpha and the Omega," says the Lord God, "who is and who was and who is to come, the Almighty."',
        note: 'Christ as the beginning and end of all history — echoed in Orthodox liturgical acclamations',
      },
      {
        ref: 'Revelation 3:20',
        text: '"Behold, I stand at the door and knock. If anyone hears My voice and opens the door, I will come in to him and eat with him, and he with Me."',
        note: 'Christ\'s personal invitation to each soul — and an image of the Eucharistic feast',
      },
      {
        ref: 'Revelation 21:4',
        text: '"He will wipe away every tear from their eyes, and death shall be no more, neither shall there be mourning, nor crying, nor pain anymore, for the former things have passed away."',
        note: 'The ultimate promise of the New Creation — read at Orthodox memorial services',
      },
      {
        ref: 'Revelation 22:20',
        text: '"Surely I am coming soon." Amen. Come, Lord Jesus!',
        note: '"Maranatha" — the earliest Christian prayer; the final cry of the biblical canon',
      },
    ],
    outline: [
      { section: 'Vision of the Risen Christ & Seven Letters', chapters: '1–3', brief: 'John\'s vision of the glorified Christ among the lampstands; letters to Ephesus, Smyrna, Pergamon, Thyatira, Sardis, Philadelphia, Laodicea' },
      { section: 'Heavenly Throne & the Sealed Book', chapters: '4–5', brief: 'The divine throne, the four living creatures, the elders, "Holy Holy Holy" (Trisagion), the Lamb opens the seals' },
      { section: 'Seven Seals, Trumpets & Bowls', chapters: '6–16', brief: 'The unfolding of judgments; the 144,000; heavenly worship; the great tribulation; Babylon the Great' },
      { section: 'Fall of Babylon & Final Victory', chapters: '17–20', brief: 'The great harlot, the beast, Armageddon, Christ\'s victory, the final judgment' },
      { section: 'The New Jerusalem', chapters: '21–22', brief: 'A new heaven and a new earth; the holy city coming down; no more death or mourning; the river of life; Come, Lord Jesus' },
    ],
    patristicQuote: {
      quote:
        'The Book of Revelation is a treasury whose depth far exceeds its apparent form. It is not given to us primarily to satisfy curiosity about the future, but to strengthen our hope, purify our faith, and draw us into the worship of the Lamb who was slain from before the foundation of the world.',
      father: 'St. Andrew of Caesarea',
      work: 'Commentary on the Apocalypse, Preface',
    },
    liturgicalNotes:
      'Revelation is the only NT book NOT read as a Sunday Epistle lection in the Byzantine rite. ' +
      'However, its imagery permeates every Orthodox service: ' +
      'the Trisagion ("Holy, Holy, Holy" — Rev 4:8), "Come, Lord Jesus!" (Rev 22:20), ' +
      'and the entire structure of Orthodox Divine Liturgy — with its processions, incense, and eternal hymns — ' +
      'mirrors the heavenly liturgy revealed to John on Patmos.',
    feastConnection: 'The entire Orthodox Divine Liturgy mirrors the Heavenly Liturgy of Revelation',
  },
};
