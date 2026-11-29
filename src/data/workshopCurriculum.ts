import { Chapter } from '../types/curriculum';
import { VIDEO_PRACTICE_A } from './videoPracticeA';
import { VIDEO_PRACTICE_B } from './videoPracticeB';

const VIDEO_PRACTICE_MAP = {
  ...VIDEO_PRACTICE_A,
  ...VIDEO_PRACTICE_B
};

const RAW_WORKSHOP_COURSES: Chapter[] = [
  {
    id: 101,
    level: 'A1',
    title: 'Hollandaca Atölyesi Bölüm 1: İlk Adımlar',
    duration: '35 Video • A1',
    videoId: 'pMwc2VGaUMA',
    videos: [
      { title: '1. Dutch Speaking Workshop Part 1: First Steps - 1 [Noun and Adjective Sentences]', videoId: 'pMwc2VGaUMA' },
      { title: '2. Voice-over/First steps into Dutch-1', videoId: 'g3E0kLcqBto' },
      { title: '3. Hollandaca Konuşma Atölyesi Bölüm 1: İlk Adımlar - 2 [Temel Yapılar]', videoId: 'brlKgccMLbw' },
      { title: '4. Voice-over/First steps into Dutch-2', videoId: 'wu5g4EEC4DA' },
      { title: '5. Hollandaca Konuşma Atölyesi Bölüm 1: İlk Adımlar - 3 [Temel Yapılar]', videoId: '0rOgYzqj9Fg' },
      { title: '6. Seslendirme/Hollandaca\'ya ilk adimlar-3', videoId: 'UASZ0oQ9O2g' },
      { title: '7. Dutch Speaking Workshop Part 1: First Steps - 4 [Building Simple Verb Sentences]', videoId: 'Tx6uJLIWvPQ' },
      { title: '8. Voiceover/First steps in Dutch-4', videoId: 'DgWSL7R2joA' },
      { title: '9. Dutch Conversation Workshop Part 1: First Steps - 5 [Simple questions]', videoId: 'Plq_b-9wQEc' },
      { title: '10. Voice-over/First steps into Dutch-5', videoId: 'pt0vUy7eZ0E' },
      { title: '11. Dutch Speaking Workshop Part 1: First Steps - 6 [Using objects]', videoId: 'aO5ZCVjnIdw' },
      { title: '12. Voice-over/First steps into Dutch-6', videoId: 'VuLnjVtPKK0' },
      { title: '13. Hollandaca Konuşma Atölyesi Bölüm 1: İlk Adımlar - 7 [Egzersizler]', videoId: 'ejjN7O_Py3A' },
      { title: '14. Seslendirme/Hollandaca\'ya ilk adimlar-7', videoId: 'bF1QxfoS-h4' },
      { title: '15. Hollandaca Konuşma Atölyesi Bölüm 1: İlk Adımlar - 8 [Farklı fonksiyonları ile "je"]', videoId: 'Bp8eMp47fww' },
      { title: '16. Voiceover/First steps in Dutch-8', videoId: 'w0-jbjrvXow' },
      { title: '17. Dutch Speaking Workshop Part 1: First Steps - 9 [Het]', videoId: 'VDsm0pSaLWk' },
      { title: '18. Voice-over/First steps into Dutch-9', videoId: 'Asq9ndEHSk8' },
      { title: '19. Dutch Conversation Workshop Part 1: First Steps - 10 [De, het & een]', videoId: 'I_hX_meccQg' },
      { title: '20. Voiceover/First steps in Dutch-10', videoId: '1ZG2BKH-o3k' },
      { title: '21. Hollandaca Konuşma Atölyesi Bölüm 1: İlk Adımlar - 11 [Tamlamalar!!!]', videoId: 'AkyIABHFkOE' },
      { title: '22. Voice-over/First steps to Dutch-11', videoId: 'rd4LMXyzQ38' },
      { title: '23. Dutch Speaking Workshop Part 1: First Steps - 12 [Introduction to the ER suffix]', videoId: 'rN131DN8XbA' },
      { title: '24. Seslendirme/Hollandaca\'ya ilk adimlar-12', videoId: 'tI25FZJgiig' },
      { title: '25. Dutch Conversation Workshop Part 1: First Steps - 13 [Hebben]', videoId: 'JYBo1j6AOv8' },
      { title: '26. Voice-over/First steps in Dutch-13', videoId: 'bmgBYlMz3DA' },
      { title: '27. Dutch Speaking Workshop Part 1: First Steps - 14 [Geen]', videoId: 'oa2V0lDsIzU' },
      { title: '28. Voice-over/First steps into Dutch-14', videoId: 'RNAOb56RN6Y' },
      { title: '29. Dutch Speaking Workshop Part 1: First Steps - 15 [Niet/1]', videoId: '_J_iELj1ar0' },
      { title: '30. Voiceover/First Steps in Dutch-15', videoId: 'AhF13W_PB4o' },
      { title: '31. Dutch Speaking Workshop Part 1: First Steps - 16 [Niet/2]', videoId: '_UpEBXG84NY' },
      { title: '32. Voice-over/First steps into Dutch-16', videoId: 'VMqrefH43Y8' },
      { title: '33. Hollandaca Konuşma Atölyesi Bölüm 1: İlk Adımlar - 17 [Vinden]', videoId: 'Qj63HUSl3VM' },
      { title: '34. Seslendirme/Hollandaca\'ya ilk adimlar-17', videoId: 'gbBE2zX5xTM' },
      { title: '35. Channel Map for Beginners | Goed Bezig – Mini Series #2', videoId: 'TSI_w2PPOcQ' }
    ],
    vocab: [
      { nl: 'nieuw', tr: 'yeni', example: 'We zijn hier nog maar net nieuw.' },
      { nl: 'het huis', tr: 'ev', example: 'Ons huis is niet groot, maar wel gezellig.' },
      { nl: 'hebben', tr: 'sahip olmak', example: 'Ik heb vandaag niet veel tijd.' },
      { nl: 'geen', tr: 'hiç / yok (belirsiz isimlerde)', example: 'Ik heb geen tijd vandaag.' },
      { nl: 'vinden', tr: 'bulmak / düşünmek (fikir belirtmek)', example: 'Wat vind jij van deze cursus?' }
    ],
    grammar: [
      {
        rule: 'De, het ve een Kullanımı',
        desc: 'Belirli tekil isimlerde de veya het kullanılır; belirsiz tekil isimlerde ise een ("bir") tercih edilir.',
        example: 'Dit is een goed boek en het boek ligt op tafel.'
      },
      {
        rule: 'Geen ve Niet Farkı',
        desc: 'Geen genellikle belirsiz veya artikelsiz isimleri olumsuz yaparken, niet fiilleri, sıfatları, zarfları veya belirli öbekleri olumsuz yapar.',
        example: 'Ik heb geen auto, maar ik werk vandaag niet.'
      }
    ],
    quiz: [
      {
        type: 'mcq',
        q: '"Ik heb ___ tijd vandaag." cümlesinde boşluğa hangisi gelir?',
        options: ['A) niet', 'B) geen', 'C) het', 'D) de'],
        answer: 1,
        explanation: '"Tijd" sayılabilen/belirsiz isim öbeği olduğu için "geen" kullanılır.'
      },
      {
        type: 'fill',
        q: 'Cümledeki boşluğa "vinden" fiilinin "ik" çekimini yazınız.',
        sentence: 'Ik ___ dit een heel leuke les.',
        hint: 'ik + vind',
        answer: 'vind',
        speech: 'Ik vind dit een heel leuke les.',
        explanation: '"Ik" öznesiyle "vinden" fiili "vind" şeklinde çekimlenir.'
      },
      {
        type: 'order',
        q: 'Kelimeleri sıraya koyarak basit bir soru cümlesi oluşturun.',
        words: ['je', 'Waar', 'vandaag?', 'ben'],
        answer: 'Waar ben je vandaag?',
        explanation: 'Soru kelimesi (Waar) + çekimli fiil (ben) + özne (je) + zarf (vandaag?).'
      },
      {
        type: 'drill',
        prompt: 'Bir konudaki fikrini sor.',
        nl: 'Wat vind je ervan?',
        tr: 'Bu konuda ne düşünüyorsun?'
      }
    ]
  },
  {
    id: 102,
    level: 'A1',
    title: 'Hollandaca Atölyesi Bölüm 2: Modal Fiiller ve Zouden',
    duration: '30 Video • A1–A2',
    videoId: 'kTFWO3FIvpw',
    videos: [
      { title: '1. Modal Verbs Lesson 1 [Kunnen 1/2] Dutch Workshop 2', videoId: 'kTFWO3FIvpw' },
      { title: '2. Vocalization - Modal Verbs 1', videoId: '3bSgZ_SorA0' },
      { title: '3. Modal Verbs Lesson 2 [Kunnen 2/2] Dutch Workshop Part 2', videoId: 'XGcZ8ZFB5ng' },
      { title: '4. Seslendirme - Modal Fiiller 2', videoId: 'BJDjSPBgycg' },
      { title: '5. Modal Verbs Lesson 3 [Willen 1/2] Dutch Workshop Part 2', videoId: 'VRfD_PR-sBo' },
      { title: '6. Voiceover - Modal Verbs 3', videoId: 's4zJYKn8yyU' },
      { title: '7. Modal Verbs Lesson 4 [Willen 2/2] Dutch Workshop Part 2', videoId: 'F-AyZBq3nck' },
      { title: '8. Seslendirme - Modal Fiiller 4 [Ergen asistanimla birlikte]', videoId: 'BCb3MR4tlJo' },
      { title: '9. Modal Verbs Lesson 5 [Mogen 1/2] Dutch Workshop Part 2', videoId: '53-T3_y4iis' },
      { title: '10. Voiceover - Modal Verbs 5 [With Mara]', videoId: 'D_8UR6bSpK4' },
      { title: '11. Modal Verbs Lesson 6 [Mogen 2/2] Dutch Workshop Part 2', videoId: 'BwaSYLw_8CI' },
      { title: '12. Voice - Modal Verbs 6 [Goed bezig]', videoId: 'urmae18yNXM' },
      { title: '13. Modal Verbs Lesson 7 [Moeten] Dutch Workshop Part 2', videoId: 'G52KjAKPdsE' },
      { title: '14. Voice - Modal Verbs 7 [Dutch: \'\'Moeten\'\' - Goed bezig]', videoId: 'orawEgmH1NE' },
      { title: '15. Modal Verbs Lesson 8 [Hoeven] Dutch Workshop Part 2', videoId: 'Iy5UeuRpm8g' },
      { title: '16. Voice - Modal Verbs 8 [Dutch \'\'Hoeven\'\' - Goed bezig]', videoId: 'wrHewh2W1sY' },
      { title: '17. Modal Verbs Lesson 9 [All in One] Dutch Workshop Part 2', videoId: 'FJ7xp3wo8GE' },
      { title: '18. Voice - Modal Verbs 9 [Dutch \'modal verbs/mixed- Goed bezig]', videoId: 'MfY4buZU6rc' },
      { title: '19. Modal Verbs Lesson 10 [Super Review] Dutch Workshop Part 2', videoId: 'T0FVuG1MCOw' },
      { title: '20. Vocalizing Modal Verbs 10 - How Many Sentences Can You Make With One Word? Let\'s Try!', videoId: 'lULwOnn4_Yo' },
      { title: '21. Modal Verbs Lesson 11 [Critical Review] Dutch Workshop Part 2', videoId: 'WsnYfcxOWxQ' },
      { title: '22. Voice Over Modal Verbs 11 Important verbs meet modal verbs! Dank aan Gerda GoedBezig', videoId: 'NvGipT731dg' },
      { title: '23. Modal Verbs Lesson 12 [Your turn to ask this time] Dutch Workshop Part 2', videoId: 'LzUDUhPJ7XM' },
      { title: '24. Modal Verbs Lesson 13 [Gaan/Future Tense] Dutch Workshop 2', videoId: 'MDLV3F-HkCw' },
      { title: '25. Voice Over (with Semih) Modal Verbs 13 - Future Tense in Dutch', videoId: 'jBhGAeJaRTI' },
      { title: '26. What you need to know about the Dutch magic verb "zouden"', videoId: 'pl2Nvyd3BIU' },
      { title: '27. Quick Review - Zouden 1 [Goed bezig, Dutch Modal Verbs]', videoId: '0m8OgCf1qvM' },
      { title: '28. The magic word of Dutch is "zouden" [2]', videoId: 'BcXG73LOn4E' },
      { title: '29. Hollandaca\'da \'\'Zouden\'\' 3/4 [If I were you, I\'d really take this more seriously]', videoId: 'kYBaX3Ue0s8' },
      { title: '30. "Zouden" in Dutch Video 4/last [the most important lesson - watch and you will understand]', videoId: 'GrszaPhvzOQ' }
    ],
    vocab: [
      { nl: 'kunnen', tr: 'yapabilmek / gücü yetmek', example: 'Kun jij vandaag even helpen?' },
      { nl: 'mogen', tr: 'izinli olmak / -ebilmek', example: 'Mag ik hier even zitten?' },
      { nl: 'hoeven niet', tr: 'zorunda olmamak', example: 'Je hoeft vandaag niet te werken.' },
      { nl: 'gaan', tr: 'gitmek / gelecek zaman yardımcısı', example: 'Ik ga morgen een mail sturen.' },
      { nl: 'zouden', tr: '-erdi / -ardı (koşul, öneri ve nezaket)', example: 'Zou je mij kunnen helpen?' }
    ],
    grammar: [
      {
        rule: 'Modal Fiil + Mastar Sıralaması',
        desc: 'Modal fiil cümlede ikinci sırada çekimlenir; asıl eylem fiili yalın (mastar) halde cümlenin sonuna gider.',
        example: 'Wij kunnen morgen samen eten.'
      },
      {
        rule: 'Hoeven + niet/geen + te + Fiil',
        desc: 'Gerekli olmamak anlamında hoeven kullanıldığında genellikle olumsuz kelime ve mastar önünde "te" yer alır.',
        example: 'Je hoeft geen haast te maken.'
      }
    ],
    quiz: [
      {
        type: 'mcq',
        q: '"Zorunda olmamak" anlamını vermek için hangi yapı kullanılır?',
        options: ['A) mogen', 'B) hoeven niet ... te', 'C) kunnen', 'D) gaan'],
        answer: 1,
        explanation: 'Hoeven olumsuz bir ifadeyle birlikte kullanıldığında "zorunda olmamak" anlamına gelir.'
      },
      {
        type: 'fill',
        q: 'Nazik bir rica oluşturmak için boşluğa uygun formu yazınız.',
        sentence: '___ je mij even kunnen helpen?',
        hint: 'zouden fiilinin tekil ikinci şahıs çekimi',
        answer: 'Zou',
        speech: 'Zou je mij even kunnen helpen?',
        explanation: '"Zou je..." kalıbı ricayı daha nazik ve resmi/kibar hale getirir.'
      },
      {
        type: 'order',
        q: 'Kelimeleri sıraya dizerek modal fiilli bir cümle kurun.',
        words: ['hier', 'Mag', 'ik', 'parkeren?'],
        answer: 'Mag ik hier parkeren?',
        explanation: 'Soru cümlesinde çekimli fiil (Mag) başa gelir, ardından özne (ik) ve zarflar sıralanır.'
      },
      {
        type: 'drill',
        prompt: 'Yarın erken kalkman gerekmediğini söyle.',
        nl: 'Je hoeft morgen niet vroeg op te staan.',
        tr: 'Yarın erken kalkmana gerek yok.'
      }
    ]
  },
  {
    id: 103,
    level: 'A2',
    title: 'Hollandaca Atölyesi Bölüm 3: "Dat" ve Arkadaşları',
    duration: '22 Video • A2',
    videoId: 'PIoRyE79yyw',
    videos: [
      { title: '1. \'\'Dat\'\' ve arkadaşları Video 1 [Hollandaca Atölyesi Bölüm 3]', videoId: 'PIoRyE79yyw' },
      { title: '2. Dat and Friends 1 – Voiceover [Quick Review | Learn Dutch | Goed Bezig]', videoId: '53f8He3hakQ' },
      { title: '3. Dat and Friends 1b – Voiceover [Door Maaike | Learn Dutch | Goed Bezig]', videoId: 'afAjaaYdDAI' },
      { title: '4. \'\'Dat\'\' and his friends Video 2 [Dutch Workshop Part 3]', videoId: 'BmseOJIDaJI' },
      { title: '5. Dat and Friends 2 – Voiceover [Door Maaike | Learn Dutch | Goed Bezig]', videoId: 'kDWYVtL-lyA' },
      { title: '6. \'\'Dat\'\' ve arkadaşları Video 3 [Hollandaca Atölyesi Bölüm 3/ of]', videoId: 'hdCAXbPYbuI' },
      { title: '7. Dat and Friends 3 – Voiceover [Door Simone | Learn Dutch | Goed Bezig]', videoId: 'yvDFLDXer28' },
      { title: '8. "Dat" and its friends Video 4 [Omdat] Dutch Workshop Part 3', videoId: '5gyCXYOkzTM' },
      { title: '9. Dat and Friends 4 [omdat] – Quick Review | Learn Dutch | [Goed Bezig]', videoId: 'bO0nFFDdrPA' },
      { title: '10. \'\'Dat\'\' ve arkadaşları Video 5 [Tekrar] Hollandaca Atölyesi Bölüm 3', videoId: 'viv35p4S7YQ' },
      { title: '11. Dat and Friends 5 – Quick Review | Learn Dutch | [Goed Bezig]', videoId: 'tbfSvJyBy7I' },
      { title: '12. \'\'Dat\'\' ve arkadaşları Video 6 [Hoe] Hollandaca Atölyesi Bölüm 3', videoId: 'o4T9zLwVE8A' },
      { title: '13. \'\'Dat\'\' ve arkadaşları Video 7 [Wanneer] Hollandaca Atölyesi Bölüm 3', videoId: 'kbDMQJ_tK28' },
      { title: '14. \'\'Dat\'\' ve arkadaşları Video 8 [Konu ozeti ve tekrar] Hollandaca Atölyesi Bölüm 3', videoId: 'pI1Msx-I2TE' },
      { title: '15. "Dat" and his friends Video 9 [ALS] Dutch Workshop Part 3', videoId: 'nudphRdG-VY' },
      { title: '16. "Dat" and friends Video 10 [Waar-1] Dutch Workshop Part 3', videoId: 'eTCNZczHru0' },
      { title: '17. "Dat" and friends Video 11 [Waar-2] Dutch Workshop Part 3', videoId: 'IB4Yoc6V8hE' },
      { title: '18. "Dat" and friends Video 12 [Why] Dutch Workshop Part 3', videoId: 'D8HV9PTGXqQ' },
      { title: '19. \'\'Dat\'\' ve arkadaşları Video 13 [Welke &Wie] Dutch Workshop Part 3', videoId: '4DSooGoDK4A' },
      { title: '20. \'\'Dat\'\' ve arkadaşları Video 14 [Hoe family] Dutch Workshop Part 3', videoId: '8M5p-3mhmBQ' },
      { title: '21. Improving Our Reflexes with Kahoot 😂 | Dat and Friends | Learning Dutch with Goed Bezig', videoId: 'NyEUo6ocE48' },
      { title: '22. That and friends | Lessons 1 & 2 – Review with a song 🎵 Still, I am grateful', videoId: 'kwlqRezhy6M' }
    ],
    vocab: [
      { nl: 'dat', tr: '-ki (yan cümle bağlacı)', example: 'Ik denk dat het morgen droog blijft.' },
      { nl: 'omdat', tr: 'çünkü / -dığı için', example: 'Ik blijf thuis omdat ik moe ben.' },
      { nl: 'of', tr: '-ıp -madığını / yoksa', example: 'Ik weet niet of hij vandaag komt.' },
      { nl: 'als', tr: 'eğer / -dığında', example: 'Als ik tijd heb, bel ik je.' },
      { nl: 'wanneer', tr: 'ne zaman / -dığı zaman', example: 'Ik weet niet wanneer de trein vertrekt.' }
    ],
    grammar: [
      {
        rule: 'Yan Cümlelerde (Bijzin) Fiil Sona Gider',
        desc: 'Dat, omdat, of, als ve wanneer ile kurulan yan cümlelerde çekimli fiil cümlenin en sonuna taşınır.',
        example: 'Hij zegt dat hij morgen werkt.'
      },
      {
        rule: 'Yan Cümle Önce Gelirse Ana Cümle Devrik Olur',
        desc: 'Yan cümle (örneğin Als... ile başlayan cümle) ilk sırayı aldığında, ana cümle çekimli fiille başlar.',
        example: 'Als het regent, blijven we binnen.'
      }
    ],
    quiz: [
      {
        type: 'mcq',
        q: '"Omdat" ile başlayan bir yan cümlede çekimli fiil nerede yer alır?',
        options: ['A) Bağlaçtan hemen sonra', 'B) Yan cümlenin sonunda', 'C) Ana cümlenin başında', 'D) Özneden önce'],
        answer: 1,
        explanation: 'Omdat yan cümle bağlacıdır; yan cümledeki çekimli fiil sona gider.'
      },
      {
        type: 'fill',
        q: '"Gelip gelmeyeceğini bilmiyorum" cümlesini tamamlayan bağlacı yazınız.',
        sentence: 'Ik weet niet ___ hij morgen komt.',
        hint: 'olup olmadığını bildiren bağlaç',
        answer: 'of',
        speech: 'Ik weet niet of hij morgen komt.',
        explanation: 'Bir şeyin gerçekleşip gerçekleşmediğini ifade ederken "of" kullanılır.'
      },
      {
        type: 'order',
        q: 'Kelimeleri sıraya dizerek yan cümleli bir cümle oluşturun.',
        words: ['omdat', 'Ik', 'ziek', 'ben.', 'blijf', 'thuis,', 'ik'],
        answer: 'Ik blijf thuis, omdat ik ziek ben.',
        explanation: 'Ana cümlede "blijf" ikinci sırada, yan cümlede "ben" sondadır.'
      },
      {
        type: 'drill',
        prompt: 'Zamanın olduğunda sana yardım edeceğini söyle.',
        nl: 'Als ik tijd heb, help ik je.',
        tr: 'Vaktim olduğunda sana yardım ederim.'
      }
    ]
  },
  {
    id: 104,
    level: 'A2',
    title: 'Hollandaca Atölyesi Bölüm 4: Om te Yapısı',
    duration: '8 Video • A2',
    videoId: 'Q2384wr9aDM',
    videos: [
      { title: '1. Dutch Workshop 4: Om te [Video 1]', videoId: 'Q2384wr9aDM' },
      { title: '2. Hollandaca Atolyesi 4 - Om te [Video 2]', videoId: 'Tr0u6EHaqzk' },
      { title: '3. Dutch Workshop 4 - Om te [Video 3]', videoId: 'Qgl8Ylkm-SA' },
      { title: '4. Dutch Workshop 4 - Om te [Video 4]', videoId: 'J-SRMo-pD88' },
      { title: '5. Dutch Workshop 4 [om te/5]', videoId: 'glK6shOApeo' },
      { title: '6. Dutch Workshop 4 [om te/6- With separable verbs]', videoId: 'JH3OZxWLH0M' },
      { title: '7. Hollandaca Atolyesi 4 [om te/7 Hepsi bir arada super tekrar]', videoId: '1mo187kFIPQ' },
      { title: '8. Dutch Workshop 4 [om te/8 A different kind of review]', videoId: 'kceIQUvCGuU' }
    ],
    vocab: [
      { nl: 'om ... te', tr: '-mek için / -mak amacıyla', example: 'Ik leer Nederlands om hier te werken.' },
      { nl: 'proberen', tr: 'denemek / çalışmak', example: 'Ik probeer elke dag te oefenen.' },
      { nl: 'vergeten', tr: 'unutmak', example: 'Vergeet niet om je huiswerk te maken.' },
      { nl: 'belangrijk', tr: 'önemli', example: 'Het is belangrijk om veel te luisteren.' },
      { nl: 'opbellen', tr: 'telefonla aramak (ayrılabilir fiil)', example: 'Ik ga haar morgen opbellen.' }
    ],
    grammar: [
      {
        rule: 'Amaç Bildiren "Om ... te + Mastar" Yapısı',
        desc: 'Bir eylemin amacını belirtirken "om" ile başlayıp mastar fiilin hemen önüne "te" getirilir.',
        example: 'Ik ga naar de winkel om brood te kopen.'
      },
      {
        rule: 'Ayrılabilir Fiillerde "te" Yerleşimi',
        desc: 'Ayrılabilir fiillerde "te" (veya "om ... te") önek ile fiil kökünün arasına girer.',
        example: 'Het is leuk om samen op te ruimen.'
      }
    ],
    quiz: [
      {
        type: 'mcq',
        q: 'Amaç bildiren "om ... te" yapısında "te" nerede bulunur?',
        options: ['A) Cümlenin en başında', 'B) Mastar fiilin hemen önünde', 'C) Özneden önce', 'D) Zaman zarfından önce'],
        answer: 1,
        explanation: '"Te" mastar fiilden hemen önce yer alır (örneğin: te leren, te werken).'
      },
      {
        type: 'fill',
        q: 'Ayrılabilir "opruimen" fiiliyle boşluğu tamamlayın.',
        sentence: 'Het is tijd om de kamer ___ ruimen.',
        hint: 'op ile ruimen arasına gelen edat',
        answer: 'op te',
        speech: 'Het is tijd om de kamer op te ruimen.',
        explanation: 'Ayrılabilir fiillerde "te" önek ile kök arasına girerek "op te ruimen" olur.'
      },
      {
        type: 'order',
        q: 'Kelimeleri sıraya koyarak amaç cümlesi kurun.',
        words: ['om', 'Ik', 'Nederlands', 'kom', 'hier', 'te', 'leren.'],
        answer: 'Ik kom hier om Nederlands te leren.',
        explanation: 'Ana eylem (Ik kom hier) + om + nesne (Nederlands) + te + mastar (leren).'
      },
      {
        type: 'drill',
        prompt: 'Yeni arkadaşlar edinmenin güzel olduğunu söyle.',
        nl: 'Het is leuk om nieuwe mensen te leren kennen.',
        tr: 'Yeni insanlarla tanışmak güzeldir.'
      }
    ]
  },
  {
    id: 105,
    level: 'A2',
    title: 'Hollandaca Atölyesi Bölüm 5: Zamanlar (Tenses)',
    duration: '14 Video • A2–B1',
    videoId: 'NfkQruPbLVo',
    videos: [
      { title: '1. 18 Essential Verbs, 3 Tenses, 70+ Daily Dutch Sentences | Dutch Workshop - Part 5: Tenses 3', videoId: 'NfkQruPbLVo' },
      { title: '2. Back to Our Lessons After a One-Month Break! (Warm-up Round)', videoId: '_F-7-0Kkv5k' },
      { title: '3. Dutch Workshop - Part 5: Tenses (Video 11 - We Are Reading)', videoId: 'OajesbWYBWs' },
      { title: '4. Hollandaca Atölyesi - Bölüm 5: Zamanlar (Video 10 - Verleden Tijd 1)', videoId: 'F_syG5k5TAI' },
      { title: '5. Hollandaca Atölyesi - Bölüm 5: Zamanlar (Video 9 -çok özel iki fiil)', videoId: '6d6kv80-clg' },
      { title: '6. Hollandaca Atölyesi - Bölüm 5: Zamanlar (Video 8 - Zamanlar tekrar)', videoId: 'i1bquZsyYRo' },
      { title: '7. Hollandaca Atölyesi - Bölüm 5: Zamanlar (Video 7 - Perfectum/f)', videoId: 'GCuwNP7V4lc' },
      { title: '8. Hollandaca Atölyesi - Bölüm 5: Zamanlar (Video 6 - Perfectum/e)', videoId: '_YigPs7jnpA' },
      { title: '9. Dutch Workshop - Part 5: Tenses (Video 5 - Perfectum/d)', videoId: 'P7rYDdpVjgg' },
      { title: '10. Dutch Workshop - Part 5: Tenses (Video 4 - Perfectum/c)', videoId: 'kSl58GNxPdk' },
      { title: '11. Hollandaca Atölyesi - Bölüm 5: Zamanlar (Video 3 - Perfectum/b)', videoId: 'VHhz2zL2eBo' },
      { title: '12. Dutch Workshop - Episode 5: Tenses (Video 2 - Perfectum/a)', videoId: 'i-xY9MaA3M0' },
      { title: '13. Hollandaca Atölyesi - Bölüm 5: Zamanlar (Video 1 - Şimdiki Zaman)', videoId: 'I1HquQnFw8k' },
      { title: '14. Modal Verbs Lesson 13 [Gaan/Future Tense] Dutch Workshop 2', videoId: 'MDLV3F-HkCw' }
    ],
    vocab: [
      { nl: 'hebben / zijn', tr: 'perfectum yardımcı fiilleri', example: 'Ik heb gisteren gewerkt en ben thuisgebleven.' },
      { nl: 'gisteren', tr: 'dün', example: 'Gisteren heb ik een boek gelezen.' },
      { nl: 'verleden tijd', tr: 'geçmiş zaman (imperfectum)', example: 'Vroeger woonde ik in een andere stad.' },
      { nl: 'gewerkt', tr: 'çalışmış (ortaç / voltooid deelwoord)', example: 'Heb jij vandaag hard gewerkt?' },
      { nl: 'vertrokken', tr: 'yola çıkmış / ayrılmış', example: 'De trein is op tijd vertrokken.' }
    ],
    grammar: [
      {
        rule: 'Perfectum Kuruluşu (Hebben/Zijn + Ortacı)',
        desc: 'Konuşma dilinde geçmiş olaylar çoğunlukla "hebben" veya hareket/durum değişimi bildiren fiillerde "zijn" + geçmiş zaman ortacı ile kurulur.',
        example: 'Ik heb de les goed begrepen.'
      },
      {
        rule: '\'t Kofschip / XTC Kuralı',
        desc: 'Düzenli fiillerde kökün son harfine göre geçmiş zaman ve ortaç eklerinde -t/-te veya -d/-de seçimi yapılır.',
        example: 'Wij hebben samen gekookt.'
      }
    ],
    quiz: [
      {
        type: 'mcq',
        q: 'Hareket veya yer değiştirme bildiren fiillerin Perfectum zamanında hangi yardımcı fiil sıklıkla kullanılır?',
        options: ['A) zijn', 'B) zullen', 'C) mogen', 'D) hoeven'],
        answer: 0,
        explanation: 'Gaan, komen, vertrekken gibi hareket/durum değişimi fiillerinde "zijn" tercih edilir.'
      },
      {
        type: 'fill',
        q: '"Dün akşam erken uyudum" anlamı için boşluğa uygun yardımcı fiili yazınız.',
        sentence: 'Ik ___ gisterenavond vroeg gaan slapen.',
        hint: 'hebben çekimi (ik)',
        answer: 'heb',
        speech: 'Ik heb gisterenavond vroeg gaan slapen.',
        explanation: '"Ik" öznesiyle "hebben" fiilinin şimdiki zaman çekimi "heb" şeklindedir.'
      },
      {
        type: 'order',
        q: 'Kelimeleri sıraya dizerek Perfectum cümlesi kurun.',
        words: ['gisteren', 'Ik', 'gewerkt.', 'heb'],
        answer: 'Ik heb gisteren gewerkt.',
        explanation: 'Özne (Ik) + yardımcı fiil (heb) + zaman (gisteren) + ortaç (gewerkt).'
      },
      {
        type: 'drill',
        prompt: 'Bugün çok şey öğrendiğini söyle.',
        nl: 'Ik heb vandaag veel geleerd.',
        tr: 'Bugün çok şey öğrendim.'
      }
    ]
  },
  {
    id: 106,
    level: 'B1',
    title: 'Hollandaca Atölyesi Bölüm 6: "Die" ve Arkadaşları',
    duration: '7 Video • B1',
    videoId: 'EOIC9igE1lc',
    videos: [
      { title: '1. Die ve Arkadaşları [Video 1]– Hollandaca Atölyesi Bölüm 6', videoId: 'EOIC9igE1lc' },
      { title: '2. Die and Its Friends [Video 2] – Dutch Workshop Episode 6', videoId: '8JAdrM80Iaw' },
      { title: '3. Die ve Arkadaşları [Video 3]– Hollandaca Atölyesi Bölüm 6', videoId: 'Wb0YJOsHAqw' },
      { title: '4. Die and Friends [Video 4] – Dutch Workshop Episode 6', videoId: 'rnEtA4srd1o' },
      { title: '5. Die and Friends [Video 5]– Dutch Workshop Part 6', videoId: '5FrQopMzPPM' },
      { title: '6. Die and Friends [Video 6] – Dutch Workshop Part 6', videoId: 'HXsRauSVfwI' },
      { title: '7. Die and Friends [Video 7/Topic review] – Dutch Workshop Part 6', videoId: 'CH6VlsWl3X0' }
    ],
    vocab: [
      { nl: 'die', tr: 'şu / o (de-kelimeler ve çoğullar için işaret/ilgi zamiri)', example: 'Die man woont hier om de hoek.' },
      { nl: 'dat', tr: 'şu / o (het-kelimeler için işaret/ilgi zamiri)', example: 'Dat boek vind ik erg interessant.' },
      { nl: 'deze / dit', tr: 'bu (yakın nesneler için: deze de/çoğul, dit het)', example: 'Deze cursus helpt mij enorm.' },
      { nl: 'waar + edat', tr: 'ilgi zarfı birleşimleri (waarover, waarmee, waarvoor)', example: 'Het onderwerp waarover we praten is actueel.' },
      { nl: 'wie / wat', tr: 'ilgi/soru zamirleri', example: 'Degene wie dat heeft gezegd, heeft gelijk.' }
    ],
    grammar: [
      {
        rule: 'Die ve Dat Ayrımı (De / Het / Çoğul)',
        desc: '"De" sözcükleri ve tüm çoğullar için "die", "het" sözcükleri için ise "dat" kullanılır.',
        example: 'Die auto is nieuw, maar dat huis is oud.'
      },
      {
        rule: 'İlgi Cümleciklerinde (Betrekkelijke bijzin) Fiil Konumu',
        desc: 'Die veya dat ile başlayan ilgi cümlelerinde çekimli fiil yan cümlenin sonuna gider.',
        example: 'De vrouw die daar staat, is mijn collega.'
      }
    ],
    quiz: [
      {
        type: 'mcq',
        q: '"Het boek" (het kelimesi) ile başlayan bir ilgi cümlesinde hangi zamir kullanılır?',
        options: ['A) dat', 'B) die', 'C) deze', 'D) zij'],
        answer: 0,
        explanation: '"Het" cinsindeki tekil isimler için ilgi/işaret zamiri "dat" olur.'
      },
      {
        type: 'fill',
        q: '"de mensen" (çoğul) için uygun işaret zamirini yazınız.',
        sentence: '___ mensen komen uit België.',
        hint: 'çoğul isimler için işaret zamiri',
        answer: 'Die',
        speech: 'Die mensen komen uit België.',
        explanation: 'Çoğul isimlerde "die" kullanılır.'
      },
      {
        type: 'order',
        q: 'Kelimeleri sıraya koyarak cümleyi tamamlayın.',
        words: ['is', 'Die', 'erg', 'film', 'goed.'],
        answer: 'Die film is erg goed.',
        explanation: '"De film" olduğu için "Die film" + fiil (is) + sıfat öbeği.'
      },
      {
        type: 'drill',
        prompt: 'Şu kitabın çok faydalı olduğunu söyle.',
        nl: 'Dat boek is heel nuttig.',
        tr: 'Şu kitap çok faydalı.'
      }
    ]
  },
  {
    id: 107,
    level: 'B1',
    title: 'Hollandaca Atölyesi Bölüm 7: Ayrılabilen Fiiller',
    duration: '8 Video • B1',
    videoId: 'f3uu--FyhQ0',
    videos: [
      { title: '1. Separable Verbs | Video 1 [Workshop 7] The Secret to Dutch Fluency', videoId: 'f3uu--FyhQ0' },
      { title: '2. Ayrılabilen Fiiller|video 2 [Atölye 7] Hollandacada Akıcılığın Sırrı', videoId: 'htT2jRBk1l4' },
      { title: '3. Separable Verbs | Video 3 [Workshop 7]', videoId: 'Ks0TdMftQ34' },
      { title: '4. Hollandaca’da \'OP\' ile Başlayan 15 Süper (ayrilabilen) Fiil! Video 4', videoId: 'uiYhYPIp0_0' },
      { title: '5. 5 Super (Separable) Verbs Starting with “Mee” in Dutch – Video 5', videoId: 'B-NtGRpysZo' },
      { title: '6. Separable Verbs (mee) Video 6', videoId: '2x5k-AeTVUk' },
      { title: '7. Separable Verbs - All structures together. (video 7 - UIT)', videoId: 'y5GKh9wlc44' },
      { title: '8. Separable Verbs in Dutch - All constructions together. (video 8)', videoId: 'W2_taOi1z8U' }
    ],
    vocab: [
      { nl: 'opstaan', tr: 'ayağa kalkmak / uyanmak', example: 'Ik sta elke dag om zeven uur op.' },
      { nl: 'meenemen', tr: 'yanına almak / getirmek', example: 'Neem je je paraplu mee?' },
      { nl: 'uitdoen / uitzetten', tr: 'çıkarmak / kapatmak', example: 'Doe het licht even uit als je weggaat.' },
      { nl: 'opbellen', tr: 'telefonla aramak', example: 'Ik bel je vanavond even op.' },
      { nl: 'afspreken', tr: 'sözleşmek / buluşmak', example: 'We spreken morgen om vijf uur af.' }
    ],
    grammar: [
      {
        rule: 'Temel Cümlede Önekin Sona Gitmesi',
        desc: 'Düz veya emir cümlelerinde ayrılabilir fiilin kökü ikinci (veya birinci) sırada çekimlenir, ayrılan önek cümlenin sonuna gider.',
        example: 'Hij neemt altijd zijn laptop mee.'
      },
      {
        rule: 'Modal Fiil ve Yan Cümlede Birleşik Kalma',
        desc: 'Modal fiil varsa mastar halde birleşik kalır (moeten opstaan); yan cümlede ise bitişik yazılır ve sona gider.',
        example: 'Ik weet dat hij vroeg opstaat.'
      }
    ],
    quiz: [
      {
        type: 'mcq',
        q: '"Ik bel je vanavond ___." cümlesinde boşluğa hangisi gelir?',
        options: ['A) op', 'B) uit', 'C) mee', 'D) aan'],
        answer: 0,
        explanation: '"Opbellen" fiilinin ayrılan öneki "op"tur ve cümle sonunda yer alır.'
      },
      {
        type: 'fill',
        q: '"Yanına almak" fiiliyle boşluğu tamamlayın.',
        sentence: 'Neem je morgen je boek ___?',
        hint: 'meenemen öneki',
        answer: 'mee',
        speech: 'Neem je morgen je boek mee?',
        explanation: '"Meenemen" ayrıldığında "mee" soru/cümle sonunda yer alır.'
      },
      {
        type: 'order',
        q: 'Kelimeleri sıraya koyarak ayrılabilir fiilli bir cümle kurun.',
        words: ['vroeg', 'Ik', 'op.', 'sta'],
        answer: 'Ik sta vroeg op.',
        explanation: 'Özne (Ik) + çekimli kök (sta) + zarf (vroeg) + önek (op).'
      },
      {
        type: 'drill',
        prompt: 'Arkadaşına "Yarın buluşalım" de.',
        nl: 'Laten we morgen afspreken.',
        tr: 'Hadi yarın buluşalım.'
      }
    ]
  },
  {
    id: 108,
    level: 'B1',
    title: 'Hollandaca Atölyesi Bölüm 8: Dönüşlü Fiiller (Reflexieve Werkwoorden)',
    duration: '11 Video • B1',
    videoId: '-ypWugOLByA',
    videos: [
      { title: '1. Reflexive Verbs [with modal verbs] Dutch Workshop Part 8 Reflexieve werkwoorden [Goed Bezig]', videoId: '-ypWugOLByA' },
      { title: '2. Reflexive Verbs [afvragen] Dutch Workshop Part 8 Reflexieve werkwoorden [Goed Bezig]', videoId: 'EpkQnmOLSbI' },
      { title: '3. Reflexive Verbs [voelen] Dutch Workshop Part 8 Reflexieve werkwoorden [Goed Bezig]', videoId: 'FL0iWhD5Leg' },
      { title: '4. Reflexive Verbs + Perfectum Video6 Dutch Workshop Part 8 Reflexieve werkwoorden [Goed Bezig]', videoId: 'Z_IjLlpvyFM' },
      { title: '5. Reflexive Verbs in Line!! Video 5 – Dutch Workshop Part 8 Reflexive verbs [Doing Great]', videoId: 'sGcl-c440ds' },
      { title: '6. Reflexive Verbs V4/herinneren – Dutch Workshop Part 8 Reflexieve werkwoorden [Goed Bezig]', videoId: 'm148uZCzocE' },
      { title: '7. By the fireplace|Reflexive verbs 3/redden [Goed Bezig bij het vuurtje] Dutch Lesson review', videoId: 'Iewt6EJz6kk' },
      { title: '8. Fireside repetitions | Reflexive verbs 1-2 [Goed Bezig bij het vuurtje] Dutch Lesson repetition', videoId: 'Id348oM-HdI' },
      { title: '9. Reflexive Verbs V3/redden – Dutch Workshop Part 8 Reflexieve werkwoorden [Goed Bezig]', videoId: 'e2ALkPMsQSk' },
      { title: '10. Reflexive Verbs V2 – Dutch Workshop Part 8 [Goed Bezig]', videoId: 'aOxnfnddk90' },
      { title: '11. Reflexive Verbs V1 – Dutch Workshop Part 8 [Goed Bezig]', videoId: 'y5ZPMCIEEMA' }
    ],
    vocab: [
      { nl: 'zich afvragen', tr: 'kendi kendine sormak / merak etmek', example: 'Ik vraag me af wanneer hij terugkomt.' },
      { nl: 'zich voelen', tr: 'hissetmek', example: 'Ik voel me vandaag een stuk beter.' },
      { nl: 'zich herinneren', tr: 'hatırlamak', example: 'Ik herinner me dat gesprek nog goed.' },
      { nl: 'zich redden', tr: 'idare etmek / başının çaresine bakmak', example: 'Red jij je wel in het Nederlands?' },
      { nl: 'zich vergissen', tr: 'yanılmak', example: 'Sorry, ik heb me vergist.' }
    ],
    grammar: [
      {
        rule: 'Özneye Göre Dönüşlük Zamiri (me, je, zich, ons)',
        desc: 'Dönüşlü fiillerde zamir özneyle uyumlu olur: ik -> me, jij/je -> je, hij/zij/u -> zich, wij/we -> ons, jullie -> je, zij -> zich.',
        example: 'Wij vragen ons af of dat klopt.'
      },
      {
        rule: 'Dönüşlü Fiillerin Perfectum Zamanı',
        desc: 'Dönüşlü fiiller geçmiş zamanda genellikle "hebben" yardımcı fiiliyle çekimlenir.',
        example: 'Ik heb me goed voorbereid.'
      }
    ],
    quiz: [
      {
        type: 'mcq',
        q: '"Wij vragen ___ af..." cümlesinde boşluğa hangi dönüşlük zamiri gelir?',
        options: ['A) ons', 'B) me', 'C) zich', 'D) je'],
        answer: 0,
        explanation: '"Wij" öznesi için dönüşlük zamiri "ons" olur.'
      },
      {
        type: 'fill',
        q: '"Bugün kendimi iyi hissediyorum" cümlesindeki dönüşlük zamirini yazınız.',
        sentence: 'Ik voel ___ vandaag goed.',
        hint: 'ik öznesine ait dönüşlük zamiri',
        answer: 'me',
        speech: 'Ik voel me vandaag goed.',
        explanation: '"Ik" ile kullanılan dönüşlük zamiri "me"dir.'
      },
      {
        type: 'order',
        q: 'Kelimeleri sıraya koyarak cümleyi kurun.',
        words: ['me', 'niet', 'Ik', 'meer.', 'herinner', 'dat'],
        answer: 'Ik herinner me dat niet meer.',
        explanation: 'Özne (Ik) + fiil (herinner) + dönüşlük zamiri (me) + nesne/olumsuzluk.'
      },
      {
        type: 'drill',
        prompt: 'Hollandaca iletişimde idare edebildiğini söyle.',
        nl: 'Ik red me wel in het Nederlands.',
        tr: 'Hollandacada idare edebiliyorum.'
      }
    ]
  },
  {
    id: 109,
    level: 'B1',
    title: 'Hollandaca Atölyesi Bölüm 9: Pasif Yapılar (Passieve Zinnen)',
    duration: '2 Video • B1',
    videoId: '9DgzuWCjuac',
    videos: [
      { title: '1. Dutch Workshop #9: Passive Structures Are Now Easy! [Goed bezig] Video 1', videoId: '9DgzuWCjuac' },
      { title: '2. How to use modal verbs with passive sentences? | Goed Bezig Dutch Workshop #9 video #4', videoId: 't3mnkUgTbEE' }
    ],
    vocab: [
      { nl: 'worden', tr: 'edilgen (pasif) şimdiki/geniş zaman yardımcı fiili', example: 'Het huis wordt dit jaar verbouwd.' },
      { nl: 'zijn', tr: 'edilgen geçmiş zaman yardımcı fiili', example: 'De brief is gisteren verstuurd.' },
      { nl: 'door', tr: 'tarafından (eylemi yapan özne için)', example: 'Het rapport wordt door het team geschreven.' },
      { nl: 'oplossen', tr: 'çözmek / çözümlemek', example: 'Het probleem moet snel opgelost worden.' },
      { nl: 'maken', tr: 'yapmak / hazırlamak', example: 'De afspraken worden op tijd gemaakt.' }
    ],
    grammar: [
      {
        rule: 'Şimdiki Zamanda Pasif: Worden + Ortacı',
        desc: 'Eylemin kimden çok neye yapıldığına odaklanıldığında "worden + voltooid deelwoord" kullanılır.',
        example: 'De pakketten worden vandaag bezorgd.'
      },
      {
        rule: 'Modal Fiillerle Pasif Cümleler',
        desc: 'Modal fiillerle pasif kurarken cümlede modal fiil, geçmiş zaman ortacı ve mastar "worden" birlikte yer alır.',
        example: 'De documenten moeten vandaag getekend worden.'
      }
    ],
    quiz: [
      {
        type: 'mcq',
        q: 'Şimdiki zamanda pasif cümle kurarken hangi yardımcı fiil kullanılır?',
        options: ['A) worden', 'B) kunnen', 'C) zullen', 'D) moeten'],
        answer: 0,
        explanation: 'Şimdiki ve geniş zamanda edilgen çatı "worden + ortacı" ile kurulur.'
      },
      {
        type: 'fill',
        q: 'Eylemi yapan kişiyi belirtmek için boşluğa uygun edatı yazınız.',
        sentence: 'De brief wordt ___ de directeur ondertekend.',
        hint: '-tarafından anlamındaki edat',
        answer: 'door',
        speech: 'De brief wordt door de directeur ondertekend.',
        explanation: 'Pasif cümlelerde eylemi gerçekleştiren kişi "door" ile ifade edilir.'
      },
      {
        type: 'order',
        q: 'Kelimeleri sıraya dizerek modal fiilli pasif cümle kurun.',
        words: ['worden.', 'moet', 'Het', 'opgelost', 'probleem'],
        answer: 'Het probleem moet opgelost worden.',
        explanation: 'Özne (Het probleem) + modal (moet) + ortaç (opgelost) + worden.'
      },
      {
        type: 'drill',
        prompt: 'Raporun bugün gönderilmesi gerektiğini söyle.',
        nl: 'Het rapport moet vandaag verstuurd worden.',
        tr: 'Raporun bugün gönderilmesi gerekiyor.'
      }
    ]
  }
];

export const WORKSHOP_COURSES: Chapter[] = RAW_WORKSHOP_COURSES.map((course) => ({
  ...course,
  videos: course.videos.map((v) => ({
    ...v,
    ...(VIDEO_PRACTICE_MAP[v.videoId] || {})
  }))
}));
