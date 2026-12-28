/**
 * Panda Arts – store data.
 *
 * Every product below corresponds to ONE real photo from the store's Google Drive
 * folder (public/products/<id>.jpg). Names, sizes, scales, materials and prices are
 * transcribed from the Arabic labels printed on those photos (prices are written
 * "(( 75 الف ))" = 75,000). Nothing else (no stock levels, no extra specs) is invented.
 */

export type Lang = "ar" | "en";
export type Bi = { ar: string; en: string };

export const SITE = {
  name: "Panda Arts",
  email: "ameen_hilly@yahoo.com",
  facebook: "https://www.facebook.com/share/1A5Go9PnUb/",
  driveFolder:
    "https://drive.google.com/drive/folders/1CrZBFTykJoikWnCn7Kmryw1w07GOZsb_?usp=sharing",
  currency: { ar: "د.ع", en: "IQD" } as Bi,
};

export type CategoryId =
  | "aircraft"
  | "ships"
  | "vehicles"
  | "rc"
  | "figures"
  | "art"
  | "sets";

export type Category = {
  id: CategoryId;
  name: Bi;
  desc: Bi;
  cover: string; // product id used as the cover photo
};

export const CATEGORIES: Category[] = [
  {
    id: "aircraft",
    name: { ar: "مجسمات الطائرات", en: "Aircraft Models" },
    desc: {
      ar: "طائرات شركات الطيران العالمية والعربية بأحجام 16 و20 و32 و48 سم",
      en: "Airliner models from world & Arab airlines in 16, 20, 32 and 48 cm",
    },
    cover: "003",
  },
  {
    id: "ships",
    name: { ar: "السفن الخشبية", en: "Wooden Ships" },
    desc: {
      ar: "سفن شراعية وسفينة تايتنك بتفاصيل يدوية دقيقة",
      en: "Sailing ships and the Titanic with fine handcrafted details",
    },
    cover: "009",
  },
  {
    id: "vehicles",
    name: { ar: "المركبات والآليات", en: "Vehicles & Machinery" },
    desc: {
      ar: "حفارات، خباطات، جرارات، باصات وسيارات بمقاييس مصغّرة",
      en: "Excavators, mixers, tractors, buses and cars in scale",
    },
    cover: "038",
  },
  {
    id: "rc",
    name: { ar: "مجسمات لاسلكية (RC)", en: "Remote Control (RC)" },
    desc: {
      ar: "شفل وحفارة وسيارة بريموت كنترول",
      en: "Remote-controlled loader, excavator set and trucks",
    },
    cover: "050",
  },
  {
    id: "figures",
    name: { ar: "الشخصيات المفصلية", en: "Action Figures" },
    desc: {
      ar: "سبايدر مان، جوكر وجرندايزر بمفاصل متحركة",
      en: "Spider-Man, Joker and Grendizer with movable joints",
    },
    cover: "018",
  },
  {
    id: "art",
    name: { ar: "مجسمات فنية وديكور", en: "Art & Décor" },
    desc: {
      ar: "مجسمات شوارع بغداد: شارع المتنبي وشارع بنك المركزي",
      en: "Baghdad street dioramas: Al-Mutanabbi and Central Bank streets",
    },
    cover: "052",
  },
  {
    id: "sets",
    name: { ar: "ألعاب ومجموعات", en: "Sets & Toys" },
    desc: {
      ar: "مجموعة جنود وهيكل عظمي تعليمي",
      en: "Toy soldiers set and an educational skeleton kit",
    },
    cover: "042",
  },
];

export type Product = {
  id: string;
  cat: CategoryId;
  price: number; // IQD
  name: Bi;
  desc: Bi;
  size?: Bi;
  scale?: string;
  material?: Bi;
  notes?: Bi[];
  /** show whole photo (collage / portrait) instead of cropping to the card */
  contain?: boolean;
};

const cm = (n: number): Bi => ({ ar: `${n} سانتيمتر`, en: `${n} cm` });
const METAL: Bi = { ar: "حديد (معدن)", en: "Iron / metal" };
const WOOD: Bi = { ar: "خشب", en: "Wood" };
const HEAVY: Bi = { ar: "وزن ثقيل", en: "Heavy weight" };

type PlaneOpts = { metal?: boolean; heavy?: boolean; note?: Bi };

