import { Chapter, PronunciationSound } from '../types/curriculum';
import { VIDEO_PRACTICE_A } from './videoPracticeA';
import { VIDEO_PRACTICE_B } from './videoPracticeB';

const ALL_VIDEO_PRACTICE = { ...VIDEO_PRACTICE_A, ...VIDEO_PRACTICE_B };

const RAW_CHAPTERS: Chapter[] = [
  {
    id: 1,
    level: 'A1',
    title: 'Hollandaca Öğreniyoruz',
    duration: '8 Ders · A1',
    videoId: 'TSI_w2PPOcQ',
    videos: [
      { title: 'Channel Map for Beginners | Goed Bezig – Mini Series #2', videoId: 'TSI_w2PPOcQ' },
      { title: 'Goed Bezig 23 [Introducing yourself: Self-introduction/1]', videoId: 'Tk9pqRNVSoc' },
      { title: 'Good Job 24 [Introducing Yourself: Kendimizi tanitma/2]', videoId: 'vimOSeC7ZlU' },
      { title: 'Keep It Up 25 [Introduction questions]', videoId: 'OUoL6GgdeQI' },
      { title: 'Good Job 26 [Introduction questions 2]', videoId: 'dFPrUIfW-Uk' }
    ],
    vocab: [
      { nl: 'Hallo', tr: 'Merhaba', example: 'Hallo, ik ben Ahsen.' },
      { nl: 'Goedemorgen', tr: 'Günaydın', example: 'Goedemorgen, hoe gaat het?' },
      { nl: 'Dank je wel', tr: 'Teşekkür ederim', example: 'Dank je wel voor je hulp.' },
      { nl: 'Alsjeblieft', tr: 'Lütfen / Buyurun', example: 'Een koffie, alsjeblieft.' },
      { nl: 'Tot ziens', tr: 'Hoşça kal / Görüşmek üzere', example: 'Fijne dag en tot ziens!' }
    ],
    grammar: [
      {
        rule: 'Özne Zamirleri (Persoonlijke voornaamwoorden)',
        desc: "Hollandaca temel özne zamirleri ik (ben), jij/je (sen), hij (o-erkek), zij/ze (o-kadın), wij/we (biz), jullie (siz), zij/ze (onlar) şeklindedir.",
        example: 'Ik woon in Nederland en hij woont in België.'
      },
      {
        rule: 'Zijn (Olmak) Fiili Çekimi',
        desc: "Temel bulunma ve durum bildiren 'zijn' fiili düzensizdir: ik ben, jij bent, hij/zij is, wij/jullie/zij zijn.",
        example: 'Ik ben nieuw in Amsterdam.'
      }
    ],
    quiz: [
      {
        type: 'mcq',
        q: "Hollandaca 'Teşekkür ederim' ne demektir?",
        options: ['A) Alsjeblieft', 'B) Dank je wel', 'C) Tot ziens', 'D) Goedemorgen'],
        answer: 1,
        explanation: "'Dank je wel' samimi bir şekilde teşekkür etmek için kullanılır."
      },
      {
        type: 'fill',
        q: "Cümledeki boşluğa uygun 'zijn' fiil çekimini yazınız.",
        sentence: 'Ik ___ erg blij om hier te zijn.',
        hint: 'ik öznesine göre çekimle',
        answer: 'ben',
        speech: 'Ik ben erg blij om hier te zijn.',
        explanation: "'Ik' öznesi için 'zijn' fiilinin şimdiki zaman çekimi 'ben' olur."
      },
      {
        type: 'order',
        q: 'Kelime sırasını düzelterek kendinizi tanıtan cümleyi kurunuz.',
        words: ['ben', 'Ik', 'Ahsen', 'en', 'woon', 'in', 'Utrecht.'],
        answer: 'Ik ben Ahsen en woon in Utrecht.',
        explanation: 'Düz cümle yapısında Özne + Fiil sıralaması takip edilir.'
      },
      {
        type: 'drill',
        prompt: 'Karşındaki kişiye adını sor.',
        nl: 'Hoe heet je?',
        tr: 'Adın ne?'
      }
    ]
  },
  {
    id: 2,
    level: 'A1',
    title: 'Hayat Kurtaran Cümleler',
    duration: '7 Ders · A1',
    videoId: '8GmqZ_8uha8',
    videos: [
      { title: 'Life-Saving Phrases, Video 1', videoId: '8GmqZ_8uha8' },
      { title: 'Hayat Kurtaran Cümleler, Video 2', videoId: '2-Tex5srxBk' },
      { title: 'Life-Saving Sentences Spontaneous Speech Structures with ‘Zullen’ and Friends', videoId: 'YYGKIBsetp4' },
      { title: 'Life-Saving Sentences - 4 Ways to respond spontaneously to offers', videoId: 'm-rqeOJpl7E' },
      { title: "Life-Saving Dutch Phrases #7 | The Versatile 'Laten' Verb", videoId: 'RGxiEvp5SFI' }
    ],
    vocab: [
      { nl: 'Laten', tr: 'Hadi / Bırakmak / İzin vermek', example: 'Laten we beginnen met de les.' },
      { nl: 'Zullen', tr: '-elim mi? / Gelecek zaman kipi', example: 'Zullen we koffie drinken?' },
      { nl: 'Wat jammer', tr: 'Ne yazık / Ne kötü', example: 'Kun je niet komen? Wat jammer!' },
      { nl: 'Het geeft niet', tr: 'Önemli değil / Sorun değil', example: 'Het geeft niet, het is al goed.' },
      { nl: 'Eet smakelijk', tr: 'Afiyet olsun', example: 'Het eten is klaar, eet smakelijk!' }
    ],
    grammar: [
      {
        rule: "'Laten we' ile Öneri Yapısı",
        desc: "'Laten we' yapısı arkasından yalın fiil alarak 'hadi ... yapalım' anlamında teklif oluşturur.",
        example: 'Laten we samen naar de supermarkt gaan.'
      },
      {
        rule: "'Zullen we' ile Nazik Teklif",
        desc: "'Zullen we' soru yapısı birinden bir eylemi birlikte yapmayı önermek için sıklıkla kullanılır.",
        example: 'Zullen we morgen afspreken?'
      }
    ],
    quiz: [
      {
        type: 'mcq',
        q: "Birine 'Hadi başlayalım' demek için hangi yapı kullanılır?",
        options: ['A) Wat jammer', 'B) Laten we beginnen', 'C) Het geeft niet', 'D) Tot morgen'],
        answer: 1,
        explanation: "'Laten we' teklif ve davet yapısıdır."
      },
      {
        type: 'fill',
        q: 'Boşluğa uygun teklif fiilini yazınız.',
        sentence: '___ we een kopje thee drinken?',
        hint: 'Birine çay içmeyi teklif ediyorsun.',
        answer: 'Zullen',
        speech: 'Zullen we een kopje thee drinken?',
        explanation: "'Zullen we' yapısı öneri getirmek için kullanılır."
      },
      {
        type: 'order',
        q: 'Kelimeleri doğru sıraya dizin.',
        words: ['we', 'Laten', 'koffie', 'drinken.'],
        answer: 'Laten we koffie drinken.',
        explanation: 'Laten + Özne (we) + Nesne + Esas Fiil (yalın).'
      },
      {
        type: 'drill',
        prompt: 'Birinin teklifini reddettiğinde üzüntünü ifade et.',
        nl: 'Wat jammer!',
        tr: 'Ne yazık!'
      }
    ]
  },
  {
    id: 3,
    level: 'A1',
    title: 'Hollandaca Telaffuz Show!',
    duration: '7 Ders · A1',
    videoId: 'ZjWSTsXKVHg',
    videos: [
      { title: 'Dutch pronunciation series 1 [letter V]', videoId: 'ZjWSTsXKVHg' },
      { title: "Hollandaca telaffuz serisi 2 [''ee'' hecesi]", videoId: 'H8T5dTFaXE8' },
      { title: "Hollandaca telaffuz serisi 3 [''-eer'' harf grubu]", videoId: '4moephPClRM' },
      { title: 'Hollandaca telaffuz serisi 4 [-ui hecesi]', videoId: 'ZTp8NWHMyek' },
      { title: 'Dutch pronunciation series 5 [letter -g]', videoId: 'Bk-PVGYs2ro' }
    ],
    vocab: [
      { nl: 'Veel', tr: 'Çok (sayılamayan/genel)', example: 'Ik heb veel werk te doen.' },
      { nl: 'Huis', tr: 'Ev', example: 'Mijn huis is in Rotterdam.' },
      { nl: 'Uil', tr: 'Baykuş (ui sesini öğrenmek için)', example: 'De uil zit in de boom.' },
      { nl: 'Goed', tr: 'İyi / Güzel', example: 'Dat is erg goed!' },
      { nl: 'Meneer', tr: 'Bay / Beyefendi', example: 'Goedemorgen meneer Jansen.' }
    ],
    grammar: [
      {
        rule: "'V' Harfinin Telaffuzu",
        desc: "Hollandaca'da kelime başındaki 'V' harfi yumuşak bir 'F' sesine yakın okunur.",
        example: 'Veel (feeyl şeklinde okunur).'
      },
      {
        rule: "'UI' ve 'G' Çift Sesleri",
        desc: "'ui' diftongu kendine özgü bir ses üretirken, 'g' harfi boğazdan hırıltılı bir 'kh' sesiyle okunur.",
        example: 'Goed ve Huis.'
      }
    ],
    quiz: [
      {
        type: 'mcq',
        q: "Hollandaca 'V' harfi kelime başında genellikle nasıl sesletilir?",
        options: ['A) Sert B sesi gibi', "B) Türkçe 'V' sesi gibi", "C) 'F' sesine yakın", 'D) Sessiz okunur'],
        answer: 2,
        explanation: "Kelime başı 'V' harfi sertleşerek 'F' sesine yaklaşır."
      },
      {
        type: 'fill',
        q: 'Boş bırakılan yere uygun kelimeyi yazınız.',
        sentence: 'Ik woon in een mooi ___.',
        hint: "Ev anlamına gelen ve 'ui' içeren kelime",
        answer: 'huis',
        speech: 'Ik woon in een mooi huis.',
        explanation: "'Huis' ev demektir ve 'ui' fonetiğine örnektir."
      },
      {
        type: 'order',
        q: 'Cümleyi telaffuz kurallarına uygun kelimelerle sıralayın.',
        words: ['is', 'Dit', 'een', 'goed', 'idee.'],
        answer: 'Dit is een goed idee.',
        explanation: 'İşaret zamiri (Dit) + Fiil (is) + Nesne öbeği (een goed idee).'
      },
      {
        type: 'drill',
        prompt: 'Bir beyefendiye saygıyla selam ver.',
        nl: 'Goedemorgen meneer!',
        tr: 'Günaydın beyefendi!'
      }
    ]
  },
  {
    id: 4,
    level: 'A1',
    title: 'Seslendirme ve Hızlı Tekrar',
    duration: '10 Ders · A1',
    videoId: 'g3E0kLcqBto',
    videos: [
      { title: 'Voice-over/First steps into Dutch-1', videoId: 'g3E0kLcqBto' },
      { title: 'Voice-over/First steps into Dutch-2', videoId: 'wu5g4EEC4DA' },
      { title: "Seslendirme/Hollandaca'ya ilk adimlar-3", videoId: 'UASZ0oQ9O2g' },
      { title: 'Voiceover/First steps in Dutch-4', videoId: 'DgWSL7R2joA' },
      { title: 'Voiceover/Modal Verbs 2', videoId: '0y2_SQsxmAk' }
    ],
    vocab: [
      { nl: 'Moeten', tr: 'Zorunda olmak (-meli/-malı)', example: 'Ik moet vandaag werken.' },
      { nl: 'Kunnen', tr: 'Ebilmek / Gücü yetmek', example: 'Kun jij Nederlands spreken?' },
      { nl: 'Willen', tr: 'İstemek', example: 'Ik wil een kopje koffie.' },
      { nl: 'Mogen', tr: 'İzinli olmak / -ebilmek', example: 'Mag ik hier zitten?' },
      { nl: 'Hoeven', tr: 'Gerekli olmak (genelde niet ile)', example: 'Je hoeft niet te komen.' }
    ],
    grammar: [
      {
        rule: 'Modal Fiillerin Cümle Yapısı',
        desc: 'Modal fiil (moeten, kunnen, willen vb.) ikinci sırada çekimlenir, asıl fiil ise cümlenin en sonuna yalın (infinitief) halde gider.',
        example: 'Ik wil morgen naar de markt gaan.'
      },
      {
        rule: "'Hoeven niet' Yapısı",
        desc: "'Hoeven' fiili genellikle olumsuzluk ifadesi olan 'niet/geen' ve 'te' edatı ile birleşerek 'zorunda olmamak' anlamına gelir.",
        example: 'Je hoeft de kassa niet te betalen.'
      }
    ],
    quiz: [
      {
        type: 'mcq',
        q: 'Modal fiil kullanılan bir cümlede esas fiil nerede yer alır?',
        options: ['A) Özneden hemen sonra', 'B) Cümlenin en sonunda yalın halde', 'C) Cümlenin başında', 'D) Modal fiilin hemen önünde'],
        answer: 1,
        explanation: 'Modal fiil 2. sırada çekimlenirken, eylemi bildiren ana fiil cümlenin sonuna mastar halde atılır.'
      },
      {
        type: 'fill',
        q: 'Cümledeki eksik modal fiili doldurunuz.',
        sentence: '___ ik hier parkeren?',
        hint: 'İzin isteme fiili (mogen)',
        answer: 'Mag',
        speech: 'Mag ik hier parkeren?',
        explanation: "'Mag ik...' bir şey için izin isterken kullanılan kalıptır."
      },
      {
        type: 'order',
        q: 'Kelimeleri sıralayarak modal fiil cümlesi oluşturun.',
        words: ['moet', 'vandaag', 'Ik', 'werken.'],
        answer: 'Ik moet vandaag werken.',
        explanation: 'Özne + Modal Fiil + Zaman Zarfı + Esas Fiil (son).'
      },
      {
        type: 'drill',
        prompt: 'Hollandaca konuşabildiğini söyle.',
        nl: 'Ik kan Nederlands spreken.',
        tr: 'Hollandaca konuşabiliyorum.'
      }
    ]
  },
  {
    id: 5,
    level: 'A2',
    title: '"Dat" ve Arkadaşları',
    duration: '8 Ders · A2',
    videoId: 'PIoRyE79yyw',
    videos: [
      { title: "''Dat'' ve arkadaşları Video 1", videoId: 'PIoRyE79yyw' },
      { title: "''Dat'' and his friends Video 2", videoId: 'BmseOJIDaJI' },
      { title: "''Dat'' ve arkadaşları Video 3 [of]", videoId: 'hdCAXbPYbuI' },
      { title: '"Dat" and its friends Video 4 [Omdat]', videoId: '5gyCXYOkzTM' },
      { title: '"Dat" and friends Video 9 [ALS]', videoId: 'nudphRdG-VY' }
    ],
    vocab: [
      { nl: 'Dat', tr: 'Ki / Şu (Yan cümle bağlacı)', example: 'Ik denk dat het gaat regenen.' },
      { nl: 'Omdat', tr: 'Çünkü / -dığı için', example: 'Ik blijf thuis omdat ik ziek ben.' },
      { nl: 'Als', tr: 'Eğer / -dığı zaman', example: 'Als het regent, blijf ik binnen.' },
      { nl: 'Of', tr: 'Acaba / Veya / Olup olmadığını', example: 'Ik weet niet of hij komt.' },
      { nl: 'Wanneer', tr: 'Ne zaman / -dığı zaman', example: 'Wanneer kom je op bezoek?' }
    ],
    grammar: [
      {
        rule: 'Yan Cümle Fiil Kuralı (Bijzin)',
        desc: "'dat', 'omdat', 'als', 'of' gibi bağlaçlarla başlayan yan cümlelerde çekimli fiil cümlenin en sonuna gider.",
        example: 'Ik weet dat jij Nederlands leert.'
      },
      {
        rule: "'Als' ile Şart Cümleleri ve Devriklik",
        desc: "'Als' cümlesi ana cümlenin önüne gelirse, ana cümle fiille başlar (Inversie).",
        example: 'Als ik tijd heb, help ik je.'
      }
    ],
    quiz: [
      {
        type: 'mcq',
        q: "'Omdat' bağlacından sonra gelen cümlede fiil nereye gider?",
        options: ['A) Özneden hemen sonra', 'B) Cümlenin en sonuna', 'C) Bağlaçtan hemen sonra', 'D) Başa geçer'],
        answer: 1,
        explanation: "'Omdat' bir yan cümle bağlacıdır ve fiili sona iter."
      },
      {
        type: 'fill',
        q: 'Boşluğu uygun yan cümle bağlacıyla doldurun.',
        sentence: 'Ik denk ___ het een goed idee is.',
        hint: "'-ki' anlamına gelen yan cümle bağlacı",
        answer: 'dat',
        speech: 'Ik denk dat het een goed idee is.',
        explanation: "'Ik denk dat...' düşünülen şeyi ifade eden kalıptır."
      },
      {
        type: 'order',
        q: 'Kelime sırasını yan cümle kuralına göre düzenleyin.',
        words: ['omdat', 'blijf', 'thuis', 'ziek', 'ik', 'ben.', 'Ik'],
        answer: 'Ik blijf thuis omdat ik ziek ben.',
        explanation: "Ana cümle düz sıralanır, yan cümlede 'ben' en sona gider."
      },
      {
        type: 'drill',
        prompt: 'Geleceğinden emin olmadığını belirt.',
        nl: 'Ik weet niet of hij komt.',
        tr: 'Gelip gelmeyeceğini bilmiyorum.'
      }
    ]
  },
  {
    id: 6,
    level: 'A2',
    title: 'Düz mü Devrik mi? Zarflarla Hollandaca',
    duration: '4 Ders · A2',
    videoId: 'DnRg7FqULmg',
    videos: [
      { title: 'Düz mü Devrik mi? Zarflar Yerini Sevmez! Video 1', videoId: 'DnRg7FqULmg' },
      { title: "Straight or Inverted? Adverbs Don't Like Their Places! Video 2", videoId: 'OyBUaCHwdFs' },
      { title: 'Dutch Super Adverbs – Everywhere in Sentences! | Video 3', videoId: 'ndm4Y-60ls0' },
      { title: 'Dutch Super Adverbs – Everywhere in Sentences! | Video 4', videoId: 'HfiXGFmhalc' }
    ],
    vocab: [
      { nl: 'Vandaag', tr: 'Bugün', example: 'Vandaag ga ik naar het werk.' },
      { nl: 'Morgen', tr: 'Yarın', example: 'Morgen heb ik een afspraak.' },
      { nl: 'Soms', tr: 'Bazen', example: 'Soms drink ik koffie in de stad.' },
      { nl: 'Daarna', tr: 'Ondan sonra / Daha sonra', example: 'We eten eerst, daarna gaan we wandelen.' },
      { nl: 'Helaas', tr: 'Maalesef', example: 'Helaas kan ik niet komen.' }
    ],
    grammar: [
      {
        rule: 'Inversie (Devrik Cümle Yapısı)',
        desc: 'Cümleye özne dışında bir öğe (zaman zarfı, yer zarfı vb.) ile başlandığında fiil 2. sıradaki yerini korur, özne fiilin arkasına geçer (Zarf + Fiil + Özne).',
        example: 'Vandaag werk ik thuis en morgen ga ik naar kantoor.'
      },
      {
        rule: 'Zaman – Yer – Şekil Sıralaması',
        desc: 'Cümle içindeki zarflar genellikle önce zaman, sonra yer, en sonda ise nasıl/şekil zarfı gelecek şekilde dizilir.',
        example: 'Ik ga vandaag met de trein naar Brussel.'
      }
    ],
    quiz: [
      {
        type: 'mcq',
        q: "Cümle 'Vandaag' (Bugün) ile başlıyorsa fiilden sonra hangi öğe gelir?",
        options: ['A) Nesne', 'B) Özne (ik, jij, wij vb.)', 'C) Bağlaç', 'D) Mastar fiil'],
        answer: 1,
        explanation: 'Cümle zarfla başladığında devrik yapı (Inversie) oluşur ve özne çekimli fiilin arkasına geçer.'
      },
      {
        type: 'fill',
        q: 'Devrik cümleyi doğru çekimli fiille tamamla.',
        sentence: 'Morgen ___ ik naar Gent.',
        hint: "gaan fiilinin 'ik' öznesine göre şimdiki/gelecek zaman çekimi",
        answer: 'ga',
        speech: 'Morgen ga ik naar Gent.',
        explanation: "'Morgen' birinci sırada olduğu için ikinci sırada 'ga' fiili, üçüncü sırada 'ik' yer alır."
      },
      {
        type: 'order',
        q: 'Zaman zarfıyla başlayan devrik cümleyi kur.',
        words: ['ik', 'Vandaag', 'vroeg', 'op.', 'sta'],
        answer: 'Vandaag sta ik vroeg op.',
        explanation: 'Vandaag (1) + sta (2) + ik (3) + vroeg op.'
      },
      {
        type: 'drill',
        prompt: 'Maalesef gelemeyeceğini söyle.',
        nl: 'Helaas kan ik niet komen.',
        tr: 'Maalesef gelemem.'
      }
    ]
  },
  {
    id: 7,
    level: 'A2',
    title: 'Dönüşlü Fiiller',
    duration: '11 Ders · A2',
    videoId: '-ypWugOLByA',
    videos: [
      { title: 'Reflexive Verbs [with modal verbs] Dutch Workshop Part 8', videoId: '-ypWugOLByA' },
      { title: 'Reflexive Verbs [afvragen] Dutch Workshop Part 8', videoId: 'EpkQnmOLSbI' },
      { title: 'Reflexive Verbs [voelen] Dutch Workshop Part 8', videoId: 'FL0iWhD5Leg' },
      { title: 'Reflexive Verbs + Perfectum Video 6', videoId: 'Z_IjLlpvyFM' },
      { title: 'Reflexive Verbs V1 – Dutch Workshop Part 8', videoId: 'y5ZPMCIEEMA' }
    ],
    vocab: [
      { nl: 'Zich afvragen', tr: 'Merak etmek / Kendi kendine sormak', example: 'Ik vraag me af of het vandaag droog blijft.' },
      { nl: 'Zich voelen', tr: 'Hissetmek', example: 'Ik voel me vandaag veel beter.' },
      { nl: 'Zich herinneren', tr: 'Hatırlamak', example: 'Ik herinner me zijn naam niet meer.' },
      { nl: 'Zich vergissen', tr: 'Yanılmak / Yanlış hesaplamak', example: 'Sorry, ik vergis me in de tijd.' },
      { nl: 'Zich zorgen maken', tr: 'Endişelenmek / Kaygılanmak', example: 'Je hoeft je geen zorgen te maken.' }
    ],
    grammar: [
      {
        rule: 'Dönüşlük Zamirleri (Me, Je, Zich, Ons)',
        desc: 'Dönüşlü fiillerde zamir özneye göre değişir: ik -> me, jij/je -> je, hij/zij/u -> zich, wij/we -> ons, jullie -> je, zij -> zich.',
        example: 'Wij vragen ons af wanneer de trein vertrekt.'
      },
      {
        rule: 'Dönüşlü Fiillerde Soru ve Devrik Yapı',
        desc: 'Özne fiilin arkasına geçtiğinde dönüşlük zamiri genellikle hemen özneyi takip eder.',
        example: 'Voel jij je al beter?'
      }
    ],
    quiz: [
      {
        type: 'mcq',
        q: "'Ik vraag ___ af...' cümlesindeki boşluğa hangi dönüşlük zamiri gelir?",
        options: ['A) me', 'B) zich', 'C) ons', 'D) je'],
        answer: 0,
        explanation: "'Ik' öznesine karşılık gelen dönüşlük zamiri 'me' şeklindedir."
      },
      {
        type: 'fill',
        q: 'Cümleyi uygun dönüşlük zamiriyle tamamla.',
        sentence: 'Wij vragen ___ af of we op tijd zijn.',
        hint: "'wij' öznesinin dönüşlük zamiri",
        answer: 'ons',
        speech: 'Wij vragen ons af of we op tijd zijn.',
        explanation: "'Wij' öznesi için dönüşlük zamiri 'ons' olur."
      },
      {
        type: 'order',
        q: 'Kelimeleri doğru sıraya dizerek cümleyi kur.',
        words: ['me', 'Ik', 'beter.', 'voel'],
        answer: 'Ik voel me beter.',
        explanation: 'Özne (Ik) + Fiil (voel) + Dönüşlük zamiri (me) + Zarf (beter).'
      },
      {
        type: 'drill',
        prompt: 'Endişelenmene gerek olmadığını söyle.',
        nl: 'Je hoeft je geen zorgen te maken.',
        tr: 'Endişelenmene gerek yok.'
      }
    ]
  },
  {
    id: 8,
    level: 'B1',
    title: 'Sabit Prepozisyonlu Yapılar',
    duration: '9 Ders · B1',
    videoId: 'ADDsAXV28KM',
    videos: [
      { title: 'The Game-Changing Structure in Dutch: Fixed Prepositions | Lesson 1', videoId: 'ADDsAXV28KM' },
      { title: 'A Game-Changing Structure in Dutch: Fixed Prepositions | Lesson 2', videoId: 'wYT6kVqxNL4' },
      { title: 'Dutch Fixed Prepositions | Listen, Speak, Learn! Lessons 1&2', videoId: 'USujdm6FC88' },
      { title: 'Dutch Fixed Prepositions | Lesson 3', videoId: 'eoRloYxZ_6M' },
      { title: 'Fixed Prepositional Structures in Dutch | Lesson 7: WAAR!', videoId: 'TYM5jrn02w8' }
    ],
    vocab: [
      { nl: 'zin hebben in', tr: 'bir şeyi canı çekmek / istemek', example: 'Ik heb zin in een kopje koffie.' },
      { nl: 'recht hebben op', tr: 'bir şeye hakkı olmak', example: 'Iedereen heeft recht op vakantie.' },
      { nl: 'bang zijn voor', tr: 'bir şeyden korkmak', example: 'Zij is bang voor honden.' },
      { nl: 'houden van', tr: 'sevmek / hoşlanmak', example: 'Ik hou van reizen en talen leren.' },
      { nl: 'rekenen op', tr: 'birine/bir şeye güvenmek', example: 'Je kunt altijd op mij rekenen.' }
    ],
    grammar: [
      {
        rule: 'Sabit Edatlı Fiiller (Vaste Voorzetsels)',
        desc: "Hollandaca'da birçok fiil belirli bir edatla birlikte kullanılır (örn. wachten op, kijken naar) ve nesnelerini bu edatla alırlar.",
        example: 'Ik wacht op de bus.'
      },
      {
        rule: 'Er + Edat Birleşimi',
        desc: "Bir nesne cansız ise edatla birleşirken 'er + edat' (erin, ervan, erop) yapısına dönüşür.",
        example: 'Ik heb er zin in.'
      }
    ],
    quiz: [
      {
        type: 'mcq',
        q: "'Wachten' (beklemek) fiili hangi sabit edatla kullanılır?",
        options: ['A) op', 'B) in', 'C) van', 'D) met'],
        answer: 0,
        explanation: "'Wachten op' kalıbı birini veya bir şeyi beklemek anlamına gelir."
      },
      {
        type: 'fill',
        q: 'Cümledeki boşluğa uygun sabit edatı yazınız.',
        sentence: 'Ik hou ___ Nederlandse muziek.',
        hint: 'sevmek fiili (houden) için edat',
        answer: 'van',
        speech: 'Ik hou van Nederlandse muziek.',
        explanation: "'Houden van' yapısı sevmek anlamına gelir."
      },
      {
        type: 'order',
        q: 'Kelimeleri doğru sıraya dizerek er + edat cümlesi kurun.',
        words: ['zin', 'Ik', 'heb', 'in.', 'er'],
        answer: 'Ik heb er zin in.',
        explanation: 'Er yapısı nesnenin yerini alır ve edat cümlenin sonuna doğru kayar.'
      },
      {
        type: 'drill',
        prompt: "Karşındakine 'Bana güvenebilirsin' de.",
        nl: 'Je kunt op mij rekenen.',
        tr: 'Bana güvenebilirsin.'
      }
    ]
  },
  {
    id: 9,
    level: 'B1',
    title: 'Pasif Yapı',
    duration: '6 Ders · B1',
    videoId: 'OSOlKH_hxsY',
    videos: [
      { title: 'Goed bezig 67 - Passive Voice 1/4', videoId: 'OSOlKH_hxsY' },
      { title: 'Goed bezig 68 - Lijdende vorm 2/4', videoId: 'UsO-2uIyIhU' },
      { title: 'Goed bezig 69 - Lijdende vorm 3/4', videoId: 'xi41ckCC0pQ' },
      { title: 'Goed bezig 70 - Lijdende vorm 4/4', videoId: 'SRn1Z_4344U' },
      { title: 'How to use modal verbs with passive sentences?', videoId: 't3mnkUgTbEE' }
    ],
    vocab: [
      { nl: 'worden', tr: 'olmak / (pasif yapıda kullanılır)', example: 'Het huis wordt geverfd.' },
      { nl: 'door', tr: 'tarafından (eylemi yapan kişi)', example: 'De brief wordt door de bakker geschreven.' },
      { nl: 'de uitnodiging', tr: 'davetiye', example: 'De uitnodiging wordt morgen gestuurd.' },
      { nl: 'het rapport', tr: 'rapor', example: 'Het rapport is gisteren geschreven.' },
      { nl: 'herstellen', tr: 'onarmak / tamir etmek', example: 'De weg wordt volgende week hersteld.' }
    ],
    grammar: [
      {
        rule: 'Şimdiki Zaman Pasif Yapı',
        desc: "Pasif yapı 'worden + voltooid deelwoord (ortaç)' formülü ile kurulur.",
        example: 'De auto wordt gewassen.'
      },
      {
        rule: 'Geçmiş Zaman ve Modal Fiillerle Pasif',
        desc: "Geçmiş zamanda 'zijn + voltooid deelwoord' kullanılır. Modal fiillerle ise 'modal + worden + voltooid deelwoord' yapısı oluşturulur.",
        example: 'Het probleem moet opgelost worden.'
      }
    ],
    quiz: [
      {
        type: 'mcq',
        q: 'Hollandaca şimdiki zamanda edilgen (pasif) cümle hangi yardımcı fiille kurulur?',
        options: ['A) hebben', 'B) worden', 'C) zijn', 'D) zullen'],
        answer: 1,
        explanation: "Pasif yapının geniş ve şimdiki zaman yardımcı fiili 'worden'dir."
      },
      {
        type: 'fill',
        q: 'Boşluğa uygun pasif yardımcı fiilini yazınız.',
        sentence: 'De bomen ___ in het voorjaar geplant.',
        hint: 'Çoğul özne için worden çekimi',
        answer: 'worden',
        speech: 'De bomen worden in het voorjaar geplant.',
        explanation: "Çoğul özne (de bomen) ile 'worden' fiili çekimlenir."
      },
      {
        type: 'order',
        q: 'Pasif cümleyi doğru sırayla oluşturun.',
        words: ['wordt', 'geschreven.', 'De', 'brief', 'door', 'hem'],
        answer: 'De brief wordt door hem geschreven.',
        explanation: 'Özne + wordt + Eylemi Yapan (door ...) + Ortacı (son).'
      },
      {
        type: 'drill',
        prompt: 'Raporun bugün yazılması gerektiğini söyle.',
        nl: 'Het rapport moet vandaag geschreven worden.',
        tr: 'Raporun bugün yazılması gerekiyor.'
      }
    ]
  },
  {
    id: 10,
    level: 'B1',
    title: 'Ofis Hollandacası: Hayatta Kalma Rehberi',
    duration: '5 Ders · B1',
    videoId: 'YsEroPslDbg',
    videos: [
      { title: 'Office Dutch: Survival Guide video 1', videoId: 'YsEroPslDbg' },
      { title: 'Office Dutch: Survival Guide video 2', videoId: '7o9UhzdnTO4' },
      { title: 'Office Dutch: Survival Guide V3', videoId: '7W80GkBzwfU' },
      { title: 'Goed bezig 105 - İşyerlerinde sıkça kullanılan ifadeler (1)', videoId: 'Z1lInzIKphI' },
      { title: 'Goed bezig 106 - İşyerlerinde sıkça kullanılan gündelik ifadeler (2)', videoId: 'iqfi9WPgop0' }
    ],
    vocab: [
      { nl: 'de vergadering', tr: 'toplantı', example: 'De vergadering begint om 10:00 uur.' },
      { nl: 'het overleg', tr: 'görüşme / danışma', example: 'We hebben kort overleg met het team.' },
      { nl: 'de bijlage', tr: 'e-posta eki / attachment', example: 'Zie de bijlage voor meer informatie.' },
      { nl: 'afstemmen', tr: 'koordine etmek / netleştirmek', example: 'Laten we dit morgen samen afstemmen.' },
      { nl: 'terugkoppelen', tr: 'geri bildirimde bulunmak', example: 'Ik koppel dit zo snel mogelijk naar je terug.' }
    ],
    grammar: [
      {
        rule: 'İş Yerinde Nazik Ricalar (Zou/Zouden)',
        desc: "Ofis ortamında istekleri daha nazik iletmek için 'zouden' veya 'kunnen' koşul kipi kullanılır.",
        example: 'Zou je mij dat bestand kunnen sturen?'
      },
      {
        rule: 'Ayrılabilir Fiillerin Ofis İletişiminde Kullanımı',
        desc: 'Terugkoppelen, afstemmen gibi ayrılabilir fiiller düz cümlede ikiye bölünür.',
        example: 'Ik stem het project met de klant af.'
      }
    ],
    quiz: [
      {
        type: 'mcq',
        q: "Hollandaca e-postalarda 'Ektekine bakınız' demek için hangi kelime kullanılır?",
        options: ['A) De bijlage', 'B) Het overleg', 'C) De afspraak', 'D) Het advies'],
        answer: 0,
        explanation: "'De bijlage' e-posta eki anlamına gelir."
      },
      {
        type: 'fill',
        q: 'Cümledeki boşluğa uygun nazik istek fiilini yazınız.',
        sentence: '___ je mij even kunnen helpen?',
        hint: 'Nazik rica kipi (zou/zouden)',
        answer: 'Zou',
        speech: 'Zou je mij even kunnen helpen?',
        explanation: "'Zou je...' kalıbı 'Edebilir misiniz?' şeklinde nazik bir rica oluşturur."
      },
      {
        type: 'order',
        q: 'Ofis cümlesindeki kelimeleri doğru sıralayın.',
        words: ['koppel', 'morgen', 'Ik', 'terug.', 'dit'],
        answer: 'Ik koppel dit morgen terug.',
        explanation: 'Ayrılabilir fiil (terugkoppelen): koppel 2. sırada, terug ise cümlenin sonunda yer alır.'
      },
      {
        type: 'drill',
        prompt: "İş arkadaşına 'Bunu birlikte netleştirelim' de.",
        nl: 'Laten we dit samen afstemmen.',
        tr: 'Bunu birlikte netleştirelim.'
      }
    ]
  },
  {
    id: 11,
    level: 'B1',
    title: 'Ne Okuyoruz Bugün?',
    duration: '5 Ders · B1',
    videoId: 'kCKIGou1LK4',
    videos: [
      { title: 'Seçim Sonuçları Sabahı Herkesi Şaşırttı!', videoId: 'kCKIGou1LK4' },
      { title: 'Will the parliament pass a shorter session arrangement...', videoId: 'IAFMy0y5nt8' },
      { title: 'Top News of the Last Two Days (From the Dutch Press)', videoId: 'fb9-5JAOzIY' },
      { title: 'What professions have a high chance of finding a job?', videoId: 'O2BSk6Q_Ebs' },
      { title: 'Hollanda Gazetelerinde Bugün Neler Var?', videoId: '59VyssQoBQs' }
    ],
    vocab: [
      { nl: 'de krant', tr: 'gazete', example: 'Ik lees elke ochtend de krant.' },
      { nl: 'het nieuws', tr: 'haberler', example: 'Heb je het nieuws van vandaag gezien?' },
      { nl: 'de verkiezingen', tr: 'seçimler', example: 'De verkiezingen vinden volgende maand plaats.' },
      { nl: 'het artikel', tr: 'makale / gazete haberi', example: 'Dit artikel gaat over de economie.' },
      { nl: 'de samenleving', tr: 'toplum', example: 'Taal is erg belangrijk in de samenleving.' }
    ],
    grammar: [
      {
        rule: 'Zıtlık Bildiren Bağlaçlar (Hoewel / Desondanks)',
        desc: "'Hoewel' (-e rağmen) yan cümle kurarak fiili sona atarken, 'desondanks' (buna rağmen) devrik yapı oluşturur.",
        example: 'Hoewel het regent, gaat hij naar buiten.'
      },
      {
        rule: 'Haber Dili ve Zaman Bağlaçları (Terwijl / Zodra)',
        desc: "Haber metinlerinde olayların zaman akışını bağlamak için 'terwijl' (-erken) ve 'zodra' (-er etmez) kullanılır.",
        example: 'Zodra de uitslag bekend is, melden we dat.'
      }
    ],
    quiz: [
      {
        type: 'mcq',
        q: "'-e rağmen' anlamına gelen ve fiili cümlenin sonuna atan bağlaç hangisidir?",
        options: ['A) Hoewel', 'B) Omdat', 'C) Maar', 'D) Want'],
        answer: 0,
        explanation: "'Hoewel' zıtlık bildiren bir yan cümle bağlacıdır."
      },
      {
        type: 'fill',
        q: 'Cümledeki boşluğa uygun zaman bağlacını yazınız.',
        sentence: 'Ik lees de krant ___ ik ontbijt.',
        hint: 'Eş zamanlılık bildiren (-erken) bağlaç',
        answer: 'terwijl',
        speech: 'Ik lees de krant terwijl ik ontbijt.',
        explanation: "'Terwijl' bir eylem yapılırken diğerinin gerçekleştiğini belirtir."
      },
      {
        type: 'order',
        q: 'Kelimeleri sıralayarak gazete haberi cümlesi oluşturun.',
        words: ['lees', 'het', 'Elke', 'ik', 'nieuws.', 'ochtend'],
        answer: 'Elke ochtend lees ik het nieuws.',
        explanation: 'Zaman zarfı ile başlandığı için devrik yapı (Inversie) uygulanır: Zarf + Fiil + Özne.'
      },
      {
        type: 'drill',
        prompt: 'Seçim sonuçlarını okuduğunu belirt.',
        nl: 'Ik heb de uitslag van de verkiezingen gelezen.',
        tr: 'Seçim sonuçlarını okudum.'
      }
    ]
  },
  {
    id: 12,
    level: 'B1',
    title: 'Şarkılarla Hollandaca Öğren',
    duration: '5 Ders · B1',
    videoId: '1djxucsjK_k',
    videos: [
      { title: "Good Job | Sesini Aç (There's No One Like You)", videoId: '1djxucsjK_k' },
      { title: 'Until You Believe It Yourself | A Song for Everyone', videoId: 'Wi1KSyMWhug' },
      { title: "Teacher Esra's Dream | Sing along!", videoId: 'DfyHMptA6K0' },
      { title: 'ER & friends get musical!', videoId: 'TUFo0ec1MXo' },
      { title: 'That and friends | Lessons 1 & 2 – Review with a song', videoId: 'kwlqRezhy6M' }
    ],
    vocab: [
      { nl: 'het lied', tr: 'şarkı', example: 'Dit is mijn favoriete lied.' },
      { nl: 'de tekst', tr: 'şarkı sözü / metin', example: 'Ik zing de tekst mee.' },
      { nl: 'geloven', tr: 'inanmak', example: 'Je moet in jezelf geloven.' },
      { nl: 'de droom', tr: 'hayal / rüya', example: 'Mijn droom is om vloeiend Nederlands te spreken.' },
      { nl: 'dankbaar', tr: 'minnettar / müteşekkir', example: 'Ik ben dankbaar voor alles.' }
    ],
    grammar: [
      {
        rule: 'Duygu Fiilleri ve Edatları',
        desc: 'İnanç ve hayal bildiren fiiller sabit edatlarla birleşir (geloven in, dromen van/over).',
        example: 'Ik droom over een mooie toekomst.'
      },
      {
        rule: 'Şarkı Sözlerinde Fiil Pozisyonu ve Vurgu',
        desc: 'Şarkılarda ritim ve kafiye sağlamak için devrik yapılar ve deyimsel kısaltmalar sıklıkla kullanılır.',
        example: 'Zolang je gelooft, komt het goed.'
      }
    ],
    quiz: [
      {
        type: 'mcq',
        q: "'Geloven' (inanmak) fiili hangi edatla kullanılır?",
        options: ['A) in', 'B) op', 'C) met', 'D) voor'],
        answer: 0,
        explanation: "'Geloven in' bir şeye veya birine inanmak anlamındadır."
      },
      {
        type: 'fill',
        q: 'Cümledeki boşluğa uygun sözcüğü yazınız.',
        sentence: 'Ik ben erg ___ voor jouw hulp.',
        hint: 'Minnettar anlamına gelen sıfat',
        answer: 'dankbaar',
        speech: 'Ik ben erg dankbaar voor jouw hulp.',
        explanation: "'Dankbaar zijn voor' bir şey için minnettar olmak demektir."
      },
      {
        type: 'order',
        q: 'Kelimeleri sıralayarak ilham verici cümleyi kurun.',
        words: ['moet', 'in', 'Je', 'geloven.', 'jezelf'],
        answer: 'Je moet in jezelf geloven.',
        explanation: 'Özne + Modal Fiil + Edatlı Nesne + Esas Fiil.'
      },
      {
        type: 'drill',
        prompt: 'Kendine inandığını söyle.',
        nl: 'Ik geloof in mezelf.',
        tr: 'Kendime inanıyorum.'
      }
    ]
  },
  {
    id: 13,
    level: 'B1+',
    title: 'Dil, Kariyer, Hayat: Tecrübeyle Sabit',
    duration: '5 Ders · B1+',
    videoId: 'bQliXn6ctPU',
    videos: [
      { title: 'Goed Bezig | Biz Bize – Bölüm 2 [Eğitim rotaları, destekler ve UAF]', videoId: 'bQliXn6ctPU' },
      { title: 'Goed Bezig | Biz Bize – Bölüm 1 [Kendimi tanitayim]', videoId: '66EJxCtlVCQ' },
      { title: 'Goed bezig 107 - Adim adim CV yapiyoruz', videoId: '_VnHtKUrIPQ' },
      { title: 'How to stand out in job interviews in the Netherlands', videoId: 'EKo-7FACiRQ' },
      { title: 'Why Did I Create This Channel? | Mini Series #1', videoId: 'SJvhCQ_2ik0' }
    ],
    vocab: [
      { nl: 'de ervaring', tr: 'tecrübe / deneyim', example: 'Ik heb veel ervaring in deze sector.' },
      { nl: 'de sollicitatie', tr: 'iş başvurusu', example: 'Mijn sollicitatie is goed gegaan.' },
      { nl: 'het cv', tr: 'özgeçmiş', example: 'Ik moet mijn cv bijwerken.' },
      { nl: 'het netwerk', tr: 'çevre / iletişim ağı', example: 'Een goed netwerk helpt bij het vinden van werk.' },
      { nl: 'de ondersteuning', tr: 'destek / yardım', example: 'Stichting UAF biedt ondersteuning aan studenten.' }
    ],
    grammar: [
      {
        rule: 'Mülakat Dili ve Zaman Dengesi',
        desc: 'Geçmiş iş deneyimlerini anlatırken tamamlanmış eylemler için Perfectum, süreç ve durumlar için Imperfectum tercih edilir.',
        example: 'Ik heb drie jaar als ingenieur gewerkt.'
      },
      {
        rule: "Amaç İfade Eden 'Om ... te' Yapısı",
        desc: "İş başvurusu gerekçesini veya amacını açıklarken 'om + nesne + te + fiil' yapısı kullanılır.",
        example: 'Ik ben hier om mijn ervaring te delen.'
      }
    ],
    quiz: [
      {
        type: 'mcq',
        q: "Hollandaca 'İş başvurusu' kelimesinin karşılığı nedir?",
        options: ['A) De sollicitatie', 'B) De ervaring', 'C) Het netwerk', 'D) De studie'],
        answer: 0,
        explanation: "'De sollicitatie' iş başvurusu anlamına gelmektedir."
      },
      {
        type: 'fill',
        q: "Amaç bildiren 'om ... te' yapısını tamamlayınız.",
        sentence: 'Ik ben hier om een nieuwe baan ___ vinden.',
        hint: 'Mastar fiilden önce gelen edat',
        answer: 'te',
        speech: 'Ik ben hier om een nieuwe baan te vinden.',
        explanation: "'Om ... te' yapısında fiilden hemen önce 'te' gelir."
      },
      {
        type: 'order',
        q: 'Kelimeleri sıralayarak tecrübe ifadesi oluşturun.',
        words: ['ervaring', 'Ik', 'in', 'IT.', 'heb', 'veel'],
        answer: 'Ik heb veel ervaring in IT.',
        explanation: 'Düz cümle sıralaması: Özne + Yardımcı Fiil + Miktar + Nesne + Alan.'
      },
      {
        type: 'drill',
        prompt: 'Özgeçmişini güncellediğini ifade et.',
        nl: 'Ik heb mijn cv bijgewerkt.',
        tr: 'Özgeçmişimi güncelledim.'
      }
    ]
  },
  {
    id: 14,
    level: 'B1+',
    title: 'Başarı ve Motivasyon Hikâyeleri',
    duration: '6 Ders · B1+',
    videoId: '8bJrrMxKbOk',
    videos: [
      { title: 'Emre: from learning Dutch to legislative lawyer in 4.5 years', videoId: '8bJrrMxKbOk' },
      { title: 'What have lawyer Derya achieved with her B1 Dutch language skills?', videoId: 'k5A5EB4Ybms' },
      { title: "Lawyer Derya's Story Will Boost Your Motivation", videoId: 'm5Fs2esT98o' },
      { title: "From three generations of tradesmen to a new life: Buğra's journey", videoId: '4pNsJgKA0z0' },
      { title: 'The Success Story of Feyza, Who Started From Scratch', videoId: '5PO3M1mdV_k' },
      { title: 'Orhan’s Success Story in the Netherlands', videoId: 'UbMc4Hdp3Zg' }
    ],
    vocab: [
      { nl: 'het succes', tr: 'başarı', example: 'Gefeliciteerd met je succes!' },
      { nl: 'de motivatie', tr: 'motivasyon', example: 'Haar verhaal geeft mij veel motivatie.' },
      { nl: 'het doel', tr: 'hedef', example: 'Mijn doel is om mijn B2-examen te halen.' },
      { nl: 'de doorzetter', tr: 'azimli / pes etmeyen kişi', example: 'Hij geeft nooit op, hij is een echte doorzetter.' },
      { nl: 'bereiken', tr: 'ulaşmak / başarmak', example: 'Met hard werken kun je je doelen bereiken.' }
    ],
    grammar: [
      {
        rule: 'Zaman İçinde Başarı Bildiren İfadeler (Binnen / Uiteindelijk)',
        desc: "Süreç belirtirken 'binnen ... jaar' (içinde) ve sonuç ifade ederken 'uiteindelijk' (sonunda) zarfları tercih edilir.",
        example: 'Hij is binnen vier jaar jurist geworden.'
      },
      {
        rule: 'Dolaylı Anlatım ve Başarı Aktarımı',
        desc: 'Başkalarının başarı hikayelerini aktarırken dolaylı anlatım kalıpları kullanılır.',
        example: 'Haar succes bewijst dat alles mogelijk is.'
      }
    ],
    quiz: [
      {
        type: 'mcq',
        q: "Hollandaca 'Pes etmeyen, azimli kişi' anlamına gelen kelime hangisidir?",
        options: ['A) De doorzetter', 'B) Het doel', 'C) Het succes', 'D) De ervaring'],
        answer: 0,
        explanation: "'De doorzetter' hedefine ulaşmak için vazgeçmeden çalışan kişiyi ifade eder."
      },
      {
        type: 'fill',
        q: 'Cümledeki boşluğu uygun zarfla doldurunuz.',
        sentence: 'Hij heeft ___ zijn droombaan gevonden.',
        hint: 'Sonunda / nihayetinde anlamına gelen zarf',
        answer: 'uiteindelijk',
        speech: 'Hij heeft uiteindelijk zijn droombaan gevonden.',
        explanation: "'Uiteindelijk' bir sürecin sonundaki başarıyı ifade eder."
      },
      {
        type: 'order',
        q: 'Kelimeleri sıralayarak motivasyon cümlesi kurun.',
        words: ['kunt', 'je', 'bereiken.', 'Je', 'doel'],
        answer: 'Je kunt je doel bereiken.',
        explanation: 'Özne + Modal Fiil + Nesne + Esas Fiil.'
      },
      {
        type: 'drill',
        prompt: 'Asla pes etmeyeceğini söyle.',
        nl: 'Ik geef nooit op.',
        tr: 'Asla pes etmem.'
      }
    ]
  }
];

