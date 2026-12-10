/**
 * Service page content (Slovenian — the site's default language).
 *
 * Every claim here is taken from copy already published on the homepage
 * (pricing, tint levels, warranty, guarantee, materials, process). Do not add
 * specifications, durations, brands or prices that the studio has not
 * confirmed.
 */

export type ServiceSlug =
  | "ppf-zascitna-folija"
  | "car-wrap"
  | "zatemnitev-stekel"
  | "detailing-keramicna-zascita";

export interface ServiceContent {
  slug: ServiceSlug;
  /** Short name used in navigation, cards and breadcrumbs. */
  name: string;
  /** schema.org Service name / serviceType. */
  schemaName: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  kicker: string;
  lead: string;
  image?: { src: string; alt: string; width: number; height: number };
  whatIs: { title: string; paragraphs: string[] };
  benefits: { title: string; items: { title: string; text: string }[] };
  forWhom: { title: string; paragraphs: string[] };
  options?: { title: string; intro?: string; items: { name: string; detail: string; price?: string }[] };
  faq: { q: string; a: string }[];
  related: ServiceSlug[];
  /** Value pre-selected in the booking form (must match a form option). */
  bookingOption: string;
}

export const PROCESS_STEPS = [
  { title: "Posvet", text: "Pregled vozila, stanja laka in ciljev projekta — zaščita, sprememba videza ali oboje." },
  { title: "3D predogled", text: "Vizualizacija barve, finisha in detajlov, ki jih potrdite še pred montažo." },
  { title: "Priprava", text: "Temeljito čiščenje, dekontaminacija in priprava robov, rež ter zahtevnih linij." },
  { title: "Montaža", text: "Studijska montaža v čistem prostoru z nadzorovano svetlobo in temperaturo." },
  { title: "Kontrola", text: "Pregled vseh robov, prehodov in površine pod studijsko svetlobo." },
  { title: "Predaja", text: "Predaja vozila z dokumentacijo, studio certifikatom in navodili za nego." },
] as const;

