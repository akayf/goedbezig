import { QuizItem, VideoSentence } from '../types/curriculum';

export interface VideoPracticeContent {
  summary: string;
  sentences: VideoSentence[];
  exercises: QuizItem[];
}

export const VIDEO_PRACTICE_A: Record<string, VideoPracticeContent> = {
  // Chapter 1: Hollandaca Öğreniyoruz
  TSI_w2PPOcQ: {
    summary:
      'Yeni başlayanlar için kanal haritası: Hollandaca öğrenme adımları, temel motivasyon kalıpları ve günlük çalışma düzeni.',
    sentences: [
      { nl: 'We gaan stap voor stap Nederlands leren.', tr: 'Adım adım Hollandaca öğreneceğiz.', focus: 'stap voor stap' },
      { nl: 'Goed bezig, blijf elke dag oefenen!', tr: 'Harika gidiyorsun, her gün pratik yapmaya devam et!', focus: 'goed bezig' },
      { nl: 'Begin met korte en duidelijke zinnen.', tr: 'Kısa ve net cümlelerle başla.', focus: 'korte zinnen' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: "Hollandaca 'Goed bezig!' ifadesi Türkçe ne anlama gelir?",
        options: ['A) Görüşürüz', 'B) Harika gidiyorsun / Aferin', 'C) Anlamadım', 'D) Geç kaldım'],
        answer: 1,
        explanation: "'Goed bezig!' birini çabası ve başarısı için takdir etmek amacıyla kullanılır."
      },
      {
        type: 'fill',
        q: 'Cümledeki boşluğu videodaki kalıpla tamamlayın.',
        sentence: 'We leren Nederlands ___ voor stap.',
        hint: 'Adım anlamına gelen kelime',
        answer: 'stap',
        speech: 'We leren Nederlands stap voor stap.',
        explanation: "'Stap voor stap' kalıbı 'adım adım' demektir."
      },
      {
        type: 'order',
        q: 'Kelimeleri sıralayarak çalışma cümlesini kurun.',
        words: ['elke', 'dag', 'Ik', 'oefen', 'Nederlands.'],
        answer: 'Ik oefen elke dag Nederlands.',
        explanation: 'Özne + Fiil + Zaman Zarfı + Nesne sıralaması takip edilir.'
      }
    ]
  },
  Tk9pqRNVSoc: {
    summary:
      'Kendini tanıtma 1: Adını söyleme, geldiğin ülkeyi belirtme ve yaşadığın şehri ifade etme kalıpları.',
    sentences: [
      { nl: 'Hallo, ik heet Ahmet en ik kom uit Turkije.', tr: 'Merhaba, adım Ahmet ve Türkiye’den geliyorum.', focus: 'ik heet / kom uit' },
      { nl: 'Ik woon nu twee jaar in Amsterdam.', tr: 'Şimdi iki yıldır Amsterdam’da yaşıyorum.', focus: 'ik woon in' },
      { nl: 'Aangenaam kennis te maken!', tr: 'Tanıştığımıza memnun oldum!', focus: 'aangenaam' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: "Kendinizi tanıtırken 'Türkiye’den geliyorum' demek için hangi kalıp kullanılır?",
        options: ['A) Ik woon uit Turkije', 'B) Ik kom uit Turkije', 'C) Ik ben uit wonen', 'D) Ik heet Turkije'],
        answer: 1,
        explanation: "Bir ülkeden/şehirden gelmek 'komen uit' (ik kom uit ...) yapısıyla ifade edilir."
      },
      {
        type: 'fill',
        q: 'Tanışma cümlesindeki boşluğu doldurun.',
        sentence: 'Hallo, ik ___ Elif en ik woon in Rotterdam.',
        hint: 'Adım ... demek için heten fiilini çekimle',
        answer: 'heet',
        speech: 'Hallo, ik heet Elif en ik woon in Rotterdam.',
        explanation: "'Ik heet...' kendimizi tanıtırken adımızı söylemenin en yaygın yoludur."
      },
      {
        type: 'drill',
        prompt: 'Yeni tanıştığın birine memnuniyetini söyle.',
        nl: 'Aangenaam kennis te maken!',
        tr: 'Tanıştığımıza memnun oldum!'
      }
    ]
  },
  vimOSeC7ZlU: {
    summary:
      'Kendini tanıtma 2: Yaş, konuştuğun diller, meslek ve hobiler hakkında bilgi verme.',
    sentences: [
      { nl: 'Ik ben achtentwintig jaar oud.', tr: 'Yirmi sekiz yaşındayım.', focus: 'jaar oud' },
      { nl: 'Ik spreek Turks, Engels en een beetje Nederlands.', tr: 'Türkçe, İngilizce ve biraz Hollandaca konuşuyorum.', focus: 'een beetje' },
      { nl: 'In mijn vrije tijd lees ik graag boeken.', tr: 'Boş zamanlarımda kitap okumayı severim.', focus: 'vrije tijd' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: "'Biraz Hollandaca konuşuyorum' ifadesinin doğru karşılığı hangisidir?",
        options: [
          'A) Ik spreek veel Nederlands',
          'B) Ik spreek een beetje Nederlands',
          'C) Ik leer geen Nederlands',
          'D) Ik versta alles'
        ],
        answer: 1,
        explanation: "'Een beetje' biraz anlamında kullanılır."
      },
      {
        type: 'fill',
        q: 'Boş zaman anlamına gelen kelimeyi yazın.',
        sentence: 'In mijn vrije ___ luister ik naar muziek.',
        hint: 'Zaman anlamına gelen kelime',
        answer: 'tijd',
        speech: 'In mijn vrije tijd luister ik naar muziek.',
        explanation: "'In mijn vrije tijd' kalıbı 'boş zamanlarımda' demektir."
      },
      {
        type: 'order',
        q: 'Kelimeleri sıralayarak yaşınızı söyleyen cümleyi kurun.',
        words: ['dertig', 'ben', 'Ik', 'oud.', 'jaar'],
        answer: 'Ik ben dertig jaar oud.',
        explanation: "Yaş söylerken 'zijn' fiili (Ik ben ... jaar oud) kullanılır."
      }
    ]
  },
  OUoL6GgdeQI: {
    summary:
      'Tanışma soruları 1: Karşımızdakine adını, memleketini, yaşadığı yeri ve yaşını sorma.',
    sentences: [
      { nl: 'Hoe heet je en waar kom je vandaan?', tr: 'Adın ne ve nereden geliyorsun?', focus: 'waar ... vandaan' },
      { nl: 'Waar woon je op dit moment?', tr: 'Şu anda nerede yaşıyorsun?', focus: 'waar woon je' },
      { nl: 'Hoe oud ben je eigenlijk?', tr: 'Aslında kaç yaşındasın?', focus: 'hoe oud' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: "'Nereden geliyorsun?' sorusu Hollandaca nasıl sorulur?",
        options: ['A) Waar woon je?', 'B) Waar kom je vandaan?', 'C) Hoe gaat het?', 'D) Wat doe je?'],
        answer: 1,
        explanation: "'Waar kom je vandaan?' köken ve memleket sormak için kullanılır."
      },
      {
        type: 'fill',
        q: 'Soru kelimesini tamamlayın.',
        sentence: '___ woon je in Nederland?',
        hint: 'Nerede anlamına gelen soru kelimesi',
        answer: 'Waar',
        speech: 'Waar woon je in Nederland?',
        explanation: "'Waar' nerede demektir."
      },
      {
        type: 'order',
        q: 'Soru cümlesini doğru sırayla oluşturun.',
        words: ['je', 'vandaan?', 'kom', 'Waar'],
        answer: 'Waar kom je vandaan?',
        explanation: 'Soru kelimesi (Waar) + Fiil (kom) + Özne (je) + Edat (vandaan).'
      }
    ]
  },
  'dFPrUIfW-Uk': {
    summary:
      'Tanışma soruları 2: Hobiler, aile, kardeşler ve sohbeti sürdüren nazik sorular.',
    sentences: [
      { nl: 'Wat zijn jouw hobby’s in het weekend?', tr: 'Hafta sonları hobilerin nelerdir?', focus: 'wat zijn' },
      { nl: 'Heb je broers of zussen?', tr: 'Erkek veya kız kardeşin var mı?', focus: 'broers of zussen' },
      { nl: 'Hoe gaat het vandaag met jou?', tr: 'Bugün nasılsın?', focus: 'hoe gaat het' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: "'Erkek veya kız kardeşin var mı?' sorusunun karşılığı nedir?",
        options: [
          'A) Heb je kinderen?',
          'B) Heb je broers of zussen?',
          'C) Waar werkt je familie?',
          'D) Hoe heet je vriend?'
        ],
        answer: 1,
        explanation: "'Broers' erkek kardeşler, 'zussen' kız kardeşler demektir."
      },
      {
        type: 'fill',
        q: 'Hal hatır sorusunu tamamlayın.',
        sentence: 'Hoe ___ het met je?',
        hint: 'gaan fiilinin 3. tekil çekimi',
        answer: 'gaat',
        speech: 'Hoe gaat het met je?',
        explanation: "'Hoe gaat het met je?' en temel hal hatır sorma kalıbıdır."
      },
      {
        type: 'drill',
        prompt: 'Karşındakine boş zamanlarında ne yaptığını sor.',
        nl: 'Wat doe je graag in je vrije tijd?',
        tr: 'Boş zamanlarında ne yapmayı seversin?'
      }
    ]
  },

  // Chapter 2: Hayat Kurtaran Cümleler
  '8GmqZ_8uha8': {
    summary:
      'Hayat kurtaran ifadeler 1: Anlamadığınızda yardım isteme, tekrar ettirme ve yavaş konuşulmasını rica etme.',
    sentences: [
      { nl: 'Sorry, ik begrijp het niet helemaal.', tr: 'Affedersiniz, tam olarak anlamadım.', focus: 'begrijp het niet' },
      { nl: 'Kunt u dat alstublieft herhalen?', tr: 'Bunu lütfen tekrar edebilir misiniz?', focus: 'herhalen' },
      { nl: 'Kunt u iets langzamer spreken?', tr: 'Biraz daha yavaş konuşabilir misiniz?', focus: 'langzamer' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: "Karşınızdaki hızlı konuştuğunda 'Biraz daha yavaş konuşabilir misiniz?' nasıl dersiniz?",
        options: [
          'A) Kunt u sneller praten?',
          'B) Kunt u iets langzamer spreken?',
          'C) Ik weet het zeker.',
          'D) Tot volgende week.'
        ],
        answer: 1,
        explanation: "'Iets langzamer' biraz daha yavaş anlamındadır."
      },
      {
        type: 'fill',
        q: 'Tekrar istemek için eksik fiili yazın.',
        sentence: 'Kunt u dat nog een keer ___?',
        hint: 'Tekrar etmek fiili (herhalen)',
        answer: 'herhalen',
        speech: 'Kunt u dat nog een keer herhalen?',
        explanation: "'Herhalen' tekrarlamak anlamına gelir."
      },
      {
        type: 'order',
        q: 'Anlamadığınızı belirten cümleyi kurun.',
        words: ['het', 'Ik', 'niet.', 'begrijp'],
        answer: 'Ik begrijp het niet.',
        explanation: 'Düz cümlede olumsuzluk (niet) fiil ve nesneden sonra gelir.'
      }
    ]
  },
  '2-Tex5srxBk': {
    summary:
      'Hayat kurtaran cümleler 2: Özür dileme, sorun olmadığını belirtme ve günlük nezaket tepkileri.',
    sentences: [
      { nl: 'Het spijt me dat ik te laat ben.', tr: 'Geç kaldığım için üzgünüm.', focus: 'het spijt me' },
      { nl: 'Dat maakt helemaal niet uit.', tr: 'Hiç önemli değil / Sorun değil.', focus: 'maakt niet uit' },
      { nl: 'Neem me niet kwalijk, mag ik erlangs?', tr: 'Kusura bakmayın, geçebilir miyim?', focus: 'neem me niet kwalijk' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: "Birinin özrüne karşılık 'Hiç önemli değil' demek için hangisi kullanılır?",
        options: [
          'A) Wat jammer',
          'B) Dat maakt helemaal niet uit',
          'C) Tot ziens',
          'D) Veel succes'
        ],
        answer: 1,
        explanation: "'Dat maakt niet uit' (önemi yok) rahatlatıcı bir yanıttır."
      },
      {
        type: 'fill',
        q: 'Özür kalıbını tamamlayın.',
        sentence: 'Het ___ me, ik heb het vergeten.',
        hint: 'Üzgün olmak için spijten fiili',
        answer: 'spijt',
        speech: 'Het spijt me, ik heb het vergeten.',
        explanation: "'Het spijt me' üzgünüm / kusura bakma demektir."
      },
      {
        type: 'drill',
        prompt: 'Birine sorun olmadığını kibarca söyle.',
        nl: 'Geen probleem, het is al goed.',
        tr: 'Sorun değil, her şey yolunda.'
      }
    ]
  },
  YYGKIBsetp4: {
    summary:
      "'Zullen' ve arkadaşlarıyla anlık konuşma kalıpları: Günlük hayatta kendiliğinden teklif ve yardım cümleleri kurma.",
    sentences: [
      { nl: 'Zullen we nu even pauze nemen?', tr: 'Şimdi kısa bir mola verelim mi?', focus: 'zullen we' },
      { nl: 'Zal ik je tas even dragen?', tr: 'Çantanı biraz taşıyayım mı?', focus: 'zal ik' },
      { nl: 'Zullen we volgende week afspreken?', tr: 'Gelecek hafta buluşalım mı?', focus: 'afspreken' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: "Kendiniz birine yardım teklif ederken ('Yardım edeyim mi?') 'zullen' nasıl çekimlenir?",
        options: ['A) Zullen ik', 'B) Zal ik', 'C) Zult ik', 'D) Zou we'],
        answer: 1,
        explanation: "'Ik' öznesiyle 'zullen' fiili 'zal' olarak çekimlenir: 'Zal ik...?'"
      },
      {
        type: 'fill',
        q: 'Yardım teklifi cümlesini tamamlayın.',
        sentence: '___ ik de deur voor je openen?',
        hint: "'ik' öznesine göre zullen çekimi",
        answer: 'Zal',
        speech: 'Zal ik de deur voor je openen?',
        explanation: "'Zal ik...' bir işi gönüllü olarak yapmayı önerirken kullanılır."
      },
      {
        type: 'order',
        q: 'Buluşma teklifi cümlesini sıralayın.',
        words: ['we', 'Zullen', 'afspreken?', 'morgen'],
        answer: 'Zullen we morgen afspreken?',
        explanation: 'Soru formunda fiil (Zullen) başa gelir, ardından özne (we) yer alır.'
      }
    ]
  },
  'm-rqeOJpl7E': {
    summary:
      'Tekliflere spontane 4 yanıt şekli: Kabul etme, heyecan duyma, nazikçe reddetme ve erteleme.',
    sentences: [
      { nl: 'Ja, heel graag! Dat lijkt me gezellig.', tr: 'Evet, çok isterim! Kulağa hoş geliyor.', focus: 'heel graag' },
      { nl: 'Dat is een goed idee, ik doe mee.', tr: 'İyi fikir, ben de katılıyorum.', focus: 'ik doe mee' },
      { nl: 'Liever niet vandaag, misschien een andere keer.', tr: 'Bugün pek değil, belki başka bir sefer.', focus: 'liever niet' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: "Bir kahve davetini kırmadan 'Belki başka bir sefer' diyerek nasıl ertelersiniz?",
        options: [
          'A) Heel graag!',
          'B) Misschien een andere keer.',
          'C) Ik doe zeker mee.',
          'D) Dat klinkt heerlijk.'
        ],
        answer: 1,
        explanation: "'Misschien een andere keer' nazik bir erteleme ifadesidir."
      },
      {
        type: 'fill',
        q: 'Teklifi memnuniyetle kabul eden kelimeyi yazın.',
        sentence: 'Ja, heel ___!',
        hint: 'Memnuniyetle / severek anlamına gelen kelime',
        answer: 'graag',
        speech: 'Ja, heel graag!',
        explanation: "'Graag' veya 'heel graag' tekliflere sıcak bir onay yanıtıdır."
      },
      {
        type: 'drill',
        prompt: 'Teklifin kulağa çok hoş geldiğini ifade et.',
        nl: 'Dat lijkt me heel leuk!',
        tr: 'Bana çok hoş / eğlenceli görünüyor!'
      }
    ]
  },
  RGxiEvp5SFI: {
    summary:
      "Çok yönlü 'Laten' fiili: 'Hadi yapalım', 'bırak kalsın', 'haber vereyim' gibi günlük kalıplar.",
    sentences: [
      { nl: 'Laten we meteen aan de slag gaan.', tr: 'Hadi hemen işe koyulalım.', focus: 'laten we' },
      { nl: 'Ik laat het je zo snel mogelijk weten.', tr: 'Sana en kısa sürede haber veririm.', focus: 'laten weten' },
      { nl: 'Laat maar zitten, ik doe het zelf wel.', tr: 'Boş ver / kalsın, ben kendim yaparım.', focus: 'laat maar zitten' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: "'Sana haber vereceğim' anlamına gelen kalıp hangisidir?",
        options: [
          'A) Ik laat het je weten.',
          'B) Laat maar zitten.',
          'C) Laten we vertrekken.',
          'D) Laat me met rust.'
        ],
        answer: 0,
        explanation: "'Iets laten weten' birine bir şeyi bildirmek/haber vermek demektir."
      },
      {
        type: 'fill',
        q: 'Boşluğu uygun fiille doldurun.',
        sentence: 'Ik ___ het je morgen weten.',
        hint: 'ik öznesine göre laten çekimi',
        answer: 'laat',
        speech: 'Ik laat het je morgen weten.',
        explanation: "'Ik laat' (haber veririm) şeklinde çekimlenir."
      },
      {
        type: 'order',
        q: "'Hadi başlayalım' cümlesini kurun.",
        words: ['beginnen.', 'Laten', 'samen', 'we'],
        answer: 'Laten we samen beginnen.',
        explanation: 'Laten + we + zarf + yalın fiil.'
      }
    ]
  },

  // Chapter 3: Hollandaca Telaffuz Show!
  ZjWSTsXKVHg: {
    summary:
      "Hollandaca 'V' harfi telaffuzu: Kelime başında sertleşip 'F' sesine yaklaşan 'V' sesini pratik etme.",
    sentences: [
      { nl: 'Ik vind het vandaag veel warmer.', tr: 'Bugün havayı çok daha sıcak buluyorum.', focus: 'vind / vandaag / veel' },
      { nl: 'Mijn vriend woont in Venlo.', tr: 'Arkadaşım Venlo’da yaşıyor.', focus: 'vriend' },
      { nl: 'Vijf plus vier is negen.', tr: 'Beş artı dört dokuz eder.', focus: 'vijf / vier' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: "Aşağıdaki cümlede kaç kelimede kelime başı 'V' (f'ye yakın) sesi vardır? 'Vandaag vind ik veel vrienden.'",
        options: ['A) 2', 'B) 3', 'C) 4', 'D) 1'],
        answer: 2,
        explanation: 'Vandaag, vind, veel ve vrienden kelimelerinin tümü V ile başlar.'
      },
      {
        type: 'fill',
        q: 'Boşluğu V ile başlayan doğru kelimeyle tamamlayın.',
        sentence: 'Ik heb ___ vragen over deze les.',
        hint: 'Çok anlamına gelen kelime',
        answer: 'veel',
        speech: 'Ik heb veel vragen over deze les.',
        explanation: "'Veel' (çok) başlangıç V sesine en sık rastlanan örnektir."
      },
      {
        type: 'drill',
        prompt: 'V sesini F’ye yaklaştırarak cümleyi oku.',
        nl: 'Vandaag is een fijne vrijdag.',
        tr: 'Bugün güzel bir cuma.'
      }
    ]
  },
  H8T5dTFaXE8: {
    summary:
      "'ee' hecesinin okunuşu: İki e yan yana geldiğinde veya açık hecede tek e olduğunda çıkan uzun kapalı 'e' sesi.",
    sentences: [
      { nl: 'We nemen twee kopjes thee.', tr: 'İki fincan çay alıyoruz.', focus: 'nemen / twee / thee' },
      { nl: 'Ik lees elke week een nieuw boek.', tr: 'Her hafta yeni bir kitap okuyorum.', focus: 'lees / week' },
      { nl: 'Geen probleem, ik weet het al.', tr: 'Sorun değil, zaten biliyorum.', focus: 'geen / weet' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: "Hollandaca'da 'twee' (iki) kelimesindeki 'ee' nasıl sesletilir?",
        options: [
          'A) Türkçe iki ayrı e gibi (te-e)',
          'B) Uzun ve kapalı tek bir e sesi gibi',
          'C) İ sesi gibi',
          'D) Ay sesi gibi'
        ],
        answer: 1,
        explanation: "Çift 'ee' uzun ve kapalı tek bir e sesini verir."
      },
      {
        type: 'fill',
        q: "'ee' içeren doğru fiili yazın.",
        sentence: 'Ik ___ graag de krant in de ochtend.',
        hint: 'Okumak (lezen) fiilinin ik çekimi',
        answer: 'lees',
        speech: 'Ik lees graag de krant in de ochtend.',
        explanation: "'Ik lees' (okuyorum) uzun ee sesini korur."
      },
      {
        type: 'order',
        q: "'İki fincan çay' içeren cümleyi sıralayın.",
        words: ['twee', 'We', 'thee.', 'drinken', 'kopjes'],
        answer: 'We drinken twee kopjes thee.',
        explanation: 'Özne + Fiil + Miktar + İsim.'
      }
    ]
  },
  '4moephPClRM': {
    summary:
      "'-eer' harf grubunun telaffuzu: 'ee' sesinin arkasından 'r' geldiğinde oluşan hafif 'iyr' geçişi.",
    sentences: [
      { nl: 'Meneer, kunt u dit nog een keer uitleggen?', tr: 'Beyefendi, bunu bir kez daha açıklayabilir misiniz?', focus: 'meneer / keer' },
      { nl: 'Het weer wordt steeds beter.', tr: 'Hava giderek daha iyi oluyor.', focus: 'weer' },
      { nl: 'Ik wil meer over Nederland leren.', tr: 'Hollanda hakkında daha fazla şey öğrenmek istiyorum.', focus: 'meer / leren' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: "'Nog een keer' ifadesi ne anlama gelir?",
        options: ['A) İlk defa', 'B) Bir kez daha', 'C) Hiçbir zaman', 'D) Her zaman'],
        answer: 1,
        explanation: "'Keer' kez/defa demektir; 'nog een keer' bir kez daha anlamındadır."
      },
      {
        type: 'fill',
        q: "'-eer' sesine sahip doğru kelimeyi yazın.",
        sentence: 'Wat is het ___ vandaag koud!',
        hint: 'Hava durumu anlamına gelen kelime',
        answer: 'weer',
        speech: 'Wat is het weer vandaag koud!',
        explanation: "'Het weer' hava (durumu) anlamına gelir."
      },
      {
        type: 'drill',
        prompt: "'-eer' geçişini net söyleyerek tekrar et.",
        nl: 'Ik wil steeds meer leren.',
        tr: 'Giderek daha fazla öğrenmek istiyorum.'
      }
    ]
  },
  ZTp8NWHMyek: {
    summary:
      "'-ui' hecesi telaffuzu: Ağzı 'ö' gibi yuvarlayıp 'öy-ay' arası çıkarılan özgün Hollandaca diftongu.",
    sentences: [
      { nl: 'Ik blijf vandaag thuis, want het regent buiten.', tr: 'Bugün evde kalıyorum çünkü dışarıda yağmur yağıyor.', focus: 'thuis / buiten' },
      { nl: 'Welke app gebruik je voor Nederlands?', tr: 'Hollandaca için hangi uygulamayı kullanıyorsun?', focus: 'gebruik' },
      { nl: 'De uitleg is heel duidelijk.', tr: 'Açıklama çok net.', focus: 'uitleg / duidelijk' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: "Aşağıdaki kelimelerden hangisi 'ui' sesini İÇERMEZ?",
        options: ['A) buiten', 'B) huis', 'C) duidelijk', 'D) boek'],
        answer: 3,
        explanation: "'Boek' kelimesinde 'oe' (u sesi) vardır."
      },
      {
        type: 'fill',
        q: "'ui' içeren doğru zarfı yazın.",
        sentence: 'Het is zonnig, laten we ___ gaan wandelen.',
        hint: 'Dışarıda / dışarı anlamına gelen kelime',
        answer: 'buiten',
        speech: 'Het is zonnig, laten we buiten gaan wandelen.',
        explanation: "'Buiten' dışarıda/dışarı demektir."
      },
      {
        type: 'order',
        q: 'Kelimeleri doğru sıraya dizin.',
        words: ['is', 'heel', 'uitleg', 'De', 'duidelijk.'],
        answer: 'De uitleg is heel duidelijk.',
        explanation: 'Özne (De uitleg) + Fiil (is) + Zarf/Sıfat (heel duidelijk).'
      }
    ]
  },
  'Bk-PVGYs2ro': {
    summary:
      "'-g' harfinin telaffuzu: Boğazın arkasından çıkarılan karakteristik sürtünmeli G sesi ve Flaman 'yumuşak g' farkı.",
    sentences: [
      { nl: 'Goedemorgen, gaat alles goed met jou?', tr: 'Günaydın, seninle her şey yolunda mı?', focus: 'goedemorgen / gaat / goed' },
      { nl: 'We hebben een gezellige dag gehad.', tr: 'Çok keyifli bir gün geçirdik.', focus: 'gezellige / gehad' },
      { nl: 'Ik drink graag groene thee.', tr: 'Yeşil çay içmeyi severim.', focus: 'graag / groene' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: "Kuzey Hollanda (NL) ve Belçika Flaman (BE) aksanları arasındaki en bilinen 'G' farkı nedir?",
        options: [
          'A) BE aksanında G hiç okunmaz',
          'B) NL’de G sert boğazdan, BE’de daha yumuşak (zachte g) okunur',
          'C) NL’de G her zaman K gibi okunur',
          'D) Hiçbir fark yoktur'
        ],
        answer: 1,
        explanation: 'Flaman bölgesinde yumuşak g (zachte g) duyulurken Randstad/Kuzey Hollanda’da daha sert g kullanılır.'
      },
      {
        type: 'fill',
        q: 'G harfi ile başlayan samimi/keyifli anlamındaki kelimeyi yazın.',
        sentence: 'Het café is erg ___.',
        hint: 'Samimi / hoş / keyifli sıfatı',
        answer: 'gezellig',
        speech: 'Het café is erg gezellig.',
        explanation: "'Gezellig' Hollanda kültürünün en ünlü kelimelerinden biridir."
      },
      {
        type: 'drill',
        prompt: 'Hem NL hem BE aksanını seçerek dinle ve tekrarla.',
        nl: 'Goedemorgen, graag gedaan!',
        tr: 'Günaydın, rica ederim!'
      }
    ]
  },

  // Chapter 4: Seslendirme ve Hızlı Tekrar
  g3E0kLcqBto: {
    summary:
      "Hollandaca'ya ilk adımlar 1: 'zijn' ve 'hebben' fiilleriyle basit günlük durum cümleleri kurma.",
    sentences: [
      { nl: 'Ik ben vandaag vrij en ik heb veel tijd.', tr: 'Bugün boşum ve çok vaktim var.', focus: 'ben / heb' },
      { nl: 'Hij is op zijn werk in Utrecht.', tr: 'O, Utrecht’teki işinde.', focus: 'hij is' },
      { nl: 'Wij zijn erg gemotiveerd om te leren.', tr: 'Öğrenmek için çok motiveyiz.', focus: 'wij zijn' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: "'Çok vaktim var' cümlesi hangi fiille kurulur?",
        options: ['A) Ik ben veel tijd', 'B) Ik heb veel tijd', 'C) Ik ga veel tijd', 'D) Ik doe veel tijd'],
        answer: 1,
        explanation: "Sahip olma ifadelerinde 'hebben' (ik heb) kullanılır."
      },
      {
        type: 'fill',
        q: 'Boşluğu uygun yardımcı fiille tamamlayın.',
        sentence: 'Wij ___ vandaag op school.',
        hint: "'wij' öznesi için zijn çekimi",
        answer: 'zijn',
        speech: 'Wij zijn vandaag op school.',
        explanation: 'Çoğul öznelerde (wij, jullie, zij) zijn fiili zijn olarak kalır.'
      },
      {
        type: 'order',
        q: 'Cümleyi doğru sırayla oluşturun.',
        words: ['op', 'Hij', 'werk.', 'is', 'zijn'],
        answer: 'Hij is op zijn werk.',
        explanation: 'Özne + zijn + yer öbeği.'
      }
    ]
  },
  wu5g4EEC4DA: {
    summary:
      "Hollandaca'ya ilk adımlar 2: Düzenli fiillerin şimdiki zaman çekimi (stam + t kuralı).",
    sentences: [
      { nl: 'Ik werk op maandag en dinsdag.', tr: 'Pazartesi ve salı günleri çalışıyorum.', focus: 'ik werk' },
      { nl: 'Jij woont in een rustige straat.', tr: 'Sen sakin bir sokakta yaşıyorsun.', focus: 'jij woont' },
      { nl: 'Zij leert elke avond tien nieuwe woorden.', tr: 'O her akşam on yeni kelime öğreniyor.', focus: 'zij leert' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: "'Wonen' (yaşamak) fiili 'hij' (o) öznesiyle nasıl çekimlenir?",
        options: ['A) hij woon', 'B) hij woont', 'C) hij wonen', 'D) hij woond'],
        answer: 1,
        explanation: 'Tekil 2. ve 3. şahıslarda fiil köküne (woon) -t eklenir: hij woont.'
      },
      {
        type: 'fill',
        q: "Fiili 'zij' öznesine göre çekimleyin.",
        sentence: 'Zij ___ heel snel Nederlands. (leren)',
        hint: 'kök (leer) + t',
        answer: 'leert',
        speech: 'Zij leert heel snel Nederlands.',
        explanation: "'Zij leert' şeklinde -t eki alır."
      },
      {
        type: 'order',
        q: 'Kelimeleri doğru sıraya dizin.',
        words: ['thuis.', 'Ik', 'vandaag', 'werk'],
        answer: 'Ik werk vandaag thuis.',
        explanation: 'Özne + Fiil + Zaman + Yer.'
      }
    ]
  },
  UASZ0oQ9O2g: {
    summary:
      "Hollandaca'ya ilk adımlar 3: W-soruları (Wie, Wat, Waar, Wanneer, Hoe) ile günlük bilgi isteme.",
    sentences: [
      { nl: 'Wat doe jij morgenmiddag?', tr: 'Yarın öğleden sonra ne yapıyorsun?', focus: 'wat doe jij' },
      { nl: 'Hoe laat begint de Nederlandse les?', tr: 'Hollandaca dersi saat kaçta başlıyor?', focus: 'hoe laat' },
      { nl: 'Wanneer ga je naar de supermarkt?', tr: 'Süpermarkete ne zaman gidiyorsun?', focus: 'wanneer' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: "Bir toplantının saat kaçta başladığını sormak için hangi soru kalıbı kullanılır?",
        options: ['A) Hoe laat', 'B) Hoeveel', 'C) Waarom', 'D) Wie'],
        answer: 0,
        explanation: "'Hoe laat' saat kaçta anlamındadır."
      },
      {
        type: 'fill',
        q: 'Soru kelimesini yazın.',
        sentence: '___ begint het programma? Om acht uur.',
        hint: 'Saat kaçta?',
        answer: 'Hoe laat',
        speech: 'Hoe laat begint het programma?',
        explanation: 'Saat sorarken her zaman Hoe laat kullanılır.'
      },
      {
        type: 'drill',
        prompt: 'Karşındakine yarın ne yapacağını sor.',
        nl: 'Wat doe je morgen?',
        tr: 'Yarın ne yapıyorsun?'
      }
    ]
  },
  DgWSL7R2joA: {
    summary:
      "Hollandaca'ya ilk adımlar 4: 'Niet' ve 'Geen' ile olumsuzluk kurma farkı.",
    sentences: [
      { nl: 'Ik heb vandaag helaas geen tijd.', tr: 'Bugün maalesef hiç vaktim yok.', focus: 'geen tijd' },
      { nl: 'Hij komt vandaag niet naar kantoor.', tr: 'O bugün ofise gelmiyor.', focus: 'komt niet' },
      { nl: 'Zij spreekt nog geen Nederlands.', tr: 'Henüz Hollandaca konuşmuyor.', focus: 'nog geen' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: "Belirsiz isimlerin ('een boek', 'tijd', 'geld') önüne hangi olumsuzluk kelimesi gelir?",
        options: ['A) niet', 'B) geen', 'C) nooit', 'D) niets'],
        answer: 1,
        explanation: "İsimlerin önünde artikel (een) yoksa veya 'een' yerine olumsuzluk gerekiyorsa 'geen' kullanılır."
      },
      {
        type: 'fill',
        q: 'Uygun olumsuzluk kelimesini yazın (niet / geen).',
        sentence: 'Ik heb ___ auto, ik ga met de fiets.',
        hint: 'auto isminin önüne gelir',
        answer: 'geen',
        speech: 'Ik heb geen auto, ik ga met de fiets.',
        explanation: "'Een auto' olumsuz yapılırken 'geen auto' olur."
      },
      {
        type: 'order',
        q: 'Olumsuz cümleyi sıralayın.',
        words: ['komt', 'vandaag', 'Hij', 'niet.'],
        answer: 'Hij komt vandaag niet.',
        explanation: 'Zaman zarfından sonra fiili olumsuz yapan niet gelir.'
      }
    ]
  },
  '0y2_SQsxmAk': {
    summary:
      'Modal fiiller 2: kunnen, moeten, willen ve mogen fiillerinin soru ve düz cümledeki kullanımı.',
    sentences: [
      { nl: 'Ik moet nu echt naar huis gaan.', tr: 'Şimdi gerçekten eve gitmek zorundayım.', focus: 'moet ... gaan' },
      { nl: 'Kun je mij met deze oefening helpen?', tr: 'Bu alıştırmada bana yardım edebilir misin?', focus: 'kun je ... helpen' },
      { nl: 'Mag ik het raam even opendoen?', tr: 'Pencereyi biraz açabilir miyim?', focus: 'mag ik' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: "'Bu konuda bana yardım edebilir misin?' cümlesinde 'helpen' fiili neden yalın haldedir?",
        options: [
          'A) Geçmiş zaman olduğu için',
          'B) Modal fiil (kun) olduğu için ana fiil sonda mastar kalır',
          'C) Emir kipi olduğu için',
          'D) Çoğul özne olduğu için'
        ],
        answer: 1,
        explanation: 'Modal fiil çekimlenir (2. sıra), asıl fiil sona yalın (helpen) gider.'
      },
      {
        type: 'fill',
        q: 'İstek bildiren modal fiili yazın.',
        sentence: 'Ik ___ graag een glas water drinken.',
        hint: 'İstemek (willen) fiili',
        answer: 'wil',
        speech: 'Ik wil graag een glas water drinken.',
        explanation: "'Ik wil graag...' kibarca bir şey istemek için kullanılır."
      },
      {
        type: 'order',
        q: 'Modal fiilli cümleyi kurun.',
        words: ['helpen?', 'mij', 'Kun', 'je'],
        answer: 'Kun je mij helpen?',
        explanation: 'Soru formunda modal fiil (Kun) başa gelir, mastar (helpen) sona gider.'
      }
    ]
  },

  // Chapter 5: "Dat" ve Arkadaşları
  PIoRyE79yyw: {
    summary:
      "'Dat' ve arkadaşları 1: Düşünce, bilgi ve aktarım bildiren 'dat' yan cümlesinde fiilin en sona gitmesi.",
    sentences: [
      { nl: 'Ik denk dat Nederlands steeds makkelijker wordt.', tr: 'Hollandaca’nın giderek kolaylaştığını düşünüyorum.', focus: 'denk dat ... wordt' },
      { nl: 'Ik hoop dat jij snel een baan vindt.', tr: 'Umarım yakında bir iş bulursun.', focus: 'hoop dat ... vindt' },
      { nl: 'Hij zegt dat hij morgen terugbelt.', tr: 'Yarın geri arayacağını söylüyor.', focus: 'zegt dat ... terugbelt' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: "'Ik hoop dat hij morgen ___' cümlesinde 'komen' fiili nereye ve nasıl yerleşir?",
        options: ['A) komt (bağlaçtan hemen sonra)', 'B) komt (cümlenin en sonuna)', 'C) komen (ortaya)', 'D) kwam (başa)'],
        answer: 1,
        explanation: "'Dat' yan cümle kurar ve çekimli fiili (komt) en sona iter."
      },
      {
        type: 'fill',
        q: 'Yan cümleyi doğru çekimli fiille bitirin.',
        sentence: 'Ik weet dat jij in België ___. (wonen)',
        hint: 'jij öznesi için wonen çekimi',
        answer: 'woont',
        speech: 'Ik weet dat jij in België woont.',
        explanation: 'Fiil en sona gider ve özneye (jij) göre çekimlenir: woont.'
      },
      {
        type: 'order',
        q: "'Dat' bağlaçlı cümleyi sıralayın.",
        words: ['dat', 'klopt.', 'Ik', 'het', 'denk'],
        answer: 'Ik denk dat het klopt.',
        explanation: 'Ana cümle (Ik denk) + dat + Özne (het) + Çekimli Fiil (klopt).'
      }
    ]
  },
  BmseOJIDaJI: {
    summary:
      "'Dat' ve arkadaşları 2: 'Ik vind dat...', 'Het is belangrijk dat...' gibi fikir bildiren kalıplar.",
    sentences: [
      { nl: 'Ik vind dat elke dag oefenen belangrijk is.', tr: 'Her gün pratik yapmanın önemli olduğunu düşünüyorum.', focus: 'vind dat ... is' },
      { nl: 'Het is geweldig dat je zoveel vooruitgang boekt.', tr: 'Bu kadar ilerleme kaydetmen harika.', focus: 'het is ... dat' },
      { nl: 'Zij gelooft dat het zeker gaat lukken.', tr: 'Bunun kesinlikle başarılacağına inanıyor.', focus: 'gelooft dat' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: "Kendi fikrinizi söylerken en sık kullanılan giriş kalıbı hangisidir?",
        options: ['A) Ik vind dat...', 'B) Ik woon dat...', 'C) Ik slaap dat...', 'D) Ik drink dat...'],
        answer: 0,
        explanation: "'Ik vind dat...' (Bence / ... olduğunu düşünüyorum) kişisel görüş bildirir."
      },
      {
        type: 'fill',
        q: 'Görüş cümlesini tamamlayın.',
        sentence: 'Ik ___ dat deze video erg leerzaam is.',
        hint: 'vinden fiilinin ik çekimi',
        answer: 'vind',
        speech: 'Ik vind dat deze video erg leerzaam is.',
        explanation: "'Ik vind dat...' (t harfi olmadan) kullanılır."
      },
      {
        type: 'drill',
        prompt: 'Pratik yapmanın faydalı olduğunu düşündüğünü söyle.',
        nl: 'Ik vind dat oefenen heel nuttig is.',
        tr: 'Pratik yapmanın çok faydalı olduğunu düşünüyorum.'
      }
    ]
  },
  hdCAXbPYbuI: {
    summary:
      "'Dat' ve arkadaşları 3 [of]: Emin olunmayan durumlarda '-ip -mediğini' (of) bağlacıyla ifade etme.",
    sentences: [
      { nl: 'Ik weet niet of de trein op tijd vertrekt.', tr: 'Trenin zamanında kalkıp kalkmayacağını bilmiyorum.', focus: 'niet of' },
      { nl: 'Kun je vragen of hij vandaag werkt?', tr: 'Bugün çalışıp çalışmadığını sorabilir misin?', focus: 'vragen of' },
      { nl: 'Ik twijfel of dat antwoord helemaal juist is.', tr: 'O cevabın tamamen doğru olup olmadığından şüpheliyim.', focus: 'twijfel of' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: "'Gelip gelmeyeceğini bilmiyorum' cümlesinde neden 'dat' yerine 'of' kullanılır?",
        options: [
          'A) Kesin olmayan / soru içeren bir durum aktarıldığı için',
          'B) Geçmiş zaman olduğu için',
          'C) Çoğul özne olduğu için',
          'D) Emir cümlesi olduğu için'
        ],
        answer: 0,
        explanation: "Belirsizlik ve dolaylı evet/hayır soruları 'of' ile bağlanır."
      },
      {
        type: 'fill',
        q: 'Belirsizlik bağlacını yazın.',
        sentence: 'Ik weet niet ___ de winkel nog open is.',
        hint: 'Acaba / -ip -mediğini bağlacı',
        answer: 'of',
        speech: 'Ik weet niet of de winkel nog open is.',
        explanation: "'Ik weet niet of...' en yaygın belirsizlik kalıbıdır."
      },
      {
        type: 'order',
        q: 'Kelimeleri doğru sıraya dizin.',
        words: ['of', 'weet', 'komt.', 'Ik', 'hij', 'niet'],
        answer: 'Ik weet niet of hij komt.',
        explanation: 'Of yan cümlesinde de fiil (komt) en sona gider.'
      }
    ]
  },
  '5gyCXYOkzTM': {
    summary:
      "'Dat' ve arkadaşları 4 [omdat]: Sebep-sonuç ilişkisi kurarken 'omdat' ile fiili sona gönderme.",
    sentences: [
      { nl: 'Ik leer Nederlands omdat ik in Nederland wil werken.', tr: 'Hollanda’da çalışmak istediğim için Hollandaca öğreniyorum.', focus: 'omdat ... wil werken' },
      { nl: 'Hij blijft thuis omdat hij een beetje koorts heeft.', tr: 'Biraz ateşi olduğu için evde kalıyor.', focus: 'omdat ... heeft' },
      { nl: 'We nemen de trein omdat er veel file staat.', tr: 'Çok trafik olduğu için trene biniyoruz.', focus: 'omdat ... staat' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: "'Want' ve 'omdat' arasındaki temel dilbilgisi farkı nedir?",
        options: [
          'A) Want ile fiil 2. sırada kalır, omdat ile fiil sona gider',
          'B) İkisi de fiili başa alır',
          'C) Omdat sadece geçmiş zamanda kullanılır',
          'D) Want sadece sorularda kullanılır'
        ],
        answer: 0,
        explanation: "'Want' düz sıralama (hoofdzin), 'omdat' ise yan cümle sıralaması (bijzin, fiil sonda) yapar."
      },
      {
        type: 'fill',
        q: 'Sebep bağlacını tamamlayın.',
        sentence: 'Ik neem een paraplu mee ___ het regent.',
        hint: 'Çünkü / -dığı için bağlacı (fiil sonda)',
        answer: 'omdat',
        speech: 'Ik neem een paraplu mee omdat het regent.',
        explanation: "'Omdat het regent' yan cümledir."
      },
      {
        type: 'order',
        q: 'Sebep cümlesini oluşturun.',
        words: ['omdat', 'moe', 'Ik', 'slaap', 'vroeg', 'ben.', 'ik'],
        answer: 'Ik slaap vroeg omdat ik moe ben.',
        explanation: 'Omdat yan cümlesinde ben en sonda yer alır.'
      }
    ]
  },
  'nudphRdG-VY': {
    summary:
      "'Dat' ve arkadaşları 9 [ALS]: Koşul cümleleri kurma ve cümleye 'Als' ile başlandığında oluşan devriklik.",
    sentences: [
      { nl: 'Als je elke dag luistert, versta je steeds meer.', tr: 'Her gün dinlersen, giderek daha fazla anlarsın.', focus: 'Als ..., versta je' },
      { nl: 'Als het mooi weer is, gaan we fietsen.', tr: 'Hava güzel olursa bisiklete binmeye gideriz.', focus: 'is, gaan we' },
      { nl: 'Laat het me weten als je vragen hebt.', tr: 'Soruların olursa bana haber ver.', focus: 'als je ... hebt' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: "'Als ik tijd heb, ___ ik een boek.' cümlesindeki boşluğa ne gelir?",
        options: ['A) ik lees', 'B) lees', 'C) lezen', 'D) las'],
        answer: 1,
        explanation: 'Yan cümle (Als...) başta yer alırsa ana cümle hemen fiille başlar (Inversie): lees ik.'
      },
      {
        type: 'fill',
        q: 'Ana cümledeki devrik fiili yazın.',
        sentence: 'Als het regent, ___ ik binnen. (blijven)',
        hint: 'ik öznesine göre blijven çekimi',
        answer: 'blijf',
        speech: 'Als het regent, blijf ik binnen.',
        explanation: "Virgülden sonra fiil (blijf) özneden (ik) önce gelir."
      },
      {
        type: 'order',
        q: 'Koşul cümlesini doğru sırayla oluşturun.',
        words: ['ik', 'Als', 'kom', 'tijd', 'heb,', 'ik.'],
        answer: 'Als ik tijd heb, kom ik.',
        explanation: 'Als yan cümlesi + virgül + Fiil (kom) + Özne (ik).'
      }
    ]
  },

  // Chapter 6: Düz mü Devrik mi? Zarflarla Hollandaca
  DnRg7FqULmg: {
    summary:
      'Düz mü Devrik mi? Video 1: Cümleye özne dışında bir zaman zarfı ile başlandığında fiilin 2. sırada kalması (Inversie).',
    sentences: [
      { nl: 'Vandaag begin ik met een nieuw hoofdstuk.', tr: 'Bugün yeni bir bölüme başlıyorum.', focus: 'Vandaag begin ik' },
      { nl: 'Morgen heb ik een belangrijk gesprek.', tr: 'Yarın önemli bir görüşmem var.', focus: 'Morgen heb ik' },
      { nl: 'Nu gaan we samen oefenen.', tr: 'Şimdi birlikte pratik yapacağız.', focus: 'Nu gaan we' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: "Hangisi doğru bir devrik (Inversie) cümledir?",
        options: [
          'A) Morgen ik ga naar school.',
          'B) Morgen ga ik naar school.',
          'C) Ik morgen ga naar school.',
          'D) Naar school morgen ik ga.'
        ],
        answer: 1,
        explanation: 'Hollandaca ana cümlelerde çekimli fiil her zaman 2. pozisyondadır.'
      },
      {
        type: 'fill',
        q: 'Devrik cümledeki fiili çekimleyin.',
        sentence: 'Nu ___ ik een kopje koffie. (drinken)',
        hint: 'drinken fiilinin ik çekimi',
        answer: 'drink',
        speech: 'Nu drink ik een kopje koffie.',
        explanation: 'Nu (1) + drink (2) + ik (3).'
      },
      {
        type: 'order',
        q: 'Zaman zarfıyla başlayan cümleyi kurun.',
        words: ['ik', 'Morgen', 'vroeg.', 'vertrek'],
        answer: 'Morgen vertrek ik vroeg.',
        explanation: 'Morgen + vertrek + ik + vroeg.'
      }
    ]
  },
  OyBUaCHwdFs: {
    summary:
      'Düz mü Devrik mi? Video 2: Yer ifadeleri ve bağlayıcı zarflarla (daarna, gelukkig) başlayan cümleler.',
    sentences: [
      { nl: 'In Nederland fietsen bijna alle mensen.', tr: 'Hollanda’da neredeyse herkes bisiklete biner.', focus: 'In Nederland fietsen' },
      { nl: 'Daarna drinken we samen thee.', tr: 'Ondan sonra birlikte çay içeriz.', focus: 'Daarna drinken we' },
      { nl: 'Gelukkig is het probleem snel opgelost.', tr: 'Neyse ki sorun hızlıca çözüldü.', focus: 'Gelukkig is' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: "'Daarna' (Ondan sonra) kelimesiyle başlayan bir cümlede ikinci sırada ne bulunur?",
        options: ['A) Özne', 'B) Çekimli fiil', 'C) Sıfat', 'D) Edat'],
        answer: 1,
        explanation: 'Zarf başta olduğu için 2. sırada mutlaka çekimli fiil bulunur.'
      },
      {
        type: 'fill',
        q: 'Yer ifadesiyle başlayan cümleyi tamamlayın.',
        sentence: 'In België ___ ze ook Nederlands. (spreken)',
        hint: 'ze (onlar) için sprechen/spreken çekimi',
        answer: 'spreken',
        speech: 'In België spreken ze ook Nederlands.',
        explanation: 'In België (1) + spreken (2) + ze (3).'
      },
      {
        type: 'drill',
        prompt: 'Yer zarfıyla başlayarak devrik cümle kur.',
        nl: 'Op school leren we nieuwe woorden.',
        tr: 'Okulda yeni kelimeler öğreniyoruz.'
      }
    ]
  },
  'ndm4Y-60ls0': {
    summary:
      'Süper Zarflar Video 3: Cümle içinde Zaman – Şekil – Yer (Time-Manner-Place) sırası.',
    sentences: [
      { nl: 'Ik ga vandaag met de trein naar Brussel.', tr: 'Bugün trenle Brüksel’e gidiyorum.', focus: 'vandaag / met de trein / naar Brussel' },
      { nl: 'Zij werkt meestal vanuit huis.', tr: 'Genellikle evden çalışır.', focus: 'meestal' },
      { nl: 'Soms lees ik ’s avonds een roman.', tr: 'Bazen akşamları bir roman okurum.', focus: 'soms' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: 'Hollandaca zarf diziliminde standart sıralama genellikle nasıldır?',
        options: [
          'A) Yer - Zaman - Şekil',
          'B) Zaman - Şekil (Nasıl) - Yer',
          'C) Şekil - Yer - Zaman',
          'D) Sıra önemli değildir'
        ],
        answer: 1,
        explanation: "Önce ne zaman (vandaag), sonra nasıl (met de trein), sonra nereye (naar Brussel) gelir."
      },
      {
        type: 'fill',
        q: 'Sıklık zarfını cümleye yerleştirin.',
        sentence: 'Ik drink ___ een kopje thee na het eten.',
        hint: 'Bazen anlamına gelen zarf',
        answer: 'soms',
        speech: 'Ik drink soms een kopje thee na het eten.',
        explanation: "'Soms' bazen demektir."
      },
      {
        type: 'order',
        q: 'Zaman - Şekil - Yer kuralına göre sıralayın.',
        words: ['de', 'met', 'ga', 'Ik', 'vandaag', 'fiets', 'naar', 'werk.'],
        answer: 'Ik ga vandaag met de fiets naar werk.',
        explanation: 'vandaag (zaman) + met de fiets (şekil) + naar werk (yer).'
      }
    ]
  },
  HfiXGFmhalc: {
    summary:
      'Süper Zarflar Video 4: Duygu ve olasılık bildiren zarflar (helaas, misschien, eerst, uiteindelijk).',
    sentences: [
      { nl: 'Eerst maken we deze opdracht af, daarna nemen we rust.', tr: 'Önce bu ödevi bitirelim, sonra dinlenelim.', focus: 'eerst / daarna' },
      { nl: 'Helaas kan ik vanavond niet meedoen.', tr: 'Maalesef bu akşam katılamıyorum.', focus: 'helaas' },
      { nl: 'Misschien zien we elkaar volgende maand.', tr: 'Belki gelecek ay görüşürüz.', focus: 'misschien' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: "'Belki yarın zamanım olur' demek için hangi zarf başa gelir?",
        options: ['A) Helaas', 'B) Misschien', 'C) Altijd', 'D) Nooit'],
        answer: 1,
        explanation: "'Misschien' belki anlamında olasılık bildirir."
      },
      {
        type: 'fill',
        q: 'Üzüntü bildiren zarfı yazın.',
        sentence: '___ is de winkel al gesloten.',
        hint: 'Maalesef anlamına gelen zarf',
        answer: 'Helaas',
        speech: 'Helaas is de winkel al gesloten.',
        explanation: "'Helaas' maalesef demektir ve devrik yapı kurar."
      },
      {
        type: 'drill',
        prompt: 'Belki yarın gelebileceğini söyle.',
        nl: 'Misschien kan ik morgen komen.',
        tr: 'Belki yarın gelebilirim.'
      }
    ]
  },

  // Chapter 7: Dönüşlü Fiiller
  '-ypWugOLByA': {
    summary:
      'Modal fiillerle dönüşlü fiiller: Dönüşlük zamirinin (me, je, zich, ons) cümledeki yeri.',
    sentences: [
      { nl: 'Ik moet me goed voorbereiden op het examen.', tr: 'Sınava iyi hazırlanmalıyım.', focus: 'moet me ... voorbereiden' },
      { nl: 'Je kunt je online voor de cursus inschrijven.', tr: 'Kursa çevrimiçi kayıt olabilirsin.', focus: 'kunt je ... inschrijven' },
      { nl: 'Wij willen ons Nederlands snel verbeteren.', tr: 'Hollandacamızı hızla geliştirmek istiyoruz.', focus: 'willen ons' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: "Modal fiil + dönüşlü fiil yapısında 'me/je/zich' zamiri genellikle nereye yerleşir?",
        options: [
          'A) Cümlenin en sonuna',
          'B) Modal fiilden hemen sonra (veya devrikse özneden sonra)',
          'C) En başa',
          'D) Mastar fiilden sonra'
        ],
        answer: 1,
        explanation: 'Dönüşlük zamiri çekimli modal fiilden hemen sonra gelir: Ik moet me...'
      },
      {
        type: 'fill',
        q: "'Jij' öznesine uygun dönüşlük zamirini yazın.",
        sentence: 'Je moet ___ niet te veel zorgen maken.',
        hint: 'je öznesinin dönüşlük zamiri',
        answer: 'je',
        speech: 'Je moet je niet te veel zorgen maken.',
        explanation: "'Jij/je' için dönüşlük zamiri 'je'dir."
      },
      {
        type: 'order',
        q: 'Cümleyi doğru sıralayın.',
        words: ['me', 'Ik', 'voorbereiden.', 'wil', 'goed'],
        answer: 'Ik wil me goed voorbereiden.',
        explanation: 'Ik + wil + me + goed + voorbereiden.'
      }
    ]
  },
  EpkQnmOLSbI: {
    summary:
      "'Zich afvragen' (Merak etmek): Ayrılabilen ve dönüşlü fiil yapısının günlük kullanımı.",
    sentences: [
      { nl: 'Ik vraag me af waarom hij nog niet belt.', tr: 'Neden hâlâ aramadığını merak ediyorum.', focus: 'vraag me af' },
      { nl: 'Vraag jij je soms af hoe dat werkt?', tr: 'Bazen bunun nasıl çalıştığını merak ediyor musun?', focus: 'vraag jij je af' },
      { nl: 'Wij vragen ons af of de les doorgaat.', tr: 'Dersin yapılıp yapılmayacağını merak ediyoruz.', focus: 'vragen ons af' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: "'Wij vragen ___ af' cümlesinde boşluğa hangisi gelmelidir?",
        options: ['A) me', 'B) zich', 'C) ons', 'D) je'],
        answer: 2,
        explanation: "'Wij' öznesinin dönüşlük zamiri 'ons'tur."
      },
      {
        type: 'fill',
        q: "'Zich afvragen' fiilinin ayrılan parçasını yazın.",
        sentence: 'Ik vraag me ___ hoe laat de trein komt.',
        hint: 'afvragen fiilinin ön eki',
        answer: 'af',
        speech: 'Ik vraag me af hoe laat de trein komt.',
        explanation: "'Afvragen' ayrılabilir bir fiildir: ik vraag me af."
      },
      {
        type: 'order',
        q: 'Merak etme cümlesini kurun.',
        words: ['me', 'Ik', 'of', 'af', 'vraag', 'klopt.', 'het'],
        answer: 'Ik vraag me af of het klopt.',
        explanation: 'Ik vraag me af + yan cümle (of het klopt).'
      }
    ]
  },
  FL0iWhD5Leg: {
    summary:
      "'Zich voelen' (Hissetmek): Fiziksel ve duygusal hisleri günlük konuşmada ifade etme.",
    sentences: [
      { nl: 'Ik voel me vandaag gelukkig en energiek.', tr: 'Bugün kendimi mutlu ve enerjik hissediyorum.', focus: 'voel me' },
      { nl: 'Hoe voel jij je na de vakantie?', tr: 'Tatilden sonra kendini nasıl hissediyorsun?', focus: 'voel jij je' },
      { nl: 'Zij voelt zich al veel beter dan gisteren.', tr: 'Düne göre kendini şimdiden çok daha iyi hissediyor.', focus: 'voelt zich' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: "'Hij/Zij' öznesi için 'zich voelen' fiilinde hangi zamir kullanılır?",
        options: ['A) me', 'B) je', 'C) zich', 'D) ons'],
        answer: 2,
        explanation: '3. tekil ve 3. çoğul şahıslarda (hij, zij, u) dönüşlük zamiri zich olur.'
      },
      {
        type: 'fill',
        q: 'Eksik dönüşlük zamirini tamamlayın.',
        sentence: 'Mijn collega voelt ___ vandaag een beetje moe.',
        hint: '3. tekil şahıs dönüşlük zamiri',
        answer: 'zich',
        speech: 'Mijn collega voelt zich vandaag een beetje moe.',
        explanation: 'Mijn collega (hij/zij) -> zich.'
      },
      {
        type: 'drill',
        prompt: 'Kendini çok iyi hissettiğini söyle.',
        nl: 'Ik voel me heel goed vandaag.',
        tr: 'Bugün kendimi çok iyi hissediyorum.'
      }
    ]
  },
  Z_IjLlpvyFM: {
    summary:
      'Dönüşlü fiiller ve Perfectum: Geçmiş zamanda dönüşlük zamirinin hebben fiiliyle uyumu.',
    sentences: [
      { nl: 'Sorry, ik heb me in de datum vergist.', tr: 'Üzgünüm, tarihte yanılmışım.', focus: 'heb me ... vergist' },
      { nl: 'Heb je je goed op het gesprek voorbereid?', tr: 'Görüşmeye iyi hazırlandın mı?', focus: 'heb je je ... voorbereid' },
      { nl: 'Hij heeft zich meteen aangemeld.', tr: 'O hemen kayıt oldu.', focus: 'heeft zich ... aangemeld' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: 'Dönüşlü fiiller geçmiş zamanda (Perfectum) hangi yardımcı fiille kurulur?',
        options: ['A) zijn', 'B) hebben', 'C) worden', 'D) zullen'],
        answer: 1,
        explanation: "Tüm dönüşlü fiiller Perfectum'da 'hebben' yardımcı fiiliyle çekimlenir."
      },
      {
        type: 'fill',
        q: 'Geçmiş zaman cümlesini tamamlayın.',
        sentence: 'Ik ___ me gisteren vergist.',
        hint: 'hebben fiilinin ik çekimi',
        answer: 'heb',
        speech: 'Ik heb me gisteren vergist.',
        explanation: "'Ik heb me vergist' (yanıldım) şeklinde kurulur."
      },
      {
        type: 'order',
        q: 'Geçmiş zaman cümlesini sıralayın.',
        words: ['aangemeld.', 'zich', 'heeft', 'Hij'],
        answer: 'Hij heeft zich aangemeld.',
        explanation: 'Özne + heeft + zich + voltooid deelwoord.'
      }
    ]
  },
  y5ZPMCIEEMA: {
    summary:
      'Dönüşlü fiiller 1: Günlük hayatta sık kullanılan zich herinneren, zich zorgen maken ve zich schamen.',
    sentences: [
      { nl: 'Ik herinner me jouw naam nog heel goed.', tr: 'Adını hâlâ çok iyi hatırlıyorum.', focus: 'herinner me' },
      { nl: 'Maak je geen zorgen, het komt goed.', tr: 'Endişelenme, her şey yoluna girecek.', focus: 'maak je geen zorgen' },
      { nl: 'Je hoeft je helemaal niet te schamen.', tr: 'Hiç utanmana gerek yok.', focus: 'je ... te schamen' }
    ],
    exercises: [
      {
        type: 'mcq',
        q: "'Zich herinneren' fiilinin anlamı nedir?",
        options: ['A) Unutmak', 'B) Hatırlamak', 'C) Endişelenmek', 'D) Yanılmak'],
        answer: 1,
        explanation: "'Zich herinneren' hatırlamak anlamına gelir."
      },
      {
        type: 'fill',
        q: 'Endişelenme kalıbını tamamlayın.',
        sentence: 'Maak je geen ___, we zijn op tijd.',
        hint: 'Kaygı / endişe anlamına gelen çoğul isim',
        answer: 'zorgen',
        speech: 'Maak je geen zorgen, we zijn op tijd.',
        explanation: "'Zich zorgen maken' kalıbı 'endişelenmek' demektir."
      },
      {
        type: 'drill',
        prompt: 'Arkadaşına her şeyin yoluna gireceğini söyle.',
        nl: 'Maak je geen zorgen, het komt goed.',
        tr: 'Endişelenme, her şey yoluna girecek.'
      }
    ]
  }
};
