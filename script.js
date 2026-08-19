/* Të dhënat e faqes */
const DATA = {
  "wonders": [
    {
      "id": "wall",
      "image": "images/wall.jpg",
      "flag": "🇨🇳",
      "x": 76,
      "y": 38,
      "sq": {
        "name": "Muri i Madh i Kinës",
        "country": "Kinë",
        "short": "Fortifikimi më i gjatë i ndërtuar ndonjëherë nga njeriu.",
        "history": "Ndërtimi i mureve mbrojtëse nisi rreth shekullit VII p.e.s. dhe u bashkua nën dinastinë Qin. Pjesa më e njohur sot i përket dinastisë Ming (1368–1644).",
        "building": "U ndërtua për shekuj me radhë nga ushtarë, fshatarë dhe të burgosur, duke përdorur gur, tulla, dhe në zonat e shkretëtirës edhe dhé të ngjeshur.",
        "architecture": "Mur i vazhdueshëm me kulla vëzhgimi, kulla sinjalizuese dhe garnizone, që ndjek natyrshëm kreshtat e maleve.",
        "purpose": "Mbrojtje nga sulmet nomade nga veriu, kontroll i tregtisë dhe i lëvizjes së njerëzve përgjatë Rrugës së Mëndafshit.",
        "facts": [
          "Gjatësia totale e degëve të tij i kalon 21.000 km.",
          "Nuk duket me sy të lirë nga hapësira, ndryshe nga miti popullor.",
          "Në disa pjesë kishte sistem sinjalizimi me tym gjatë ditës dhe zjarr natën."
        ]
      },
      "en": {
        "name": "Great Wall of China",
        "country": "China",
        "short": "The longest fortification ever built by humankind.",
        "history": "Defensive walls appeared around the 7th century BC and were unified under the Qin dynasty. The best-known sections date to the Ming dynasty (1368–1644).",
        "building": "Built over centuries by soldiers, peasants and prisoners using stone, brick and rammed earth in desert regions.",
        "architecture": "A continuous wall with watchtowers, signal towers and garrisons following the natural mountain ridges.",
        "purpose": "Defence against northern nomadic raids, plus control of trade and movement along the Silk Road.",
        "facts": [
          "All branches together stretch more than 21,000 km.",
          "It is not visible to the naked eye from space, despite the myth.",
          "Signals travelled by smoke during the day and fire at night."
        ]
      }
    },
    {
      "id": "petra",
      "image": "images/petra.jpg",
      "flag": "🇯🇴",
      "x": 57,
      "y": 43,
      "sq": {
        "name": "Petra",
        "country": "Jordani",
        "short": "Qyteti trëndafil i gdhendur drejtpërdrejt në shkëmb.",
        "history": "Kryeqyteti i mbretërisë Nabate që nga shekulli IV p.e.s., u bë qendër e pasur tregtie para se të binte nën Romën dhe të harrohej për shekuj.",
        "building": "U gdhend nga lart-poshtë direkt në shkëmbin ranor, me një sistem gjenial kanalesh e cisternash për ujin.",
        "architecture": "Përzierje e stilit nabate me ndikime helenistike dhe romake; fasada e Thesarit (Al-Khazneh) është më e njohura.",
        "purpose": "Qendër tregtare për temjanin dhe erëzat, si dhe qytet-tempull me varre monumentale.",
        "facts": [
          "Rizbulohet nga eksploruesi Johann Ludwig Burckhardt në 1812.",
          "Vetëm rreth 15% e qytetit është gërmuar deri sot.",
          "Nabatenjtë grumbullonin ujin e shiut me diga dhe tubacione qeramike."
        ]
      },
      "en": {
        "name": "Petra",
        "country": "Jordan",
        "short": "The rose-red city carved directly into rock.",
        "history": "Capital of the Nabataean kingdom from the 4th century BC, a wealthy trade hub before Roman rule and centuries of obscurity.",
        "building": "Carved top-down into sandstone cliffs, with an ingenious system of channels and cisterns for water.",
        "architecture": "Nabataean style blended with Hellenistic and Roman influence; the Treasury (Al-Khazneh) is the icon.",
        "purpose": "A caravan city for incense and spice trade, and a temple city with monumental tombs.",
        "facts": [
          "Rediscovered by explorer Johann Ludwig Burckhardt in 1812.",
          "Only about 15% of the city has been excavated.",
          "The Nabataeans harvested rainwater with dams and ceramic pipes."
        ]
      }
    },
    {
      "id": "christ",
      "image": "images/christ.jpg",
      "flag": "🇧🇷",
      "x": 32,
      "y": 72,
      "sq": {
        "name": "Krishti Shëlbyes",
        "country": "Brazil",
        "short": "Statuja që përqafon Rio de Zhaneiron nga maja e Corcovados.",
        "history": "Ideja u shfaq në shekullin XIX, por projekti u realizua mes viteve 1922 dhe 1931, i financuar kryesisht nga donacione popullore.",
        "building": "U ndërtua me beton të armuar dhe u vesh me mijëra pllaka të vogla trekëndore prej guri sapun (steatit).",
        "architecture": "Stil Art Deco, 30 m e lartë mbi një bazë 8 metroshe, me krahë të hapur 28 metra.",
        "purpose": "Simbol i krishterimit dhe i mikpritjes së popullit brazilian.",
        "facts": [
          "Ndodhet 710 m mbi nivelin e detit në malin Corcovado.",
          "Goditet nga rrufeja disa herë në vit.",
          "Guri sapun u zgjodh sepse është i qëndrueshëm dhe i lehtë për t'u punuar."
        ]
      },
      "en": {
        "name": "Christ the Redeemer",
        "country": "Brazil",
        "short": "The statue embracing Rio de Janeiro from Corcovado peak.",
        "history": "First proposed in the 19th century, the monument was finally built between 1922 and 1931, largely funded by public donations.",
        "building": "Made of reinforced concrete and clad in thousands of small triangular soapstone tiles.",
        "architecture": "Art Deco style, 30 m tall on an 8 m pedestal, with arms spanning 28 m.",
        "purpose": "A symbol of Christianity and of Brazilian welcome.",
        "facts": [
          "It stands 710 m above sea level on Corcovado mountain.",
          "Lightning strikes it several times a year.",
          "Soapstone was chosen for its durability and easy carving."
        ]
      }
    },
    {
      "id": "colosseum",
      "image": "images/colosseum.jpg",
      "flag": "🇮🇹",
      "x": 50,
      "y": 36,
      "sq": {
        "name": "Koloseu",
        "country": "Itali",
        "short": "Amfiteatri më i madh i botës antike romake.",
        "history": "Ndërtimi nisi rreth vitit 72 e.s. nën perandorin Vespasian dhe përfundoi në vitin 80 nën Titin.",
        "building": "U përdorën gur travertin, tuf vullkanik dhe beton romak; mbi 100.000 m³ gurë u transportuan me karroca.",
        "architecture": "Elipsë me katër nivele harqesh, kolona dorike, jonike e korintike, dhe një sistem nëntokësor (hypogeum).",
        "purpose": "Lojëra gladiatorësh, gjahe me kafshë dhe spektakle publike falas për qytetarët.",
        "facts": [
          "Mund të priste rreth 50.000–80.000 spektatorë.",
          "Kishte një tendë të lëvizshme (velarium) kundër diellit.",
          "Spektatorët dilnin shpejt nëpërmjet 80 hyrjeve të numëruara."
        ]
      },
      "en": {
        "name": "Colosseum",
        "country": "Italy",
        "short": "The largest amphitheatre of the ancient Roman world.",
        "history": "Construction began around AD 72 under Emperor Vespasian and finished in AD 80 under Titus.",
        "building": "Built from travertine stone, volcanic tuff and Roman concrete; over 100,000 m³ of stone were hauled in.",
        "architecture": "An ellipse of four tiers of arches with Doric, Ionic and Corinthian columns, over an underground hypogeum.",
        "purpose": "Gladiator games, animal hunts and free public spectacles for Roman citizens.",
        "facts": [
          "It held roughly 50,000–80,000 spectators.",
          "A retractable awning (velarium) shaded the crowd.",
          "80 numbered entrances allowed very fast evacuation."
        ]
      }
    },
    {
      "id": "machu",
      "image": "images/machu.jpg",
      "flag": "🇵🇪",
      "x": 26,
      "y": 68,
      "sq": {
        "name": "Machu Picchu",
        "country": "Peru",
        "short": "Qyteti i humbur i inkasve mbi retë e Andeve.",
        "history": "Ndërtuar rreth vitit 1450 gjatë sundimit të Pachacutit, u braktis pas pushtimit spanjoll dhe mbeti i panjohur për botën.",
        "building": "Blloqe granitesh të prera me saktësi dhe të vendosura pa llaç, mbi taraca që stabilizojnë malin.",
        "architecture": "Arkitekturë inkase me mure trapezoidale rezistente ndaj tërmeteve, tempuj, kanale uji dhe taraca bujqësore.",
        "purpose": "Rezidencë mbretërore dhe qendër fetare-astronomike për elitën inkase.",
        "facts": [
          "Ndodhet në 2.430 m mbi nivelin e detit.",
          "U prezantua në botë nga Hiram Bingham në 1911.",
          "Guri Intihuatana funksiononte si orë diellore rituale."
        ]
      },
      "en": {
        "name": "Machu Picchu",
        "country": "Peru",
        "short": "The lost Inca city above the clouds of the Andes.",
        "history": "Built around 1450 under Pachacuti, abandoned after the Spanish conquest and unknown to the outside world for centuries.",
        "building": "Precisely cut granite blocks laid without mortar, on terraces that stabilise the mountain.",
        "architecture": "Inca architecture with earthquake-resistant trapezoidal walls, temples, water channels and farming terraces.",
        "purpose": "A royal estate and religious-astronomical centre for the Inca elite.",
        "facts": [
          "It sits 2,430 m above sea level.",
          "Brought to global attention by Hiram Bingham in 1911.",
          "The Intihuatana stone worked as a ritual solar clock."
        ]
      }
    },
    {
      "id": "taj",
      "image": "images/taj.jpg",
      "flag": "🇮🇳",
      "x": 69,
      "y": 45,
      "sq": {
        "name": "Taxh Mahall",
        "country": "Indi",
        "short": "Mauzoleu prej mermeri i bardhë, monument i dashurisë.",
        "history": "U ngrit nga perandori mogul Shah Xhehan në kujtim të bashkëshortes së tij Mumtaz Mahal, që vdiq në 1631.",
        "building": "Ndërtimi zgjati rreth 22 vjet (1632–1653) me mbi 20.000 punëtorë dhe 1.000 elefantë për transport.",
        "architecture": "Stil mogul me kupolë qendrore, katër minare, simetri perfekte dhe kopshte charbagh me pasqyrim uji.",
        "purpose": "Varr monumental dhe kompleks fetar me xhami.",
        "facts": [
          "Mermeri ndryshon ngjyrë sipas dritës së ditës.",
          "Është zbukuruar me 28 lloje gurësh të çmuar të inkrustuar.",
          "Minaret janë ndërtuar pak të pjerrëta nga jashtë për siguri."
        ]
      },
      "en": {
        "name": "Taj Mahal",
        "country": "India",
        "short": "A white marble mausoleum built as a monument to love.",
        "history": "Commissioned by Mughal emperor Shah Jahan in memory of his wife Mumtaz Mahal, who died in 1631.",
        "building": "It took about 22 years (1632–1653), over 20,000 workers and 1,000 elephants for transport.",
        "architecture": "Mughal style with a central dome, four minarets, perfect symmetry and charbagh gardens with reflecting pools.",
        "purpose": "A monumental tomb and religious complex with a mosque.",
        "facts": [
          "The marble shifts colour with the light of the day.",
          "It is inlaid with 28 types of precious and semi-precious stones.",
          "The minarets lean slightly outward as a safety measure."
        ]
      }
    },
    {
      "id": "chichen",
      "image": "images/chichen.jpg",
      "flag": "🇲🇽",
      "x": 20,
      "y": 50,
      "sq": {
        "name": "Chichén Itzá",
        "country": "Meksikë",
        "short": "Qyteti maja me piramidën e përsosur astronomike.",
        "history": "Lulëzoi mes shekujve IX dhe XII si një nga qendrat më të fuqishme të botës maja.",
        "building": "Ndërtuar me gur gëlqeror lokal; piramida e El Castillo-s u ngrit mbi një strukturë më të vjetër.",
        "architecture": "Piramidë me 91 shkallë në secilën anë (365 me platformën), tempuj, observator dhe fushë e madhe lojërash me top.",
        "purpose": "Qendër fetare, politike dhe astronomike e qytetit maja.",
        "facts": [
          "Në ekuinoks, hija krijon formën e një gjarpri që zbret shkallëve.",
          "Duartrokitja para piramidës prodhon jehonë si zogu quetzal.",
          "Poshtë saj gjenden puse natyrore (cenote) të shenjta."
        ]
      },
      "en": {
        "name": "Chichén Itzá",
        "country": "Mexico",
        "short": "The Maya city with an astronomically perfect pyramid.",
        "history": "It flourished between the 9th and 12th centuries as one of the most powerful Maya centres.",
        "building": "Built with local limestone; the El Castillo pyramid rises over an older structure.",
        "architecture": "A pyramid with 91 steps per side (365 with the platform), temples, an observatory and a huge ball court.",
        "purpose": "The religious, political and astronomical heart of the Maya city.",
        "facts": [
          "At the equinox, a shadow forms a serpent descending the stairs.",
          "A clap before the pyramid echoes like the quetzal bird.",
          "Sacred natural wells (cenotes) lie nearby."
        ]
      }
    }
  ],
  "chatKnowledge": [
    {
      "keys": [
        "7 mrekull",
        "shtate mrekull",
        "shtatë mrekull",
        "7 wonders",
        "seven wonders",
        "modern wonders",
        "mrekullit"
      ],
      "sq": "7 Mrekullitë e Botës Moderne janë: Muri i Madh i Kinës, Petra, Krishti Shëlbyes, Koloseu, Machu Picchu, Taxh Mahalli dhe Chichén Itzá. Ato u zgjodhën në vitin 2007 me votim global.",
      "en": "The 7 Wonders of the Modern World are: the Great Wall of China, Petra, Christ the Redeemer, the Colosseum, Machu Picchu, the Taj Mahal and Chichén Itzá. They were chosen by a global vote in 2007."
    },
    {
      "keys": [
        "mur",
        "kin",
        "great wall",
        "china"
      ],
      "sq": "Muri i Madh i Kinës shtrihet mbi 21.000 km dhe u ndërtua për mbrojtje nga sulmet nga veriu.",
      "en": "The Great Wall of China stretches over 21,000 km and was built to defend against northern invasions."
    },
    {
      "keys": [
        "petra",
        "jordan"
      ],
      "sq": "Petra në Jordani është qyteti trëndafil i gdhendur në shkëmb nga Nabatenjtë rreth shekullit IV p.e.s.",
      "en": "Petra in Jordan is the rose-red city carved into rock by the Nabataeans around the 4th century BC."
    },
    {
      "keys": [
        "krisht",
        "shelbyes",
        "shëlbyes",
        "redeemer",
        "rio",
        "brazil"
      ],
      "sq": "Krishti Shëlbyes u përfundua në 1931, është 30 m i lartë dhe qëndron mbi malin Corcovado në Rio de Zhaneiro.",
      "en": "Christ the Redeemer was completed in 1931, stands 30 m tall on Corcovado mountain in Rio de Janeiro."
    },
    {
      "keys": [
        "kolose",
        "colosseum",
        "rom",
        "rome"
      ],
      "sq": "Koloseu u përfundua në vitin 80 e.s. dhe priste deri në 80.000 spektatorë për lojërat e gladiatorëve.",
      "en": "The Colosseum was completed in AD 80 and held up to 80,000 spectators for gladiator games."
    },
    {
      "keys": [
        "machu",
        "picchu",
        "peru",
        "inka",
        "inca"
      ],
      "sq": "Machu Picchu u ndërtua rreth 1450 nga inkasit në 2.430 m lartësi dhe u rizbulua në 1911.",
      "en": "Machu Picchu was built around 1450 by the Inca at 2,430 m altitude and rediscovered in 1911."
    },
    {
      "keys": [
        "taxh",
        "taj",
        "mahal",
        "indi",
        "india"
      ],
      "sq": "Taxh Mahalli u ndërtua mes 1632 dhe 1653 nga Shah Xhehani si mauzole për Mumtaz Mahal.",
      "en": "The Taj Mahal was built between 1632 and 1653 by Shah Jahan as a mausoleum for Mumtaz Mahal."
    },
    {
      "keys": [
        "chichen",
        "itza",
        "maja",
        "maya",
        "meksik",
        "mexico"
      ],
      "sq": "Chichén Itzá është qytet maja në Meksikë; piramida El Castillo ka 365 shkallë gjithsej, si ditët e vitit.",
      "en": "Chichén Itzá is a Maya city in Mexico; the El Castillo pyramid has 365 steps in total, like the days of the year."
    },
    {
      "keys": [
        "piramid",
        "giza",
        "gize",
        "gizes",
        "gizës",
        "pyramid",
        "egjipt",
        "egypt",
        "keops",
        "khufu"
      ],
      "sq": "Piramidat e Gizës në Egjipt u ndërtuan rreth 2560 p.e.s. Piramida e Madhe e Keopsit është e vetmja mrekulli antike që ekziston ende.",
      "en": "The Pyramids of Giza in Egypt were built around 2560 BC. The Great Pyramid of Khufu is the only ancient wonder still standing."
    },
    {
      "keys": [
        "eiffel",
        "paris",
        "franc",
        "france"
      ],
      "sq": "Kulla Eiffel u ndërtua në 1889 në Paris për Ekspozitën Botërore. Është 330 m e lartë dhe prej hekuri.",
      "en": "The Eiffel Tower was built in 1889 in Paris for the World's Fair. It is 330 m tall and made of iron."
    },
    {
      "keys": [
        "akropol",
        "acropolis",
        "partenon",
        "parthenon",
        "athin",
        "athens",
        "greq",
        "greece"
      ],
      "sq": "Akropoli i Athinës mban Partenonin, i ndërtuar në shekullin V p.e.s. kushtuar perëndeshës Athina.",
      "en": "The Acropolis of Athens holds the Parthenon, built in the 5th century BC and dedicated to the goddess Athena."
    },
    {
      "keys": [
        "liri",
        "liberty",
        "statuj",
        "statue",
        "new york",
        "amerik",
        "usa"
      ],
      "sq": "Statuja e Lirisë ishte dhuratë nga Franca për SHBA-në në 1886 dhe ndodhet në New York.",
      "en": "The Statue of Liberty was a gift from France to the USA in 1886 and stands in New York."
    },
    {
      "keys": [
        "stonehenge",
        "angli",
        "england",
        "britan"
      ],
      "sq": "Stonehenge në Angli u ngrit mes 3000 dhe 2000 p.e.s. dhe lidhet me vëzhgimin e diellit gjatë solsticit.",
      "en": "Stonehenge in England was raised between 3000 and 2000 BC and is linked to observing the sun at the solstice."
    },
    {
      "keys": [
        "big ben",
        "ben",
        "london",
        "westminster",
        "clock tower",
        "ora"
      ],
      "sq": "Big Ben është famozja kambanë e orës së Pallatit Westminster në Londër, të ndërtuar në 1859.",
      "en": "Big Ben is the famous bell of the clock tower at Westminster Palace in London, built in 1859."
    },
    {
      "keys": [
        "sidney",
        "sydney",
        "opera",
        "australi",
        "australia"
      ],
      "sq": "Opera e Sidneit u përfundua në 1973. Skelat e saj të bardha kanë formë detash ose guaska.",
      "en": "The Sydney Opera House was completed in 1973. Its white shells are shaped like sails or seashells."
    },
    {
      "keys": [
        "sagrada familia",
        "familia",
        "gaudi",
        "barcelona",
        "spanj",
        "spain"
      ],
      "sq": "Sagrada Família në Barcelonë është një bazilikë e pandërfunduar e projektuar nga Antoni Gaudí; punimet nisën në 1882.",
      "en": "Sagrada Família in Barcelona is an unfinished basilica designed by Antoni Gaudí; construction began in 1882."
    },
    {
      "keys": [
        "burj khalifa",
        "burj",
        "dubai",
        "khalifa",
        "emiratet",
        "emirates"
      ],
      "sq": "Burj Khalifa në Dubai është ndërtesa më e lartë në botë, 828 m, e përfunduar në 2010.",
      "en": "Burj Khalifa in Dubai is the world's tallest building, 828 m tall, completed in 2010."
    },
    {
      "keys": [
        "mount rushmore",
        "rushmore",
        "washington",
        "lincoln",
        "jefferson",
        "roosevelt",
        "amerik",
        "usa"
      ],
      "sq": "Mount Rushmore në Dakota e Jugut paraqet fytyrat e katër presidentëve amerikanë të skalitura në granit.",
      "en": "Mount Rushmore in South Dakota features the carved granite faces of four US presidents."
    },
    {
      "keys": [
        "angkor wat",
        "angkor",
        "kamboxh",
        "cambodia",
        "khmer"
      ],
      "sq": "Angkor Wat në Kamboxhë është tempulli më i madh fetar në botë, i ndërtuar në shekullin XII.",
      "en": "Angkor Wat in Cambodia is the world's largest religious temple, built in the 12th century."
    },
    {
      "keys": [
        "moai",
        "moais",
        "easter island",
        "ishulli i pashk",
        "pashkëve",
        "rapa nui",
        "kili",
        "chile"
      ],
      "sq": "Moai-t e Ishullit të Pashkëve në Kili janë statuja të mëdha guri me fytyra njerëzore, të ngritura nga popullsia Rapa Nui.",
      "en": "The Moai of Easter Island in Chile are large stone human faces erected by the Rapa Nui people."
    },
    {
      "keys": [
        "notre dame",
        "notre-dame",
        "paris",
        "katedrale",
        "cathedral",
        "franc",
        "france"
      ],
      "sq": "Notre-Dame de Paris është një katedrale gotike e famshme, e ndërtuar mes 1163 dhe 1345.",
      "en": "Notre-Dame de Paris is a famous Gothic cathedral built between 1163 and 1345."
    },
    {
      "keys": [
        "sistine chapel",
        "sistin",
        "cappella",
        "vatican",
        "vatikan",
        "mikelanxhel",
        "michelangelo"
      ],
      "sq": "Kisha Sistine në Vatikan është e njohur për afresket e Mikelanxhelos, përfshirë 'Krijimin e Adamit'.",
      "en": "The Sistine Chapel in the Vatican is famous for Michelangelo's frescoes, including 'The Creation of Adam'."
    },
    {
      "keys": [
        "st. peter",
        "basilica",
        "peters",
        "sheshi i shën pjetrit",
        "vatikan",
        "vatican"
      ],
      "sq": "Basilika e Shën Pjetrit në Vatikan është një nga vendet më të mëdha të kishës katolike, e ndërtuar në shek. XVI–XVII.",
      "en": "St. Peter's Basilica in the Vatican is one of the largest Catholic church sites, built in the 16th–17th centuries."
    },
    {
      "keys": [
        "alhambra",
        "granada",
        "andalusi",
        "spain",
        "spanj",
        "mavr",
        "moorish"
      ],
      "sq": "Alhambra në Granada, Spanjë, është një kompleks mbreteror dhe kalë maur, i ndërtuar kryesisht në shek. XIII–XIV.",
      "en": "The Alhambra in Granada, Spain, is a Moorish palace and fortress complex built mainly in the 13th–14th centuries."
    },
    {
      "keys": [
        "hagia sophia",
        "aya sofya",
        "istanbul",
        "turqi",
        "turkey",
        "bizant",
        "byzantine"
      ],
      "sq": "Hagia Sophia në Stamboll ishte kishë, pastaj xhami, tani muze; u ndërtua në 537 dhe ka një kupolë masive.",
      "en": "Hagia Sophia in Istanbul was a church, then a mosque, now a museum; built in 537 with a massive dome."
    },
    {
      "keys": [
        "blue mosque",
        "sultan ahmet",
        "xhami",
        "istanbul",
        "turqi",
        "turkey"
      ],
      "sq": "Xhamia Blu në Stamboll është e famshme për pllakat blu të brendshme dhe u ndërtua rreth 1616.",
      "en": "The Blue Mosque in Istanbul is famous for its blue interior tiles and was built around 1616."
    },
    {
      "keys": [
        "leaning tower",
        "pisa",
        "toren e pises",
        "itali",
        "italy"
      ],
      "sq": "Kulla e Pizës në Itali është një kambanore e shekullit XII e njohur për pamjen e përhumbur të saj.",
      "en": "The Leaning Tower of Pisa in Italy is a 12th-century bell tower famous for its noticeable tilt."
    },
    {
      "keys": [
        "brandenburg gate",
        "brandenburg",
        "berlin",
        "gjermani",
        "germany",
        "port",
        "gate"
      ],
      "sq": "Porta e Brandenburgut në Berlin është një simbol neoklasik i ndërtuar në 1791, sot ikonë e bashkimit gjerman.",
      "en": "The Brandenburg Gate in Berlin is a neoclassical symbol built in 1791, today an icon of German unity."
    },
    {
      "keys": [
        "empire state",
        "new york",
        "manhattan",
        "amerik",
        "usa",
        "skyscraper"
      ],
      "sq": "Empire State Building në New York u përfundua në 1931 dhe ka 102 kate; ishte ndërtesa më e lartë në botë për vite.",
      "en": "The Empire State Building in New York was completed in 1931 with 102 floors; it was the world's tallest building for years."
    },
    {
      "keys": [
        "golden gate",
        "san francisco",
        "bridge",
        "ure",
        "kaliforni",
        "california"
      ],
      "sq": "Golden Gate Bridge në San Francisco është një urë e kuqe portokalli e hapur në 1937, simbol i Kalifornisë.",
      "en": "The Golden Gate Bridge in San Francisco is a red-orange suspension bridge opened in 1937, an icon of California."
    },
    {
      "keys": [
        "louvre",
        "luvr",
        "paris",
        "muze",
        "museum",
        "franc",
        "france",
        "mona lisa"
      ],
      "sq": "Muzeu i Louvre-it në Paris është muzeu më i vizituar në botë; strehon Mona Lisa-n dhe Piramidën e Verdhë.",
      "en": "The Louvre in Paris is the world's most visited museum; it houses the Mona Lisa and the glass pyramid."
    },
    {
      "keys": [
        "buckingham palace",
        "buckingham",
        "london",
        "mbretërore",
        "royal",
        "britan",
        "britain"
      ],
      "sq": "Buckingham Palace në Londër është rezidenca zyrtare e monarkut britanik; pjesë e saj hapet për vizitorë verës.",
      "en": "Buckingham Palace in London is the official residence of the British monarch; parts open to visitors in summer."
    },
    {
      "keys": [
        "neuschwanstein",
        "bavaria",
        "gjermani",
        "germany",
        "castle",
        "kështjell",
        "fairy tale"
      ],
      "sq": "Kështjella Neuschwanstein në Bavari, Gjermani, është një kështjellë romantike shek. XIX, frymëzim për shumë përralla.",
      "en": "Neuschwanstein Castle in Bavaria, Germany, is a 19th-century romantic castle that inspired many fairy-tale depictions."
    },
    {
      "keys": [
        "versailles",
        "versaj",
        "paris",
        "franc",
        "france",
        "pallat",
        "palace",
        "luis"
      ],
      "sq": "Pallati i Versailles-it afër Parisit ishte rezidenca e mbretit Luigji XIV; kopshtet dhe pasqyrat e tij janë të famshme.",
      "en": "The Palace of Versailles near Paris was the residence of King Louis XIV; its gardens and Hall of Mirrors are famous."
    },
    {
      "keys": [
        "forbidden city",
        "ndaluar",
        "peking",
        "beijing",
        "kinë",
        "china",
        "imperial",
        "mbretërore"
      ],
      "sq": "Qyteti i Ndaluar në Pekin ishte kompleksi perandorak i dinastisë Ming-Qing; ka 980 ndërtesa dhe 9.000 dhoma.",
      "en": "The Forbidden City in Beijing was the imperial palace of the Ming and Qing dynasties; it has 980 buildings and 9,000 rooms."
    },
    {
      "keys": [
        "terracotta army",
        "terakotë",
        "terracotta",
        "xian",
        "xi'an",
        "kinë",
        "china",
        "luin"
      ],
      "sq": "Ushtria prej Terrakote në Xi'an, Kinë, përfshin mijëra statuja luftëtarësh të varrosura me perandorin Qin Shi Huang.",
      "en": "The Terracotta Army in Xi'an, China, includes thousands of warrior statues buried with Emperor Qin Shi Huang."
    },
    {
      "keys": [
        "borobudur",
        "indonezi",
        "indonesia",
        "java",
        "buddhist",
        "buda",
        "tempull"
      ],
      "sq": "Borobudur në Indonezi është tempulli budist më i madh në botë, i ndërtuar në shek. IX me rreth 72 stupa.",
      "en": "Borobudur in Indonesia is the world's largest Buddhist temple, built in the 9th century with about 72 stupas."
    },
    {
      "keys": [
        "st. basil's",
        "basil's cathedral",
        "red square",
        "sheshi i kuq",
        "mosk",
        "moscow",
        "rusi",
        "russia"
      ],
      "sq": "Katedralja e Shën Vasilit në Sheshin e Kuq të Moskës është e njohur për kupolat e saj me ngjyra të ndezura, të ndërtuara në 1561.",
      "en": "St. Basil's Cathedral on Moscow's Red Square is famous for its brightly colored onion domes, built in 1561."
    },
    {
      "keys": [
        "cn tower",
        "toronto",
        "kanada",
        "canada",
        "kull",
        "tower"
      ],
      "sq": "CN Tower në Toronto, Kanada, është 553 m e lartë dhe ishte struktura më e lartë pa mbështetje në botë deri në 2007.",
      "en": "The CN Tower in Toronto, Canada, is 553 m tall and was the world's tallest free-standing structure until 2007."
    },
    {
      "keys": [
        "tower of london",
        "london tower",
        "londër",
        "britan",
        "britain",
        "kull"
      ],
      "sq": "Kulla e Londrës është një kalë historike që strehon kurorën mbretërore britanike; u ndërtua rreth 1078.",
      "en": "The Tower of London is a historic castle that houses the British Crown Jewels; it was built around 1078."
    },
    {
      "keys": [
        "colossus of rhodes",
        "koloz",
        "rhodes",
        "rodi",
        "greqi",
        "greece",
        "antike",
        "ancient"
      ],
      "sq": "Koloz Rodasit ishte një statujë gjigande e perëndisë Helios në ishullin Rodos, një nga Shtatë Mrekullitë e Botës Antike.",
      "en": "The Colossus of Rhodes was a giant statue of the god Helios on Rhodes, one of the Seven Wonders of the Ancient World."
    },
    {
      "keys": [
        "lighthouse of alexandria",
        "pharos",
        "aleksandri",
        "alexandria",
        "egjipt",
        "egypt",
        "antike",
        "ancient"
      ],
      "sq": "Faroja e Aleksandrisë në Egjipt ishte një nga Shtatë Mrekullitë e Botës Antike, rreth 100 m i lartë.",
      "en": "The Lighthouse of Alexandria in Egypt was one of the Seven Wonders of the Ancient World, about 100 m tall."
    },
    {
      "keys": [
        "hanging gardens",
        "babilon",
        "babylon",
        "babiloni",
        "iraq",
        "antike",
        "ancient",
        "varur"
      ],
      "sq": "Kopshtet Varur të Babilonisë ishin një nga Shtatë Mrekullitë e Botës Antike, një legjendë me kopshte të larta në ajër.",
      "en": "The Hanging Gardens of Babylon were one of the Seven Wonders of the Ancient World, a legend of tiered gardens in the air."
    },
    {
      "keys": [
        "temple of artemis",
        "artemida",
        "ephesus",
        "efes",
        "turqi",
        "turkey",
        "antike",
        "ancient"
      ],
      "sq": "Tempulli i Artemisës në Efes, Turqi, ishte një nga Shtatë Mrekullitë e Botës Antike dhe tempulli më i madh grek.",
      "en": "The Temple of Artemis at Ephesus, Turkey, was one of the Seven Wonders of the Ancient World and the largest Greek temple."
    },
    {
      "keys": [
        "mausoleum at halicarnassus",
        "mausoleum",
        "halikarnas",
        "bodrum",
        "turqi",
        "turkey",
        "antike",
        "ancient"
      ],
      "sq": "Mauzoleu i Halikarnasit ishte një varr i madh në Bodrum të sotëm, një nga Shtatë Mrekullitë e Botës Antike.",
      "en": "The Mausoleum at Halicarnassus was a grand tomb in modern-day Bodrum, one of the Seven Wonders of the Ancient World."
    },
    {
      "keys": [
        "statue of zeus",
        "zeus",
        "olympia",
        "olimpi",
        "greqi",
        "greece",
        "antike",
        "ancient"
      ],
      "sq": "Statuja e Zeusit në Olimpi, Greqi, ishte një nga Shtatë Mrekullitë e Botës Antike, e skalitur në fildish dhe ar.",
      "en": "The Statue of Zeus at Olympia, Greece, was one of the Seven Wonders of the Ancient World, carved in ivory and gold."
    },
    {
      "keys": [
        "sydney harbour bridge",
        "harbour bridge",
        "coathanger",
        "australi",
        "australia"
      ],
      "sq": "Sydney Harbour Bridge është një urë çeliku në Australi e hapur në 1932; shpesh quhet 'Coathanger'.",
      "en": "Sydney Harbour Bridge is a steel bridge in Australia opened in 1932; it is often nicknamed 'the Coathanger'."
    }
  ],
  "quizQuestions": {
    "sq": [
      {
        "q": "Në cilin shtet ndodhet Petra?",
        "options": [
          "Egjipt",
          "Jordani",
          "Siri",
          "Liban"
        ],
        "answer": 1
      },
      {
        "q": "Machu Picchu u ndërtua nga cila qytetërim?",
        "options": [
          "Majat",
          "Aztekët",
          "Inkasit",
          "Olmekët"
        ],
        "answer": 2
      },
      {
        "q": "Taxh Mahalli u ndërtua si:",
        "options": [
          "Pallat mbretëror",
          "Mauzole",
          "Kështjellë",
          "Universitet"
        ],
        "answer": 1
      },
      {
        "q": "Koloseu ndodhet në:",
        "options": [
          "Athinë",
          "Napoli",
          "Romë",
          "Firence"
        ],
        "answer": 2
      },
      {
        "q": "Krishti Shëlbyes qëndron mbi malin:",
        "options": [
          "Corcovado",
          "Aconcagua",
          "Sugarloaf",
          "Andes"
        ],
        "answer": 0
      },
      {
        "q": "Chichén Itzá i përket qytetërimit:",
        "options": [
          "Inka",
          "Maja",
          "Aztek",
          "Toltek"
        ],
        "answer": 1
      },
      {
        "q": "Sa shkallë ka çdo anë e piramidës El Castillo?",
        "options": [
          "91",
          "100",
          "365",
          "52"
        ],
        "answer": 0
      },
      {
        "q": "Muri i Madh u ndërtua kryesisht për:",
        "options": [
          "Tregti",
          "Mbrojtje",
          "Fe",
          "Turizëm"
        ],
        "answer": 1
      },
      {
        "q": "Në cilin vit u përfundua Krishti Shëlbyes?",
        "options": [
          "1901",
          "1931",
          "1955",
          "1888"
        ],
        "answer": 1
      },
      {
        "q": "Cila mrekulli NUK bën pjesë te 7 Mrekullitë Moderne?",
        "options": [
          "Petra",
          "Kulla Eiffel",
          "Koloseu",
          "Machu Picchu"
        ],
        "answer": 1
      }
    ],
    "en": [
      {
        "q": "In which country is Petra located?",
        "options": [
          "Egypt",
          "Jordan",
          "Syria",
          "Lebanon"
        ],
        "answer": 1
      },
      {
        "q": "Machu Picchu was built by which civilisation?",
        "options": [
          "Maya",
          "Aztec",
          "Inca",
          "Olmec"
        ],
        "answer": 2
      },
      {
        "q": "The Taj Mahal was built as a:",
        "options": [
          "Royal palace",
          "Mausoleum",
          "Fortress",
          "University"
        ],
        "answer": 1
      },
      {
        "q": "The Colosseum is located in:",
        "options": [
          "Athens",
          "Naples",
          "Rome",
          "Florence"
        ],
        "answer": 2
      },
      {
        "q": "Christ the Redeemer stands on which mountain?",
        "options": [
          "Corcovado",
          "Aconcagua",
          "Sugarloaf",
          "Andes"
        ],
        "answer": 0
      },
      {
        "q": "Chichén Itzá belongs to which civilisation?",
        "options": [
          "Inca",
          "Maya",
          "Aztec",
          "Toltec"
        ],
        "answer": 1
      },
      {
        "q": "How many steps does each side of El Castillo have?",
        "options": [
          "91",
          "100",
          "365",
          "52"
        ],
        "answer": 0
      },
      {
        "q": "The Great Wall was built mainly for:",
        "options": [
          "Trade",
          "Defence",
          "Religion",
          "Tourism"
        ],
        "answer": 1
      },
      {
        "q": "In which year was Christ the Redeemer completed?",
        "options": [
          "1901",
          "1931",
          "1955",
          "1888"
        ],
        "answer": 1
      },
      {
        "q": "Which one is NOT one of the 7 Modern Wonders?",
        "options": [
          "Petra",
          "Eiffel Tower",
          "Colosseum",
          "Machu Picchu"
        ],
        "answer": 1
      }
    ]
  },
  "ui": {
    "sq": {
      "navWonders": "Mrekullitë",
      "navMap": "Harta",
      "navChat": "Pyet Botën",
      "navQuiz": "Quiz",
      "navAbout": "Rreth Nesh",
      "heroKicker": "Muze virtual",
      "heroTitle": "7 Mrekullitë e Botës Moderne",
      "heroText": "Një udhëtim elegant nëpër shtatë kryevepra që njerëzimi zgjodhi si simbolet e tij më të mëdha. Histori, arkitekturë dhe fakte, në një vend të vetëm.",
      "heroCta": "Eksploro Mrekullitë",
      "wondersTitle": "Shtatë Kryeveprat",
      "wondersSub": "Klikoni mbi një kartë për të zbuluar historinë e plotë.",
      "learnMore": "Mëso më shumë",
      "close": "Mbyll",
      "history": "Histori",
      "building": "Ndërtimi",
      "architecture": "Arkitektura",
      "purpose": "Qëllimi",
      "facts": "Fakte interesante",
      "mapTitle": "Harta e Mrekullive",
      "mapSub": "Klikoni mbi një pikë të artë për të parë emrin e mrekullisë.",
      "mapHint": "Asnjë pikë e zgjedhur",
      "chatTitle": "Pyet Botën 🤖",
      "chatSub": "Bëni një pyetje për monumentet e mëdha të botës.",
      "chatPlaceholder": "Shkruani pyetjen tuaj...",
      "chatSend": "Dërgo",
      "chatWelcome": "Përshëndetje! Pyetmë për 7 Mrekullitë Moderne, Piramidat e Gizës, Kullën Eiffel, Akropolin, Statujën e Lirisë, Stonehenge, Big Ben, Burj Khalifa, Operën e Sidneit, Hagia Sophia, ushtrinë prej terrakote dhe shumë monumente të tjerë famozë.",
      "chatUnknown": "Nuk kam informacion për këtë pyetje.",
      "quizTitle": "Quiz 🧠",
      "quizSub": "10 pyetje për të testuar njohuritë tuaja.",
      "question": "Pyetja",
      "of": "nga",
      "score": "Pikët",
      "retry": "Provo përsëri",
      "resultGreat": "Shkëlqyeshëm! Je një eksplorues i vërtetë.",
      "resultGood": "Shumë mirë! Njohuritë e tua janë solide.",
      "resultOk": "Jo keq! Pak lexim dhe do jesh ekspert.",
      "resultBad": "Vazhdo të eksplorosh — bota ka shumë për të treguar.",
      "aboutTitle": "Rreth Nesh",
      "aboutText": "Ky është një projekt edukativ që sjell shtatë mrekullitë e botës moderne në një përvojë të vetme dixhitale. Qëllimi ynë është të bëjmë historinë dhe arkitekturën e kuptueshme, të bukur dhe të aksesueshme për këdo.",
      "aboutPoints": [
        "Përmbajtje e shkurtër dhe e saktë për çdo monument",
        "Dizajn i frymëzuar nga muzetë modernë",
        "Shqip dhe anglisht, ditë dhe natë"
      ],
      "footer": "Projekt edukativ. Të gjitha të drejtat e rezervuara.",
      "textSize": "Madhësia e tekstit"
    },
    "en": {
      "navWonders": "Wonders",
      "navMap": "Map",
      "navChat": "Ask the World",
      "navQuiz": "Quiz",
      "navAbout": "About Us",
      "heroKicker": "Virtual museum",
      "heroTitle": "7 Wonders of the Modern World",
      "heroText": "An elegant journey through the seven masterpieces humanity chose as its greatest symbols. History, architecture and facts, in one place.",
      "heroCta": "Explore the Wonders",
      "wondersTitle": "The Seven Masterpieces",
      "wondersSub": "Tap a card to uncover the full story.",
      "learnMore": "Learn more",
      "close": "Close",
      "history": "History",
      "building": "Construction",
      "architecture": "Architecture",
      "purpose": "Purpose",
      "facts": "Interesting facts",
      "mapTitle": "Map of the Wonders",
      "mapSub": "Click a golden dot to reveal the wonder's name.",
      "mapHint": "No point selected",
      "chatTitle": "Ask the World 🤖",
      "chatSub": "Ask a question about the world's great monuments.",
      "chatPlaceholder": "Type your question...",
      "chatSend": "Send",
      "chatWelcome": "Hello! Ask me about the 7 Modern Wonders, the Pyramids of Giza, the Eiffel Tower, the Acropolis, the Statue of Liberty, Stonehenge, Big Ben, Burj Khalifa, the Sydney Opera House, Hagia Sophia, the Terracotta Army and many other famous monuments.",
      "chatUnknown": "I have no information about this question.",
      "quizTitle": "Quiz 🧠",
      "quizSub": "10 questions to test your knowledge.",
      "question": "Question",
      "of": "of",
      "score": "Score",
      "retry": "Try again",
      "resultGreat": "Outstanding! You are a true explorer.",
      "resultGood": "Very good! Your knowledge is solid.",
      "resultOk": "Not bad! A little reading and you'll be an expert.",
      "resultBad": "Keep exploring — the world has much more to tell.",
      "aboutTitle": "About Us",
      "aboutText": "This is an educational project bringing the seven wonders of the modern world into a single digital experience. Our goal is to make history and architecture clear, beautiful and accessible to everyone.",
      "aboutPoints": [
        "Short, accurate content for every monument",
        "Design inspired by modern museums",
        "Albanian and English, day and night"
      ],
      "footer": "Educational project. All rights reserved.",
      "textSize": "Text size"
    }
  },
  "riddles": {
  "sq": [
    {
      "q": "Jam i gjatë sa mijëra kilometra, por s'shkoj askund. Ecën mbi mua, por s'jam rrugë. Kush jam?",
      "hint": "Ndodhem në Azinë Lindore.",
      "a": "Muri i Madh i Kinës"
    },
    {
      "q": "Jam qytet, por s'kam tulla. Më gdhendën në gur dhe u zhduka për shekuj. Kush jam?",
      "hint": "Ngjyra ime është trëndafil.",
      "a": "Petra, Jordani"
    },
    {
      "q": "Kam krahë të hapur, por nuk fluturoj. Rri mbi një mal dhe shoh detin. Kush jam?",
      "hint": "Nën mua kërcen samba.",
      "a": "Krishti Shëlbyes, Rio de Zhaneiro"
    },
    {
      "q": "Kam mijëra ulëse dhe asnjë shfaqje sot. Dëgjova brohoritje dymijë vjet më parë. Kush jam?",
      "hint": "Ndodhem në kryeqytetin italian.",
      "a": "Koloseu, Romë"
    },
    {
      "q": "Jetoj mbi re, midis maleve. Më ndërtuan pa rrota dhe pa çelik. Kush jam?",
      "hint": "Më gjeti sërish një eksplorues në 1911.",
      "a": "Machu Picchu"
    },
    {
      "q": "Jam i bardhë si hëna dhe u ngrita nga dashuria. Ndryshoj ngjyrë me dritën e ditës. Kush jam?",
      "hint": "Jam mauzole në Indi.",
      "a": "Taxh Mahalli"
    },
    {
      "q": "Kam 365 shkallë — një për çdo ditë. Gjarpri im zbret vetëm dy herë në vit. Kush jam?",
      "hint": "Ndodhem në Meksikë.",
      "a": "Piramida El Castillo, Chichén Itzá"
    },
    {
      "q": "Jam trekëndësh guri në shkretëtirë, plak sa 4.500 vjet, dhe i vetmi që mbijetoi. Kush jam?",
      "hint": "Buzë lumit Nil.",
      "a": "Piramidat e Gizës"
    },
    {
      "q": "Jam prej hekuri, u quajta e shëmtuar, sot më fotografojnë më shumë se kushdo. Kush jam?",
      "hint": "330 metra mbi Paris.",
      "a": "Kulla Eiffel"
    },
    {
      "q": "Kam guaska të bardha por s'jam det. Brenda meje këndojnë. Kush jam?",
      "hint": "Në portin e një qyteti australian.",
      "a": "Opera e Sidneit"
    }
  ],
  "en": [
    {
      "q": "I am thousands of kilometres long, yet I go nowhere. You walk on me, but I am no road. Who am I?",
      "hint": "I lie in East Asia.",
      "a": "The Great Wall of China"
    },
    {
      "q": "I am a city with no bricks. I was carved in stone and lost for centuries. Who am I?",
      "hint": "My colour is rose-red.",
      "a": "Petra, Jordan"
    },
    {
      "q": "My arms are open, yet I never fly. I stand on a mountain and watch the sea. Who am I?",
      "hint": "Samba dances below me.",
      "a": "Christ the Redeemer, Rio de Janeiro"
    },
    {
      "q": "I hold thousands of seats and no show today. I heard cheering two thousand years ago. Who am I?",
      "hint": "I stand in the Italian capital.",
      "a": "The Colosseum, Rome"
    },
    {
      "q": "I live above the clouds between mountains. Built without wheels and without steel. Who am I?",
      "hint": "An explorer found me again in 1911.",
      "a": "Machu Picchu"
    },
    {
      "q": "I am white as the moon and was raised out of love. I change colour with the daylight. Who am I?",
      "hint": "I am a mausoleum in India.",
      "a": "The Taj Mahal"
    },
    {
      "q": "I have 365 steps — one for every day. My serpent descends only twice a year. Who am I?",
      "hint": "I stand in Mexico.",
      "a": "El Castillo pyramid, Chichén Itzá"
    },
    {
      "q": "I am a stone triangle in the desert, 4,500 years old, and the only survivor. Who am I?",
      "hint": "Beside the river Nile.",
      "a": "The Pyramids of Giza"
    },
    {
      "q": "I am made of iron, once called ugly, now photographed more than anyone. Who am I?",
      "hint": "330 metres above Paris.",
      "a": "The Eiffel Tower"
    },
    {
      "q": "I have white shells but I am not the sea. People sing inside me. Who am I?",
      "hint": "In the harbour of an Australian city.",
      "a": "The Sydney Opera House"
    }
  ]
},
  "riddleUi": {
  "sq": {
    "navRiddles": "Gjëegjëza",
    "riddlesTitle": "Gjëegjëza 🔍",
    "riddlesSub": "Mendo pak — pastaj zbulo përgjigjen.",
    "riddleHint": "Ndihmë",
    "riddleReveal": "Zbulo përgjigjen",
    "riddleHide": "Fshihe përgjigjen",
    "riddleNext": "Gjëegjëza tjetër",
    "riddleCount": "Gjëegjëza"
  },
  "en": {
    "navRiddles": "Riddles",
    "riddlesTitle": "Riddles 🔍",
    "riddlesSub": "Think for a moment — then reveal the answer.",
    "riddleHint": "Hint",
    "riddleReveal": "Reveal the answer",
    "riddleHide": "Hide the answer",
    "riddleNext": "Next riddle",
    "riddleCount": "Riddle"
  }
}
}
;

