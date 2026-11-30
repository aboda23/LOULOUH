# لؤلؤة | LOULOUH — Jewelry E-Commerce Demo

موقع تجريبي (Frontend فقط) لعلامة مجوهرات مصرية خيالية. عربي RTL هو الأساسي، مع زر تبديل للإنجليزية (LTR).

## التشغيل

```bash
npm install
npm run dev        # http://localhost:5173  (ويتفتح كمان على الموبايل بنفس الشبكة عبر عنوان Network)
npm run build      # نسخة جاهزة للرفع في فولدر dist
npm run preview
```

المطلوب Node 18 أو أحدث.

لو عايز تفتح الموقع من موبايلك وقت التطوير: شغّل `npm run dev` وافتح عنوان **Network** اللي بيظهر في التيرمنال من نفس شبكة الواي فاي.

## التقنيات

React 18 + Vite + Tailwind CSS 3 + React Router (HashRouter) + Framer Motion + Lucide React.
لا يوجد backend ولا قاعدة بيانات ولا تسجيل دخول ولا لوحة تحكم. السلة والمفضلة واللغة وآخر طلب محفوظين في `localStorage`.

## الهيكل

```
src/
  App.jsx                 الراوتر + انتقالات الصفحات
  constants.js            روابط واتساب وإنستجرام (تجريبية — غيّرها)
  data/products.js        المنتجات والأقسام والمحافظات ورسوم الشحن
  data/translations.js    كل النصوص عربي / إنجليزي
  context/StoreContext    السلة، المفضلة، اللغة، الطلب التجريبي
  components/             Header, Footer, BottomNav (موبايل), ProductCard, ProductListing ...
  pages/                  Home, Shop, Category, ProductDetails, Cart, Checkout,
                          Wishlist, About, Contact, OrderSuccess, NotFound
public/images/            صور الهيرو والأقسام والمنتجات (مقصوصة من التصميم المرجعي)
```

## تغيير الصور والمنتجات

كل شيء في `src/data/products.js`. استبدل مسارات `images` بصورك أو بروابط خارجية. الصور الحالية مقصوصة من تصميم الهوية المرجعي عشان الموقع يشتغل أوفلاين وبدون أي صورة فاضية.

## شحن وأسعار

- رسوم التوصيل حسب المحافظة (60 – 130 ج.م) ومجاني فوق 15,000 ج.م (`FREE_SHIPPING_FROM`).
- الدفع عند الاستلام فقط (تجريبي) — لا يتم أي دفع حقيقي.

## الموبايل

تصميم mobile-first: قائمة جانبية، شريط تنقل سفلي (الرئيسية / المتجر / المفضلة / السلة)، شريط إضافة للسلة ثابت في صفحة المنتج، فلاتر كـ bottom sheet، سحب (swipe) لمعرض الصور، أزرار بحجم لمس 44px+، وحقول بحجم 16px لمنع تكبير iOS.
