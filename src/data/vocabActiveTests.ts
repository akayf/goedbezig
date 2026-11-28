export interface VocabUsageChallenge {
  sentenceWithBlank: string;
  correctUsage: string;
  distractors: [string, string, string];
  explanation: string;
}

export const VOCAB_USAGE_TESTS: Record<string, VocabUsageChallenge> = {
  // Chapter 1
  'ch1:hallo': {
    sentenceWithBlank: '___, ik ben Ahsen.',
    correctUsage: 'Hallo',
    distractors: ['Tot ziens', 'Dank je wel', 'Alsjeblieft'],
    explanation: 'Kendini tanıtırken selamlaşma amacıyla "Hallo" kullanılır.'
  },
  'ch1:goedemorgen': {
    sentenceWithBlank: '___, hoe gaat het?',
    correctUsage: 'Goedemorgen',
    distractors: ['Tot ziens', 'Dank je wel', 'Alsjeblieft'],
    explanation: 'Sabah saatlerinde selam vermek için "Goedemorgen" (Günaydın) denir.'
  },
  'ch1:dank je wel': {
    sentenceWithBlank: '___ voor je hulp.',
    correctUsage: 'Dank je wel',
    distractors: ['Goedemorgen', 'Hallo', 'Tot ziens'],
    explanation: 'Birinin yardımı için teşekkür ederken "Dank je wel voor..." kalıbı kullanılır.'
  },
  'ch1:alsjeblieft': {
    sentenceWithBlank: 'Een koffie, ___.',
    correctUsage: 'alsjeblieft',
    distractors: ['tot ziens', 'goedemorgen', 'hallo'],
    explanation: 'Sipariş verirken veya ricada bulunurken cümlenin sonuna "alsjeblieft" (lütfen) eklenir.'
  },
  'ch1:tot ziens': {
    sentenceWithBlank: 'Fijne dag en ___!',
    correctUsage: 'tot ziens',
    distractors: ['alsjeblieft', 'hallo', 'dank je wel'],
    explanation: 'Ayrılırken iyi günler dileyip vedalaşmak için "tot ziens" kullanılır.'
  },

  // Chapter 2
  'ch2:laten': {
    sentenceWithBlank: '___ we beginnen met de les.',
    correctUsage: 'Laten',
    distractors: ['Zullen', 'Jammer', 'Geven'],
    explanation: '"Laten we + yalın fiil" kalıbı "Hadi ... yapalım" önerisi kurar.'
  },
  'ch2:zullen': {
    sentenceWithBlank: '___ we koffie drinken?',
    correctUsage: 'Zullen',
    distractors: ['Laten', 'Hoeven', 'Mogen'],
    explanation: 'Soru formunda teklif sunarken "Zullen we ...?" kullanılır.'
  },
  'ch2:wat jammer': {
    sentenceWithBlank: 'Kun je niet komen? ___!',
    correctUsage: 'Wat jammer',
    distractors: ['Eet smakelijk', 'Het geeft niet', 'Alsjeblieft'],
    explanation: 'Olumsuz bir habere üzüntü bildirmek için "Wat jammer!" (Ne yazık!) denir.'
  },
  'ch2:het geeft niet': {
    sentenceWithBlank: '___, het is al goed.',
    correctUsage: 'Het geeft niet',
    distractors: ['Wat jammer', 'Eet smakelijk', 'Laten we'],
    explanation: 'Özür veya küçük bir aksaklık karşısında "Sorun değil" demek için "Het geeft niet" kullanılır.'
  },
  'ch2:eet smakelijk': {
    sentenceWithBlank: 'Het eten is klaar, ___!',
    correctUsage: 'eet smakelijk',
    distractors: ['wat jammer', 'het geeft niet', 'tot ziens'],
    explanation: 'Yemek hazır olduğunda "Afiyet olsun" demek için "eet smakelijk" söylenir.'
  },

  // Chapter 3
  'ch3:veel': {
    sentenceWithBlank: 'Ik heb ___ werk te doen.',
    correctUsage: 'veel',
    distractors: ['huis', 'uil', 'meneer'],
    explanation: 'Sayılamayan isimlerle "çok" anlamında "veel" kullanılır.'
  },
  'ch3:huis': {
    sentenceWithBlank: 'Mijn ___ is in Rotterdam.',
    correctUsage: 'huis',
    distractors: ['uil', 'veel', 'goed'],
    explanation: '"Mijn huis" (Benim evim) iyelik zamiriyle uyumlu tekil isimdir.'
  },
  'ch3:uil': {
    sentenceWithBlank: 'De ___ zit in de boom.',
    correctUsage: 'uil',
    distractors: ['veel', 'goed', 'meneer'],
    explanation: 'Ağaçta oturan canlıyı ("De uil" = Baykuş) ifade eder.'
  },
  'ch3:goed': {
    sentenceWithBlank: 'Dat is erg ___!',
    correctUsage: 'goed',
    distractors: ['huis', 'uil', 'meneer'],
    explanation: '"erg goed" (çok iyi) sıfat öbeği oluşturur.'
  },
  'ch3:meneer': {
    sentenceWithBlank: 'Goedemorgen ___ Jansen.',
    correctUsage: 'meneer',
    distractors: ['veel', 'huis', 'uil'],
    explanation: 'Soyadıyla resmi hitap ederken "meneer" (Bay) kullanılır.'
  },

  // Chapter 4
  'ch4:moeten': {
    sentenceWithBlank: 'Ik ___ vandaag werken.',
    correctUsage: 'moet',
    distractors: ['moeten', 'mag', 'hoef'],
    explanation: '"Ik" öznesiyle "moeten" fiili "moet" olarak çekimlenir.'
  },
  'ch4:kunnen': {
    sentenceWithBlank: '___ jij Nederlands spreken?',
    correctUsage: 'Kun',
    distractors: ['Kunnen', 'Moet', 'Hoef'],
    explanation: 'Soruda "jij" öznesinden önce "kunnen" fiili "Kun" (veya Kunt) biçimini alır.'
  },
  'ch4:willen': {
    sentenceWithBlank: 'Ik ___ een kopje koffie.',
    correctUsage: 'wil',
    distractors: ['willen', 'wilt', 'mag'],
    explanation: '"Ik" öznesiyle "willen" fiili "-t" almadan "wil" şeklinde çekimlenir.'
  },
  'ch4:mogen': {
    sentenceWithBlank: '___ ik hier zitten?',
    correctUsage: 'Mag',
    distractors: ['Mogen', 'Moet', 'Wil'],
    explanation: 'İzin isterken "Mag ik...?" kalıbı kullanılır.'
  },
  'ch4:hoeven': {
    sentenceWithBlank: 'Je ___ niet te komen.',
    correctUsage: 'hoeft',
    distractors: ['hoeven', 'mag', 'wil'],
    explanation: '"Je" öznesiyle "hoeven" fiili "hoeft" olur ve "niet te" ile zorunluluk olmadığını bildirir.'
  },

  // Chapter 5
  'ch5:dat': {
    sentenceWithBlank: 'Ik denk ___ het gaat regenen.',
    correctUsage: 'dat',
    distractors: ['omdat', 'als', 'wanneer'],
    explanation: 'Düşünülen veya aktarılan cümle "dat" bağlacıyla bağlanır.'
  },
  'ch5:omdat': {
    sentenceWithBlank: 'Ik blijf thuis ___ ik ziek ben.',
    correctUsage: 'omdat',
    distractors: ['dat', 'of', 'als'],
    explanation: 'Evde kalmanın nedenini açıklamak için "omdat" (çünkü) kullanılır.'
  },
  'ch5:als': {
    sentenceWithBlank: '___ het regent, blijf ik binnen.',
    correctUsage: 'Als',
    distractors: ['Omdat', 'Dat', 'Of'],
    explanation: 'Koşul bildiren yan cümle "Als" (Eğer) ile başlar.'
  },
  'ch5:of': {
    sentenceWithBlank: 'Ik weet niet ___ hij komt.',
    correctUsage: 'of',
    distractors: ['dat', 'omdat', 'wanneer'],
    explanation: 'Emin olunmayan durumlarda "-ip -mediğini" anlamında "of" seçilir.'
  },
  'ch5:wanneer': {
    sentenceWithBlank: '___ kom je op bezoek?',
    correctUsage: 'Wanneer',
    distractors: ['Omdat', 'Dat', 'Of'],
    explanation: 'Zaman sorusu sorarken "Wanneer" (Ne zaman) kullanılır.'
  },

  // Chapter 6
  'ch6:vandaag': {
    sentenceWithBlank: '___ ga ik naar het werk.',
    correctUsage: 'Vandaag',
    distractors: ['Helaas', 'Daarna', 'Soms'],
    explanation: 'Şimdiki/bugünkü planı belirtmek için "Vandaag" (Bugün) kullanılır.'
  },
  'ch6:morgen': {
    sentenceWithBlank: '___ heb ik een afspraak.',
    correctUsage: 'Morgen',
    distractors: ['Daarna', 'Helaas', 'Soms'],
    explanation: 'Gelecek güne ait randevu için "Morgen" (Yarın) seçilir.'
  },
  'ch6:soms': {
    sentenceWithBlank: '___ drink ik koffie in de stad.',
    correctUsage: 'Soms',
    distractors: ['Morgen', 'Daarna', 'Helaas'],
    explanation: 'Ara sıra yapılan alışkanlıklar için "Soms" (Bazen) kullanılır.'
  },
  'ch6:daarna': {
    sentenceWithBlank: 'We eten eerst, ___ gaan we wandelen.',
    correctUsage: 'daarna',
    distractors: ['helaas', 'soms', 'vandaag'],
    explanation: '"Eerst ... daarna ..." sıralaması "önce ... ondan sonra ..." anlamını verir.'
  },
  'ch6:helaas': {
    sentenceWithBlank: '___ kan ik niet komen.',
    correctUsage: 'Helaas',
    distractors: ['Daarna', 'Soms', 'Morgen'],
    explanation: 'Gelememe durumunu nazikçe ifade ederken "Helaas" (Maalesef) kullanılır.'
  },

  // Chapter 7
  'ch7:zich afvragen': {
    sentenceWithBlank: 'Ik ___ of het vandaag droog blijft.',
    correctUsage: 'vraag me af',
    distractors: ['vraag zich af', 'voel me', 'vergis me'],
    explanation: '"Ik" öznesiyle "zich afvragen" fiili "vraag me af" olarak çekimlenir ve ayrılır.'
  },
  'ch7:zich voelen': {
    sentenceWithBlank: 'Ik ___ vandaag veel beter.',
    correctUsage: 'voel me',
    distractors: ['voel zich', 'voel ons', 'vraag me'],
    explanation: '"Ik" öznesi için dönüşlük zamiri "me" olur: "ik voel me".'
  },
  'ch7:zich herinneren': {
    sentenceWithBlank: 'Ik ___ zijn naam niet meer.',
    correctUsage: 'herinner me',
    distractors: ['herinner zich', 'vergis me', 'voel me'],
    explanation: 'Bir ismi hatırlamaktan söz ederken "herinner me" kullanılır.'
  },
  'ch7:zich vergissen': {
    sentenceWithBlank: 'Sorry, ik ___ in de tijd.',
    correctUsage: 'vergis me',
    distractors: ['vergis zich', 'voel me', 'herinner me'],
    explanation: 'Zamanı veya hesabı şaşırmak "zich vergissen in..." yapısıyla ifade edilir.'
  },
  'ch7:zich zorgen maken': {
    sentenceWithBlank: 'Je hoeft je geen ___ te maken.',
    correctUsage: 'zorgen',
    distractors: ['vragen', 'voelen', 'vergissen'],
    explanation: '"Zich zorgen maken" sabit kalıptır ve "endişelenmek" demektir.'
  },

  // Chapter 8
  'ch8:zin hebben in': {
    sentenceWithBlank: 'Ik ___ een kopje koffie.',
    correctUsage: 'heb zin in',
    distractors: ['heb zin op', 'ben zin in', 'heb zin voor'],
    explanation: '"Zin hebben in" kalıbında her zaman "in" edatı kullanılır.'
  },
  'ch8:recht hebben op': {
    sentenceWithBlank: 'Iedereen ___ vakantie.',
    correctUsage: 'heeft recht op',
    distractors: ['heeft recht in', 'heeft recht voor', 'is recht op'],
    explanation: '"Recht hebben op" bir şeye hakkı olmak demektir ve "op" edatıyla kurulur.'
  },
  'ch8:bang zijn voor': {
    sentenceWithBlank: 'Zij ___ honden.',
    correctUsage: 'is bang voor',
    distractors: ['heeft bang voor', 'is bang op', 'is bang in'],
    explanation: '"Bang zijn voor" kalıbında "zijn" fiili ve "voor" edatı birlikte kullanılır.'
  },
  'ch8:houden van': {
    sentenceWithBlank: 'Ik ___ reizen en talen leren.',
    correctUsage: 'hou van',
    distractors: ['hou op', 'hou in', 'hou voor'],
    explanation: 'Sevmek/hoşlanmak anlamındaki "houden" fiili "van" edatını alır.'
  },
  'ch8:rekenen op': {
    sentenceWithBlank: 'Je kunt altijd ___ rekenen.',
    correctUsage: 'op mij',
    distractors: ['in mij', 'van mij', 'voor mij'],
    explanation: '"Rekenen op iemand" birine güvenmek anlamına gelir.'
  },

  // Chapter 9
  'ch9:worden': {
    sentenceWithBlank: 'Het huis ___ geverfd.',
    correctUsage: 'wordt',
    distractors: ['worden', 'heeft', 'bent'],
    explanation: 'Tekil özne (Het huis) ile şimdiki zaman pasif yardımcı fiili "wordt" olur.'
  },
  'ch9:door': {
    sentenceWithBlank: 'De brief wordt ___ de bakker geschreven.',
    correctUsage: 'door',
    distractors: ['met', 'van', 'naar'],
    explanation: 'Pasif cümlede eylemi yapan kişi "door" (... tarafından) edatıyla belirtilir.'
  },
  'ch9:de uitnodiging': {
    sentenceWithBlank: '___ wordt morgen gestuurd.',
    correctUsage: 'De uitnodiging',
    distractors: ['Het rapport', 'Herstellen', 'Door'],
    explanation: 'Gönderilecek olan "davetiye" anlamında "De uitnodiging" kullanılır.'
  },
  'ch9:het rapport': {
    sentenceWithBlank: '___ is gisteren geschreven.',
    correctUsage: 'Het rapport',
    distractors: ['De uitnodiging', 'Herstellen', 'Worden'],
    explanation: 'Yazılan belgeyi ("Het rapport" = rapor) ifade eder.'
  },
  'ch9:herstellen': {
    sentenceWithBlank: 'De weg wordt volgende week ___.',
    correctUsage: 'hersteld',
    distractors: ['herstellen', 'geschreven', 'geverfd'],
    explanation: 'Pasif cümlede "wordt" sonrası fiilin ortaç (voltooid deelwoord) biçimi "hersteld" gelir.'
  },

  // Chapter 10
  'ch10:de vergadering': {
    sentenceWithBlank: '___ begint om 10:00 uur.',
    correctUsage: 'De vergadering',
    distractors: ['De bijlage', 'Terugkoppelen', 'Afstemmen'],
    explanation: 'Saat 10:00’da başlayan iş etkinliği "De vergadering" (toplantı) olur.'
  },
  'ch10:het overleg': {
    sentenceWithBlank: 'We hebben kort ___ met het team.',
    correctUsage: 'overleg',
    distractors: ['bijlage', 'afstemmen', 'terugkoppelen'],
    explanation: 'Ekiple yapılan kısa görüşme "kort overleg" olarak ifade edilir.'
  },
  'ch10:de bijlage': {
    sentenceWithBlank: 'Zie ___ voor meer informatie.',
    correctUsage: 'de bijlage',
    distractors: ['de vergadering', 'het overleg', 'afstemmen'],
    explanation: 'E-postalarda ekli dosyaya yönlendirmek için "Zie de bijlage" denir.'
  },
  'ch10:afstemmen': {
    sentenceWithBlank: 'Laten we dit morgen samen ___.',
    correctUsage: 'afstemmen',
    distractors: ['stemmen af', 'bijlage', 'vergadering'],
    explanation: '"Laten we..." yapısından sonra ayrılabilir fiil cümle sonunda bitişik (afstemmen) kalır.'
  },
  'ch10:terugkoppelen': {
    sentenceWithBlank: 'Ik ___ dit zo snel mogelijk naar je ___.',
    correctUsage: 'koppel ... terug',
    distractors: ['terugkoppel ...', 'stem ... af', 'overleg ...'],
    explanation: 'Düz cümlede "terugkoppelen" fiili ayrılır: "Ik koppel ... terug".'
  },

  // Chapter 11
  'ch11:de krant': {
    sentenceWithBlank: 'Ik lees elke ochtend ___.',
    correctUsage: 'de krant',
    distractors: ['de verkiezingen', 'de samenleving', 'het nieuws'],
    explanation: 'Her sabah basılı olarak okunan yayın "de krant" (gazete) olur.'
  },
  'ch11:het nieuws': {
    sentenceWithBlank: 'Heb je ___ van vandaag gezien?',
    correctUsage: 'het nieuws',
    distractors: ['de krant', 'het artikel', 'de samenleving'],
    explanation: 'Televizyonda/medyada izlenen güncel haberler "het nieuws" ile ifade edilir.'
  },
  'ch11:de verkiezingen': {
    sentenceWithBlank: '___ vinden volgende maand plaats.',
    correctUsage: 'De verkiezingen',
    distractors: ['Het artikel', 'De krant', 'Het nieuws'],
    explanation: 'Çoğul fiil "vinden plaats" çoğul özne olan "De verkiezingen" ile uyumludur.'
  },
  'ch11:het artikel': {
    sentenceWithBlank: 'Dit ___ gaat over de economie.',
    correctUsage: 'artikel',
    distractors: ['krant', 'nieuws', 'verkiezingen'],
    explanation: '"Dit" işaret sıfatı "het" artikelli tekil isimle ("artikel") kullanılır.'
  },
  'ch11:de samenleving': {
    sentenceWithBlank: 'Taal is erg belangrijk in ___.',
    correctUsage: 'de samenleving',
    distractors: ['het artikel', 'de krant', 'de verkiezingen'],
    explanation: 'Dilin önem taşıdığı sosyal yapı "de samenleving" (toplum) demektir.'
  },

  // Chapter 12
  'ch12:het lied': {
    sentenceWithBlank: 'Dit is mijn favoriete ___.',
    correctUsage: 'lied',
    distractors: ['tekst', 'geloven', 'dankbaar'],
    explanation: 'Favori müzik parçası anlamında "het lied" kullanılır.'
  },
  'ch12:de tekst': {
    sentenceWithBlank: 'Ik zing ___ mee.',
    correctUsage: 'de tekst',
    distractors: ['het lied', 'de droom', 'dankbaar'],
    explanation: 'Şarkının sözlerine eşlik ederken "de tekst" (metin/söz) seçilir.'
  },
  'ch12:geloven': {
    sentenceWithBlank: 'Je moet in jezelf ___.',
    correctUsage: 'geloven',
    distractors: ['geloof', 'dankbaar', 'de droom'],
    explanation: '"Moet" modal fiilinden sonra ana fiil yalın (geloven) halde cümle sonuna gider.'
  },
  'ch12:de droom': {
    sentenceWithBlank: 'Mijn ___ is om vloeiend Nederlands te spreken.',
    correctUsage: 'droom',
    distractors: ['lied', 'tekst', 'dankbaar'],
    explanation: 'Geleceğe dair büyük hedef/hayal anlamında "Mijn droom" kullanılır.'
  },
  'ch12:dankbaar': {
    sentenceWithBlank: 'Ik ben ___ voor alles.',
    correctUsage: 'dankbaar',
    distractors: ['geloven', 'de droom', 'het lied'],
    explanation: '"Ik ben..." sonrası minnettarlık bildiren sıfat "dankbaar" gelir.'
  },

  // Chapter 13
  'ch13:de ervaring': {
    sentenceWithBlank: 'Ik heb veel ___ in deze sector.',
    correctUsage: 'ervaring',
    distractors: ['sollicitatie', 'netwerk', 'cv'],
    explanation: 'Sektördeki birikim "veel ervaring" (çok tecrübe) şeklinde ifade edilir.'
  },
  'ch13:de sollicitatie': {
    sentenceWithBlank: 'Mijn ___ is goed gegaan.',
    correctUsage: 'sollicitatie',
    distractors: ['ervaring', 'ondersteuning', 'cv'],
    explanation: 'Başvuru ve görüşme süreci için "Mijn sollicitatie" kullanılır.'
  },
  'ch13:het cv': {
    sentenceWithBlank: 'Ik moet mijn ___ bijwerken.',
    correctUsage: 'cv',
    distractors: ['ondersteuning', 'netwerk', 'sollicitatie'],
    explanation: 'Güncellenen ("bijwerken") belge "mijn cv" (özgeçmiş) olur.'
  },
  'ch13:het netwerk': {
    sentenceWithBlank: 'Een goed ___ helpt bij het vinden van werk.',
    correctUsage: 'netwerk',
    distractors: ['cv', 'sollicitatie', 'ondersteuning'],
    explanation: 'İş bulmaya yardımcı olan çevre "Een goed netwerk"tir.'
  },
  'ch13:de ondersteuning': {
    sentenceWithBlank: 'Stichting UAF biedt ___ aan studenten.',
    correctUsage: 'ondersteuning',
    distractors: ['sollicitatie', 'cv', 'ervaring'],
    explanation: 'Bir kurumun öğrencilere sunduğu yardım "ondersteuning" (destek) kelimesidir.'
  },

  // Chapter 14
  'ch14:het succes': {
    sentenceWithBlank: 'Gefeliciteerd met je ___!',
    correctUsage: 'succes',
    distractors: ['doorzetter', 'bereiken', 'motivatie'],
    explanation: 'Birini tebrik ederken "Gefeliciteerd met je succes!" denir.'
  },
  'ch14:de motivatie': {
    sentenceWithBlank: 'Haar verhaal geeft mij veel ___.',
    correctUsage: 'motivatie',
    distractors: ['doorzetter', 'bereiken', 'doel'],
    explanation: 'Başarı hikâyesinin insana verdiği itici güç "motivatie" olur.'
  },
  'ch14:het doel': {
    sentenceWithBlank: 'Mijn ___ is om mijn B2-examen te halen.',
    correctUsage: 'doel',
    distractors: ['succes', 'doorzetter', 'bereiken'],
    explanation: 'Ulaşılmak istenen B2 sınavı "Mijn doel" (hedefim) ifadesiyle belirtilir.'
  },
  'ch14:de doorzetter': {
    sentenceWithBlank: 'Hij geeft nooit op, hij is een echte ___.',
    correctUsage: 'doorzetter',
    distractors: ['doel', 'succes', 'motivatie'],
    explanation: 'Asla pes etmeyen azimli kişi "een echte doorzetter" olarak tanımlanır.'
  },
  'ch14:bereiken': {
    sentenceWithBlank: 'Met hard werken kun je je doelen ___.',
    correctUsage: 'bereiken',
    distractors: ['bereikt', 'succes', 'doorzetter'],
    explanation: '"Kun je" modal yapısından sonra hedefe ulaşmak anlamındaki mastar fiil "bereiken" gelir.'
  }
};
