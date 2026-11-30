// All sample data lives here. To swap in real photos, just change the `images` arrays.
// Image paths are relative to /public so they work offline.
const img = (id, n = 3) => Array.from({ length: n }, (_, i) => `images/${id}-${i + 1}.jpg`)

export const CATEGORIES = [
  {
    slug: 'rings',
    image: 'images/cat-rings.jpg',
    name: { ar: 'الخواتم', en: 'Rings' },
    blurb: {
      ar: 'خواتم سوليتير وخطوبة وتصاميم يومية بلمسة ألماس.',
      en: 'Solitaires, engagement rings and everyday pieces set with diamonds.',
    },
  },
  {
    slug: 'necklaces',
    image: 'images/cat-necklaces.jpg',
    name: { ar: 'القلائد', en: 'Necklaces' },
    blurb: {
      ar: 'قلائد رقيقة بتفاصيل لامعة تكمل إطلالتك.',
      en: 'Delicate necklaces with a quiet sparkle for every look.',
    },
  },
  {
    slug: 'bracelets',
    image: 'images/cat-bracelets.jpg',
    name: { ar: 'الأساور', en: 'Bracelets' },
    blurb: {
      ar: 'أساور ذهبية وتينيس مرصّعة بأناقة خالدة.',
      en: 'Gold bangles and diamond tennis bracelets with timeless charm.',
    },
  },
  {
    slug: 'earrings',
    image: 'images/cat-earrings.jpg',
    name: { ar: 'الأقراط', en: 'Earrings' },
    blurb: {
      ar: 'أقراط بتصميم قطرة تنساب مع كل حركة.',
      en: 'Drop earrings that catch the light with every move.',
    },
  },
  {
    slug: 'sets',
    image: 'images/cat-sets.jpg',
    name: { ar: 'الأطقم', en: 'Jewelry Sets' },
    blurb: {
      ar: 'أطقم متكاملة للمناسبات الخاصة والعروس.',
      en: 'Complete sets for brides and special occasions.',
    },
  },
]

export const METALS = [
  { id: 'yellow', hex: '#D4A85F', name: { ar: 'ذهب أصفر', en: 'Yellow gold' } },
  { id: 'rose', hex: '#D9A38A', name: { ar: 'ذهب وردي', en: 'Rose gold' } },
  { id: 'white', hex: '#D9D6D2', name: { ar: 'ذهب أبيض', en: 'White gold' } },
]

const ringSizes = ['12', '13', '14', '15', '16', '17', '18']
const braceletSizes = ['16', '17', '18', '19']
const necklaceSizes = ['40', '45', '50']

const care = {
  ar: ['ذهب عيار 18 مع ألماس طبيعي', 'شهادة جودة وضمان لمدة سنتين', 'تغليف هدايا فاخر مجاني', 'استبدال خلال 14 يوم'],
  en: ['18K gold with natural diamonds', 'Quality certificate and 2-year warranty', 'Complimentary luxury gift box', '14-day exchanges'],
}

