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
  },

  // Workshop 101
  'ch101:nieuw': {
    sentenceWithBlank: 'We zijn hier nog maar net ___.',
    correctUsage: 'nieuw',
    distractors: ['geen', 'huis', 'vinden'],
    explanation: '"Hier nieuw zijn" kalıbında sıfat olarak "nieuw" (yeni) kullanılır.'
  },
  'ch101:het huis': {
    sentenceWithBlank: 'Ons ___ is niet groot, maar wel gezellig.',
    correctUsage: 'huis',
    distractors: ['nieuw', 'tijd', 'geen'],
    explanation: '"Ons" iyelik zamiri "het" artikelli tekil isim ("huis") ile birlikte kullanılır.'
  },
  'ch101:hebben': {
    sentenceWithBlank: 'Ik ___ vandaag niet veel tijd.',
    correctUsage: 'heb',
    distractors: ['hebben', 'ben', 'vind'],
    explanation: '"Ik" öznesiyle "hebben" fiili "heb" şeklinde çekimlenir.'
  },
  'ch101:geen': {
    sentenceWithBlank: 'Ik heb ___ tijd vandaag.',
    correctUsage: 'geen',
    distractors: ['niet', 'nieuw', 'het'],
    explanation: 'Artikelsiz veya belirsiz isim öbeklerini ("tijd") olumsuz yaparken "geen" kullanılır.'
  },
  'ch101:vinden': {
    sentenceWithBlank: 'Wat ___ jij van deze cursus?',
    correctUsage: 'vind',
    distractors: ['vinden', 'heb', 'ben'],
    explanation: 'Soruda "jij" öznesinden önce fiil kök halinde ("vind") gelir.'
  },

  // Workshop 102
  'ch102:kunnen': {
    sentenceWithBlank: '___ jij vandaag even helpen?',
    correctUsage: 'Kun',
    distractors: ['Kunnen', 'Mag', 'Hoeft'],
    explanation: 'Yetenek veya rica sorusunda "jij" önünde "kunnen" fiili "Kun" biçimini alır.'
  },
  'ch102:mogen': {
    sentenceWithBlank: '___ ik hier even zitten?',
    correctUsage: 'Mag',
    distractors: ['Mogen', 'Kun', 'Ga'],
    explanation: 'İzin isterken "Mag ik...?" kalıbı kullanılır.'
  },
  'ch102:hoeven niet': {
    sentenceWithBlank: 'Je ___ vandaag ___ te werken.',
    correctUsage: 'hoeft ... niet',
    distractors: ['mag ... niet', 'moet ... niet', 'kunt ... geen'],
    explanation: '"Zorunda olmamak" anlamında "hoeven niet ... te" yapısı tercih edilir.'
  },
  'ch102:gaan': {
    sentenceWithBlank: 'Ik ___ morgen een mail sturen.',
    correctUsage: 'ga',
    distractors: ['gaan', 'zou', 'mag'],
    explanation: 'Gelecek planını anlatırken "Ik ga + mastar" yapısı kullanılır.'
  },
  'ch102:zouden': {
    sentenceWithBlank: '___ je mij kunnen helpen?',
    correctUsage: 'Zou',
    distractors: ['Zouden', 'Ga', 'Hoef'],
    explanation: 'Tekil "je" öznesiyle nazik rica kurarken "Zou je..." kullanılır.'
  },

  // Workshop 103
  'ch103:dat': {
    sentenceWithBlank: 'Ik denk ___ het morgen droog blijft.',
    correctUsage: 'dat',
    distractors: ['omdat', 'als', 'wanneer'],
    explanation: 'Düşünce aktaran yan cümleyi ana cümleye "dat" bağlar.'
  },
  'ch103:omdat': {
    sentenceWithBlank: 'Ik blijf thuis ___ ik moe ben.',
    correctUsage: 'omdat',
    distractors: ['dat', 'of', 'als'],
    explanation: 'Sebep bildiren yan cümle "omdat" (çünkü / -dığı için) ile kurulur.'
  },
  'ch103:of': {
    sentenceWithBlank: 'Ik weet niet ___ hij vandaag komt.',
    correctUsage: 'of',
    distractors: ['dat', 'omdat', 'wanneer'],
    explanation: 'Belirsizlik veya "-ıp -madığını" ifade ederken "of" kullanılır.'
  },
  'ch103:als': {
    sentenceWithBlank: '___ ik tijd heb, bel ik je.',
    correctUsage: 'Als',
    distractors: ['Omdat', 'Dat', 'Of'],
    explanation: 'Koşul bildiren yan cümle "Als" (Eğer / -dığında) ile başlar.'
  },
  'ch103:wanneer': {
    sentenceWithBlank: 'Ik weet niet ___ de trein vertrekt.',
    correctUsage: 'wanneer',
    distractors: ['omdat', 'dat', 'als'],
    explanation: 'Zaman sorusu içeren yan cümlelerde "wanneer" (ne zaman) kullanılır.'
  },

  // Workshop 104
  'ch104:om ... te': {
    sentenceWithBlank: 'Ik leer Nederlands ___ hier ___ werken.',
    correctUsage: 'om ... te',
    distractors: ['omdat ... te', 'dat ... te', 'voor ... te'],
    explanation: 'Amaç bildiren yan cümlelerde "om ... te + mastar" kalıbı kullanılır.'
  },
  'ch104:proberen': {
    sentenceWithBlank: 'Ik ___ elke dag te oefenen.',
    correctUsage: 'probeer',
    distractors: ['proberen', 'vergeet', 'belangrijk'],
    explanation: '"Ik" öznesiyle "proberen" fiili "probeer" olarak çekimlenir.'
  },
  'ch104:vergeten': {
    sentenceWithBlank: '___ niet om je huiswerk te maken.',
    correctUsage: 'Vergeet',
    distractors: ['Probeer', 'Belangrijk', 'Opbellen'],
    explanation: 'Emir kipinde "Unutma" demek için kök biçim "Vergeet" başa gelir.'
  },
  'ch104:belangrijk': {
    sentenceWithBlank: 'Het is ___ om veel te luisteren.',
    correctUsage: 'belangrijk',
    distractors: ['proberen', 'vergeten', 'opbellen'],
    explanation: '"Het is belangrijk om..." kalıbı "… yapmak önemlidir" anlamına gelir.'
  },
  'ch104:opbellen': {
    sentenceWithBlank: 'Ik ga haar morgen ___.',
    correctUsage: 'opbellen',
    distractors: ['bel op', 'op te bellen', 'vergeten'],
    explanation: '"Ik ga..." yardımcı fiiliyle ayrılabilir fiil cümle sonunda mastar ("opbellen") kalır.'
  },

  // Workshop 105
  'ch105:hebben / zijn': {
    sentenceWithBlank: 'Ik heb gisteren gewerkt en ___ thuisgebleven.',
    correctUsage: 'ben',
    distractors: ['heb', 'word', 'kan'],
    explanation: '"Thuisblijven" (evde kalmak) fiili Perfectum zamanda "zijn" yardımcı fiilini alır.'
  },
  'ch105:gisteren': {
    sentenceWithBlank: '___ heb ik een boek gelezen.',
    correctUsage: 'Gisteren',
    distractors: ['Gewerkt', 'Vertrokken', 'Verleden'],
    explanation: 'Dün gerçekleşen geçmiş eylem için zaman zarfı "Gisteren" başa gelir.'
  },
  'ch105:verleden tijd': {
    sentenceWithBlank: 'Vroeger ___ ik in een andere stad.',
    correctUsage: 'woonde',
    distractors: ['woon', 'gewoond', 'vertrokken'],
    explanation: 'Geçmişte devam eden durumlar için "imperfectum" ("woonde") kullanılır.'
  },
  'ch105:gewerkt': {
    sentenceWithBlank: 'Heb jij vandaag hard ___?',
    correctUsage: 'gewerkt',
    distractors: ['werken', 'werkte', 'vertrokken'],
    explanation: '"Heb jij..." Perfectum sorusunda fiilin ortacı ("gewerkt") cümle sonuna gelir.'
  },
  'ch105:vertrokken': {
    sentenceWithBlank: 'De trein is op tijd ___.',
    correctUsage: 'vertrokken',
    distractors: ['gewerkt', 'gisteren', 'vertrekken'],
    explanation: '"Is" yardımcı fiiliyle hareket fiilinin ortacı "vertrokken" kullanılır.'
  },

  // Workshop 106
  'ch106:die': {
    sentenceWithBlank: '___ man woont hier om de hoek.',
    correctUsage: 'Die',
    distractors: ['Dat', 'Dit', 'Wat'],
    explanation: '"De man" (de-kelime) için işaret zamiri "Die" kullanılır.'
  },
  'ch106:dat': {
    sentenceWithBlank: '___ boek vind ik erg interessant.',
    correctUsage: 'Dat',
    distractors: ['Die', 'Deze', 'Wie'],
    explanation: '"Het boek" (het-kelime) için işaret zamiri "Dat" seçilir.'
  },
  'ch106:deze / dit': {
    sentenceWithBlank: '___ cursus helpt mij enorm.',
    correctUsage: 'Deze',
    distractors: ['Dit', 'Dat', 'Wie'],
    explanation: '"De cursus" (de-kelime) için yakın işaret zamiri "Deze" olur.'
  },
  'ch106:waar + edat': {
    sentenceWithBlank: 'Het onderwerp ___ we praten is actueel.',
    correctUsage: 'waarover',
    distractors: ['die over', 'dat met', 'wie voor'],
    explanation: 'Cansız bir kavram hakkında konuşurken ("praten over") ilgi zarfı "waarover" oluşur.'
  },
  'ch106:wie / wat': {
    sentenceWithBlank: 'Degene ___ dat heeft gezegd, heeft gelijk.',
    correctUsage: 'wie',
    distractors: ['wat', 'dat', 'deze'],
    explanation: 'Kişiye gönderme yaparken "degene wie..." (veya "die") kullanılır.'
  },

  // Workshop 107
  'ch107:opstaan': {
    sentenceWithBlank: 'Ik ___ elke dag om zeven uur ___.',
    correctUsage: 'sta ... op',
    distractors: ['opsta ...', 'neem ... mee', 'bel ... op'],
    explanation: 'Düz cümlede ayrılabilir "opstaan" fiili ayrılır: "Ik sta ... op".'
  },
  'ch107:meenemen': {
    sentenceWithBlank: 'Neem je je paraplu ___?',
    correctUsage: 'mee',
    distractors: ['op', 'uit', 'af'],
    explanation: '"Meenemen" fiilinin ayrılan öneki "mee" cümle sonuna gider.'
  },
  'ch107:uitdoen / uitzetten': {
    sentenceWithBlank: 'Doe het licht even ___ als je weggaat.',
    correctUsage: 'uit',
    distractors: ['mee', 'op', 'af'],
    explanation: 'Işığı kapatmak anlamındaki "uitdoen" fiilinin öneki "uit"tir.'
  },
  'ch107:opbellen': {
    sentenceWithBlank: 'Ik bel je vanavond even ___.',
    correctUsage: 'op',
    distractors: ['uit', 'mee', 'af'],
    explanation: 'Telefonla aramak için "opbellen" ayrılır ve sona "op" gelir.'
  },
  'ch107:afspreken': {
    sentenceWithBlank: 'We spreken morgen om vijf uur ___.',
    correctUsage: 'af',
    distractors: ['op', 'mee', 'uit'],
    explanation: 'Buluşmak için sözleşmek anlamındaki "afspreken" fiilinde "af" cümle sonuna gider.'
  },

  // Workshop 108
  'ch108:zich afvragen': {
    sentenceWithBlank: 'Ik ___ wanneer hij terugkomt.',
    correctUsage: 'vraag me af',
    distractors: ['vraag zich af', 'voel me', 'herinner me'],
    explanation: '"Ik" öznesiyle "zich afvragen" fiili "vraag me af" biçiminde ayrılır.'
  },
  'ch108:zich voelen': {
    sentenceWithBlank: 'Ik ___ vandaag een stuk beter.',
    correctUsage: 'voel me',
    distractors: ['voel zich', 'voel ons', 'red me'],
    explanation: '"Ik" öznesinde "zich voelen" -> "ik voel me" olur.'
  },
  'ch108:zich herinneren': {
    sentenceWithBlank: 'Ik ___ dat gesprek nog goed.',
    correctUsage: 'herinner me',
    distractors: ['herinner zich', 'vergis me', 'vraag me af'],
    explanation: 'Bir şeyi hatırlamak için "Ik herinner me..." yapısı kullanılır.'
  },
  'ch108:zich redden': {
    sentenceWithBlank: 'Red jij ___ wel in het Nederlands?',
    correctUsage: 'je',
    distractors: ['me', 'zich', 'ons'],
    explanation: '"Jij" öznesi için dönüşlük zamiri "je" olur: "Red jij je wel...?"'
  },
  'ch108:zich vergissen': {
    sentenceWithBlank: 'Sorry, ik heb ___ vergist.',
    correctUsage: 'me',
    distractors: ['zich', 'ons', 'je'],
    explanation: '"Ik heb" ile dönüşlük zamiri "me" birlikte kullanılır.'
  },

  // Workshop 109
  'ch109:worden': {
    sentenceWithBlank: 'Het huis ___ dit jaar verbouwd.',
    correctUsage: 'wordt',
    distractors: ['worden', 'is', 'door'],
    explanation: 'Tekil "Het huis" öznesiyle şimdiki zaman pasif yardımcı fiili "wordt" olur.'
  },
  'ch109:zijn': {
    sentenceWithBlank: 'De brief ___ gisteren verstuurd.',
    correctUsage: 'is',
    distractors: ['wordt', 'heeft', 'door'],
    explanation: 'Tamamlanmış geçmiş pasif eylemlerde "zijn" ("is") yardımcı fiili kullanılır.'
  },
  'ch109:door': {
    sentenceWithBlank: 'Het rapport wordt ___ het team geschreven.',
    correctUsage: 'door',
    distractors: ['van', 'met', 'op'],
    explanation: 'Edilgen cümlede eylemi yapan özne "door" edatıyla belirtilir.'
  },
  'ch109:oplossen': {
    sentenceWithBlank: 'Het probleem moet snel ___ worden.',
    correctUsage: 'opgelost',
    distractors: ['oplossen', 'gemaakt', 'door'],
    explanation: 'Pasif cümlede "worden" önünde fiilin ortacı ("opgelost") yer alır.'
  },
  'ch109:maken': {
    sentenceWithBlank: 'De afspraken worden op tijd ___.',
    correctUsage: 'gemaakt',
    distractors: ['maken', 'opgelost', 'door'],
    explanation: '"Worden" ile birlikte "maken" fiilinin ortacı "gemaakt" kullanılır.'
  }
};
