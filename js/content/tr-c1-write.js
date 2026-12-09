/* Türkisch C1 – Schreibwerkstatt (ADR-13). Format: siehe js/content/tr-b2-write.js bzw. docs/adr-13-schreiben.md.
 * IDs tr-c1-s01 … s05 sind fest (nie ändern, nie neu vergeben). Erklärsprache: Deutsch. Schreibziel 95–160 Wörter; Meinungstexte (opinion: 1): s02, s05; formell: s01, s04.
 * s01 formelle E-Mail an die Gemeinde, s02 Leserbrief (Sprichwörter), s03 Zeitungsmeldung, s04 Register (Freundin/Professor), s05 Meinungsbeitrag (Redewendungen).
 * Alle Aufgaben und Mustertexte sind selbst geschrieben. */
window.KOPRU.addWrites('tr-c1', [
  {
    "id": "tr-c1-s01",
    "scene": "ofis",
    "title": "Belediyeye resmî e-posta",
    "sub": "Formelle E-Mail an die Gemeinde: Lärmbelästigung durch eine Baustelle",
    "task": "Du wohnst seit drei Jahren in einem Wohnblock. Seit vier Wochen verursacht eine Baustelle in der Nachbarschaft schon ab 6 Uhr morgens starken Lärm. Schreibe eine formelle E-Mail an die Gemeinde (siz-Form): Betreff (Konu), Bezug (İlgi), Schilderung des Sachverhalts mit *söz konusu*, ein Antrag mit *… hususunda talepte bulunuyorum*, Anlage (Ek) und eine förmliche Schlussformel. Benutze Passiv oder -mAktA mindestens zweimal.",
    "points": [
      "Betreff, Bezug und Anrede korrekt",
      "Sachverhalt klar schildern (seit wann, welche Störung)",
      "Konkreten Antrag stellen und Anlage nennen",
      "Förmliche Schlussformel"
    ],
    "reg": "siz",
    "words": {
      "min": 130,
      "ziel": 160
    },
    "opinion": 0,
    "chunks": [
      "Konu: …",
      "İlgi: …",
      "söz konusu",
      "… hususunda talepte bulunuyorum",
      "Ek: …",
      "Gereğini saygılarımla arz eder"
    ],
    "hint": [
      [
        "konu",
        "ilgi",
        "sayın"
      ],
      [
        "dört haftadır",
        "inşaat",
        "gürültü"
      ],
      [
        "talepte bulunuyorum",
        "denetim",
        "ek"
      ],
      [
        "gereğini rica ederim",
        "saygılarımla"
      ]
    ],
    "model": "Konu: İnşaat gürültüsü hakkında şikâyet\nSayın Yetkili,\nİlgi: 12.03.2026 tarihli şehir planı duyurusu.\nBelediyenize bağlı Yeşiltepe Mahallesi’nde ikamet etmekteyim. Dört haftadır mahallemizde sürdürülen inşaat çalışmaları, sabah altıdan itibaren yoğun gürültüye neden olmaktadır. Söz konusu çalışmalar nedeniyle özellikle çocuklar ve yaşlı komşularımız uykusuz kalmakta, ev ortamında çalışmak da güçleşmektedir. Çalışma saatlerinin yönetmelikte belirtilen sınırlar içinde yapılıp yapılmadığı tarafımızca bilinmemektedir. Bu nedenle yönetmelik uyarınca inşaat sahasının denetlenmesi ve çalışma saatlerinin yazılı olarak bildirilmesi hususunda talepte bulunuyorum. Gürültü ölçümlerini gösteren fotoğraf ve kayıtlarımı ekte sunuyorum. Bu durum, hem günlük yaşamımızı hem de çocuklarımın ders çalışmasını olumsuz etkilemektedir. Mahalle sakinlerinin yaklaşık yirmi hanesi aynı şikâyeti dile getirmektedir; dolayısıyla konunun öncelikle ele alınması büyük önem taşımaktadır. Başvurumun kısa sürede işleme alınmasını ve sonucun tarafıma bildirilmesini rica ederim.\nEk: Gürültü kayıtları (3 dosya)\nGereğini saygılarımla arz ederim.\nAhmet Yılmaz",
    "modeln": "Betreff: Beschwerde über Baulärm. Sehr geehrte Damen und Herren, Bezug: Bekanntmachung zur Stadtplanung vom 12.03.2026. Ich wohne im Viertel Yeşiltepe, das zu Ihrer Gemeinde gehört. Seit vier Wochen verursachen die Bauarbeiten in unserem Viertel ab sechs Uhr morgens starken Lärm. Wegen dieser Arbeiten bleiben besonders Kinder und ältere Nachbarn schlaflos, und auch das Arbeiten zu Hause fällt schwer. Wir wissen nicht, ob die Arbeitszeiten innerhalb der in der Verordnung genannten Grenzen liegen. Deshalb beantrage ich gemäß der Verordnung eine Kontrolle der Baustelle und eine schriftliche Mitteilung der Arbeitszeiten. Fotos und Aufnahmen der Lärmmessungen füge ich bei. Diese Lage beeinträchtigt sowohl unser tägliches Leben als auch das Lernen meiner Kinder. Rund zwanzig Haushalte im Viertel äußern dieselbe Beschwerde; deshalb ist es sehr wichtig, die Angelegenheit vorrangig zu behandeln. Ich bitte darum, meinen Antrag zügig zu bearbeiten und mir das Ergebnis mitzuteilen. Anlage: Lärmaufnahmen (3 Dateien). Ich bitte hochachtungsvoll um Veranlassung. Ahmet Yılmaz",
    "check": [
      {
        "k": "Stehen Konu, İlgi und Sayın an der richtigen Stelle?",
        "e": "Betreff, Bezug und Anrede ordnen das Schreiben. Ohne sie wirkt die E-Mail unvollständig und der Sachbearbeiter weiß nicht, worum es geht."
      },
      {
        "k": "Hast du „söz konusu“ benutzt, um auf Genanntes zu verweisen?",
        "e": "*söz konusu* ersetzt ein umständliches Wiederholen und ist typisch für Amtssprache."
      },
      {
        "k": "Ist dein Antrag klar („… hususunda talepte bulunuyorum“)?",
        "e": "Ein Amtsschreiben braucht einen konkreten Antrag; sonst weiß die Behörde nicht, was du verlangst."
      },
      {
        "k": "Hast du Passiv oder -mAktA mindestens zweimal benutzt?",
        "e": "Passiv und -mAktA sind die Grundbausteine der Schriftsprache und zeigen dein Niveau."
      },
      {
        "k": "Endet das Schreiben mit einer Schlussformel (Gereğini … ederim) und Gruß?",
        "e": "Die Schlussformel rundet das Schreiben ab; Weglassen wirkt unhöflich."
      }
    ],
    "mistakes": [
      {
        "bad": "Dilekçe vermeyi rica ederim lütfen.",
        "good": "Dilekçemin işleme alınmasını rica ederim.",
        "why": "Nach *rica etmek* steht der Gegenstand im Akkusativ (-mAsInI). *lütfen* ist zusätzlich überflüssig."
      },
      {
        "bad": "Gürültü yüzünden uyuyamıyorum diye yazıyorum.",
        "good": "Gürültü nedeniyle uyuyamamaktayım.",
        "why": "*diye yazıyorum* ist umgangssprachlich; im Amtston steht eine Nominal- oder -mAktA-Form (*nedeniyle … uyuyamamaktayım*)."
      },
      {
        "bad": "Sayın Yetkili, merhaba.",
        "good": "Sayın Yetkili,",
        "why": "*merhaba* ist zu locker neben der förmlichen Anrede; sie braucht keinen zusätzlichen Gruß."
      }
    ],
    "e": "Formelle Schreiben leben von festen Bausteinen (Konu, İlgi, Ek), von Passiv/-mAktA und von einer klaren Bitte. *söz konusu* und *… hususunda talepte bulunuyorum* sind die wichtigsten Verknüpfungen."
  },
  {
    "id": "tr-c1-s02",
    "scene": "sokak",
    "title": "Atasözleri hâlâ güncel mi?",
    "sub": "Leserbrief: Sind Sprichwörter in der heutigen Zeit noch zeitgemäß?",
    "task": "Eine Zeitung fragt: „Sind Sprichwörter in der heutigen Zeit noch zeitgemäß?“ Schreibe einen Leserbrief (siz-Form). Nimm Stellung, nenne zwei Gründe, benutze mindestens ein Sprichwort oder eine Redewendung, ein Zugeständnis mit *her ne kadar … -sA da* oder *-mAsInA rağmen*, und eine Wendung mit *gerek … gerekse* oder *-DIkçA*. Schließe mit einem Fazit.",
    "points": [
      "Standpunkt klar nennen",
      "Zwei Gründe mit einem Sprichwort oder einer Redewendung",
      "Zugeständnis und Fazit"
    ],
    "reg": "siz",
    "words": {
      "min": 130,
      "ziel": 160
    },
    "opinion": 1,
    "chunks": [
      "Bence …",
      "Birincisi, …",
      "Her ne kadar …",
      "Gerek … gerekse …",
      "Sonuç olarak …"
    ],
    "hint": [
      [
        "bence",
        "güncel"
      ],
      [
        "birincisi",
        "ayrıca",
        "atasözü"
      ],
      [
        "her ne kadar",
        "gerek",
        "sonuç olarak"
      ]
    ],
    "model": "Bence atasözleri bugün de güncel. Birincisi, atasözleri kısa bir cümleyle yıllarca biriken tecrübeyi aktarır. “Damlaya damlaya göl olur” sözü, uzun bir tasarruf rehberinin yaptığı işi tek satırda yapar. Ayrıca atasözleri, dili renklendirir ve konuşmaya sıcaklık katar. Gerek yazarlar gerekse gazeteciler, yazılarını bu sözlerle daha akılda kalıcı hâle getirir. Her ne kadar bazı genç kuşaklar bu sözleri eski moda bulsa da, günlük konuşmada hâlâ sık kullanıyoruz: “Acele işe şeytan karışır” sözünü bir proje teslim tarihinde duymayan var mı? Üstelik atasözleri, farklı kuşakların aynı cümlede buluşmasına imkân tanır; büyükanne ile torun aynı sözü paylaşabilir. Elbette her söz her duruma uymaz; bazıları, değişen toplum hayatına rağmen gerçekliğini yitirmiştir. Yine de atasözlerini bilmek, dilin hem tarihine hem de zihnine bakmak demektir. Sonuç olarak onları ezberlemek yerine anlamını sorgulayarak kullanmayı öneriyorum; bu hem dilimizi hem de düşünme biçimimizi zenginleştirir.",
    "modeln": "Meiner Meinung nach sind Sprichwörter auch heute aktuell. Erstens überliefern sie in einem kurzen Satz jahrelang angesammelte Erfahrung. „Tropfen für Tropfen wird ein See“ leistet in einer Zeile, was ein langer Ratgeber zum Sparen leistet. Außerdem färben Sprichwörter die Sprache und verleihen dem Gespräch Wärme. Sowohl Autoren als auch Journalisten machen ihre Texte mit diesen Sprüchen einprägsamer. Zwar finden manche junge Generationen diese Sprüche altmodisch, doch im Alltag benutzen wir sie noch oft: Wer hat „Eile mit Weile“ nicht schon bei einem Abgabetermin gehört? Außerdem ermöglichen Sprichwörter, dass verschiedene Generationen im selben Satz zusammenfinden; Großmutter und Enkel können denselben Spruch teilen. Natürlich passt nicht jeder Spruch zu jeder Lage; manche haben trotz des Wandels der Gesellschaft ihre Aktualität verloren. Dennoch bedeutet es, Sprichwörter zu kennen, auf Geschichte und Denken der Sprache zu schauen. Abschließend empfehle ich, sie nicht auswendig zu lernen, sondern ihre Bedeutung zu hinterfragen; das bereichert unsere Sprache und unsere Denkweise.",
    "check": [
      {
        "k": "Steht dein Standpunkt gleich am Anfang („Bence …“)?",
        "e": "Die Leser sollen sofort wissen, wo du stehst."
      },
      {
        "k": "Hast du zwei Gründe genannt und mit einem Sprichwort belegt?",
        "e": "Ein Sprichwort im Text zeigt, dass du das Thema nicht nur behauptest, sondern anwendest."
      },
      {
        "k": "Hast du „her ne kadar … -sA da“ oder „-mAsInA rağmen“ für ein Zugeständnis benutzt?",
        "e": "Ein Zugeständnis macht deinen Text fairer und überzeugender."
      },
      {
        "k": "Hast du „gerek … gerekse“ oder „-DIkçA“ richtig gebaut?",
        "e": "Beide Muster zeigen, dass du Satzverbindungen beherrschst; achte auf die parallele Form."
      },
      {
        "k": "Endet der Text mit einem Fazit („Sonuç olarak …“)?",
        "e": "Das Fazit bündelt deine Position und lässt den Text nicht offen enden."
      }
    ],
    "mistakes": [
      {
        "bad": "Her ne kadar eski moda ama güncel.",
        "good": "Her ne kadar eski moda olsa da güncel.",
        "why": "Nach *her ne kadar* braucht das Prädikat die Bedingungsform -sA und danach *da*."
      },
      {
        "bad": "Gerek yazarlar ve gazeteciler …",
        "good": "Gerek yazarlar gerekse gazeteciler …",
        "why": "Das Paar heißt *gerek … gerekse*; *ve* ersetzt es nicht."
      },
      {
        "bad": "Atasözlerini kulak asmak gerekir.",
        "good": "Atasözlerine kulak asmak gerekir.",
        "why": "*kulak asmak* verlangt den Dativ (-(y)A), nicht den Akkusativ."
      }
    ],
    "e": "Ein C1-Leserbrief wägt ab: Standpunkt, Gründe mit Beleg, Zugeständnis und Fazit. *her ne kadar … -sA da*, *gerek … gerekse* und passende Redewendungen zeigen deinen Stil."
  },
  {
    "id": "tr-c1-s03",
    "scene": "sokak",
    "title": "Kısa haber yazmak",
    "sub": "Zeitungsmeldung: Aus Notizen eine neutrale Nachricht schreiben",
    "task": "Du bist Reporter(in). Notizen: Das Rathaus eröffnete gestern eine neue Fahrradbrücke. Bürgermeisterin Ayşe Demir: Kosten 8 Millionen Lira, in 14 Monaten gebaut. Ein Verein der Radfahrer lobt die Brücke, ein Anwohner beklagt fehlende Beleuchtung. Die Gemeinde kündigt an, Lampen im nächsten Monat zu installieren. Schreibe eine kurze Meldung (siz-Form, neutral). Benutze mindestens zwei Berichtsverben (belirtti, açıkladı, dile getirdi …), einmal ein Passiv mit -DIğI (… bildirildi/öğrenildi) und einmal *-mAsI üzerine* oder *-mAsının ardından*.",
    "points": [
      "Überschrift und wichtigste Fakten im ersten Absatz",
      "Aussagen den Quellen zuordnen (Berichtsverben)",
      "Beschwerde und Reaktion der Gemeinde neutral wiedergeben"
    ],
    "reg": "siz",
    "words": {
      "min": 130,
      "ziel": 160
    },
    "opinion": 0,
    "chunks": [
      "… belirtti",
      "… açıkladı",
      "… bildirildi",
      "… dile getirdi",
      "… üzerine …"
    ],
    "hint": [
      [
        "bisiklet",
        "köprü",
        "belediye"
      ],
      [
        "belirtti",
        "açıkladı",
        "göre"
      ],
      [
        "aydınlatma",
        "dile getirdi",
        "önümüzdeki ay"
      ]
    ],
    "model": "Bisiklet köprüsü hizmete açıldı\nBelediye, dün düzenlenen törenle yeni bisiklet köprüsünü hizmete açtı. Belediye başkanı Ayşe Demir, köprünün yaklaşık sekiz milyon liraya mal olduğunu ve on dört ayda tamamlandığını belirtti. Yetkililere göre köprüden günde bin kişinin geçmesi bekleniyor. Bisikletçiler derneği temsilcisi, yeni bağlantının şehir içi ulaşımı kolaylaştıracağını ifade etti. Öte yandan bir mahalle sakini, köprüde yeterli aydınlatmanın bulunmadığını dile getirdi. Bu şikâyetin üzerine belediyenin önümüzdeki ay lamba montajına başlayacağı bildirildi. Başkan Demir ise yatırımın şehrin ulaşım planı açısından önemli bir adım olduğunu vurguladı. Köprünün ilk haftasında on binden fazla kişinin kullandığı öğrenildi. Belediye, projenin ikinci aşamasında köprüye bağlanacak yeni bisiklet yollarının planlandığını da açıkladı. Yetkililer, bu çalışmaların gelecek yıl başlayacağını ve toplam uzunluğun on iki kilometreyi bulacağını ifade etti. Bisikletçiler derneği ise yeni yolların güvenlik açısından da önemli olduğunu belirtti.",
    "modeln": "Fahrradbrücke eröffnet. Die Gemeinde eröffnete gestern in einer Zeremonie die neue Fahrradbrücke. Bürgermeisterin Ayşe Demir erklärte, die Brücke habe rund acht Millionen Lira gekostet und sei in vierzehn Monaten fertiggestellt worden. Laut den Behörden werden täglich tausend Personen erwartet. Der Vertreter des Radfahrerverbands äußerte, die neue Verbindung werde den Stadtverkehr erleichtern. Ein Anwohner brachte dagegen zum Ausdruck, dass die Brücke nicht ausreichend beleuchtet sei. Nach dieser Beschwerde wurde gemeldet, dass die Gemeinde nächsten Monat mit der Montage von Lampen beginnt. Bürgermeisterin Demir betonte, die Investition sei ein wichtiger Schritt für den Verkehrsplan der Stadt. In der ersten Woche habe die Brücke, wie man erfuhr, mehr als zehntausend Menschen genutzt. Die Gemeinde hielt zudem fest, dass in der zweiten Projektphase neue Radwege geplant sind, die an die Brücke anschließen. Die Behörden äußerten, diese Arbeiten begännen im nächsten Jahr und die Gesamtlänge werde zwölf Kilometer erreichen. Der Radfahrerverband erklärte, die neuen Wege seien auch für die Sicherheit wichtig.",
    "check": [
      {
        "k": "Hat die Meldung eine kurze Überschrift?",
        "e": "Schlagzeilen fassen den Kern zusammen und lenken den Leser."
      },
      {
        "k": "Sind die Aussagen den Quellen zugeordnet (belirtti, açıkladı, yetkililere göre)?",
        "e": "Nachrichten gelten nur, wenn man sagt, wer etwas gesagt hat."
      },
      {
        "k": "Steht nach dem Berichtsverb der Akkusativ (-DIğInI/-AcAğInI)?",
        "e": "Der Inhaltssatz ist Objekt des Verbs; ohne Akkusativ wirkt der Satz unvollständig."
      },
      {
        "k": "Hast du ein Passiv mit -DIğI benutzt (… bildirildi, … öğrenildi)?",
        "e": "Das Passiv mit -DIğI ist die Standardform, wenn die Quelle ungenannt bleibt."
      },
      {
        "k": "Bleibt der Ton neutral (keine Wertung des Reporters)?",
        "e": "Journalistische Meldungen berichten, sie urteilen nicht."
      }
    ],
    "mistakes": [
      {
        "bad": "Başkan köprünün güzel olduğu açıkladı.",
        "good": "Başkan köprünün güzel olduğunu açıkladı.",
        "why": "Nach *açıklamak* steht der Inhaltssatz im Akkusativ: -DIğI**nı**."
      },
      {
        "bad": "Köprü yapıldığını bildirildi.",
        "good": "Köprünün yapıldığı bildirildi.",
        "why": "Im Passiv steht der Inhaltssatz im Nominativ, und das Subjekt braucht den Genitiv (*köprünün*)."
      },
      {
        "bad": "Muhteşem bir köprü açıldı.",
        "good": "Yeni bir köprü açıldı.",
        "why": "Eine Meldung bewertet nicht; *muhteşem* ist eine Wertung."
      }
    ],
    "e": "Nachrichtensprache nennt Quellen, steht im Aktiv-Akkusativ (-DIğInI) oder im Passiv-Nominativ (-DIğI) und bleibt neutral. Mit *-mAsI üzerine* verknüpfst du Ereignisse sachlich."
  },
  {
    "id": "tr-c1-s04",
    "scene": "okul",
    "title": "Aynı mesaj, iki üslup",
    "sub": "Register: Dieselbe Bitte an eine Freundin und an einen Professor",
    "task": "Du möchtest eine Fristverlängerung für eine Hausarbeit. Schreibe dieselbe Bitte zweimal: (1) kurze, freundliche Nachricht an eine Kommilitonin (sen-Form, locker), (2) formelle E-Mail an deinen Professor (siz-Form, mit Anrede, Weichmachern wie *zahmet olmazsa* oder *rica etsem*, Begründung und Gruß). Benutze in der formellen Version mindestens zwei formelle Wörter (z. B. *talep etmek, ikamet, belirtmek*).",
    "points": [
      "Kurze Nachricht an die Kommilitonin (sen)",
      "Formelle Anrede und Begründung",
      "Höfliche Bitte und Schluss"
    ],
    "reg": "siz",
    "words": {
      "min": 95,
      "ziel": 120
    },
    "opinion": 0,
    "chunks": [
      "Sayın …",
      "Zahmet olmazsa …",
      "… talep ediyorum",
      "Saygılarımla"
    ],
    "hint": [
      [
        "selam",
        "arkadaşım",
        "rica"
      ],
      [
        "sayın",
        "hocam",
        "nedeniyle"
      ],
      [
        "zahmet olmazsa",
        "talep",
        "saygılarımla"
      ]
    ],
    "model": "1) Selam Elif, hocadan ödev için ekstra süre istesem sence kızar mı? Bir hafta daha yeterli olur. Notlarımı da sana gönderirim, söz.\n2) Sayın Hocam, bu dönem aldığım “Dil Bilimi” dersinin yazılı ödevinin teslim tarihinin bir hafta uzatılmasını talep ediyorum. Geçen hafta hastalık nedeniyle birkaç gün derslere katılamadım; bu yüzden ödevin bir bölümünü zamanında tamamlayamadım. Ödevin ilk bölümünü ekte sunuyorum; böylece çalışmanın hangi aşamada olduğunu görebilirsiniz. Zahmet olmazsa yeni teslim tarihini bana yazılı olarak bildirebilir misiniz? Ödevin geri kalan kısmını belirtilen süre içinde teslim edeceğime söz veriyorum. İlginiz ve anlayışınız için teşekkür eder, saygılarımı sunarım. Saygılarımla,\nMert Aksoy",
    "modeln": "1) Hallo Elif, wäre es schlimm, wenn ich den Dozenten um zusätzliche Zeit für die Hausarbeit bitte? Eine Woche mehr würde reichen. Ich schicke dir auch meine Notizen, versprochen. 2) Sehr geehrter Herr Professor, ich beantrage, den Abgabetermin der schriftlichen Hausarbeit für den Kurs „Sprachwissenschaft“ um eine Woche zu verlängern. Wegen einer Erkrankung konnte ich letzte Woche einige Tage nicht an den Vorlesungen teilnehmen und deshalb einen Teil der Arbeit nicht rechtzeitig abschließen. Den ersten Teil der Arbeit füge ich bei; so können Sie sehen, in welchem Stadium sich die Arbeit befindet. Wenn es keine Mühe macht, könnten Sie mir den neuen Abgabetermin schriftlich mitteilen? Ich verspreche, den Rest der Arbeit in der genannten Frist abzugeben. Für Ihr Interesse und Verständnis danke ich und verbleibe mit freundlichen Grüßen. Mert Aksoy",
    "check": [
      {
        "k": "Ist die erste Nachricht kurz und locker (sen, Anrede mit Vornamen)?",
        "e": "Das Register muss zur Beziehung passen: unter Gleichaltrigen darf es locker sein."
      },
      {
        "k": "Beginnt die formelle E-Mail mit „Sayın …“ und endet mit „Saygılarımla“?",
        "e": "Anrede und Gruß rahmen das formelle Schreiben."
      },
      {
        "k": "Hast du einen Weichmacher benutzt (zahmet olmazsa, rica etsem)?",
        "e": "Weichmacher machen die Bitte höflich."
      },
      {
        "k": "Hast du mindestens zwei formelle Wörter benutzt (talep etmek, belirtmek, ikamet etmek)?",
        "e": "Die Wortwahl unterscheidet Register stärker als die Grammatik."
      },
      {
        "k": "Bleibt die formelle Version konsequent in der Siz-Form?",
        "e": "Ein Wechsel zwischen sen und siz wirkt unsicher."
      }
    ],
    "mistakes": [
      {
        "bad": "Hocam, ödevi uzat yani.",
        "good": "Sayın Hocam, ödev süresinin uzatılmasını talep ediyorum.",
        "why": "Der Imperativ *uzat* und *yani* klingen gegenüber einem Professor unhöflich."
      },
      {
        "bad": "Sayın Hocam, ödevi getirmedim çünkü hastaydım için.",
        "good": "Sayın Hocam, hasta olduğum için ödevi getiremedim.",
        "why": "*çünkü* und *için* geben denselben Grund doppelt an."
      },
      {
        "bad": "Selam Elif, hocadan talep ediyorum.",
        "good": "Selam Elif, hocadan ek süre isteyeceğim.",
        "why": "*talep etmek* ist ein formelles Verb und passt nicht zu einer lockeren Nachricht unter Studierenden."
      }
    ],
    "e": "Register entsteht aus Anrede, Wortwahl, Verbform und Höflichkeitsformeln. Dieselbe Bitte klingt mit *zahmet olmazsa* und *talep ediyorum* ganz anders als mit *istesem sence*."
  },
  {
    "id": "tr-c1-s05",
    "scene": "ev",
    "title": "Deyimler yazıya yakışır mı?",
    "sub": "Meinungstext: Gehören Redewendungen in formelle Texte?",
    "task": "Ein Sprachforum fragt: „Sollte man Redewendungen und Bilder in formellen Texten vermeiden?“ Schreibe einen Meinungsbeitrag (siz-Form): Standpunkt, zwei Gründe, mindestens zwei Redewendungen oder übertragene Wendungen (z. B. *göz atmak, kolları sıvamak, soğuk bakış*), eine Kollokation (z. B. *karar vermek, dikkat çekmek*), ein Zugeständnis und ein Fazit. Mindestens vier Konnektoren.",
    "points": [
      "Standpunkt",
      "Zwei Gründe mit Beispielen aus Redewendungen",
      "Zugeständnis und Fazit"
    ],
    "reg": "siz",
    "words": {
      "min": 120,
      "ziel": 150
    },
    "opinion": 1,
    "chunks": [
      "Bence …",
      "Birincisi, …",
      "Ayrıca …",
      "Elbette …",
      "Sonuç olarak …"
    ],
    "hint": [
      [
        "bence",
        "resmî",
        "deyim"
      ],
      [
        "birincisi",
        "ayrıca",
        "örneğin"
      ],
      [
        "elbette",
        "sonuç olarak",
        "karar"
      ]
    ],
    "model": "Bence resmî metinlerde deyimler tamamen yasaklanmamalı, ancak ölçülü kullanılmalıdır. Birincisi, iyi seçilmiş bir deyim, okuyucunun dikkatini çeker ve metni akılda kalıcı yapar. Örneğin bir raporda “ekip kolları sıvadı” demek, uzun bir cümleye gerek bırakmadan ekibin çalışmaya başladığını anlatır. Ayrıca bir toplantı tutanağında “konuya göz atıldı” gibi kalıplar, kısa ve doğal bir anlatım sağlar. Elbette bazı bilimsel ya da hukuki metinlerde bilgi tam ve tek anlamlı olmalıdır; orada “soğuk bakış” gibi mecazlar yanlış anlaşılmaya yol açabilir. Öte yandan genç okuyucular bilmedikleri deyimlerde takılabilir; bu nedenle metne kısa bir açıklama eklemek de iyi bir çözümdür. Yine de bir yöneticinin “karar vermeden önce herkesi dinledi” demesi, resmî dilin ciddiyetini bozmaz. Sonuç olarak her metin türünün kendi üslubu vardır; önemli olan, okuyucunun kim olduğuna bakıp deyimi bilinçli ve yerinde kullanmaktır.",
    "modeln": "Ich meine, in formellen Texten sollten Redewendungen nicht ganz verboten werden, aber maßvoll benutzt werden. Erstens erregt eine gut gewählte Redewendung die Aufmerksamkeit des Lesers und macht den Text einprägsam. In einem Bericht zum Beispiel sagt „ekip kolları sıvadı“ („das Team krempelte die Ärmel hoch“), ohne einen langen Satz zu brauchen, dass das Team mit der Arbeit begonnen hat. Außerdem sorgen Wendungen wie „konuya göz atıldı“ in einem Sitzungsprotokoll für einen kurzen, natürlichen Ausdruck. Natürlich muss in manchen wissenschaftlichen oder juristischen Texten die Information vollständig und eindeutig sein; dort können Metaphern wie „soğuk bakış“ zu Missverständnissen führen. Andererseits können junge Leser an unbekannten Redewendungen hängen bleiben; deshalb ist es auch eine gute Lösung, dem Text eine kurze Erklärung beizufügen. Dennoch zerstört der Satz „Der Leiter hörte alle an, bevor er entschied“ nicht den Ernst der formellen Sprache. Abschließend hat jede Textsorte ihren eigenen Stil; wichtig ist, auf den Leser zu achten und eine Redewendung bewusst und passend einzusetzen.",
    "check": [
      {
        "k": "Steht dein Standpunkt gleich im ersten Satz?",
        "e": "Ein klarer Standpunkt führt die Leser durch die Argumente."
      },
      {
        "k": "Hast du mindestens zwei Redewendungen oder Bilder korrekt eingesetzt?",
        "e": "Redewendungen müssen als Ganzes passen: Verb, Kasus und Possessiv stimmen."
      },
      {
        "k": "Hast du eine Kollokation richtig benutzt (karar vermek, dikkat çekmek)?",
        "e": "Kollokationen zeigen, ob du Wortverbindungen als Einheit gelernt hast."
      },
      {
        "k": "Gibt es ein Zugeständnis („Elbette …“)?",
        "e": "Ein Zugeständnis macht den Text fair und glaubwürdig."
      },
      {
        "k": "Hast du mindestens vier Konnektoren benutzt?",
        "e": "Konnektoren machen die Argumentation sichtbar."
      }
    ],
    "mistakes": [
      {
        "bad": "Ekip kolları sıvamak yapıldı.",
        "good": "Ekip kolları sıvadı.",
        "why": "Die Redewendung ist ein Verb und wird gebeugt: *kolları sıvadı*, nicht mit *yapılmak*."
      },
      {
        "bad": "Ben karar yaptım.",
        "good": "Ben karar verdim.",
        "why": "*karar yapmak* ist ein Germanismus; die Kollokation heißt *karar vermek*."
      },
      {
        "bad": "Bence deyimler, kullanmalı.",
        "good": "Bence deyimler ölçülü kullanılmalı.",
        "why": "Das Passiv braucht -Il-: *kullanılmalı*, und das Komma zwischen Subjekt und Prädikat entfällt."
      }
    ],
    "e": "Für eine überzeugende Argumentation brauchst du Standpunkt, Gründe, Beispiele, Zugeständnis und Fazit. Redewendungen und Kollokationen machen den Text natürlich, wenn du sie richtig beugst und passend einsetzt."
  }
]);
