/* Produce quiz deck. Khmer is included only when a dictionary, Wikipedia,
   or a named glossary attests it. Null means the Khmer name was not verified. */
window.CATEGORIES = [
  { id: "fruits", label: "Fruits" },
  { id: "lettuce", label: "Lettuce & salad" },
  { id: "herbs", label: "Herbs & garnish" },
  { id: "mushrooms", label: "Mushrooms" },
  { id: "onions", label: "Onions & garlic" },
  { id: "greens", label: "Cabbage & greens" },
  { id: "tomato-chilli", label: "Tomato, capsicum & chilli" },
  { id: "beans-cucumbers", label: "Beans, cucumbers & veg" },
  { id: "roots", label: "Roots, potato & pumpkin" }
];

window.ITEMS = [
  {
    "id": "hass-avocado",
    "group": "fruits",
    "en": "Avocado, Hass",
    "km": "ផ្លែប៊័រ",
    "also": "អាវ៉ូកាត៍",
    "roman": "",
    "note": "",
    "image": "images/hass-avocado.jpg",
    "credit": {
      "title": "Avocado Hass - single and halved.jpg",
      "artist": "Ivar Leidus",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Avocado_Hass_-_single_and_halved.jpg"
    }
  },
  {
    "id": "lemon",
    "group": "fruits",
    "en": "Lemon",
    "km": "ក្រូចឆ្មាបារាំង",
    "also": "ក្រូចឆ្មារ",
    "roman": "",
    "note": "The second name is also used for lime.",
    "image": "images/lemon.jpg",
    "credit": {
      "title": "Lemon - whole and split.jpg",
      "artist": "Ivar Leidus",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Lemon_-_whole_and_split.jpg"
    }
  },
  {
    "id": "lime",
    "group": "fruits",
    "en": "Lime",
    "km": "ក្រូចឆ្មារ",
    "also": null,
    "roman": "",
    "note": "This name is also used for lemon.",
    "image": "images/lime.jpg",
    "credit": {
      "title": "Green limes.jpg",
      "artist": "தீப்தி செந்தில்",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Green_limes.jpg"
    }
  },
  {
    "id": "cucumber-continental",
    "group": "beans-cucumbers",
    "en": "Cucumber, continental",
    "km": "ត្រសក់",
    "also": null,
    "roman": "",
    "note": "Long type. Both cucumbers share this name.",
    "image": "images/cucumber-continental.jpg",
    "credit": {
      "title": "English cucumber straight from the farm.jpg",
      "artist": "MaiDenzel",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:English_cucumber_straight_from_the_farm.jpg"
    }
  },
  {
    "id": "cucumber-lebanese",
    "group": "beans-cucumbers",
    "en": "Cucumber, Lebanese",
    "km": "ត្រសក់",
    "also": null,
    "roman": "",
    "note": "Photo is Persian cucumbers, the short type packed as Lebanese.",
    "image": "images/cucumber-lebanese.jpg",
    "credit": {
      "title": "Persian cucumbers at Campbell farmer's market.jpg",
      "artist": "Grendelkhan",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "page": "https://commons.wikimedia.org/wiki/File%3APersian_cucumbers_at_Campbell_farmer%27s_market.jpg"
    }
  },
  {
    "id": "edible-flowers",
    "group": "herbs",
    "en": "Edible flowers",
    "km": null,
    "also": null,
    "roman": "",
    "note": "Nasturtiums, one kind of edible flower.",
    "image": "images/edible-flowers.jpg",
    "credit": {
      "title": "Nasturtium flowers.jpg",
      "artist": "Claire Pearcy",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Nasturtium_flowers.jpg"
    }
  },
  {
    "id": "lettuce-coral",
    "group": "lettuce",
    "en": "Lettuce, coral green",
    "km": "សាឡាត់",
    "also": null,
    "roman": "",
    "note": "Lollo bionda. Lettuce varieties share this name.",
    "image": "images/lettuce-coral.jpg",
    "credit": {
      "title": "Lollo Bionda lettuce J1.jpg",
      "artist": "Jamain",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "page": "https://commons.wikimedia.org/wiki/File%3ALollo_Bionda_lettuce_J1.jpg"
    }
  },
  {
    "id": "lettuce-iceberg",
    "group": "lettuce",
    "en": "Lettuce, iceberg",
    "km": "សាឡាត់",
    "also": null,
    "roman": "",
    "note": "Lettuce varieties share this name.",
    "image": "images/lettuce-iceberg.jpg",
    "credit": {
      "title": "Iceberg lettuce (IJssla krop).jpg",
      "artist": "Rasbak 13:13, 20 May 2007 (UTC)",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
      "page": "https://commons.wikimedia.org/wiki/File%3AIceberg_lettuce_%28IJssla_krop%29.jpg"
    }
  },
  {
    "id": "lettuce-cos",
    "group": "lettuce",
    "en": "Lettuce, cos",
    "km": "សាឡាត់",
    "also": null,
    "roman": "",
    "note": "Romaine. Lettuce varieties share this name.",
    "image": "images/lettuce-cos.jpg",
    "credit": {
      "title": "Cos lettuce 2017 A1.jpg",
      "artist": "Fructibus",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "page": "https://commons.wikimedia.org/wiki/File%3ACos_lettuce_2017_A1.jpg"
    }
  },
  {
    "id": "lettuce-oak",
    "group": "lettuce",
    "en": "Lettuce, oak green",
    "km": "សាឡាត់",
    "also": null,
    "roman": "",
    "note": "Lettuce varieties share this name.",
    "image": "images/lettuce-oak.jpg",
    "credit": {
      "title": "Green Oak Leaf lettuce J1.jpg",
      "artist": "Jamain",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "page": "https://commons.wikimedia.org/wiki/File:Green_Oak_Leaf_lettuce_J1.jpg"
    }
  },
  {
    "id": "daikon",
    "group": "roots",
    "en": "Daikon",
    "km": "ឆៃថាវ",
    "also": null,
    "roman": "chai thav",
    "note": "",
    "image": "images/daikon.jpg",
    "credit": {
      "title": "Daikon radish - Minowase.jpg",
      "artist": "Eric Polk",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Daikon_radish_-_Minowase.jpg"
    }
  },
  {
    "id": "snow-pea-sprouts",
    "group": "beans-cucumbers",
    "en": "Snow pea sprouts",
    "km": null,
    "also": null,
    "roman": "",
    "note": "Photo is a leafy market bunch, not a packed punnet.",
    "image": "images/snow-pea-sprouts.jpg",
    "credit": {
      "title": "Pea shoots for sale at Jack London Square.jpg",
      "artist": "USDAgov",
      "license": "Public domain",
      "licenseUrl": "",
      "page": "https://commons.wikimedia.org/wiki/File%3APea_shoots_for_sale_at_Jack_London_Square.jpg"
    }
  },
  {
    "id": "carrot",
    "group": "roots",
    "en": "Carrot",
    "km": "ការ៉ុត",
    "also": null,
    "roman": "karot",
    "note": "Julienne carrots are this carrot, cut into strips.",
    "image": "images/carrot.jpg",
    "credit": {
      "title": "Carrots.jpg",
      "artist": "Medved'",
      "license": "Public domain",
      "licenseUrl": "",
      "page": "https://commons.wikimedia.org/wiki/File%3ACarrots.jpg"
    }
  },
  {
    "id": "salad-mix",
    "group": "lettuce",
    "en": "Salad mix",
    "km": null,
    "also": null,
    "roman": "",
    "note": "",
    "image": "images/salad-mix.jpg",
    "credit": {
      "title": "NIKAIA-Mesclun1-2007-04-28.jpg",
      "artist": "Patrice Semeria",
      "license": "Public domain",
      "licenseUrl": "",
      "page": "https://commons.wikimedia.org/wiki/File%3ANIKAIA-Mesclun1-2007-04-28.jpg"
    }
  },
  {
    "id": "pumpkin-kent",
    "group": "roots",
    "en": "Pumpkin, Jap / Kent",
    "km": "ល្ពៅ",
    "also": null,
    "roman": "",
    "note": "Photo is kabocha, the same type as Jap / Kent.",
    "image": "images/pumpkin-kent.jpg",
    "credit": {
      "title": "Kabocha 1st Harvest 18September2005.JPG",
      "artist": "Namayasai LLP",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "page": "https://commons.wikimedia.org/wiki/File%3AKabocha_1st_Harvest_18September2005.JPG"
    }
  },
  {
    "id": "banana",
    "group": "fruits",
    "en": "Banana",
    "km": "ចេក",
    "also": null,
    "roman": "",
    "note": "",
    "image": "images/banana.jpg",
    "credit": {
      "title": "Cavendish banana from Maracaibo.jpg",
      "artist": "Wilfredo Rodríguez (Wilfredor)",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "page": "https://commons.wikimedia.org/wiki/File:Cavendish_banana_from_Maracaibo.jpg"
    }
  },
  {
    "id": "tomato-medium",
    "group": "tomato-chilli",
    "en": "Tomato, medium",
    "km": "ប៉េងប៉ោះ",
    "also": null,
    "roman": "",
    "note": "Large tomatoes are this fruit, just bigger.",
    "image": "images/tomato-medium.jpg",
    "credit": {
      "title": "Tomato.jpg",
      "artist": "Fir0002",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
      "page": "https://commons.wikimedia.org/wiki/File:Tomato.jpg"
    }
  },
  {
    "id": "tomato-cherry",
    "group": "tomato-chilli",
    "en": "Tomato, cherry",
    "km": "ប៉េងប៉ោះ",
    "also": null,
    "roman": "",
    "note": "Same Khmer name as other tomatoes.",
    "image": "images/tomato-cherry.jpg",
    "credit": {
      "title": "Cherry Tomato on Vine.JPG",
      "artist": "JS",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "page": "https://commons.wikimedia.org/wiki/File:Cherry_Tomato_on_Vine.JPG"
    }
  },
  {
    "id": "mushroom-button",
    "group": "mushrooms",
    "en": "Button mushroom",
    "km": "ផ្សិត",
    "also": null,
    "roman": "",
    "note": "Specific Khmer name not verified.",
    "image": "images/mushroom-button.jpg",
    "credit": {
      "title": "ChampignonMushroom.jpg",
      "artist": "chris_73",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
      "page": "https://commons.wikimedia.org/wiki/File%3AChampignonMushroom.jpg"
    }
  },
  {
    "id": "mushroom-sliced",
    "group": "mushrooms",
    "en": "Sliced button mushroom",
    "km": "ផ្សិត",
    "also": null,
    "roman": "",
    "note": "Sliced button mushroom. Specific Khmer name not verified.",
    "image": "images/mushroom-sliced.jpg",
    "credit": {
      "title": "Fresh Mushroom-Sliced.jpg",
      "artist": "Mervat Salman",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File%3AFresh_Mushroom-Sliced.jpg"
    }
  },
  {
    "id": "baby-spinach",
    "group": "lettuce",
    "en": "Baby spinach",
    "km": "ស្ពៃអេពីណា",
    "also": null,
    "roman": "",
    "note": "",
    "image": "images/baby-spinach.jpg",
    "credit": {
      "title": "Spinach leaves.jpg",
      "artist": "Nillerdk",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
      "page": "https://commons.wikimedia.org/wiki/File:Spinach_leaves.jpg"
    }
  },
  {
    "id": "sweet-basil",
    "group": "herbs",
    "en": "Sweet basil",
    "km": null,
    "also": null,
    "roman": "",
    "note": "",
    "image": "images/sweet-basil.jpg",
    "credit": {
      "title": "Ocimum basilicum 8zz.jpg",
      "artist": "Photo by David J. Stang",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File%3AOcimum_basilicum_8zz.jpg"
    }
  },
  {
    "id": "thai-basil",
    "group": "herbs",
    "en": "Thai basil",
    "km": "ជីរនាងវង",
    "also": null,
    "roman": "chi neang vong",
    "note": "",
    "image": "images/thai-basil.jpg",
    "credit": {
      "title": "Thai basil.jpg",
      "artist": "Unknown photographer",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
      "page": "https://commons.wikimedia.org/wiki/File:Thai_basil.jpg"
    }
  },
  {
    "id": "potato",
    "group": "roots",
    "en": "Potato",
    "km": "ដំឡូងបារាំង",
    "also": null,
    "roman": "",
    "note": "Washed, large, and cocktail potatoes are this potato.",
    "image": "images/potato.jpg",
    "credit": {
      "title": "Potatoes.jpg",
      "artist": "USDA",
      "license": "Public domain",
      "licenseUrl": "",
      "page": "https://commons.wikimedia.org/wiki/File%3APotatoes.jpg"
    }
  },
  {
    "id": "kiwifruit",
    "group": "fruits",
    "en": "Kiwifruit",
    "km": "គីវី",
    "also": null,
    "roman": "kiwi",
    "note": "",
    "image": "images/kiwifruit.jpg",
    "credit": {
      "title": "Kiwifruit cross section.jpg",
      "artist": "Ivar Leidus",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File%3AKiwifruit_cross_section.jpg"
    }
  },
  {
    "id": "onion-red",
    "group": "onions",
    "en": "Red onion",
    "km": "ខ្ទឹមបារាំង",
    "also": null,
    "roman": "khtuem barang",
    "note": "Colour is not part of the Khmer name.",
    "image": "images/onion-red.jpg",
    "credit": {
      "title": "Red onion.jpg",
      "artist": "Eoin Kilfeather",
      "license": "Public domain",
      "licenseUrl": "",
      "page": "https://commons.wikimedia.org/wiki/File:Red_onion.jpg"
    }
  },
  {
    "id": "onion-brown",
    "group": "onions",
    "en": "Brown onion",
    "km": "ខ្ទឹមបារាំង",
    "also": null,
    "roman": "khtuem barang",
    "note": "Colour is not part of the Khmer name.",
    "image": "images/onion-brown.jpg",
    "credit": {
      "title": "Onions.jpg",
      "artist": "Unknown photographer",
      "license": "GFDL 1.2",
      "licenseUrl": "http://www.gnu.org/licenses/old-licenses/fdl-1.2.html",
      "page": "https://commons.wikimedia.org/wiki/File%3AOnions.jpg"
    }
  },
  {
    "id": "blueberry",
    "group": "fruits",
    "en": "Blueberry",
    "km": null,
    "also": null,
    "roman": "",
    "note": "",
    "image": "images/blueberry.jpg",
    "credit": {
      "title": "Blueberries-In-Pack.jpg",
      "artist": "Evan-Amos",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "page": "https://commons.wikimedia.org/wiki/File:Blueberries-In-Pack.jpg"
    }
  },
  {
    "id": "strawberry",
    "group": "fruits",
    "en": "Strawberry",
    "km": "ស្ត្រប៊ឺរី",
    "also": null,
    "roman": "",
    "note": "",
    "image": "images/strawberry.jpg",
    "credit": {
      "title": "Strawberries.jpg",
      "artist": "Brian Prechtel",
      "license": "Public domain",
      "licenseUrl": "",
      "page": "https://commons.wikimedia.org/wiki/File:Strawberries.jpg"
    }
  },
  {
    "id": "cabbage-green",
    "group": "greens",
    "en": "Green cabbage",
    "km": "ស្ពៃក្ដោប",
    "also": null,
    "roman": "",
    "note": "",
    "image": "images/cabbage-green.jpg",
    "credit": {
      "title": "Cabbage and cross section on white.jpg",
      "artist": "fir0002 flagstaffotos [at] gmail.com Canon 20D + Sigma 150mm f/2.8",
      "license": "GFDL 1.2",
      "licenseUrl": "http://www.gnu.org/licenses/old-licenses/fdl-1.2.html",
      "page": "https://commons.wikimedia.org/wiki/File%3ACabbage_and_cross_section_on_white.jpg"
    }
  },
  {
    "id": "capsicum-red",
    "group": "tomato-chilli",
    "en": "Red capsicum",
    "km": "ម្ទេសប្លោក",
    "also": null,
    "roman": "",
    "note": "Red, green, and yellow share this name.",
    "image": "images/capsicum-red.jpg",
    "credit": {
      "title": "Red bell pepper.jpg",
      "artist": "AntanO",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Red_bell_pepper.jpg"
    }
  },
  {
    "id": "pineapple",
    "group": "fruits",
    "en": "Pineapple",
    "km": "ម្នាស់",
    "also": null,
    "roman": "",
    "note": "",
    "image": "images/pineapple.jpg",
    "credit": {
      "title": "Pineapple.jpg",
      "artist": "Renee Comet (Photographer)",
      "license": "Public domain",
      "licenseUrl": "",
      "page": "https://commons.wikimedia.org/wiki/File:Pineapple.jpg"
    }
  },
  {
    "id": "apple-granny",
    "group": "fruits",
    "en": "Apple, Granny Smith",
    "km": "ប៉ោម",
    "also": null,
    "roman": "",
    "note": "Granny Smith is the green variety.",
    "image": "images/apple-granny.jpg",
    "credit": {
      "title": "Granny Smith apple.jpg",
      "artist": "Josheeb",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File%3AGranny_Smith_apple.jpg"
    }
  },
  {
    "id": "coriander",
    "group": "herbs",
    "en": "Coriander",
    "km": "វ៉ាន់ស៊ុយ",
    "also": null,
    "roman": "",
    "note": "",
    "image": "images/coriander.jpg",
    "credit": {
      "title": "Cilantro (Alabama Extension).jpg",
      "artist": "Alabama Extension",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "page": "https://commons.wikimedia.org/wiki/File%3ACilantro_%28Alabama_Extension%29.jpg"
    }
  },
  {
    "id": "papaya-green",
    "group": "fruits",
    "en": "Green papaya",
    "km": "ល្ហុង",
    "also": null,
    "roman": "",
    "note": "Unripe fruit, still on the tree.",
    "image": "images/papaya-green.jpg",
    "credit": {
      "title": "Green papayas.jpg",
      "artist": "Priyanka Anbumalar",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File%3AGreen_papayas.jpg"
    }
  },
  {
    "id": "snake-beans",
    "group": "beans-cucumbers",
    "en": "Snake beans",
    "km": "សណ្ដែកកួរ",
    "also": null,
    "roman": "sandaek kuor",
    "note": "",
    "image": "images/snake-beans.jpg",
    "credit": {
      "title": "Long bean.jpg",
      "artist": "Mbrickn",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File%3ALong_bean.jpg"
    }
  },
  {
    "id": "spring-onion",
    "group": "onions",
    "en": "Spring onion",
    "km": "ស្លឹកខ្ទឹម",
    "also": null,
    "roman": "",
    "note": "",
    "image": "images/spring-onion.jpg",
    "credit": {
      "title": "Cebollita china.jpg",
      "artist": "MiguelAlanCS",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File%3ACebollita_china.jpg"
    }
  },
  {
    "id": "gai-lan",
    "group": "greens",
    "en": "Gai lan",
    "km": "ខាត់ណា",
    "also": null,
    "roman": "",
    "note": "",
    "image": "images/gai-lan.jpg",
    "credit": {
      "title": "Gai lan.jpg",
      "artist": "Nthaci",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Gai_lan.jpg"
    }
  },
  {
    "id": "enoki",
    "group": "mushrooms",
    "en": "Enoki",
    "km": "ផ្សិតម្ជុល",
    "also": null,
    "roman": "",
    "note": "",
    "image": "images/enoki.jpg",
    "credit": {
      "title": "Enoki mushroom.jpg",
      "artist": "Mitrofresh",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File%3AEnoki_mushroom.jpg"
    }
  },
  {
    "id": "asparagus",
    "group": "beans-cucumbers",
    "en": "Asparagus",
    "km": null,
    "also": null,
    "roman": "",
    "note": "",
    "image": "images/asparagus.jpg",
    "credit": {
      "title": "Asparagus bundle.jpg",
      "artist": "Jeffery Martin",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "page": "https://commons.wikimedia.org/wiki/File%3AAsparagus_bundle.jpg"
    }
  },
  {
    "id": "micro-herbs",
    "group": "herbs",
    "en": "Micro mixed herbs",
    "km": null,
    "also": null,
    "roman": "",
    "note": "A mixed punnet.",
    "image": "images/micro-herbs.jpg",
    "credit": {
      "title": "11 microgreens.jpg",
      "artist": "Stacy Spensley",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "page": "https://commons.wikimedia.org/wiki/File%3A11_microgreens.jpg"
    }
  },
  {
    "id": "shiitake",
    "group": "mushrooms",
    "en": "Shiitake",
    "km": "ផ្សិត",
    "also": null,
    "roman": "",
    "note": "Specific Khmer name not verified.",
    "image": "images/shiitake.jpg",
    "credit": {
      "title": "Fresh shiitake mushrooms.jpg",
      "artist": "Fumikas Sagisavas",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "page": "https://commons.wikimedia.org/wiki/File:Fresh_shiitake_mushrooms.jpg"
    }
  },
  {
    "id": "dill",
    "group": "herbs",
    "en": "Dill",
    "km": null,
    "also": null,
    "roman": "",
    "note": "Flowering dill.",
    "image": "images/dill.jpg",
    "credit": {
      "title": "Dill herbs.jpg",
      "artist": "SA, The Green Ark Bostanie",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Dill_herbs.jpg"
    }
  },
  {
    "id": "wild-rocket",
    "group": "lettuce",
    "en": "Wild rocket",
    "km": null,
    "also": null,
    "roman": "",
    "note": "Rocket growing in a patch.",
    "image": "images/wild-rocket.jpg",
    "credit": {
      "title": "Arugula.jpg",
      "artist": "Photo by Eric Bear Albrecht",
      "license": "Public domain",
      "licenseUrl": "",
      "page": "https://commons.wikimedia.org/wiki/File:Arugula.jpg"
    }
  },
  {
    "id": "broccolini",
    "group": "greens",
    "en": "Broccolini",
    "km": null,
    "also": null,
    "roman": "",
    "note": "",
    "image": "images/broccolini.jpg",
    "credit": {
      "title": "Broccolini.jpg",
      "artist": "User Agriffin on en.wikipedia",
      "license": "CC BY 1.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/1.0",
      "page": "https://commons.wikimedia.org/wiki/File:Broccolini.jpg"
    }
  },
  {
    "id": "onion-white",
    "group": "onions",
    "en": "White onion",
    "km": "ខ្ទឹមបារាំង",
    "also": null,
    "roman": "khtuem barang",
    "note": "Colour is not part of the Khmer name.",
    "image": "images/onion-white.jpg",
    "credit": {
      "title": "Onion White.jpg",
      "artist": "Tahir mq",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "page": "https://commons.wikimedia.org/wiki/File%3AOnion_White.jpg"
    }
  },
  {
    "id": "cauliflower",
    "group": "greens",
    "en": "Cauliflower",
    "km": "ផ្កាខាត់ណា",
    "also": null,
    "roman": "",
    "note": "",
    "image": "images/cauliflower.jpg",
    "credit": {
      "title": "Chou-fleur 02.jpg",
      "artist": "Coyau",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "page": "https://commons.wikimedia.org/wiki/File%3AChou-fleur_02.jpg"
    }
  },
  {
    "id": "parsley-curly",
    "group": "herbs",
    "en": "Curly parsley",
    "km": null,
    "also": null,
    "roman": "",
    "note": "",
    "image": "images/parsley-curly.jpg",
    "credit": {
      "title": "Curly parsley.jpg",
      "artist": "Kurt Kaiser",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "page": "https://commons.wikimedia.org/wiki/File:Curly_parsley.jpg"
    }
  },
  {
    "id": "passionfruit",
    "group": "fruits",
    "en": "Passionfruit",
    "km": "ក្រូចទ្រើង",
    "also": "ក្រូចវល្លិ",
    "roman": "",
    "note": "Photo also shows a flower and a green fruit.",
    "image": "images/passionfruit.jpg",
    "credit": {
      "title": "Passion fruits.jpg",
      "artist": "Ben3john",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "page": "https://commons.wikimedia.org/wiki/File%3APassion_fruits.jpg"
    }
  },
  {
    "id": "cherries",
    "group": "fruits",
    "en": "Cherries",
    "km": "សឺរី",
    "also": null,
    "roman": "",
    "note": "",
    "image": "images/cherries.jpg",
    "credit": {
      "title": "Sweet cherries in basket 2018 G1.jpg",
      "artist": "George Chernilevsky",
      "license": "Public domain",
      "licenseUrl": "",
      "page": "https://commons.wikimedia.org/wiki/File:Sweet_cherries_in_basket_2018_G1.jpg"
    }
  },
  {
    "id": "beans-stringless",
    "group": "beans-cucumbers",
    "en": "Stringless beans",
    "km": null,
    "also": null,
    "roman": "",
    "note": "",
    "image": "images/beans-stringless.jpg",
    "credit": {
      "title": "Heaps of beans.jpg",
      "artist": "Unknown photographer",
      "license": "GFDL 1.2",
      "licenseUrl": "http://www.gnu.org/licenses/old-licenses/fdl-1.2.html",
      "page": "https://commons.wikimedia.org/wiki/File%3AHeaps_of_beans.jpg"
    }
  },
  {
    "id": "celery",
    "group": "beans-cucumbers",
    "en": "Celery",
    "km": "ជីរតាំងឱ",
    "also": null,
    "roman": "",
    "note": "",
    "image": "images/celery.jpg",
    "credit": {
      "title": "Celery 1.jpg",
      "artist": "Lombroso",
      "license": "Public domain",
      "licenseUrl": "",
      "page": "https://commons.wikimedia.org/wiki/File%3ACelery_1.jpg"
    }
  },
  {
    "id": "leek",
    "group": "onions",
    "en": "Leek",
    "km": null,
    "also": null,
    "roman": "",
    "note": "Not the same name as spring onion.",
    "image": "images/leek.jpg",
    "credit": {
      "title": "Leek.jpg",
      "artist": "Björn König",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "page": "https://commons.wikimedia.org/wiki/File%3ALeek.jpg"
    }
  },
  {
    "id": "orange",
    "group": "fruits",
    "en": "Orange",
    "km": "ក្រូច",
    "also": null,
    "roman": "",
    "note": "",
    "image": "images/orange.jpg",
    "credit": {
      "title": "Oranges - whole-halved-segment.jpg",
      "artist": "Ivar Leidus",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Oranges_-_whole-halved-segment.jpg"
    }
  },
  {
    "id": "potato-red",
    "group": "roots",
    "en": "Red potato",
    "km": "ដំឡូងបារាំង",
    "also": null,
    "roman": "",
    "note": "Red skin. Same Khmer name as other potatoes.",
    "image": "images/potato-red.jpg",
    "credit": {
      "title": "Red potatoes.jpg",
      "artist": "Albertinon",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Red_potatoes.jpg"
    }
  },
  {
    "id": "shimeji-brown",
    "group": "mushrooms",
    "en": "Shimeji, brown",
    "km": "ផ្សិត",
    "also": null,
    "roman": "",
    "note": "Specific Khmer name not verified.",
    "image": "images/shimeji-brown.jpg",
    "credit": {
      "title": "Brown Shimeji.jpg",
      "artist": "CNEcija12345",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File%3ABrown_Shimeji.jpg"
    }
  },
  {
    "id": "shimeji-white",
    "group": "mushrooms",
    "en": "Shimeji, white",
    "km": "ផ្សិត",
    "also": null,
    "roman": "",
    "note": "Specific Khmer name not verified.",
    "image": "images/shimeji-white.jpg",
    "credit": {
      "title": "Japanese Hokto Bunapie 1.JPG",
      "artist": "DryPot",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
      "page": "https://commons.wikimedia.org/wiki/File%3AJapanese_Hokto_Bunapie_1.JPG"
    }
  },
  {
    "id": "king-oyster",
    "group": "mushrooms",
    "en": "King oyster mushroom",
    "km": "ផ្សិតភ្លៅមាន់",
    "also": null,
    "roman": "",
    "note": "",
    "image": "images/king-oyster.jpg",
    "credit": {
      "title": "Pleurotus eryngii.jpg",
      "artist": "Lemon-s",
      "license": "Public domain",
      "licenseUrl": "",
      "page": "https://commons.wikimedia.org/wiki/File:Pleurotus_eryngii.jpg"
    }
  },
  {
    "id": "basil-living",
    "group": "herbs",
    "en": "Living basil",
    "km": null,
    "also": null,
    "roman": "",
    "note": "A young basil plant in a pot.",
    "image": "images/basil-living.jpg",
    "credit": {
      "title": "Basil (38111).jpg",
      "artist": "SarKaLay စာကလေး",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File%3ABasil_%2838111%29.jpg"
    }
  },
  {
    "id": "garlic-peeled",
    "group": "onions",
    "en": "Peeled garlic",
    "km": "ខ្ទឹមស",
    "also": null,
    "roman": "",
    "note": "Peeled cloves.",
    "image": "images/garlic-peeled.jpg",
    "credit": {
      "title": "Garlic cloves.jpg",
      "artist": "Leon Brooks",
      "license": "Public domain",
      "licenseUrl": "",
      "page": "https://commons.wikimedia.org/wiki/File:Garlic_cloves.jpg"
    }
  },
  {
    "id": "rosemary",
    "group": "herbs",
    "en": "Rosemary",
    "km": null,
    "also": null,
    "roman": "",
    "note": "",
    "image": "images/rosemary.jpg",
    "credit": {
      "title": "Rosemary.jpg",
      "artist": "Donovan Govan",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
      "page": "https://commons.wikimedia.org/wiki/File:Rosemary.jpg"
    }
  },
  {
    "id": "sage",
    "group": "herbs",
    "en": "Sage",
    "km": null,
    "also": null,
    "roman": "",
    "note": "Flowering sage.",
    "image": "images/sage.jpg",
    "credit": {
      "title": "Salvia officinalis.jpg",
      "artist": "A. Barra",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Salvia_officinalis.jpg"
    }
  },
  {
    "id": "lettuce-baby-cos",
    "group": "lettuce",
    "en": "Baby cos lettuce",
    "km": "សាឡាត់",
    "also": null,
    "roman": "",
    "note": "Little gem, the same lettuce as baby cos, shown on a plate.",
    "image": "images/lettuce-baby-cos.jpg",
    "credit": {
      "title": "Little gems salad.jpg",
      "artist": "T.Tseng",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "page": "https://commons.wikimedia.org/wiki/File%3ALittle_gems_salad.jpg"
    }
  },
  {
    "id": "capsicum-green",
    "group": "tomato-chilli",
    "en": "Green capsicum",
    "km": "ម្ទេសប្លោក",
    "also": null,
    "roman": "",
    "note": "Red, green, and yellow share this name.",
    "image": "images/capsicum-green.jpg",
    "credit": {
      "title": "Green capsicum.jpg",
      "artist": "Leon Brooks",
      "license": "Public domain",
      "licenseUrl": "",
      "page": "https://commons.wikimedia.org/wiki/File:Green_capsicum.jpg"
    }
  },
  {
    "id": "capsicum-yellow",
    "group": "tomato-chilli",
    "en": "Yellow capsicum",
    "km": "ម្ទេសប្លោក",
    "also": null,
    "roman": "",
    "note": "Red, green, and yellow share this name.",
    "image": "images/capsicum-yellow.jpg",
    "credit": {
      "title": "Yellow bell pepper.jpg",
      "artist": "Nanjil Bala",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Yellow_bell_pepper.jpg"
    }
  },
  {
    "id": "bean-sprouts",
    "group": "beans-cucumbers",
    "en": "Bean sprouts",
    "km": "សណ្ដែកបណ្ដុះ",
    "also": null,
    "roman": "",
    "note": "",
    "image": "images/bean-sprouts.jpg",
    "credit": {
      "title": "Bean sprouts.jpg",
      "artist": "Ronggy at Chinese Wikipedia",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "page": "https://commons.wikimedia.org/wiki/File:Bean_sprouts.jpg"
    }
  },
  {
    "id": "lettuce-coral-red",
    "group": "lettuce",
    "en": "Red coral lettuce",
    "km": "សាឡាត់",
    "also": null,
    "roman": "",
    "note": "Lollo rosso. Lettuce varieties share this name.",
    "image": "images/lettuce-coral-red.jpg",
    "credit": {
      "title": "Lactuca sativa var. crispa 'Lollo Rosso' kz01.jpg",
      "artist": "Krzysztof Ziarnek, Kenraiz",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File%3ALactuca_sativa_var._crispa_%27Lollo_Rosso%27_kz01.jpg"
    }
  },
  {
    "id": "mint",
    "group": "herbs",
    "en": "Mint",
    "km": null,
    "also": null,
    "roman": "",
    "note": "",
    "image": "images/mint.jpg",
    "credit": {
      "title": "Mint leaves (Mentha spicata).jpg",
      "artist": "Commonists",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Mint_leaves_%28Mentha_spicata%29.jpg"
    }
  },
  {
    "id": "zucchini",
    "group": "beans-cucumbers",
    "en": "Green zucchini",
    "km": null,
    "also": null,
    "roman": "",
    "note": "",
    "image": "images/zucchini.jpg",
    "credit": {
      "title": "Courgette.jpg",
      "artist": "Donovan Govan",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
      "page": "https://commons.wikimedia.org/wiki/File%3ACourgette.jpg"
    }
  },
  {
    "id": "bok-choy",
    "group": "greens",
    "en": "Bok choy",
    "km": "ស្ពៃតឿ",
    "also": null,
    "roman": "",
    "note": "",
    "image": "images/bok-choy.jpg",
    "credit": {
      "title": "Bok Choy (49553125456).jpg",
      "artist": "spurekar",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "page": "https://commons.wikimedia.org/wiki/File%3ABok_Choy_%2849553125456%29.jpg"
    }
  },
  {
    "id": "garlic-chives",
    "group": "onions",
    "en": "Garlic chives",
    "km": "គូឆាយ",
    "also": null,
    "roman": "",
    "note": "",
    "image": "images/garlic-chives.jpg",
    "credit": {
      "title": "Allium tuberosum kz01.jpg",
      "artist": "Krzysztof Ziarnek, Kenraiz",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File%3AAllium_tuberosum_kz01.jpg"
    }
  },
  {
    "id": "sweet-corn",
    "group": "beans-cucumbers",
    "en": "Sweet corn",
    "km": "ពោត",
    "also": null,
    "roman": "",
    "note": "",
    "image": "images/sweet-corn.jpg",
    "credit": {
      "title": "Sweet corn 2.jpg",
      "artist": "পাপৰি বৰা",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Sweet_corn_2.jpg"
    }
  },
  {
    "id": "kang-kong",
    "group": "greens",
    "en": "Kang kong",
    "km": "ត្រកួន",
    "also": null,
    "roman": "trakuon",
    "note": "",
    "image": "images/kang-kong.jpg",
    "credit": {
      "title": "Ipomoea aquatica.jpg",
      "artist": "Eric in SF",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Ipomoea_aquatica.jpg"
    }
  },
  {
    "id": "chilli-birds",
    "group": "tomato-chilli",
    "en": "Bird's eye chillies",
    "km": "ម្ទេស",
    "also": null,
    "roman": "",
    "note": "Many of these are still green. Hot chillies share this name.",
    "image": "images/chilli-birds.jpg",
    "credit": {
      "title": "Bird's eye chili.jpg",
      "artist": "Jiafei Slay Queen",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "page": "https://commons.wikimedia.org/wiki/File:Bird%27s_eye_chili.jpg"
    }
  },
  {
    "id": "chilli-long",
    "group": "tomato-chilli",
    "en": "Long red chillies",
    "km": "ម្ទេស",
    "also": null,
    "roman": "",
    "note": "The long type. Hot chillies share this name.",
    "image": "images/chilli-long.jpg",
    "credit": {
      "title": "Cayenne pepper.jpg",
      "artist": "Chinenye N",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File%3ACayenne_pepper.jpg"
    }
  },
  {
    "id": "galangal",
    "group": "roots",
    "en": "Galangal",
    "km": "រំដេង",
    "also": null,
    "roman": "romdeng",
    "note": "",
    "image": "images/galangal.jpg",
    "credit": {
      "title": "Galangal.jpg",
      "artist": "Liza Daly (ld31337)",
      "license": "Public domain",
      "licenseUrl": "",
      "page": "https://commons.wikimedia.org/wiki/File:Galangal.jpg"
    }
  },
  {
    "id": "cabbage-savoy",
    "group": "greens",
    "en": "Savoy cabbage",
    "km": "ស្ពៃក្ដោប",
    "also": null,
    "roman": "",
    "note": "No separate Khmer name. Same word as green cabbage.",
    "image": "images/cabbage-savoy.jpg",
    "credit": {
      "title": "Savoy cabbage.jpg",
      "artist": "Tiia Monto",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Savoy_cabbage.jpg"
    }
  },
  {
    "id": "mushroom-pearl",
    "group": "mushrooms",
    "en": "Pearl mushrooms",
    "km": "ផ្សិត",
    "also": null,
    "roman": "",
    "note": "Small white buttons. Specific Khmer name not verified.",
    "image": "images/mushroom-pearl.jpg",
    "credit": {
      "title": "Button mushroom.jpg",
      "artist": "Pavimps",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File%3AButton_mushroom.jpg"
    }
  }
];
