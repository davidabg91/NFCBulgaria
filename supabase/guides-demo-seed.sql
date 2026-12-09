-- Демо наръчник: guide.html?g=demo
-- Съдържанието е от наръчника на ДИ Център (davidabg91.github.io/DICenter),
-- сменени са само Wi-Fi данните и името на домакина. Служи и като шаблон:
-- новите наръчници от админ панела започват с копие на това съдържание.

insert into public.guides (id, slug, title, owner_id, is_published, is_demo, ical_url, content)
values (
  '9a1de000-0000-4000-8000-000000000001',
  'demo',
  'ДИ Център — демо',
  null,
  true,
  true,
  -- iCal линкът е таен (токен в адреса) и не стои в репото: сложете го от
  -- админ панела / host.html или с update public.guides set ical_url = '…' where slug = 'demo';
  null,
  $json${
  "langs": ["bg", "en"],
  "brand": {
    "mark": "ДИ",
    "word": "Център",
    "badge": "PREMIUM STAY",
    "ribbon": "Premium Stay · Pleven"
  },
  "seo": {
    "title": {"bg": "ДИ Център - Премиум Апартамент в Плевен", "en": "DI Center - Premium Apartment in Pleven"},
    "description": {"bg": "Добре дошли в апартамент ДИ Център, Плевен. Вашето място за отдих с всички модерни удобства.", "en": "Welcome to DI Center apartment in Pleven. Your place to relax with every modern comfort."}
  },
  "hero": {
    "title": {"bg": "Добре дошли", "en": "Welcome"},
    "tagline": {"bg": "Вашият елегантен дом в сърцето на Плевен", "en": "Your elegant home in the heart of Pleven"},
    "lead": {"bg": "Благодарим ви, че избрахте ДИ Център! За нас е удоволствие да бъдете наши гости. Надяваме се да се чувствате като у дома си и да се насладите на всеки момент от престоя си.", "en": "Thank you for choosing DI Center! It is a pleasure to have you as our guest. We hope you feel right at home and enjoy every moment of your stay."},
    "guide": {"bg": "Вашият дигитален наръчник за максимално лесен и приятен престой.", "en": "Your digital handbook for an effortless and enjoyable stay."},
    "image": "assets/guides/demo/hero.webp"
  },
  "essentials": {
    "title": {"bg": "Всичко за вашия престой", "en": "Everything for your stay"},
    "subtitle": {"bg": "Достъп, интернет и развлечения – на едно място", "en": "Access, internet and entertainment – all in one place"}
  },
  "safe": {
    "on": true,
    "title": {"bg": "Сейф за ключове", "en": "Key Safe"},
    "text": {"bg": "Вижте как да отворите сейфа и вземете ключовете за вашия престой.", "en": "See how to open the safe and get the keys for your stay."},
    "notice": {"bg": "ВАЖНО: Ключът е само за горната ключалка!", "en": "IMPORTANT: The key is for the upper lock only!"},
    "image": {"bg": "assets/guides/demo/safe-bg.webp", "en": "assets/guides/demo/safe-en.webp"}
  },
  "wifi": {
    "on": true,
    "title": {"bg": "Бърз Интернет", "en": "Fast Internet"},
    "network": "NFC-Guest_5G",
    "password": "Welcome2027"
  },
  "tv": {
    "on": true,
    "title": {"bg": "Smart TV & Media", "en": "Smart TV & Media"},
    "text": {"bg": "Вижте как да използвате дистанционното в дневната стая за оптимално преживяване.", "en": "See how to operate the remote control in the living room for the best experience."},
    "button": {"bg": "Инструкции за дистанционното", "en": "Remote Instructions"},
    "image": "assets/guides/demo/tv-remote.webp",
    "video": "https://www.youtube.com/watch?v=5KHDFH_B9R8&t=46"
  },
  "discovery": {
    "on": true,
    "menu": {"bg": "Плевен", "en": "Pleven"},
    "title": {"bg": "Открийте Плевен", "en": "Discover Pleven"},
    "subtitle": {"bg": "Ето местата, които не бива да пропускате", "en": "Places you shouldn't miss"},
    "items": [
      {
        "title": {"bg": "Панорама \"Плевенска епопея\"", "en": "Panorama \"Pleven Epopee\""},
        "text": {"bg": "Нашият градски символ. Едно от малкото места в света, които разказват историята по този начин.", "en": "Our city's symbol. One of the few places in the world telling history this way."},
        "distance": "1.2 км",
        "image": "assets/guides/demo/panorama.webp",
        "maps": "https://maps.app.goo.gl/wBvXf3Y8yZp9fJm6A",
        "wiki": {"bg": "Плевенска_епопея_1877_г._(панорама)", "en": "Plevna_Panorama"},
        "details": {
          "bg": "Панорамата „Плевенска епопея 1877 г.“ е художествен музей в Плевен, построен в чест на 100-годишнината от Освобождението на Плевен от османско владичество.\n\nВ първите 3 години след нейното откриване панорамата е посетена от 2,5 милиона души. Тя е сред почти 200-те паметници, построени от плевенчани в памет на загиналите руснаци, румънци и българи. Включена е в Стоте национални туристически обекта.\n\nИзградена е в района на „Скобелевия парк“, непосредствено до редута „Кованлък“, където по време на 3-та атака от Обсадата на Плевен се водят едни от най-тежките сражения.\n\nТуристите могат да се изкачат по асансьори на 2 зрителни площадки на покрива на музея, откъдето могат да наблюдават историческите места: „Мъртвата долина“, редутите „Кованлък“ и „Исса ага“, Костницата в „Скобелевия парк“, Радишевските и Гривишките възвишения.",
          "en": "The Pleven Panorama is a monument in Pleven, Bulgaria, dedicated to the Siege of Plevna during the Russo-Turkish War of 1877-78.\n\nIt was built to commemorate the 100th anniversary of the liberation of Pleven. In the first three years after its opening, it was visited by 2.5 million people."
        },
        "hours": {
          "bg": "Зимно (1 окт – 30 апр): 9:00 - 12:00 / 12:30 - 17:00 (Последен вход 16:30)\nЛятно (1 май – 30 сеп): 9:00 - 12:00 / 12:30 - 18:00 (Последен вход 17:30)",
          "en": "Winter (Oct 1 – Apr 30): 9:00 - 12:00 / 12:30 - 17:00\nSummer (May 1 – Sep 30): 9:00 - 12:00 / 12:30 - 18:00"
        }
      },
      {
        "title": {"bg": "Водната каскада", "en": "Water Cascade"},
        "text": {"bg": "Най-голямата водна каскада на Балканите, разположена в центъра на града.", "en": "The largest water cascade in the Balkans, located in the city center."},
        "distance": "0.3 км",
        "image": "assets/guides/demo/cascade.webp",
        "maps": "https://maps.app.goo.gl/PzS6rD8kZp9fJm6A",
        "wiki": {"bg": "Водна_каскада_(Плевен)", "en": "Pleven"},
        "details": {"bg": "", "en": ""},
        "hours": {"bg": "", "en": ""}
      },
      {
        "title": {"bg": "Парк Кайлъка", "en": "Kaylaka Park"},
        "text": {"bg": "Огромен природен парк с язовири, пещери и зоопарк.", "en": "Huge nature park with dams, caves, and a zoo."},
        "distance": "2.5 км",
        "image": "assets/guides/demo/kaylaka.webp",
        "maps": "https://maps.app.goo.gl/7R6Z8k9rD1p9fJm6A",
        "wiki": {"bg": "Кайлъка", "en": "Kaylaka"},
        "details": {"bg": "", "en": ""},
        "hours": {"bg": "", "en": ""}
      },
      {
        "title": {"bg": "Регионален исторически музей", "en": "Regional Historical Museum"},
        "text": {"bg": "Разположен в една от най-красивите сгради в града, музеят съхранява над 190 000 културни ценности от древността до днес.", "en": "Located in one of the most beautiful buildings in the city, the museum houses over 190,000 cultural artifacts from antiquity to the present day."},
        "distance": "0.2 км",
        "image": "assets/guides/demo/museum.webp",
        "maps": "https://maps.app.goo.gl/6U6Z8k9rD1p9fJm6A",
        "wiki": {"bg": "Регионален_исторически_музей_(Плевен)", "en": "Regional_Historical_Museum_(Pleven)"},
        "details": {
          "bg": "Регионалният исторически музей води началото си от основаното през 1903 година Археологическо дружество в града. През 1984 година е преместен в сегашната си сграда за честването на „1300 годишнината от създаването на Българската държава“.\n\nОсновният фонд на музея включва над 180 000 музейни единици. Специализираната библиотека на музея разполага с над 10 000 тома научна литература и периодични издания.\n\nСред функциите на музея са издирване, проучване, представяне и опазване на паметниците на културата, природните образци, флората и фауната на територията на Област Плевен и Област Ловеч.",
          "en": "The Regional Historical Museum of Pleven is one of the largest in Bulgaria. It was founded in 1903 and moved to its current historic building in 1984.\n\nThe museum houses over 180,000 artifacts and a library with over 10,000 volumes."
        },
        "hours": {
          "bg": "Лятно: 9.30 – 12.00 / 12.30 – 18.00 (Почивни дни: неделя)\nЗимно: 9.00 – 12.00 / 12.30 – 17.30 (Почивни дни: неделя)",
          "en": "Mon - Sat: 9:00 - 12:00 / 12:30 - 18:00 (Closed on Sundays)"
        }
      }
    ]
  },
  "dining": {
    "on": true,
    "title": {"bg": "Къде да хапнете?", "en": "Where to Eat?"},
    "subtitle": {"bg": "Нашите лични фаворити за вкусно преживяване", "en": "Our personal favorites for a delicious local experience"},
    "items": [
      {
        "title": {"bg": "Механа \"ХИМЕРА\"", "en": "Mehana \"HIMERA\""},
        "text": {"bg": "Точно до апартамента – препоръчваме го за традиционна българска храна и уютна атмосфера.", "en": "Right next to the house – highly recommended for traditional Bulgarian food and a cozy atmosphere."},
        "distance": {"bg": "0.02 км", "en": "0.02 km"},
        "image": "assets/guides/demo/himera.webp",
        "contain": false,
        "gallery": ["assets/guides/demo/himera-2.webp"],
        "maps": "https://maps.app.goo.gl/P2yD6X1gBqiXpMjv7",
        "featured": false
      },
      {
        "title": {"bg": "Ресторант \"Кантоната\"", "en": "Restaurant \"Cantonata\""},
        "text": {"bg": "Традиционна и модерна кухня, поднесена в уютна и стилна обстановка.", "en": "Traditional and modern cuisine served in a cozy and stylish setting."},
        "distance": {"bg": "0.4 км", "en": "0.4 km"},
        "image": "assets/guides/demo/cantonata-logo.webp",
        "contain": true,
        "gallery": ["assets/guides/demo/cantonata-1.webp", "assets/guides/demo/cantonata-2.webp"],
        "maps": "https://maps.app.goo.gl/ntDEAQ5dr8bS8R27A",
        "featured": true
      },
      {
        "title": {"bg": "Ресторант \"Life\"", "en": "Restaurant \"Life\""},
        "text": {"bg": "Изискана атмосфера и превъзходна кухня – идеалното място за вашия обяд или вечеря.", "en": "Sophisticated atmosphere and exquisite cuisine – the perfect place for your lunch or dinner."},
        "distance": {"bg": "2 км", "en": "2 km"},
        "image": "assets/guides/demo/life.webp",
        "contain": false,
        "gallery": ["assets/guides/demo/life-2.webp"],
        "maps": "https://maps.app.goo.gl/S9KcRKbLsPjvLsA78",
        "featured": false
      }
    ]
  },
  "delivery": {
    "on": true,
    "title": {"bg": "Предпочитате да останете у дома?", "en": "Prefer Staying In?"},
    "text": {"bg": "Поръчайте храна директно до апартамента чрез тези платформи:", "en": "Order food directly to the apartment via these platforms:"},
    "items": [
      {"name": "Wolt", "url": "https://wolt.com/bg/bgr/pleven", "logo": "assets/guides/demo/wolt.webp"},
      {"name": "Takeaway", "url": "https://www.takeaway.com/bg/obshtina-pleven", "logo": "assets/guides/demo/takeaway.webp"},
      {"name": "Glovo", "url": "https://glovoapp.com/bg/bg/pleven", "logo": "assets/guides/demo/glovo.webp"}
    ]
  },
  "extra": {
    "on": true,
    "badge": "AUTHENTIC EXPERIENCES",
    "title": {"bg": "Домашна традиционна закуска", "en": "Traditional Homemade Breakfast"},
    "text": {"bg": "Насладете се на истинския вкус на утрото с нашите пухкави домашно приготвени мекици, поднесени с фермерско сирене, сладко и пчелен мед.", "en": "Enjoy the authentic taste of the morning with our fluffy homemade 'Mekitsi', served with farm cheese, local jam, and pure honey."},
    "info": {"bg": "Поръчката се прави на предния ден. Подходяща за до 4 човека.", "en": "Order must be placed the previous day. Suitable for up to 4 people."},
    "price": "11.99 €",
    "image": "assets/guides/demo/breakfast.webp",
    "button": {"bg": "ПОРЪЧАЙ ЗАКУСКА", "en": "ORDER BREAKFAST"},
    "url": "https://revolut.me/deyvidp7g?currency=EUR&amount=1199&note=%D0%97%D0%B0%D0%BA%D1%83%D1%81%D0%BA%D0%B0%20-%20%D0%BF%D0%BE%D1%80%D1%8A%D1%87%D0%BA%D0%B0",
    "review": {
      "text": {"bg": "\"Благодаря за закуската! Беше невероятно. На всички им хареса\"", "en": "\"Thank you for the breakfast! It was amazing. Everyone liked it\""},
      "author": "Andrei"
    }
  },
  "calendar": {
    "on": true,
    "title": {"bg": "Проверете заетостта", "en": "Check Availability"},
    "subtitle": {"bg": "Планирайте престоя си в ДИ Център", "en": "Plan your stay at DI Center"}
  },
  "rules": {
    "on": true,
    "title": {"bg": "Вътрешни правила на дома", "en": "House Rules"},
    "subtitle": {"bg": "Ще отседнете в нечий дом, затова се отнасяйте към него с грижа и уважение.", "en": "You are staying in someone's home, so please treat it with care and respect."},
    "groups": [
      {
        "icon": "clock",
        "title": {"bg": "Настаняване и освобождаване", "en": "Check-in and Check-out"},
        "items": [
          {"icon": "check-circle-2", "danger": false, "text": {"bg": "Гъвкаво настаняване", "en": "Flexible check-in"}},
          {"icon": "log-out", "danger": false, "text": {"bg": "Освобождаване преди 12:00", "en": "Check-out before 12:00"}},
          {"icon": "key", "danger": false, "text": {"bg": "Самостоятелно настаняване (минисейф)", "en": "Self check-in (minisafe)"}}
        ]
      },
      {
        "icon": "home",
        "title": {"bg": "По време на престоя ви", "en": "During Your Stay"},
        "items": [
          {"icon": "users", "danger": false, "text": {"bg": "Максимум 6 гости", "en": "Maximum 6 guests"}},
          {"icon": "dog", "danger": false, "text": {"bg": "Разрешават се домашни любимци", "en": "Pets are allowed"}},
          {"icon": "ban", "danger": true, "text": {"bg": "Без партита или празненства", "en": "No parties or celebrations"}},
          {"icon": "camera-off", "danger": false, "text": {"bg": "Без комерсиално заснемане", "en": "No commercial filming"}},
          {"icon": "cigarette-off", "danger": true, "text": {"bg": "Пушенето забранено", "en": "Smoking prohibited"}}
        ]
      },
      {
        "icon": "sparkles",
        "title": {"bg": "Преди да напуснете", "en": "Before You Leave"},
        "items": [
          {"icon": "trash-2", "danger": false, "text": {"bg": "Изхвърлете боклука", "en": "Take out the trash"}},
          {"icon": "rotate-ccw", "danger": false, "text": {"bg": "Върнете ключовете", "en": "Return the keys"}}
        ]
      }
    ],
    "extra_label": {"bg": "Допълнителни изисквания:", "en": "Extra Requirements:"},
    "extra_text": {"bg": "Уведомете ни при напускане, за да може да подготвим апартамента за следващите гости.", "en": "Please notify us upon departure so we can prepare for the next guests."}
  },
  "host": {
    "on": true,
    "name": "Мартин Петров",
    "photo": "assets/guides/demo/host.webp",
    "badge": {"bg": "Супердомакин", "en": "Superhost"},
    "meta": {"bg": "Настанява гости от 3 години", "en": "Hosting for 3 years"},
    "help": {"bg": "Можете да се свържете с мен по всяко време за всичко, тук съм да помогна.", "en": "You can contact me at any time for anything, I am here to help."},
    "highlight_title": {"bg": "Топ 5% от домовете", "en": "Top 5% of Homes"},
    "highlight_text": {"bg": "Този дом е на водеща позиция в класацията въз основа на отзиви и надеждност.", "en": "This home is highly ranked based on guest reviews and reliability."},
    "phone": "+359876141826",
    "viber": "+359876141826",
    "whatsapp": "+359876141826",
    "telegram": "+359876141826"
  },
  "reviews": {
    "on": true,
    "title": {"bg": "Вашето мнение е важно", "en": "Your Opinion Matters"},
    "subtitle": {"bg": "Помогнете ни да бъдем още по-добри за следващите ни гости.", "en": "Help us improve for our future guests."}
  },
  "homes": {
    "on": true,
    "title": {"bg": "НАШИТЕ ДОМОВЕ:", "en": "OUR HOMES:"},
    "subtitle": {"bg": "Изберете следващото си преживяване при нас", "en": "Choose your next experience with us"},
    "items": [
      {
        "current": true,
        "label": {"bg": "Вие сте тук", "en": "You are here"},
        "airbnb_id": "1274011504896548508",
        "airbnb_text": "Дом · Pleven · ★4,96 · 2 спални · 3 легла · 1 баня",
        "guide_url": ""
      },
      {
        "current": false,
        "label": {"bg": "Другото ни място:", "en": "Our other place:"},
        "airbnb_id": "1210747322461877492",
        "airbnb_text": "Дом · Pleven · ★4,93 · 1 спалня · 1 легло · 1 баня",
        "guide_url": "https://davidabg91.github.io/DICenter/garage.html"
      }
    ]
  },
  "tip": {
    "on": true,
    "title": {"bg": "Благодарим за вниманието!", "en": "Thank You for Your Attention!"},
    "text": {"bg": "Ако сте останали очаровани от престоя си, можете да оставите бакшиш тук:", "en": "If you enjoyed your stay, you can leave a tip here:"},
    "revolut": "https://revolut.me/deyvidp7g",
    "iban": "BG80 BNBG 9661 1020 3456 78",
    "holder": "MARTIN PETROV"
  },
  "footer": {
    "instagram": "",
    "facebook": ""
  }
}$json$::jsonb
)
on conflict (slug) do update
  set title = excluded.title,
      content = excluded.content,
      ical_url = coalesce(excluded.ical_url, public.guides.ical_url),
      is_published = true,
      is_demo = true,
      updated_at = now();