function plane(
  id: string,
  price: number,
  ar: string,
  en: string,
  size: number,
  o: PlaneOpts = {},
): Product {
  const arExtra = o.metal ? (o.heavy ? " مصنوع من الحديد بوزن ثقيل." : " مصنوع من الحديد.") : "";
  const enExtra = o.metal
    ? o.heavy
      ? " Made of iron with a solid, heavy feel."
      : " Made of iron."
    : "";
  const notes: Bi[] = [];
  if (o.heavy) notes.push(HEAVY);
  if (o.note) notes.push(o.note);
  return {
    id,
    cat: "aircraft",
    price,
    name: { ar: `طائرة ${ar}`, en: `${en} Aircraft` },
    desc: {
      ar: `مجسم مصغّر لطائرة ${ar} بقياس ${size} سانتيمتر مع قاعدة عرض.${arExtra}`,
      en: `Miniature ${en} aircraft model, ${size} cm, with a display stand.${enExtra}`,
    },
    size: cm(size),
    material: o.metal ? METAL : undefined,
    notes: notes.length ? notes : undefined,
  };
}

export const PRODUCTS: Product[] = [
  plane("003", 75000, "خطوط جنوب الصين الجوية", "China Southern Airlines", 48),
  plane("004", 75000, "الخطوط الجوية القطرية", "Qatar Airways", 48),
  {
    id: "005",
    cat: "aircraft",
    price: 50000,
    name: { ar: "مجسم طائرة كريستال", en: "Crystal Aircraft Sculpture" },
    desc: {
      ar: "مجسم طائرة من الكريستال الشفاف على قاعدة زرقاء، قطعة ديكور أنيقة بوزن ثقيل بطول 30 سانتيمتر.",
      en: "A clear crystal aircraft sculpture on a blue base, a 30 cm heavy décor piece.",
    },
    size: cm(30),
    material: { ar: "كريستال", en: "Crystal" },
    notes: [HEAVY],
    contain: true,
  },
  {
    id: "006",
    cat: "rc",
    price: 50000,
    name: { ar: "شفل لاسلكي بمقياس 1/18", en: "RC Wheel Loader 1/18" },
    desc: {
      ar: "مجسم شفل (لودر) يعمل بجهاز تحكم لاسلكي، بمقياس 1/18.",
      en: "A wheel loader model operated with a wireless remote controller, scale 1/18.",
    },
    scale: "1/18",
  },
  {
    id: "007",
    cat: "ships",
    price: 20000,
    name: { ar: "سفينة شراعية خشبية 30 سم", en: "Wooden Sailing Ship 30 cm" },
    desc: {
      ar: "سفينة شراعية خشبية بثلاثة صواري وتفاصيل مقطّعة بدقة، بطول 30 سانتيمتر.",
      en: "A wooden three-mast sailing ship with finely cut details, 30 cm long.",
    },
    size: { ar: "الطول 30 سانتيمتر", en: "Length 30 cm" },
    material: WOOD,
  },
  {
    id: "008",
    cat: "ships",
    price: 15000,
    name: { ar: "سفينة خشبية 26 سم", en: "Wooden Ship 26 cm" },
    desc: {
      ar: "سفينة خشبية مصغّرة بأشرعة قماشية على قاعدة خشبية، بطول 26 سانتيمتر.",
      en: "A miniature wooden ship with fabric sails on a wooden base, 26 cm long.",
    },
    size: { ar: "الطول 26 سانتيمتر", en: "Length 26 cm" },
    material: WOOD,
  },
  {
    id: "009",
    cat: "ships",
    price: 100000,
    name: { ar: "سفينة تايتنك خشبية 60 سم", en: "Wooden Titanic Ship 60 cm" },
    desc: {
      ar: "مجسم سفينة تايتنك من الخشب الصلب بتصميم ودقة عالية، بحجم 60 سانتيمتراً، ويعمل على الكهرباء.",
      en: "A solid-wood Titanic model with a high-precision design, 60 cm, powered by electricity.",
    },
    size: cm(60),
    material: { ar: "خشب صلب", en: "Solid wood" },
    notes: [{ ar: "يعمل على الكهرباء", en: "Electrically powered" }],
  },
  {
    id: "010",
    cat: "vehicles",
    price: 15000,
    name: { ar: "مجسم سيارات إطفاء 1/32", en: "Fire Truck Models 1/32" },
    desc: {
      ar: "مجسم إطفائية بمقياس 1/32 بتصاميم متعددة: سلّم رفع وخزان مياه، مناسب كهدية للأطفال.",
      en: "Fire truck model in 1/32 scale in several designs (ladder & water tanker), a great gift for kids.",
    },
    scale: "1/32",
    contain: true,
  },
  {
    id: "011",
    cat: "aircraft",
    price: 10000,
    name: { ar: "طائرة B-2 من Majorette", en: "Majorette B-2 Air Squadron" },
    desc: {
      ar: "مجسم طائرة B-2 من سلسلة Air Squadron من ماجوريت، مصنوع من الحديد بالكامل.",
      en: "Majorette Air Squadron B-2 bomber model, made entirely of iron.",
    },
    material: { ar: "حديد بالكامل", en: "Full iron" },
  },
  plane("012", 15000, "الخطوط القطرية (كأس العالم)", "Qatar Airways World Cup", 20),
  plane("013", 20000, "فيديكس", "FedEx Feeder", 20),
  plane("014", 10000, "الخطوط الجوية السريلانكية", "SriLankan Airlines", 16, { metal: true, heavy: true }),
  plane("015", 10000, "جيت ستار", "Jetstar", 16, { metal: true, heavy: true }),
  plane("016", 10000, "الخطوط الأمريكية", "American Airlines", 16),
  {
    id: "017",
    cat: "figures",
    price: 40000,
    name: { ar: "سبايدر مان مفصلي 45 سم", en: "Articulated Spider-Man 45 cm" },
    desc: {
      ar: "مجسم سبايدر مان بمفاصل متحركة بارتفاع 45 سانتيمتراً.",
      en: "A Spider-Man figure with movable joints, 45 cm tall.",
    },
    size: { ar: "الارتفاع 45 سانتيمتر", en: "Height 45 cm" },
    notes: [{ ar: "مفصلي (مفاصل متحركة)", en: "Articulated (movable joints)" }],
    contain: true,
  },
  {
    id: "018",
    cat: "figures",
    price: 20000,
    name: { ar: "جوكر مفصلي", en: "Articulated Joker" },
    desc: {
      ar: "مجسم الجوكر مفصلي مع ملحقات ظاهرة في الصورة: أيدٍ بديلة وأقنعة وسلاح.",
      en: "Articulated Joker figure with the accessories shown in the photo: spare hands, masks and a weapon.",
    },
    notes: [{ ar: "مفصلي (مفاصل متحركة)", en: "Articulated (movable joints)" }],
  },
  plane("019", 10000, "فيفا (Viva)", "Viva", 16, { metal: true, heavy: true }),
  plane("020", 15000, "العربية للطيران", "Air Arabia", 20, { metal: true, heavy: true }),
  plane("021", 10000, "فلاي دبي", "flydubai", 16),
  plane("022", 20000, "إيرباص بيلوغا XL", "Airbus Beluga XL", 20),
  {
    id: "023",
    cat: "figures",
    price: 98000,
    name: { ar: "مجسم جرندايزر الأصلي 45 سم", en: "Original Grendizer Figure 45 cm" },
    desc: {
      ar: "مجسم جرندايزر الأصلي بارتفاع 45 سانتيمتراً، مصنوع من مادة PVC المطاطية، مفصلي بالكامل وعليه ختم بالقدم.",
      en: "The original Grendizer figure, 45 cm tall, made of rubbery PVC, fully articulated and stamped on the foot.",
    },
    size: { ar: "الارتفاع 45 سانتيمتر", en: "Height 45 cm" },
    material: { ar: "PVC مطاطي", en: "Rubbery PVC" },
    notes: [
      { ar: "مفصلي بالكامل", en: "Fully articulated" },
      { ar: "ختم بالقدم", en: "Stamped on the foot" },
    ],
    contain: true,
  },
  {
    id: "024",
    cat: "vehicles",
    price: 30000,
    name: { ar: "تراكتور زراعي KDW بمقياس 1/18", en: "KDW Farm Tractor 1/18" },
    desc: {
      ar: "تراكتور زراعي كامل مع عربة قلّاب من شركة KDW بمقياس 1/18، يظهر بالأحمر والأخضر كما في الصور.",
      en: "A complete KDW farm tractor with tipping trailer in 1/18 scale, shown in red and green.",
    },
    scale: "1/18",
    contain: true,
  },
  plane("025", 10000, "بيبسي", "Pepsi", 16, { metal: true, heavy: true }),
  {
    id: "026",
    cat: "vehicles",
    price: 20000,
    name: { ar: "دوج تشارجر 1/24", en: "Dodge Charger 1/24" },
    desc: {
      ar: "سيارة دوج تشارجر بمقياس 1/24 بأبواب وغطاء محرك ظاهر التفاصيل، تظهر بالأبيض والأسود والأحمر.",
      en: "Dodge Charger in 1/24 scale with detailed engine bay, shown in white, black and red.",
    },
    scale: "1/24",
    contain: true,
  },
  plane("027", 75000, "الخطوط الجوية التايلندية", "Thai Airways", 48),
  {
    id: "028",
    cat: "aircraft",
    price: 45000,
    name: { ar: "طائرة فيديكس إكسبرس 32 سم", en: "FedEx Express Aircraft 32 cm" },
    desc: {
      ar: "مجسم طائرة فيديكس إكسبرس بقياس 32 سانتيمتراً مع قاعدة عرض بيضاء.",
      en: "FedEx Express aircraft model, 32 cm, on a white display stand.",
    },
    size: cm(32),
  },
  plane("029", 10000, "الخطوط الجوية الكويتية", "Kuwait Airways", 16, { metal: true, heavy: true }),
  {
    id: "030",
    cat: "aircraft",
    price: 7000,
    name: { ar: "طائرة الخطوط الجوية العراقية", en: "Iraqi Airways Aircraft" },
    desc: {
      ar: "مجسم طائرة الخطوط الجوية العراقية بألوانها الخضراء المميزة، بعجلات ظاهرة.",
      en: "Iraqi Airways aircraft model in its signature green livery, with visible wheels.",
    },
  },
  {
    id: "031",
    cat: "vehicles",
    price: 20000,
    name: { ar: "خباطة (خلاطة إسمنت) KDW 1/50", en: "KDW Concrete Mixer 1/50" },
    desc: {
      ar: "مجسم خباطة خرسانة من شركة KDW بمقياس 1/50، تأتي بعلبة عرض أصلية.",
      en: "KDW concrete mixer truck in 1/50 scale, supplied in its display box.",
    },
    scale: "1/50",
    contain: true,
  },
  {
    id: "032",
    cat: "vehicles",
    price: 25000,
    name: { ar: "شفل التقاط الأخشاب 1/50", en: "Log-Grapple Loader 1/50" },
    desc: {
      ar: "مجسم شفل بذراع لالتقاط الأخشاب من Jing Bang بمقياس 1/50 مع جذع خشب مرفق.",
      en: "Jing Bang log-grapple wheel loader in 1/50 scale, with a log included.",
    },
    scale: "1/50",
    contain: true,
  },
  {
    id: "033",
    cat: "vehicles",
    price: 25000,
    name: { ar: "تراكتور KDW أزرق 1/18", en: "KDW Blue Tractor 1/18" },
    desc: {
      ar: "تراكتور أزرق من شركة KDW بمقياس 1/18 يأتي بعلبة عرض.",
      en: "Blue KDW tractor in 1/18 scale, supplied in a display box.",
    },
    scale: "1/18",
    contain: true,
  },
  {
    id: "034",
    cat: "vehicles",
    price: 25000,
    name: { ar: "باص طابقين 1/30", en: "Double-Decker Bus 1/30" },
    desc: {
      ar: "باص بطابقين بمقياس 1/30 وبطول 28 سانتيمتراً، يظهر بعدة ألوان في الصور.",
      en: "Double-decker bus in 1/30 scale, 28 cm long, shown in several colours.",
    },
    size: { ar: "الطول 28 سانتيمتر", en: "Length 28 cm" },
    scale: "1/30",
    contain: true,
  },
  plane("035", 10000, "إيفا إير (هالو كيتي)", "EVA Air Hello Kitty", 16),
  {
    id: "036",
    cat: "vehicles",
    price: 30000,
    name: { ar: "مجسم بمب خرسانة حديد 1/50", en: "Iron Concrete Pump Truck 1/50" },
    desc: {
      ar: "مجسم شاحنة مضخة خرسانة (بمب) من الحديد بمقياس 1/50 بذراع قابل للفرد.",
      en: "Iron concrete-pump truck in 1/50 scale with an extendable boom.",
    },
    scale: "1/50",
    material: METAL,
    contain: true,
  },
  plane("037", 10000, "الخطوط الجوية البريطانية", "British Airways", 16, { metal: true }),
  {
    id: "038",
    cat: "vehicles",
    price: 25000,
    name: { ar: "مجسم حفارة حديد 1/35", en: "Iron Excavator 1/35" },
    desc: {
      ar: "حفارة حديدية بمقياس 1/35 بتفاصيل كابينة وسائق، تأتي بعلبة عرض.",
      en: "Iron excavator in 1/35 scale with a detailed cab and driver, in a display box.",
    },
    scale: "1/35",
    material: METAL,
    contain: true,
  },
  plane("039", 10000, "الخطوط الجوية الإيرانية", "Iran Air", 16, { metal: true, heavy: true }),
  {
    id: "040",
    cat: "art",
    price: 30000,
    name: { ar: "مجسم شارع بنك المركزي – بغداد الجادرية", en: "Central Bank Street Diorama – Baghdad Al-Jadriya" },
    desc: {
      ar: "مجسم فني لشارع بنك المركزي في الجادرية ببغداد مع سيارتين مصغّرتين على قاعدة خشبية.",
      en: "An art diorama of Central Bank Street in Al-Jadriya, Baghdad, with two miniature cars on a wooden base.",
    },
    size: { ar: "الطول 38 × العرض 21 × الارتفاع 27 سانتيمتر", en: "38 L × 21 W × 27 H cm" },
  },
  {
    id: "041",
    cat: "sets",
    price: 18000,
    name: { ar: "مجسم الهيكل العظمي البشري التعليمي", en: "Educational Human Skeleton Model" },
    desc: {
      ar: "مجسم الهيكل العظمي البشري التعليمي من Explore Science بارتفاع 35 سانتيمتراً.",
      en: "Explore Science educational human skeleton model, 35 cm tall.",
    },
    size: { ar: "الارتفاع 35 سانتيمتر", en: "Height 35 cm" },
    contain: true,
  },
  {
    id: "042",
    cat: "sets",
    price: 25000,
    name: { ar: "كيس جنود (أكثر من 100 قطعة)", en: "Toy Soldiers Bag (100+ pieces)" },
    desc: {
      ar: "كيس جنود كما هو موضح بالصور، يتكوّن من أكثر من 100 قطعة.",
      en: "A bag of toy soldiers as shown in the photo, containing more than 100 pieces.",
    },
    notes: [{ ar: "أكثر من 100 قطعة", en: "100+ pieces" }],
    contain: true,
  },
  plane("043", 10000, "طيران كالستار (إندونيسيا)", "Kalstar Aviation", 16, { metal: true }),
  {
    id: "044",
    cat: "rc",
    price: 75000,
    name: { ar: "ناقلة سيارات + حفارة لاسلكية 1/18", en: "RC Car Carrier + Excavator 1/18" },
    desc: {
      ar: "ناقلة سيارات مع حفارة، كلاهما بجهاز تحكم لاسلكي بمقياس 1/18 وبطول 75 سانتيمتراً.",
      en: "A car-carrier truck with an excavator, both remote-controlled, scale 1/18, 75 cm long.",
    },
    size: { ar: "الطول 75 سانتيمتر", en: "Length 75 cm" },
    scale: "1/18",
  },
  plane("045", 10000, "طيران الخليج", "Gulf Air", 16, { metal: true, heavy: true }),
  plane("046", 10000, "يو بي إس (UPS)", "UPS", 16, { metal: true, heavy: true }),
  {
    id: "047",
    cat: "vehicles",
    price: 30000,
    name: { ar: "شاحنة نقل عسكرية مع مدفع هاوتزر 1/50", en: "Military Truck with Howitzer 1/50" },
    desc: {
      ar: "شاحنة نقل عسكرية مع مدفع هاوتزر بمقياس 1/50، مصنوعة من الحديد بالكامل وبوزن ثقيل.",
      en: "Military transport truck with a howitzer in 1/50 scale, fully iron and heavy.",
    },
    scale: "1/50",
    material: { ar: "حديد بالكامل", en: "Full iron" },
    notes: [HEAVY],
    contain: true,
  },
  {
    id: "048",
    cat: "vehicles",
    price: 12000,
    name: { ar: "باص حديد أحمر 1/32", en: "Red Iron Bus 1/32" },
    desc: {
      ar: "باص سياحي حديدي أحمر بمقياس 1/32 وبطول 23 سانتيمتراً.",
      en: "Red iron sightseeing bus in 1/32 scale, 23 cm long.",
    },
    size: { ar: "الطول 23 سانتيمتر", en: "Length 23 cm" },
    scale: "1/32",
    material: METAL,
    contain: true,
  },
  plane("049", 15000, "فلاي الشام", "FlyCham", 20, { metal: true, heavy: true }),
  {
    id: "050",
    cat: "rc",
    price: 100000,
    name: { ar: "سيارة فورد لاسلكية عملاقة احترافية", en: "Giant Professional RC Ford Truck" },
    desc: {
      ar: "سيارة فورد لاسلكية بحجم عملاق احترافي بمقياس 1:10 من XQ، تأتي بعلبتها الأصلية.",
      en: "Giant professional-size remote-control Ford truck by XQ, scale 1:10, in its original box.",
    },
    scale: "1/10",
    contain: true,
  },
  plane("051", 15000, "مصر للطيران", "EgyptAir", 20, { metal: true, heavy: true }),
  {
    id: "052",
    cat: "art",
    price: 30000,
    name: { ar: "مجسم شارع المتنبي – بغداد", en: "Al-Mutanabbi Street Diorama – Baghdad" },
    desc: {
      ar: "مجسم فني لشارع المتنبي في بغداد بتفاصيل المكتبات والترام، مع أربع سيارات مصغّرة على قاعدة خشبية.",
      en: "An art diorama of Baghdad's Al-Mutanabbi Street with bookshops and the tram, plus four miniature cars on a wooden base.",
    },
    size: { ar: "الطول 38 × العرض 21 × الارتفاع 27 سانتيمتر", en: "38 L × 21 W × 27 H cm" },
  },
];