export const SERVICES: Record<ServiceSlug, ServiceContent> = {
  "ppf-zascitna-folija": {
    slug: "ppf-zascitna-folija",
    name: "PPF zaščitna folija",
    schemaName: "Paint Protection Film (PPF)",
    metaTitle: "PPF zaščitna folija za lak (Paint Protection Film)",
    metaDescription:
      "Nevidna PPF zaščitna folija ščiti lak pred kamenčki, praskami in UV. Full body PPF od €3.500, 5–10 let proizvajalčeve garancije in 3D predogled pred montažo.",
    h1: "PPF zaščitna folija za lak",
    kicker: "PAINT PROTECTION FILM",
    lead:
      "Nevidna zaščita pred udarci kamenčkov, ki ohranja originalni lak in vrednost vozila. Studijska montaža za BMW M, Audi RS, Porsche in druga premium vozila.",
    image: {
      src: "/porscheproject.webp",
      alt: "Porsche 911 s celovito PPF zaščitno folijo (Full Body PPF)",
      width: 2000,
      height: 1333,
    },
    whatIs: {
      title: "Kaj je PPF (Paint Protection Film)?",
      paragraphs: [
        "PPF je prozorna zaščitna folija, ki jo namestimo na lakirane površine vozila. Absorbira udarce kamenčkov in ščiti lak pred soljo, umazanijo ter vsakodnevno obrabo.",
        "Vrhnji sloj ima self-healing lastnost — manjše praske izginejo s toploto. Folija je odporna na UV in madeže, zato originalni lak ostane zaščiten in ohrani vrednost vozila.",
      ],
    },
    benefits: {
      title: "Prednosti PPF zaščite",
      items: [
        { title: "Zaščita pred udarci", text: "Folija absorbira udarce kamenčkov in drobirja, ki bi sicer poškodovali lak." },
        { title: "Self-healing vrhnji sloj", text: "Manjše praske na površini folije izginejo s toploto." },
        { title: "UV in madeži", text: "Odpornost na UV žarke in madeže ohranja videz laka." },
        { title: "Ohranjena vrednost", text: "Originalni lak ostane nedotaknjen, kar ohranja vrednost vozila." },
      ],
    },
    forWhom: {
      title: "Za koga je PPF?",
      paragraphs: [
        "Za lastnike vozil visoke vrednosti, ki želijo ohraniti tovarniški lak — od vsakodnevne vožnje po avtocesti do track-ready projektov.",
        "Posebej smiselna je za nova vozila in performance modele, kjer so sprednji del, pragovi in ogledala najbolj izpostavljeni kamenčkom.",
      ],
    },
    options: {
      title: "Možnosti PPF zaščite",
      intro: "Končna ponudba sledi po posvetu in 3D predogledu.",
      items: [
        { name: "Full Body PPF", detail: "Celovita zaščita laka celotnega vozila.", price: "od €3.500" },
        { name: "Cosmetic PPF", detail: "Matte ali satin finiš, ki spremeni videz laka in ga hkrati zaščiti.", price: "€4.000+" },
      ],
    },
    faq: [
      {
        q: "Koliko stane PPF zaščita vozila?",
        a: "Full body PPF se začne pri €3.500, cosmetic PPF z matte ali satin finišem pri €4.000. Natančno ponudbo pripravimo po posvetu in 3D predogledu, ker je cena odvisna od vozila in obsega zaščite.",
      },
      {
        q: "Kakšno garancijo dobim?",
        a: "Uporabljamo premium zaščitne folije s 5–10 leti proizvajalčeve garancije. Poleg tega velja studijska garancija za napake pri montaži, ki jih morate prijaviti v 7 dneh po prevzemu vozila.",
      },
      {
        q: "Katere materiale uporabljate?",
        a: "Delamo s preverjenimi materiali izbranih partnerjev, med njimi SKYFOL, STEK, 3M in Avery Dennison. Material izberemo glede na vozilo in želeni rezultat.",
      },
      {
        q: "Kako vzdrževati vozilo s PPF folijo?",
        a: "Ob prevzemu prejmete garancijsko knjižico z navodili za nego. Izogibajte se avtopralnicam z grobimi krtačami in agresivnim čistilom, saj poškodbe zaradi nepravilnega vzdrževanja garancija ne pokriva.",
      },
    ],
    related: ["car-wrap", "detailing-keramicna-zascita", "zatemnitev-stekel"],
    bookingOption: "Full Body PPF",
  },

  "car-wrap": {
    slug: "car-wrap",
    name: "Car wrap",
    schemaName: "Vehicle Wrap",
    metaTitle: "Car wrap – barvna preobrazba vozila",
    metaDescription:
      "Car wrap in colour change wrap s premium folijami. Gloss, satin ali matte finiš, 3D predogled pred montažo in studijska izvedba. Wrap od €1.800.",
    h1: "Car wrap – barvna preobrazba vozila",
    kicker: "COLOUR CHANGE WRAP",
    lead:
      "Bespoke barvna preobrazba s premium wrap folijami. Barvo, finiš in detajle potrdite v 3D predogledu, še preden se dotaknemo vozila.",
    image: {
      src: "/audiproject.webp",
      alt: "Audi SQ8 s celovitim barvnim wrapom (Full Body Wrap)",
      width: 2000,
      height: 2667,
    },
    whatIs: {
      title: "Kaj je car wrap?",
      paragraphs: [
        "Car wrap je presvlečenje vozila z vinilno folijo, ki spremeni barvo ali finiš, ne da bi posegli v originalni lak.",
        "Pred montažo pripravimo 3D vizualizacijo (ZENO X / XI3D), v kateri preverimo barvo, finiš, pokritost ter akcente in deletes. Tako ni presenečenj ob prevzemu.",
      ],
    },
    benefits: {
      title: "Zakaj wrap pri nas",
      items: [
        { title: "3D predogled", text: "Končni videz vidite in potrdite pred montažo." },
        { title: "Premium folije", text: "Delamo z wrap sistemi preverjenih proizvajalcev, kot je Avery Dennison." },
        { title: "Gloss, satin ali matte", text: "Finiš izberemo skupaj glede na vozilo in želeni karakter." },
        { title: "Studijska izvedba", text: "Natančna poravnava linij in panelov ter čisti robovi." },
      ],
    },
    forWhom: {
      title: "Za koga je car wrap?",
      paragraphs: [
        "Za lastnike, ki želijo vozilu dati nov, oseben videz — celotna sprememba barve ali posamezni akcenti in deletes.",
      ],
    },
    options: {
      title: "Možnosti",
      intro: "Končna ponudba sledi po posvetu in 3D predogledu.",
      items: [
        { name: "Bespoke wrap", detail: "Premium barvna preobrazba celotnega vozila.", price: "od €1.800" },
        { name: "Akcenti in deletes", detail: "Delna preobrazba posameznih detajlov, potrjena v 3D predogledu." },
      ],
    },
    faq: [
      {
        q: "Koliko stane car wrap?",
        a: "Bespoke wrap se začne pri €1.800. Končna cena je odvisna od vozila, folije in obsega, zato jo določimo po posvetu in 3D predogledu.",
      },
      {
        q: "Ali lahko barvo vidim pred montažo?",
        a: "Da. Pred montažo pripravimo 3D vizualizacijo, v kateri potrdite barvo, finiš in detajle.",
      },
      {
        q: "Ali lahko wrap kombiniram s PPF zaščito?",
        a: "Da — na posvetu definiramo, ali je cilj zaščita, sprememba videza ali oboje, in predlagamo smiselno kombinacijo.",
      },
    ],
    related: ["ppf-zascitna-folija", "zatemnitev-stekel", "detailing-keramicna-zascita"],
    bookingOption: "Colour Change Wrap",
  },

  "zatemnitev-stekel": {
    slug: "zatemnitev-stekel",
    name: "Zatemnitev stekel",
    schemaName: "Window Tint",
    metaTitle: "Zatemnitev stekel – tonirna folija",
    metaDescription:
      "Tonirna folija za avtomobilska stekla: toplotna in UV zaščita z OEM izgledom. Izbira 70 %, 50 % ali 35 % zatemnitve in predogled pred montažo.",
    h1: "Zatemnitev stekel s tonirno folijo",
    kicker: "WINDOW TINT",
    lead:
      "Premium toplotna in UV zaščita z OEM izgledom. Odtenek izberete s predogledom pred montažo.",
    image: {
      src: "/window2.webp",
      alt: "Bel športni avtomobil z zatemnjenimi stranskimi stekli",
      width: 1536,
      height: 1024,
    },
    whatIs: {
      title: "Kaj je zatemnitev stekel?",
      paragraphs: [
        "Tonirna folija se namesti na notranjo stran stekel. Zmanjša prehod toplote in UV žarkov ter vozilu da enoten, tovarniški videz.",
      ],
    },
    benefits: {
      title: "Prednosti tonirne folije",
      items: [
        { title: "Toplotna zaščita", text: "Manj segrevanja notranjosti v sončnih dneh." },
        { title: "UV zaščita", text: "Zaščita potnikov in notranjosti pred UV žarki." },
        { title: "Zasebnost", text: "Temnejši odtenki zagotavljajo več zasebnosti." },
        { title: "OEM izgled", text: "Subtilen, tovarniški videz brez vizualnega šuma." },
      ],
    },
    forWhom: {
      title: "Za koga je zatemnitev stekel?",
      paragraphs: [
        "Za voznike, ki želijo več udobja in zasebnosti ter čist, enoten videz vozila — od subtilnega OEM tona do temnejšega motorsport videza.",
      ],
    },
    options: {
      title: "Odtenki",
      items: [
        { name: "70 % Light Smoke", detail: "Signature — subtilen OEM ton." },
        { name: "50 % Medium Smoke", detail: "Performance — uravnotežen dnevni videz." },
        { name: "35 % Dark Smoke", detail: "Track — motorsport zasebnost." },
      ],
    },
    faq: [
      {
        q: "Kateri odtenek izbrati?",
        a: "70 % Light Smoke ohrani subtilen tovarniški videz, 50 % Medium Smoke je uravnotežen za vsakdanjo vožnjo, 35 % Dark Smoke pa nudi največ zasebnosti. Odtenek lahko preverite v predogledu pred montažo.",
      },
      {
        q: "Ali je zatemnitev stekel dovoljena?",
        a: "Pravila za zatemnitev se razlikujejo glede na steklo. Na posvetu vam svetujemo, katera stekla in kateri odtenki so primerni za vaše vozilo.",
      },
    ],
    related: ["ppf-zascitna-folija", "car-wrap", "detailing-keramicna-zascita"],
    bookingOption: "Window Tint",
  },

  "detailing-keramicna-zascita": {
    slug: "detailing-keramicna-zascita",
    name: "Detailing in keramična zaščita",
    schemaName: "Detailing & Ceramic Coating",
    metaTitle: "Detailing in keramična zaščita vozila",
    metaDescription:
      "Profesionalni detailing: korekcija laka, finishing in keramična zaščita za premium vozila. Studijska izvedba pod nadzorovano svetlobo.",
    h1: "Detailing, korekcija laka in keramična zaščita",
    kicker: "DETAILING & CERAMIC",
    lead:
      "Korekcija laka, finishing in keramična zaščita — studijska nega za vozila, pri katerih štejejo detajli.",
    image: {
      src: "/after1.webp",
      alt: "Črn športni avtomobil z globokim sijajem laka",
      width: 1536,
      height: 1024,
    },
    whatIs: {
      title: "Kaj vključuje detailing?",
      paragraphs: [
        "Detailing obsega temeljito čiščenje in dekontaminacijo, korekcijo laka ter končni finishing. Keramična zaščita nato poskrbi za dolgotrajnejši sijaj in lažje vzdrževanje površine.",
        "Detailing je tudi osnova vsake montaže PPF ali wrap folije — kakovost končnega rezultata je odvisna od priprave.",
      ],
    },
    benefits: {
      title: "Kaj pridobite",
      items: [
        { title: "Korekcija laka", text: "Odprava vidnih nepravilnosti na laku pred zaščito." },
        { title: "Finishing", text: "Globok sijaj in čista površina pod studijsko svetlobo." },
        { title: "Keramična zaščita", text: "Zaščitni sloj, ki olajša vzdrževanje." },
      ],
    },
    forWhom: {
      title: "Za koga je detailing?",
      paragraphs: [
        "Za lastnike, ki želijo lak vrniti v brezhiben videz, in za vozila, ki jih pripravljamo na PPF ali wrap.",
      ],
    },
    faq: [
      {
        q: "Ali je detailing potreben pred PPF ali wrapom?",
        a: "Da. Vsako vozilo pred montažo temeljito očistimo, dekontaminiramo in pripravimo, da se material pravilno oprime.",
      },
      {
        q: "Koliko stane detailing?",
        a: "Ceno določimo po pregledu vozila in stanja laka. Pošljite povpraševanje z modelom vozila in odgovorimo v 24–48 urah.",
      },
    ],
    related: ["ppf-zascitna-folija", "car-wrap", "zatemnitev-stekel"],
    bookingOption: "Detailing / Ceramic",
  },
};

export const SERVICE_ORDER: ServiceSlug[] = [
  "ppf-zascitna-folija",
  "car-wrap",
  "zatemnitev-stekel",
  "detailing-keramicna-zascita",
];

/** Slovenian booking-form option labels — identical to the homepage form. */
export const BOOKING_OPTIONS = [
  "Full Body PPF",
  "Colour Change Wrap",
  "Cosmetic PPF",
  "Window Tint",
  "Detailing / Ceramic",
  "Nisem prepričan (posvet)",
] as const;

export function servicePath(slug: ServiceSlug) {
  return `/storitve/${slug}`;
}