// popularity: higher = better selling. created: ISO date for "newest".
export const PRODUCTS = [
  // ---------------- Rings ----------------
  {
    id: 'r1', category: 'rings', price: 14800, oldPrice: 16500, popularity: 98, created: '2026-09-02',
    bestSeller: true, isNew: false, sizeKind: 'ring', sizes: ringSizes, images: img('r1'),
    name: { ar: 'خاتم سوليتير لؤلؤة', en: 'Loulouh Solitaire Ring' },
    desc: {
      ar: 'خاتم سوليتير كلاسيكي بحجر مركزي لامع وأذرع مرصّعة بالألماس الصغير، صُمم ليبقى رمزًا لأجمل اللحظات.',
      en: 'A classic solitaire with a brilliant centre stone and diamond-set shoulders, made to mark your most beautiful moments.',
    },
    details: care,
  },
  {
    id: 'r2', category: 'rings', price: 16900, popularity: 74, created: '2026-10-20',
    bestSeller: false, isNew: true, sizeKind: 'ring', sizes: ringSizes, images: img('r2'),
    name: { ar: 'خاتم ديامونت الأبيض', en: 'Diamant Blanc Ring' },
    desc: {
      ar: 'خاتم بتصميم عصري بذهب أبيض وحجر مركزي بقطع رفيع، يناسب الخطوبة والمناسبات الراقية.',
      en: 'A modern white-gold ring with a refined centre stone, ideal for engagements and elegant evenings.',
    },
    details: care,
  },
  {
    id: 'r3', category: 'rings', price: 9600, popularity: 81, created: '2026-11-05',
    bestSeller: false, isNew: true, sizeKind: 'ring', sizes: ringSizes, images: img('r3'),
    name: { ar: 'خاتم أريج الوردي', en: 'Areej Rose Ring' },
    desc: {
      ar: 'خاتم ناعم بذهب وردي يلمع بهدوء، مناسب للارتداء اليومي ولإضافة لمسة أنثوية.',
      en: 'A soft rose-gold ring with a gentle glow, perfect for daily wear and a feminine touch.',
    },
    details: care,
  },
  // ---------------- Necklaces ----------------
  {
    id: 'n1', category: 'necklaces', price: 11200, oldPrice: 12400, popularity: 96, created: '2026-08-14',
    bestSeller: true, isNew: false, sizeKind: 'necklace', sizes: necklaceSizes, images: img('n1'),
    name: { ar: 'قلادة قطرة الندى', en: 'Dewdrop Pendant Necklace' },
    desc: {
      ar: 'قلادة بتعليقة على شكل قطرة محاطة بالألماس، على سلسلة رفيعة تنسدل بنعومة على الرقبة.',
      en: 'A teardrop pendant framed in diamonds on a fine chain that rests softly at the neckline.',
    },
    details: care,
  },
  {
    id: 'n2', category: 'necklaces', price: 18500, popularity: 77, created: '2026-10-28',
    bestSeller: false, isNew: true, sizeKind: 'necklace', sizes: necklaceSizes, images: img('n2'),
    name: { ar: 'قلادة شامبين الرفيعة', en: 'Champagne Drop Necklace' },
    desc: {
      ar: 'قلادة بلمعة شامبين راقية وتفاصيل دقيقة، قطعة تصلح كهدية لا تُنسى.',
      en: 'A champagne-toned necklace with delicate detailing, a gift that is never forgotten.',
    },
    details: care,
  },
  {
    id: 'n3', category: 'necklaces', price: 7900, popularity: 66, created: '2026-07-19',
    bestSeller: false, isNew: false, sizeKind: 'necklace', sizes: necklaceSizes, images: img('n3'),
    name: { ar: 'قلادة هالة الوردية', en: 'Hala Rose Necklace' },
    desc: {
      ar: 'قلادة بسيطة وأنيقة بذهب وردي، تتناسب مع كل الإطلالات اليومية والرسمية.',
      en: 'A simple, graceful rose-gold necklace that works with both daily and formal looks.',
    },
    details: care,
  },
  // ---------------- Bracelets ----------------
  {
    id: 'b1', category: 'bracelets', price: 12500, popularity: 99, created: '2026-08-30',
    bestSeller: true, isNew: false, sizeKind: 'bracelet', sizes: braceletSizes, images: img('b1'),
    name: { ar: 'سوار الخلود الذهبي', en: 'Eternity Gold Bangle' },
    desc: {
      ar: 'سوار ذهبي صلب بنقوش دقيقة، قطعة أساسية في كل مجموعة مجوهرات.',
      en: 'A solid gold bangle with fine engraved details, an essential in every jewellery collection.',
    },
    details: care,
  },
  {
    id: 'b2', category: 'bracelets', price: 21400, popularity: 70, created: '2026-11-12',
    bestSeller: false, isNew: true, sizeKind: 'bracelet', sizes: braceletSizes, images: img('b2'),
    name: { ar: 'سوار تينيس شامبين', en: 'Champagne Tennis Bracelet' },
    desc: {
      ar: 'سوار مرصّع بالألماس بخط متصل من اللمعان، يضيف فخامة هادئة لمعصمك.',
      en: 'A diamond tennis bracelet with an unbroken line of sparkle, quiet luxury for the wrist.',
    },
    details: care,
  },
  {
    id: 'b3', category: 'bracelets', price: 8700, popularity: 63, created: '2026-06-25',
    bestSeller: false, isNew: false, sizeKind: 'bracelet', sizes: braceletSizes, images: img('b3'),
    name: { ar: 'سوار نسمة الوردي', en: 'Nesma Rose Bangle' },
    desc: {
      ar: 'سوار خفيف بذهب وردي ناعم، مثالي للارتداء مع أكثر من قطعة.',
      en: 'A light rose-gold bangle, perfect for stacking with other pieces.',
    },
    details: care,
  },
  // ---------------- Earrings ----------------
  {
    id: 'e1', category: 'earrings', price: 13700, oldPrice: 15200, popularity: 97, created: '2026-09-12',
    bestSeller: true, isNew: false, sizeKind: 'none', sizes: [], images: img('e1'),
    name: { ar: 'أقراط قطرة الألماس', en: 'Diamond Drop Earrings' },
    desc: {
      ar: 'أقراط متدلية على شكل قطرة محاطة بألماس صغير، تضيء الوجه بأناقة.',
      en: 'Teardrop earrings framed with small diamonds that light up the face with elegance.',
    },
    details: care,
  },
  {
    id: 'e2', category: 'earrings', price: 10400, popularity: 72, created: '2026-10-08',
    bestSeller: false, isNew: true, sizeKind: 'none', sizes: [], images: img('e2'),
    name: { ar: 'أقراط ندى البيضاء', en: 'Nada White Earrings' },
    desc: {
      ar: 'أقراط بذهب أبيض وتصميم متدلٍ رفيع، تناسب الأعراس والسهرات.',
      en: 'White-gold drop earrings with a slender silhouette for weddings and evenings.',
    },
    details: care,
  },
  {
    id: 'e3', category: 'earrings', price: 6900, popularity: 68, created: '2026-07-02',
    bestSeller: false, isNew: false, sizeKind: 'none', sizes: [], images: img('e3'),
    name: { ar: 'أقراط وميض الوردية', en: 'Wameed Rose Earrings' },
    desc: {
      ar: 'أقراط خفيفة بلمعة وردية، مريحة للارتداء طوال اليوم.',
      en: 'Light earrings with a rosy glimmer, comfortable all day long.',
    },
    details: care,
  },
  // ---------------- Sets ----------------
  {
    id: 's1', category: 'sets', price: 28900, oldPrice: 32500, popularity: 90, created: '2026-10-15',
    bestSeller: true, isNew: true, sizeKind: 'none', sizes: [], images: img('s1'),
    name: { ar: 'طقم العروس الملكي', en: 'Royal Bridal Set' },
    desc: {
      ar: 'طقم من قلادة وأقراط متناسقة بتفاصيل الألماس، مصمم ليكتمل به يوم العمر.',
      en: 'A matching necklace and earrings set in diamonds, designed to complete the day of your life.',
    },
    details: care,
  },
  {
    id: 's2', category: 'sets', price: 24500, popularity: 76, created: '2026-09-22',
    bestSeller: false, isNew: false, sizeKind: 'none', sizes: [], images: img('s2'),
    name: { ar: 'طقم لؤلؤة الكلاسيكي', en: 'Loulouh Classic Set' },
    desc: {
      ar: 'طقم يجمع خاتم السوليتير مع سوار ذهبي أنيق، هدية كاملة لمن تحبين.',
      en: 'A solitaire ring paired with an elegant gold bangle, a complete gift for someone you love.',
    },
    details: care,
  },
  {
    id: 's3', category: 'sets', price: 22800, popularity: 69, created: '2026-11-18',
    bestSeller: false, isNew: true, sizeKind: 'none', sizes: [], images: img('s3'),
    name: { ar: 'طقم سيدرا الوردي', en: 'Sidra Rose Set' },
    desc: {
      ar: 'سوار وقلادة بذهب وردي متناسقين، لإطلالة ناعمة ومتكاملة.',
      en: 'A rose-gold bangle and necklace that pair beautifully for a soft, complete look.',
    },
    details: care,
  },
]