export const FEATURED_IDS = ["009", "023", "052", "004", "005", "044", "040", "038"];
export const LATEST_IDS = ["003", "004", "005", "006", "007", "008", "009", "010"];

export const getProduct = (id: string) => PRODUCTS.find((p) => p.id === id);
export const getCategory = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)!;
export const productsByIds = (ids: string[]) =>
  ids.map((i) => getProduct(i)).filter((p): p is Product => Boolean(p));

export function related(p: Product, n = 4): Product[] {
  const same = PRODUCTS.filter((x) => x.cat === p.cat && x.id !== p.id);
  const idx = same.findIndex((x) => x.id > p.id);
  const start = idx === -1 ? Math.max(0, same.length - n) : Math.min(idx, Math.max(0, same.length - n));
  const picked = same.slice(start, start + n);
  if (picked.length < n) {
    const rest = PRODUCTS.filter((x) => x.id !== p.id && !picked.includes(x)).slice(0, n - picked.length);
    return [...picked, ...rest];
  }
  return picked;
}

export function formatPrice(n: number, lang: Lang) {
  return `${n.toLocaleString("en-US")} ${SITE.currency[lang]}`;
}

export function normalizeArabic(s: string) {
  return s
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .trim();
}

/** Pixel size of each optimized photo in /public/products */
export const IMAGE_DIMS: Record<string, [number, number]> = {"003":[1200,906],"004":[1200,898],"005":[1200,1189],"006":[1200,906],"007":[1200,898],"008":[1200,898],"009":[1200,681],"010":[1200,1194],"011":[1200,898],"012":[1200,892],"013":[1200,898],"014":[1152,864],"015":[1152,864],"016":[1152,864],"017":[1152,2048],"018":[1152,864],"019":[1152,864],"020":[1152,864],"021":[1152,864],"022":[1200,898],"023":[1152,2048],"024":[1152,1152],"025":[1152,864],"026":[1152,1152],"027":[1152,864],"028":[1152,864],"029":[1152,864],"030":[1152,864],"031":[1152,1152],"032":[1152,1152],"033":[1152,1152],"034":[1152,1152],"035":[1152,864],"036":[1152,1152],"037":[1152,864],"038":[1152,1152],"039":[1152,864],"040":[1200,897],"041":[1152,1152],"042":[1152,900],"043":[1152,864],"044":[1152,864],"045":[1152,864],"046":[1152,864],"047":[1152,1152],"048":[1152,1152],"049":[1152,864],"050":[1200,1500],"051":[1152,864],"052":[1200,898]};
