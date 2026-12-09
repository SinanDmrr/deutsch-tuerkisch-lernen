/* Türkisch C2 – Schreibwerkstatt (ADR-13). Format: siehe js/content/tr-c1-write.js bzw. docs/adr-13-schreiben.md.
 * IDs tr-c2-s01 … s05 sind fest (nie ändern, nie neu vergeben). Erklärsprache: Deutsch. Meinungstexte (opinion: 1): s02, s05; formell/siz: s01, s02, s03, s05; sen: s04.
 * s01 Abstract (Wissenschaftssprache) · s02 Meinungsbeitrag Mundarten · s03 Dankesrede · s04 höfliche Absage an eine Freundin · s05 Meinungsbeitrag Fremdwörter.
 * Alle Aufgaben und Mustertexte sind selbst geschrieben. */
window.KOPRU.addWrites('tr-c2', [
  {
    "id": "tr-c2-s01",
    "scene": "okul",
    "title": "Bilimsel özet",
    "sub": "Abstract: Eine kleine Studie wissenschaftlich zusammenfassen",
    "task": "Du hast an einer Hochschule eine kleine Studie zur Lesekompetenz in einer Fremdsprache durchgeführt (120 Studierende, ein Test vor und nach einem Training mit lautem Lesen). Schreibe ein Abstract (özet) in unpersönlicher Wissenschaftssprache: Ziel, Methode im Passiv, Ergebnisse, vorsichtig formuliertes Fazit. Benutze mindestens zweimal -mIştIr oder -mAktAdIr und einmal eine Vorsichtsformel (*olabilir*, *muhtemeldir*, *gibi görünmektedir*).",
    "points": [
      "Ziel der Studie nennen",
      "Methode im Passiv beschreiben",
      "Ergebnisse darstellen",
      "Einschränkung und Fazit vorsichtig formulieren"
    ],
    "reg": "siz",
    "words": {
      "min": 90,
      "ziel": 130
    },
    "opinion": 0,
    "chunks": [
      "Bu çalışmada …",
      "… incelenmiştir",
      "Elde edilen bulgular …",
      "… göstermektedir",
      "… olabileceği düşünülmektedir"
    ],
    "hint": [
      [
        "bu çalışmada",
        "amaç",
        "incelenmiştir"
      ],
      [
        "veriler",
        "toplanmıştır",
        "çözümlenmiştir"
      ],
      [
        "bulgular",
        "anlamlı",
        "göstermektedir"
      ],
      [
        "olabilir",
        "sınırlı",
        "sonuç olarak"
      ]
    ],
    "model": "Özet\nBu çalışmada, üniversite öğrencilerinin yabancı dilde okuma becerilerini geliştiren etmenler incelenmiştir. Araştırmanın amacı, düzenli sesli okuma çalışmalarının okuduğunu anlama düzeyine etkisini belirlemektir. Çalışmaya iki farklı bölümden yüz yirmi öğrenci katılmıştır. Veriler, ders başında ve sonunda uygulanan okuduğunu anlama testleriyle toplanmış ve betimsel istatistiklerle çözümlenmiştir. Elde edilen bulgular, sesli okuma çalışmalarına katılan öğrencilerin puanlarında anlamlı bir artış olduğunu göstermektedir. Buna karşın artışın büyüklüğünün, öğrencilerin başlangıç düzeyine göre değiştiği görülmüştür. Bu durumun, örneklemin sınırlı olmasından kaynaklanıyor olabileceği düşünülmektedir. Sonuç olarak, sesli okumanın yabancı dil derslerinde destekleyici bir yöntem olarak kullanılabileceği söylenebilir; ancak bulguların daha geniş örneklemlerle sınanması gerekmektedir.\nAnahtar sözcükler: okuma becerisi, sesli okuma, yabancı dil öğretimi",
    "modeln": "Zusammenfassung. In dieser Arbeit wurden die Faktoren untersucht, die die Lesekompetenz von Studierenden in einer Fremdsprache fördern. Ziel der Studie ist es, die Wirkung regelmäßiger Übungen im lauten Lesen auf das Leseverständnis zu bestimmen. An der Untersuchung nahmen einhundertzwanzig Studierende aus zwei Fachbereichen teil. Die Daten wurden mit Leseverständnistests zu Kursbeginn und Kursende erhoben und mit deskriptiver Statistik ausgewertet. Die gewonnenen Befunde zeigen, dass sich die Punktzahlen der Studierenden, die an den Übungen teilnahmen, signifikant erhöht haben. Allerdings wurde festgestellt, dass die Größe des Zuwachses je nach Ausgangsniveau schwankte. Es wird angenommen, dass dies an der begrenzten Stichprobe liegen könnte. Abschließend lässt sich sagen, dass lautes Lesen im Fremdsprachenunterricht als unterstützende Methode eingesetzt werden kann; die Befunde müssen jedoch mit größeren Stichproben geprüft werden. Schlüsselwörter: Lesekompetenz, lautes Lesen, Fremdsprachenunterricht.",
    "check": [
      {
        "k": "Steht das Ziel im ersten Satz („Bu çalışmada … incelenmiştir“)?",
        "e": "Ein Abstract beginnt mit dem Ziel; so weiß der Leser sofort, worum es geht."
      },
      {
        "k": "Ist die Methode im Passiv (-mIştIr) beschrieben, ohne „ben“?",
        "e": "Das Ich tritt in der Wissenschaftssprache zurück; Passiv betont das Vorgehen."
      },
      {
        "k": "Zeigen die Ergebnisse mit „göstermektedir“ auf ein Objekt im Akkusativ (olduğunu)?",
        "e": "Nach *göstermek* steht der Inhalt als -DIğInI-Gefüge; der Akkusativ darf nicht fehlen."
      },
      {
        "k": "Hast du mindestens eine Vorsichtsformel (olabilir, muhtemeldir)?",
        "e": "Wissenschaft formuliert Ergebnisse mit Einschränkung; absolute Aussagen wirken unseriös."
      }
    ],
    "mistakes": [
      {
        "bad": "Ben bu çalışmada anketi uyguladım.",
        "good": "Bu çalışmada anket uygulanmıştır.",
        "why": "Das Ich verschwindet in der Wissenschaftssprache; das Passiv mit *-mIştIr* ist üblich."
      },
      {
        "bad": "Sonuçlar kesinlikle etkili olduğu gösteriyor.",
        "good": "Sonuçlar, uygulamanın etkili olabileceğini göstermektedir.",
        "why": "*kesinlikle* ist zu absolut; nach *göstermek* braucht der Inhalt den Akkusativ (*olabileceğini*), und *-mAktAdIr* ist die Schriftform."
      }
    ],
    "e": "Ein gutes Abstract ist kurz, sachlich und vorsichtig. Es nennt Ziel, Methode, Ergebnis und Grenzen; die Wissenschaftssprache bevorzugt Passiv, Nominalisierung und Vorsichtsformeln."
  },
  {
    "id": "tr-c2-s02",
    "scene": "sokak",
    "title": "Ağızlar: Engel mi, zenginlik mi?",
    "sub": "Meinungsbeitrag: Mundarten und Standardsprache",
    "task": "Eine Zeitschrift sucht Beiträge zum Thema „Mundarten: Hindernis oder Reichtum?“. Schreibe einen Meinungsbeitrag (siz-Form oder unpersönlich): ein persönlicher Einstieg, mindestens zwei Argumente für Mundarten, eine Gegenposition (wann Standardsprache nötig ist) und ein Fazit. Gliedere mit *birincisi, ikincisi, üçüncüsü* und benutze mindestens ein Stilmittel (Gegenüberstellung oder Frage).",
    "points": [
      "Persönlicher Einstieg",
      "Mindestens zwei Argumente für Mundarten",
      "Gegenposition: Wann ist Standard nötig?",
      "Fazit mit Forderung"
    ],
    "reg": "siz",
    "words": {
      "min": 100,
      "ziel": 140
    },
    "opinion": 1,
    "chunks": [
      "Birincisi …",
      "İkincisi …",
      "Elbette …",
      "Bu nedenle …",
      "ortama göre"
    ],
    "hint": [
      [
        "doğduğum",
        "taşındığımda",
        "gız"
      ],
      [
        "birincisi",
        "ikincisi",
        "kimlik"
      ],
      [
        "elbette",
        "standart dil",
        "sınav"
      ],
      [
        "bu nedenle",
        "saygı",
        "zenginlik"
      ]
    ],
    "model": "Ağızlar: Engel değil, zenginlik\nDoğduğum kasabada insanlar “gız” ve “gardaş” der; ben İstanbul’a taşındığımda bu sözcükleri bir süre saklamak zorunda kaldığımı hissettim. Oysa bugün düşünüyorum ki ağızlar bir kusur değil, dilin en canlı yanıdır. Birincisi, her ağız bir bölgenin tarihini taşır: Sözcüklerin değişimi göçlerin ve komşulukların izini gösterir. İkincisi, ağızlar kimliğimizin bir parçasıdır; insanı ailesine ve çocukluğuna bağlar. Üçüncüsü, dilbilimcilere göre her ağzın kendi içinde düzenli kuralları vardır; yani ağız bozuk bir dil değildir. Elbette resmî yazıda, sınavda ya da iş görüşmesinde standart dil beklenir; bu da çok doğaldır. Ancak bu, ağızların kötü olduğu anlamına gelmez. İyi bir dil kullanıcısı, ortama göre bir koddan diğerine geçebilen kişidir. Bu nedenle okullarda yalnızca standart dili değil, ağızlara saygıyı da öğretmeliyiz. Dilin zenginliği, farklılıklarını korumasında yatar.",
    "modeln": "Mundarten: Kein Hindernis, sondern Reichtum. In der Kleinstadt, in der ich geboren wurde, sagen die Leute „gız“ und „gardaş“; als ich nach Istanbul zog, hatte ich das Gefühl, diese Wörter eine Zeit lang verstecken zu müssen. Dabei denke ich heute, dass Mundarten kein Mangel, sondern die lebendigste Seite einer Sprache sind. Erstens trägt jede Mundart die Geschichte einer Region: Der Wandel der Wörter zeigt die Spuren von Wanderungen und Nachbarschaften. Zweitens sind Mundarten Teil unserer Identität; sie binden den Menschen an Familie und Kindheit. Drittens hat nach Ansicht der Sprachwissenschaftler jede Mundart in sich geordnete Regeln; eine Mundart ist also keine schlechte Sprache. Natürlich wird in offiziellen Schreiben, in Prüfungen oder im Vorstellungsgespräch Standardsprache erwartet; das ist ganz natürlich. Das heißt aber nicht, dass Mundarten schlecht wären. Ein guter Sprecher kann je nach Situation von einem Code in den anderen wechseln. Deshalb sollten wir in Schulen nicht nur die Standardsprache, sondern auch den Respekt vor Mundarten lehren. Der Reichtum einer Sprache liegt darin, ihre Unterschiede zu bewahren.",
    "check": [
      {
        "k": "Hast du mit einem persönlichen Beispiel begonnen?",
        "e": "Ein Einstieg aus dem eigenen Erleben macht einen Meinungsbeitrag glaubwürdig und lesbar."
      },
      {
        "k": "Gliederst du deine Argumente mit birincisi, ikincisi, üçüncüsü?",
        "e": "Die Aufzählung strukturiert den Text und führt den Leser."
      },
      {
        "k": "Nennst du die Gegenposition mit „Elbette … Ancak …“?",
        "e": "Wer die Gegenseite würdigt, überzeugt eher als jemand, der sie ignoriert."
      },
      {
        "k": "Endet dein Text mit einer Forderung oder einem Gedanken zum Mitnehmen?",
        "e": "Ein Schlussgedanke bleibt dem Leser im Gedächtnis."
      }
    ],
    "mistakes": [
      {
        "bad": "Ağızlar çok kötü, ortadan kalkmalı.",
        "good": "Ağızlar dilin zenginliğidir.",
        "why": "Der Beitrag soll argumentieren, nicht abwerten; Mundarten sind regelhafte Varietäten."
      },
      {
        "bad": "Dilbilimciler ağzın düzenli olduğunu söylüyor ama bence yanlış.",
        "good": "Dilbilimcilere göre her ağzın kendi içinde düzenli kuralları vardır.",
        "why": "*göre* verlangt den Dativ (*dilbilimcilere göre*) und benennt die Quelle neutral."
      }
    ],
    "e": "Ein Meinungsbeitrag braucht eine klare These, belegte Argumente, eine ehrliche Gegenposition und einen Schluss. *Birincisi, ikincisi, üçüncüsü* und *elbette … ancak …* sind die tragenden Redemittel."
  },
  {
    "id": "tr-c2-s03",
    "scene": "okul",
    "title": "Ödül töreninde teşekkür konuşması",
    "sub": "Rede: Dank bei einer Preisverleihung",
    "task": "Du erhältst für ein Leseprojekt in deiner Stadt einen Preis und hältst eine kurze Dankesrede (siz-Form). Beginne mit der richtigen Anrede (Rangordnung!), danke und nenne den Anlass, baue mindestens zwei rhetorische Mittel ein (rhetorische Frage, Dreierfigur, Gegenüberstellung *dün … bugün …*) und schließe mit einem Appell und Dank.",
    "points": [
      "Anrede in der richtigen Reihenfolge",
      "Dank und Anlass",
      "Rhetorische Mittel (Frage, Dreierfigur, Gegenüberstellung)",
      "Appell und Schlussformel"
    ],
    "reg": "siz",
    "words": {
      "min": 90,
      "ziel": 130
    },
    "opinion": 0,
    "chunks": [
      "Sözlerime başlarken",
      "Peki",
      "Dün … bugün …",
      "Gelin",
      "Sözümü fazla uzatmadan",
      "teşekkür ederim"
    ],
    "hint": [
      [
        "sayın",
        "değerli",
        "sevgili"
      ],
      [
        "onur",
        "teşekkür",
        "emek"
      ],
      [
        "peki",
        "birincisi",
        "dün",
        "bugün"
      ],
      [
        "çağrı",
        "gelin",
        "teşekkür ederim"
      ]
    ],
    "model": "Sayın Başkan, değerli jüri üyeleri, sevgili dostlar,\nBu ödülü almaktan büyük onur duyuyorum. Sözlerime başlarken, bu çalışmaya emek veren herkese içtenlikle teşekkür etmek istiyorum. Üç yıl önce bu proje yalnızca küçük bir fikirdi. Bugün ise karşınızda, yüzlerce gencin okuma alışkanlığı kazandığı bir kütüphane duruyor. Peki, bu başarı nasıl mümkün oldu? Birincisi, gönüllülerin özverisiyle. İkincisi, ailelerin güveniyle. Üçüncüsü ise kentin her mahallesinden gelen küçük ama sürekli desteklerle. Dün sustuk, bugün konuşuyoruz; dün bir hayaldi, bugün bir gerçek. Bu ödül bize yalnızca gurur vermiyor, aynı zamanda sorumluluk da yüklüyor. Çünkü kitap okumayan bir kuşağın geleceği de fakirleşir. Bu nedenle çağrım şudur: Gelin, bu kütüphaneleri birlikte çoğaltalım. Sözümü fazla uzatmadan bitirmek istiyorum. Beni sabırla dinlediğiniz için hepinize teşekkür ederim.",
    "modeln": "Sehr geehrter Herr Vorsitzender, verehrte Jurymitglieder, liebe Freunde, es ist mir eine große Ehre, diesen Preis zu erhalten. Zu Beginn meiner Worte möchte ich allen, die für dieses Vorhaben gearbeitet haben, von Herzen danken. Vor drei Jahren war dieses Projekt nur eine kleine Idee. Heute steht vor Ihnen eine Bibliothek, in der Hunderte von Jugendlichen Lesegewohnheiten gewonnen haben. Wie war dieser Erfolg möglich? Erstens durch die Hingabe der Freiwilligen. Zweitens durch das Vertrauen der Familien. Drittens durch kleine, aber stetige Unterstützung aus allen Vierteln der Stadt. Gestern haben wir geschwiegen, heute sprechen wir; gestern war es ein Traum, heute ist es Wirklichkeit. Dieser Preis erfüllt uns nicht nur mit Stolz, sondern bürdet uns auch Verantwortung auf. Denn auch die Zukunft einer Generation, die nicht liest, verarmt. Deshalb lautet mein Appell: Kommt, lasst uns diese Bibliotheken gemeinsam vermehren. Ohne lange Umschweife möchte ich schließen. Ich danke Ihnen allen, dass Sie mir geduldig zugehört haben.",
    "check": [
      {
        "k": "Beginnst du mit der Anrede in der Reihenfolge der Rangordnung?",
        "e": "Bei offiziellen Reden werden zuerst die Ranghöchsten genannt; das ist Teil des Protokolls."
      },
      {
        "k": "Enthält die Rede mindestens zwei rhetorische Mittel?",
        "e": "Frage, Dreierfigur und Gegenüberstellung machen die Rede einprägsam."
      },
      {
        "k": "Folgt nach dem Dank ein klarer Appell mit „Gelin, …-AlIm“?",
        "e": "Der Aufruf in der 1. Person Plural bezieht das Publikum ein."
      },
      {
        "k": "Schließt du mit einer Dankesformel („teşekkür ederim“) und begründest sie?",
        "e": "Ein begründeter Dank wirkt aufrichtig und rundet die Rede ab."
      }
    ],
    "mistakes": [
      {
        "bad": "Sevgili dostlar, değerli jüri üyeleri, sayın başkan, merhaba.",
        "good": "Sayın Başkan, değerli jüri üyeleri, sevgili dostlar,",
        "why": "In offiziellen Reden stehen zuerst die Ranghöchsten; *merhaba* ist zu locker."
      },
      {
        "bad": "Teşekkür ederim ve bitiriyorum.",
        "good": "Beni sabırla dinlediğiniz için teşekkür ederim.",
        "why": "Der Dank braucht einen Grund (*dinlediğiniz için*); sonst wirkt der Schluss abrupt."
      }
    ],
    "e": "Eine Rede lebt von Gliederung, Anrede und Wiederholung. Gegenüberstellung (*dün … bugün …*), Dreierfigur und rhetorische Frage tragen den Hauptteil; Appell und Dank bilden den Schluss."
  },
  {
    "id": "tr-c2-s04",
    "scene": "ev",
    "title": "Nazik bir ret",
    "sub": "Chatnachricht an eine Freundin: Höflich absagen, mit Humor und Alternative",
    "task": "Deine Freundin lädt dich zu einem Grillabend am Samstag ein, du kannst aber nicht kommen (Prüfung am nächsten Morgen). Schreibe ihr eine freundliche Nachricht (sen-Form): Dank, ehrliche aber höfliche Absage, ein Grund, ein Hauch Humor oder Selbstironie und ein Alternativvorschlag. Benutze mindestens zwei Wendungen aus diesem Thema (*Bakarız* kommentieren, *gönül koymak*, *rica etsem*, *hiç de fena değil*).",
    "points": [
      "Dank für die Einladung",
      "Höfliche, ehrliche Absage mit Grund",
      "Humor oder Selbstironie",
      "Alternativvorschlag"
    ],
    "reg": "sen",
    "words": {
      "min": 70,
      "ziel": 110
    },
    "opinion": 0,
    "chunks": [
      "Davetin için",
      "Bakarız",
      "gönül koyma",
      "Rica etsem",
      "hiç de fena değil"
    ],
    "hint": [
      [
        "davetin için",
        "teşekkür"
      ],
      [
        "gelemeyeceğim",
        "sınav",
        "maalesef"
      ],
      [
        "hayalet",
        "espri",
        "hiç de fena değil"
      ],
      [
        "önümüzdeki hafta",
        "yemek",
        "ısmarlarım"
      ]
    ],
    "model": "Merhaba Selin,\nDavetin için çok teşekkür ederim, düşündüğün için gerçekten sevindim! Cumartesi akşamı için “Bakarız” demek isterdim ama sana yalan söylemek istemiyorum: Gelemeyeceğim. O günün ertesinde erkenden bir sınavım var ve hâlâ yarısını bile çalışamadım. Sen de bilirsin, ben sınav öncesi bir hayalet gibi dolaşıyorum; seni korkutmak istemem! :) Bu yüzden şimdiden gönül koyma, lütfen. Aslında hiç de fena değil, bu yoğunluk; sınavdan sonra kendime güzel bir ödül vermek istiyorum. İstersen önümüzdeki hafta bir akşam birlikte yemek yiyelim, bu sefer ben ısmarlarım. Rica etsem Ayşe’ye de benden selam söyler misin? Herkese iyi eğlenceler, öpüyorum!\nDeniz",
    "modeln": "Hallo Selin, vielen Dank für die Einladung, ich habe mich wirklich gefreut, dass du an mich gedacht hast! Für Samstagabend hätte ich gern „Bakarız“ gesagt, aber ich möchte dich nicht anlügen: Ich werde nicht kommen können. Am Tag danach habe ich früh eine Prüfung und habe noch nicht einmal die Hälfte gelernt. Du weißt ja, vor Prüfungen laufe ich wie ein Gespenst herum; ich will dich nicht erschrecken! :) Deshalb sei mir bitte schon jetzt nicht böse. Eigentlich ist dieser Stress gar nicht schlecht; nach der Prüfung möchte ich mir etwas Schönes gönnen. Wenn du willst, essen wir nächste Woche an einem Abend zusammen, diesmal lade ich dich ein. Dürfte ich dich bitten, auch Ayşe von mir zu grüßen? Euch allen viel Spaß, ich umarme dich! Deniz",
    "check": [
      {
        "k": "Bedankst du dich zuerst („Davetin için teşekkür ederim“)?",
        "e": "Der Dank zeigt Wertschätzung, bevor du ablehnst."
      },
      {
        "k": "Ist die Absage ehrlich und höflich („Gelemeyeceğim“ mit Grund)?",
        "e": "Ein ehrlicher Grund wirkt respektvoller als ein vages *Bakarız*."
      },
      {
        "k": "Hast du einen Alternativvorschlag gemacht?",
        "e": "Der Vorschlag zeigt, dass du die Freundschaft pflegen willst."
      },
      {
        "k": "Benutzt du die sen-Form durchgehend (-sIn, -In, -(y)IncA)?",
        "e": "Unter Freundinnen ist die *sen*-Form natürlich; *siz* wirkte kühl."
      }
    ],
    "mistakes": [
      {
        "bad": "Gelemem, bakarız.",
        "good": "Maalesef gelemeyeceğim, ama başka bir akşam buluşalım.",
        "why": "*Bakarız* ist eine unverbindliche Vertröstung; zusammen mit einer klaren Absage widerspricht es sich."
      },
      {
        "bad": "Davetin için teşekkür ederim ama gelmiyorum.",
        "good": "Davetin için çok teşekkür ederim, maalesef gelemeyeceğim.",
        "why": "*gelmiyorum* klingt schroff; *maalesef … gelemeyeceğim* ist freundlicher."
      }
    ],
    "e": "Eine freundliche Absage verbindet Dank, Ehrlichkeit, einen Grund und einen Gegenvorschlag. Humor und feste Wendungen (*gönül koyma*, *hiç de fena değil*) lockern den Ton, ohne den Respekt zu verlieren."
  },
  {
    "id": "tr-c2-s05",
    "scene": "ofis",
    "title": "Yabancı sözcükler: Dost mu, düşman mı?",
    "sub": "Meinungsbeitrag: Fremdwörter im Türkischen",
    "task": "Eine Zeitung fragt Leserinnen und Leser: „Sollen wir Fremdwörter im Türkischen zurückdrängen?“ Schreibe einen Meinungsbeitrag (siz-Form oder unpersönlich): eine klare These, mindestens ein Argument für Offenheit mit einem Beispiel (pantolon, asansör …), ein Gegenargument oder eine Grenze und ein Fazit. Benutze Redemittel wie *Bence, Her şeyden önce, İkinci olarak, Öte yandan, Sonuç olarak*.",
    "points": [
      "These nennen",
      "Argument für Offenheit mit Beispiel",
      "Gegenargument oder Grenze",
      "Fazit"
    ],
    "reg": "siz",
    "words": {
      "min": 100,
      "ziel": 140
    },
    "opinion": 1,
    "chunks": [
      "Bence …",
      "Her şeyden önce",
      "İkinci olarak",
      "Öte yandan",
      "Sonuç olarak"
    ],
    "hint": [
      [
        "bence",
        "yanlıştır"
      ],
      [
        "her şeyden önce",
        "pantolon",
        "asansör"
      ],
      [
        "öte yandan",
        "bilgisayar",
        "özenti"
      ],
      [
        "sonuç olarak",
        "ölçülü",
        "bilinçli"
      ]
    ],
    "model": "Yabancı Sözcükler: Dost mu, düşman mı?\nGünlük hayatta “meeting”, “trend” ve “app” gibi sözcükleri sık sık duyuyoruz. Bu durum bazı kişileri kaygılandırırken bazılarını hiç rahatsız etmiyor. Bence yabancı sözcüklere karşı çıkmak da, onları gereksiz yere çoğaltmak da yanlıştır. Her şeyden önce, Türkçe tarih boyunca Arapça, Farsça ve Fransızca gibi dillerden sözcük almış ve bunları kendi kurallarına uydurmuştur. “Pantolon” ve “asansör” bugün kimseye yabancı gelmez. İkinci olarak, dil canlı bir varlıktır; kapılarını tamamen kapatan bir dil zamanla zayıflar. Öte yandan, Türkçe karşılığı yerleşmiş sözcüklerin yerine yabancı kelimeleri tercih etmek özentiden başka bir şey değildir; “bilgisayar” varken “kompüter” demek gereksizdir. Bu nedenle ölçülü olmak gerekir: Anlaşılırlık ve bağlam ön planda tutulmalıdır. Sonuç olarak, yabancı sözcükler ne düşmandır ne de tek başına dosttur; önemli olan onları bilinçli ve özenle kullanmaktır.",
    "modeln": "Fremdwörter: Freund oder Feind? Im Alltag hören wir oft Wörter wie „meeting“, „trend“ und „app“. Das beunruhigt manche Menschen, andere stört es gar nicht. Meiner Meinung nach ist es falsch, sich gegen Fremdwörter zu stellen, aber auch, sie unnötig zu vermehren. Vor allem hat das Türkische im Lauf der Geschichte Wörter aus Sprachen wie Arabisch, Persisch und Französisch aufgenommen und seinen eigenen Regeln angepasst. „Pantolon“ und „asansör“ kommen heute niemandem fremd vor. Zweitens ist Sprache ein lebendiges Wesen; eine Sprache, die ihre Türen ganz verschließt, wird mit der Zeit schwächer. Andererseits ist es nichts als Nachahmung, Fremdwörter dort zu bevorzugen, wo es eine eingebürgerte türkische Entsprechung gibt; wenn es „bilgisayar“ gibt, ist es überflüssig, „kompüter“ zu sagen. Deshalb muss man maßvoll sein: Verständlichkeit und Kontext sollten im Vordergrund stehen. Abschließend sind Fremdwörter weder Feind noch allein Freund; wichtig ist, sie bewusst und sorgfältig zu benutzen.",
    "check": [
      {
        "k": "Steht deine These („Bence …“) deutlich am Anfang?",
        "e": "Eine klare These gibt dem Beitrag Richtung."
      },
      {
        "k": "Nennst du ein konkretes Beispiel (pantolon, asansör …)?",
        "e": "Beispiele machen Argumente anschaulich."
      },
      {
        "k": "Erkennst du eine Grenze an (Öte yandan …)?",
        "e": "Wer die Gegenseite würdigt, wirkt glaubwürdig."
      },
      {
        "k": "Schreibst du Suffixe an Lehnwörter ohne Apostroph („ofiste“) und mit Vokalharmonie („rolü“)?",
        "e": "Das ist TDK-Regel: Der Apostroph steht nur bei Eigennamen und nach Zahlen."
      }
    ],
    "mistakes": [
      {
        "bad": "Yabancı sözcükler çok kötü, hiç kullanmamalıyız.",
        "good": "Yabancı sözcükleri ölçülü ve bilinçli kullanmak gerekir.",
        "why": "Absolute Behauptungen schwächen den Beitrag; eine abgewogene Position überzeugt mehr."
      },
      {
        "bad": "Ofis’te yeni bir yazılım kullanıyoruz.",
        "good": "Ofiste yeni bir yazılım kullanıyoruz.",
        "why": "Bei Lehnwörtern steht kein Apostroph; er gehört nur zu Eigennamen und Zahlen."
      }
    ],
    "e": "Ein guter Meinungsbeitrag nennt These, Argument mit Beispiel, Gegenargument und Fazit. Redemittel wie *Her şeyden önce, İkinci olarak, Öte yandan, Sonuç olarak* machen die Gliederung hörbar."
  }
]);