export const getProduct = (id) => PRODUCTS.find((p) => p.id === id)
export const getCategory = (slug) => CATEGORIES.find((c) => c.slug === slug)

export const GOVERNORATES = [
  { id: 'cairo', fee: 60, ar: 'القاهرة', en: 'Cairo' },
  { id: 'giza', fee: 60, ar: 'الجيزة', en: 'Giza' },
  { id: 'alex', fee: 75, ar: 'الإسكندرية', en: 'Alexandria' },
  { id: 'qalyubia', fee: 70, ar: 'القليوبية', en: 'Qalyubia' },
  { id: 'sharqia', fee: 80, ar: 'الشرقية', en: 'Sharqia' },
  { id: 'dakahlia', fee: 80, ar: 'الدقهلية', en: 'Dakahlia' },
  { id: 'gharbia', fee: 80, ar: 'الغربية', en: 'Gharbia' },
  { id: 'monufia', fee: 80, ar: 'المنوفية', en: 'Monufia' },
  { id: 'beheira', fee: 85, ar: 'البحيرة', en: 'Beheira' },
  { id: 'kafr', fee: 85, ar: 'كفر الشيخ', en: 'Kafr El Sheikh' },
  { id: 'damietta', fee: 85, ar: 'دمياط', en: 'Damietta' },
  { id: 'portsaid', fee: 85, ar: 'بورسعيد', en: 'Port Said' },
  { id: 'ismailia', fee: 85, ar: 'الإسماعيلية', en: 'Ismailia' },
  { id: 'suez', fee: 85, ar: 'السويس', en: 'Suez' },
  { id: 'fayoum', fee: 90, ar: 'الفيوم', en: 'Fayoum' },
  { id: 'beni', fee: 90, ar: 'بني سويف', en: 'Beni Suef' },
  { id: 'minya', fee: 95, ar: 'المنيا', en: 'Minya' },
  { id: 'assiut', fee: 100, ar: 'أسيوط', en: 'Assiut' },
  { id: 'sohag', fee: 100, ar: 'سوهاج', en: 'Sohag' },
  { id: 'qena', fee: 105, ar: 'قنا', en: 'Qena' },
  { id: 'luxor', fee: 110, ar: 'الأقصر', en: 'Luxor' },
  { id: 'aswan', fee: 115, ar: 'أسوان', en: 'Aswan' },
  { id: 'redsea', fee: 120, ar: 'البحر الأحمر', en: 'Red Sea' },
  { id: 'matrouh', fee: 120, ar: 'مطروح', en: 'Matrouh' },
  { id: 'northsinai', fee: 130, ar: 'شمال سيناء', en: 'North Sinai' },
  { id: 'southsinai', fee: 130, ar: 'جنوب سيناء', en: 'South Sinai' },
  { id: 'newvalley', fee: 130, ar: 'الوادي الجديد', en: 'New Valley' },
]

export const FREE_SHIPPING_FROM = 15000