export const CHAPTERS: Chapter[] = RAW_CHAPTERS.map((chapter) => ({
  ...chapter,
  videos: chapter.videos.map((video) => {
    const practice = ALL_VIDEO_PRACTICE[video.videoId];
    return practice
      ? {
          ...video,
          summary: practice.summary,
          sentences: practice.sentences,
          exercises: practice.exercises
        }
      : video;
  })
}));

export const PRONUNCIATION_SOUNDS: PronunciationSound[] = [
  {
    id: 'ui',
    grapheme: 'ui',
    ipa: '[œy]',
    trTip: "Türkçede tam karşılığı olmayan ikili bir sestir. Ağzı 'ö' söyleyecek gibi yuvarlayıp 'öy-ay' arasında, hafifçe 'ü'ye kayan tek bir nefesle çıkarılır.",
    nlNote: 'Hollanda aksanında daha açık ve dudaklar hafifçe ileri doğru yuvarlanarak söylenir.',
    beNote: 'Flaman bölgesinde biraz daha kısa ve yumuşak duyulabilir.',
    examples: [
      { word: 'huis', meaning: 'ev', sentence: 'Mijn huis is in Rotterdam.' },
      { word: 'uil', meaning: 'baykuş', sentence: 'De uil zit in de boom.' },
      { word: 'buiten', meaning: 'dışarıda', sentence: 'Het regent buiten.' }
    ]
  },
  {
    id: 'g-ch',
    grapheme: 'g / ch',
    ipa: '[ɣ] / [x]',
    trTip: "Boğazın arka kısmından çıkan sürtünmeli bir sestir; Türkçedeki 'h' ile 'ğ' arasında, boğazı hafifçe titreterek (hırıltılı) çıkarılır.",
    nlNote: 'Kuzey Hollanda’da (Randstad) belirgin ve sert boğaz sesiyle okunur (zachte/harde g farkı).',
    beNote: "Belçika/Flaman aksanında 'zachte g' (yumuşak g) kullanılır; boğaz sürtünmesi çok daha hafiftir.",
    examples: [
      { word: 'goed', meaning: 'iyi', sentence: 'Goedemorgen, alles goed?' },
      { word: 'gezellig', meaning: 'samimi / keyifli', sentence: 'Het is hier heel gezellig.' },
      { word: 'ochtend', meaning: 'sabah', sentence: 'Ik drink koffie in de ochtend.' }
    ]
  },
  {
    id: 'v-f',
    grapheme: 'v (başta)',
    ipa: '[v] ~ [f]',
    trTip: "Kelime başındaki 'v' harfi İngilizce veya Türkçedeki gibi diş-dudak titreşimli değil, 'f' sesine çok yakın yumuşak bir nefesle okunur.",
    nlNote: "Hollanda’da 'veel' neredeyse 'feel' gibi duyulur.",
    beNote: "Flaman aksanında 'v' biraz daha yumuşak ve ötümlü çıkabilir.",
    examples: [
      { word: 'veel', meaning: 'çok', sentence: 'Ik heb veel werk vandaag.' },
      { word: 'vandaag', meaning: 'bugün', sentence: 'Vandaag gaan we Nederlands leren.' },
      { word: 'vragen', meaning: 'sormak', sentence: 'Mag ik iets vragen?' }
    ]
  },
  {
    id: 'ee-eer',
    grapheme: 'ee / eer',
    ipa: '[eː] / [ɪːr]',
    trTip: "'ee' uzun ve kapalı bir 'e' sesidir (ey gibi değil, düz uzun e). Sonuna 'r' geldiğinde ('eer') ses hafifçe 'iyr' yönüne kayar.",
    nlNote: "Sondaki 'r' harfi bazen yumuşak yutulur veya dil ucuyla hafifçe dokunulur.",
    beNote: "Flaman aksanında 'r' daha net titreşimli ve 'ee' daha saf bir ses olarak duyulur.",
    examples: [
      { word: 'meneer', meaning: 'beyefendi', sentence: 'Goedemorgen meneer Jansen!' },
      { word: 'weer', meaning: 'hava / tekrar', sentence: 'Het weer is vandaag mooi.' },
      { word: 'spreken', meaning: 'konuşmak', sentence: 'Ik spreek een beetje Nederlands.' }
    ]
  },
  {
    id: 'ij-ei',
    grapheme: 'ij / ei',
    ipa: '[ɛi]',
    trTip: "Yazılışları farklı olsa da 'ij' ve 'ei' neredeyse tamamen aynı okunur: Türkçedeki 'ey' ile 'ay' arası bir sestir (ağzı yana açarak 'ey').",
    nlNote: "Bazı bölgelerde 'ay' sesine daha yakın duyulabilir.",
    beNote: "Flaman aksanında 'ey' tınısı daha belirgindir.",
    examples: [
      { word: 'blij', meaning: 'mutlu', sentence: 'Ik ben erg blij om hier te zijn.' },
      { word: 'trein', meaning: 'tren', sentence: 'Ik ga met de trein naar Brussel.' },
      { word: 'schrijven', meaning: 'yazmak', sentence: 'We schrijven een korte tekst.' }
    ]
  },
  {
    id: 'eu',
    grapheme: 'eu',
    ipa: '[øː]',
    trTip: "Türkçedeki 'ö' sesini dudakları iyice büzerek ve biraz uzatarak söylemeye benzer (Fransızca 'deux' gibi).",
    nlNote: 'Tek ve uzun bir ünlüdür, sonuna başka ses eklenmez.',
    beNote: 'Flaman aksanında da benzer şekilde saf ve uzun okunur.',
    examples: [
      { word: 'leuk', meaning: 'hoş / eğlenceli', sentence: 'Wat een leuk idee!' },
      { word: 'deur', meaning: 'kapı', sentence: 'Doe de deur maar dicht.' },
      { word: 'keuze', meaning: 'seçim', sentence: 'Dat is een goede keuze.' }
    ]
  },
  {
    id: 'oe',
    grapheme: 'oe',
    ipa: '[u]',
    trTip: "Her zaman Türkçedeki kısa ve net 'u' sesi gibi okunur. Asla 'ö' veya 'o-e' şeklinde ayrılmaz.",
    nlNote: "Kısa ve net 'u' (boeken -> bukın).",
    beNote: "Kısa ve net 'u'.",
    examples: [
      { word: 'goed', meaning: 'iyi', sentence: 'Het gaat heel goed met mij.' },
      { word: 'moeten', meaning: 'zorunda olmak', sentence: 'Ik moet vroeg opstaan.' },
      { word: 'bezoek', meaning: 'ziyaret', sentence: 'Wanneer kom je op bezoek?' }
    ]
  },
  {
    id: 'sch',
    grapheme: 'sch',
    ipa: '[sx]',
    trTip: "İngilizce veya Almancadaki 'ş' sesi DEĞİLDİR! Önce net bir 's', hemen arkasından boğazdan 'h/kh' sesi çıkar: 's-h'.",
    nlNote: "Kelime sonunda '-isch' eki ise sadece '-is' şeklinde okunur (fantastisch -> fantastis).",
    beNote: "Flaman aksanında 's' sonrası boğaz sesi daha yumuşak bağlanır.",
    examples: [
      { word: 'schrijven', meaning: 'yazmak', sentence: 'De brief wordt geschreven.' },
      { word: 'school', meaning: 'okul', sentence: 'De kinderen gaan naar school.' },
      { word: 'misschien', meaning: 'belki', sentence: 'Misschien kom ik morgen langs.' }
    ]
  }
];