/* 7 Mrekullitë e Botës Moderne — logjika e faqes */
(function () {
  var wonders = DATA.wonders;
  var ui = DATA.ui;
  var quizQuestions = DATA.quizQuestions;
  var knowledge = DATA.chatKnowledge;
  var riddles = DATA.riddles;
  var rui = function () { return DATA.riddleUi[state.lang]; };

  var state = {
    lang: localStorage.getItem("lang") || "sq",
    theme: localStorage.getItem("theme") || "dark",
    scale: parseFloat(localStorage.getItem("scale") || "1"),
  };

  var t = function () { return ui[state.lang]; };
  var $ = function (s) { return document.querySelector(s); };

  /* ---------- Theme / lang / scale ---------- */
  function applyChrome() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.setAttribute("lang", state.lang);
    document.documentElement.style.setProperty("--scale", state.scale);
    $("#themeBtn").textContent = state.theme === "dark" ? "☀" : "☾";
    $("#langBtn").textContent = state.lang === "sq" ? "EN" : "SQ";
    localStorage.setItem("lang", state.lang);
    localStorage.setItem("theme", state.theme);
    localStorage.setItem("scale", String(state.scale));
  }

  $("#themeBtn").onclick = function () {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyChrome();
  };
  $("#langBtn").onclick = function () {
    state.lang = state.lang === "sq" ? "en" : "sq";
    applyChrome();
    renderAll();
  };
  document.querySelectorAll("[data-scale]").forEach(function (b) {
    b.onclick = function () {
      var a = b.getAttribute("data-scale");
      if (a === "up") state.scale = Math.min(1.3, state.scale + 0.1);
      else if (a === "down") state.scale = Math.max(0.85, state.scale - 0.1);
      else state.scale = 1;
      applyChrome();
    };
  });

  /* ---------- Static text ---------- */
  function renderText() {
    document.querySelectorAll("[data-t]").forEach(function (el) {
      el.textContent = t()[el.getAttribute("data-t")];
    });
    document.title = state.lang === "sq"
      ? "7 Mrekullitë e Botës Moderne | Muze Virtual"
      : "7 Wonders of the Modern World | Virtual Museum";
    $("#chatInput").placeholder = t().chatPlaceholder;
    $("#footerText").textContent = "© " + new Date().getFullYear() + " · " + t().footer;
    var ul = $("#aboutPoints");
    ul.innerHTML = "";
    t().aboutPoints.forEach(function (p) {
      var li = document.createElement("li");
      li.textContent = p;
      ul.appendChild(li);
    });
  }

  /* ---------- Hero image ---------- */
  $("#heroBg").style.backgroundImage = 'url("' + wonders[0].image + '")';

  /* ---------- Wonders ---------- */
  function renderWonders() {
    var grid = $("#wondersGrid");
    grid.innerHTML = "";
    wonders.forEach(function (w) {
      var d = w[state.lang];
      var card = document.createElement("button");
      card.className = "card";
      card.innerHTML =
        '<div class="thumb"><img src="' + w.image + '" alt="' + d.name + '" loading="lazy"></div>' +
        '<div class="card-body">' +
        '<span class="country">' + w.flag + " " + d.country + "</span>" +
        "<h3>" + d.name + "</h3>" +
        "<p>" + d.short + "</p>" +
        '<span class="more">' + t().learnMore + " →</span></div>";
      card.onclick = function () { openModal(w); };
      grid.appendChild(card);
    });
  }

  function openModal(w) {
    var d = w[state.lang];
    var facts = d.facts.map(function (f) { return "<li>" + f + "</li>"; }).join("");
    $("#modal").innerHTML =
      '<img src="' + w.image + '" alt="' + d.name + '">' +
      '<div class="modal-body">' +
      '<span class="country" style="color:var(--gold)">' + w.flag + " " + d.country + "</span>" +
      "<h3>" + d.name + "</h3>" +
      "<h4>" + t().history + "</h4><p>" + d.history + "</p>" +
      "<h4>" + t().building + "</h4><p>" + d.building + "</p>" +
      "<h4>" + t().architecture + "</h4><p>" + d.architecture + "</p>" +
      "<h4>" + t().purpose + "</h4><p>" + d.purpose + "</p>" +
      "<h4>" + t().facts + "</h4><ul>" + facts + "</ul>" +
      '<button class="pill" id="closeModal" style="margin-top:1.5rem">' + t().close + "</button>" +
      "</div>";
    $("#modalBack").classList.add("open");
    $("#closeModal").onclick = closeModal;
  }
  function closeModal() { $("#modalBack").classList.remove("open"); }
  $("#modalBack").onclick = function (e) { if (e.target === $("#modalBack")) closeModal(); };
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });

  /* ---------- Map ---------- */
  var activeDot = null;
  function renderMap() {
    var area = $("#mapArea");
    area.querySelectorAll(".dot").forEach(function (n) { n.remove(); });
    wonders.forEach(function (w) {
      var b = document.createElement("button");
      b.className = "dot" + (activeDot === w.id ? " on" : "");
      b.style.left = w.x + "%";
      b.style.top = w.y + "%";
      b.setAttribute("aria-label", w[state.lang].name);
      b.innerHTML = '<span class="pt"></span><span class="lbl">' + w[state.lang].name + "</span>";
      b.onclick = function () { activeDot = w.id; renderMap(); };
      area.appendChild(b);
    });
    var info = $("#mapInfo");
    var a = wonders.find(function (w) { return w.id === activeDot; });
    if (a) {
      info.className = "map-info active";
      info.textContent = a.flag + " " + a[state.lang].name + " · " + a[state.lang].country;
    } else {
      info.className = "map-info";
      info.textContent = t().mapHint;
    }
  }

  /* ---------- Chatbot (statik) ---------- */
  function askWorld(question) {
    var q = question.toLowerCase();
    var hit = knowledge.find(function (e) {
      return e.keys.some(function (k) { return q.indexOf(k) !== -1; });
    });
    return hit ? hit[state.lang] : t().chatUnknown;
  }
  function pushMsg(text, who) {
    var d = document.createElement("div");
    d.className = "msg " + who;
    d.textContent = text;
    $("#chatLog").appendChild(d);
    $("#chatLog").scrollTop = $("#chatLog").scrollHeight;
  }
  function renderChat() {
    $("#chatLog").innerHTML = "";
    pushMsg(t().chatWelcome, "bot");
  }
  $("#chatForm").onsubmit = function (e) {
    e.preventDefault();
    var v = $("#chatInput").value.trim();
    if (!v) return;
    pushMsg(v, "me");
    $("#chatInput").value = "";
    setTimeout(function () { pushMsg(askWorld(v), "bot"); }, 250);
  };

  /* ---------- Quiz ---------- */
  var quiz = { i: 0, score: 0, picked: null, done: false };
  function renderQuiz() {
    var qs = quizQuestions[state.lang];
    var box = $("#quizBox");
    if (quiz.done) {
      var msg = quiz.score >= 9 ? t().resultGreat : quiz.score >= 7 ? t().resultGood : quiz.score >= 5 ? t().resultOk : t().resultBad;
      box.innerHTML =
        '<div class="result"><p class="quiz-meta">' + t().score + '</p><p class="score">' +
        quiz.score + " / " + qs.length + "</p><p class='sec-sub'>" + msg +
        '</p><button class="pill" id="retryBtn" style="margin-top:1.4rem">' + t().retry + "</button></div>";
      $("#retryBtn").onclick = function () { quiz = { i: 0, score: 0, picked: null, done: false }; renderQuiz(); };
      return;
    }
    var q = qs[quiz.i];
    box.innerHTML =
      '<div class="bar"><i style="width:' + ((quiz.i / qs.length) * 100) + '%"></i></div>' +
      '<p class="quiz-meta">' + t().question + " " + (quiz.i + 1) + " " + t().of + " " + qs.length + "</p>" +
      '<p class="q">' + q.q + '</p><div class="opts" id="opts"></div>';
    q.options.forEach(function (o, idx) {
      var b = document.createElement("button");
      b.className = "opt";
      b.textContent = o;
      if (quiz.picked !== null) {
        if (idx === q.answer) b.classList.add("correct");
        else if (idx === quiz.picked) b.classList.add("wrong");
        b.disabled = true;
      }
      b.onclick = function () {
        if (quiz.picked !== null) return;
        quiz.picked = idx;
        if (idx === q.answer) quiz.score++;
        renderQuiz();
        setTimeout(function () {
          quiz.picked = null;
          if (quiz.i + 1 >= qs.length) quiz.done = true;
          else quiz.i++;
          renderQuiz();
        }, 900);
      };
      $("#opts").appendChild(b);
    });
  }

  /* ---------- Gjëegjëza ---------- */
  var riddle = { i: 0, shown: false, hint: false };
  function renderRiddles() {
    var list = riddles[state.lang];
    var r = rui();
    var cur = list[riddle.i];
    var box = $("#riddleBox");
    box.innerHTML =
      '<p class="quiz-meta">' + r.riddleCount + " " + (riddle.i + 1) + " / " + list.length + "</p>" +
      '<p class="riddle-q">\u201C' + cur.q + '\u201D</p>' +
      (riddle.hint ? '<p class="riddle-hint">\uD83D\uDCA1 ' + cur.hint + "</p>" : "") +
      (riddle.shown ? '<div class="riddle-answer">' + cur.a + "</div>" : "") +
      '<div class="riddle-actions">' +
      '<button class="send" id="revealBtn">' + (riddle.shown ? r.riddleHide : r.riddleReveal) + "</button>" +
      '<button class="pill" id="hintBtn">' + r.riddleHint + "</button>" +
      '<button class="pill" id="nextRiddleBtn">' + r.riddleNext + " \u2192</button></div>";
    $("#revealBtn").onclick = function () { riddle.shown = !riddle.shown; renderRiddles(); };
    $("#hintBtn").onclick = function () { riddle.hint = true; renderRiddles(); };
    $("#nextRiddleBtn").onclick = function () {
      riddle.i = (riddle.i + 1) % list.length; riddle.shown = false; riddle.hint = false; renderRiddles();
    };
    document.querySelector('[data-riddle="title"]').textContent = r.riddlesTitle;
    document.querySelector('[data-riddle="sub"]').textContent = r.riddlesSub;
    document.querySelector('[data-riddle="nav"]').textContent = r.navRiddles;
  }

  function renderAll() {
    renderText();
    renderWonders();
    renderMap();
    renderChat();
    quiz = { i: 0, score: 0, picked: null, done: false };
    renderQuiz();
    renderRiddles();
  }

  applyChrome();
  renderAll();
})();
