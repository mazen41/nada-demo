"use client";
import { useEffect, useMemo, useState } from "react";
import { IMG } from "./images";

const IG = "https://www.instagram.com/nadahassancouture/";
const PRODUCTS = [
  { id: 1, img: IMG.p06, cat: "bridal", price: 38000, tag: { ar: "توقيع الدار", en: "House signature" },
    name: { ar: "«كما تخيّلتها» — زفاف محتشم", en: "“The Way She Imagined It”" },
    sub: { ar: "دانتيل عاجي، أكمام طويلة وذيل كاتدرائي", en: "Ivory lace, long sleeves, cathedral train" },
    desc: { ar: "فستان زفاف محتشم من الدانتيل العاجي بأكمام طويلة وذيل ينساب على الدرج — لحظات تبقى معنا للأبد، والفستان يجب أن يكون لا يُنسى مثلها.", en: "A modest ivory-lace bridal gown with long sleeves and a train that pours down the stairs — some moments stay with us forever; the dress should be just as memorable." } },
  { id: 2, img: IMG.p07, cat: "bridal", price: 42000, tag: { ar: "تفاصيل يدوية", en: "Hand-finished" },
    name: { ar: "«فن أن تكوني عروساً»", en: "“The Art of Being a Bride”" },
    sub: { ar: "صدر مزيّن باللؤلؤ وباقة بيضاء", en: "Pearl-draped bodice, white bouquet" },
    desc: { ar: "قوام رشيق وتفاصيل مدروسة تجمع كل ما يجب أن يكون عليه إطلالة العروس — من درابيه اللؤلؤ على الصدر إلى نهاية الذيل.", en: "A graceful silhouette and thoughtful details that bring together everything a bridal look should be — from the pearl drape to the end of the train." } },
  { id: 3, img: IMG.p08, cat: "bridal", price: 36000,
    name: { ar: "«يومها… فستانها المثالي»", en: "“Her Day, Her Perfect Dress”" },
    sub: { ar: "دانتيل مطرّز وحجاب متناسق", en: "Embroidered lace, matching veil" },
    desc: { ar: "كل تفصيلة لها سحرها، وتجتمع لتصنع فستان زفاف يستحق أن يُتذكّر. احجزي موعدك لتصميم فستان أحلامك.", en: "Every detail has its own charm, coming together to create a wedding dress worth remembering. Book your appointment to design your dream dress." } },
  { id: 4, img: IMG.p10, cat: "bridal", price: 34500,
    name: { ar: "«لحظتها… أسلوبها»", en: "“Her Moment, Her Style”" },
    sub: { ar: "قصة حورية من الدانتيل المطرّز", en: "Fitted embroidered-lace mermaid" },
    desc: { ar: "تصميم يفيض أنوثة بلا تكلّف، يجمع تفاصيل جميلة وإطلالة تشبهها وحدها.", en: "A design that feels effortlessly feminine, bringing together beautiful details and a look that feels uniquely hers." } },
  { id: 5, img: IMG.p12, cat: "bridal", price: 27500, tag: { ar: "تطريز آرت ديكو", en: "Art-deco beadwork" },
    name: { ar: "«إطلالة لا تُنسى»", en: "“A Look to Remember”" },
    sub: { ar: "خرز هندسي وياقة مربعة", en: "Geometric beadwork, square neckline" },
    desc: { ar: "قوام رشيق وتفاصيل رقيقة ولمسة من السحر الخالد — تصميم يتحدث عن نفسه.", en: "A graceful silhouette, delicate details and a touch of timeless charm — a design that speaks for itself." } },
  { id: 6, img: IMG.p09, cat: "bridal", price: 33000,
    name: { ar: "«يوم يستحق أن يُتذكّر»", en: "“Make It a Day to Remember”" },
    sub: { ar: "دانتيل مطرّز بالخرز والترتر", en: "Bead-and-sequin embroidered lace" },
    desc: { ar: "كل مناسبة خاصة تستحق إطلالة خاصة مثلها — تفاصيل الدانتيل المطرّز عن قرب.", en: "Every special occasion deserves a look that feels just as special — embroidered lace, seen up close." } },
  { id: 7, img: IMG.p11, cat: "bridal", price: 31000,
    name: { ar: "«جمال من نوع خاص»", en: "“A Special Kind of Beautiful”" },
    sub: { ar: "أكمام دانتيل شفافة مطرّزة", en: "Sheer embroidered lace sleeves" },
    desc: { ar: "بعض الإطلالات لها سحرها الخاص — فستان مصمّم بعناية للحظة تستحق أن تُحفظ في الذاكرة.", en: "Some looks have a charm of their own — a thoughtfully designed dress for a moment worth remembering." } },
  { id: 8, img: IMG.p01, cat: "occasion", price: 12500, tag: { ar: "الأكثر طلباً", en: "Most requested" },
    name: { ar: "«تصميم بلا حدود» — سهرة وردي", en: "“A Design Without Boundaries”" },
    sub: { ar: "كورسيه مطرّز وتنورة درابيه بلون وردي", en: "Beaded corset, blush draped skirt" },
    desc: { ar: "كلاسيكي، عصري، درامي أو بسيط — رؤيتك هي التي تحدّد الاتجاه. كورسيه عاجي مطرّز بالخرز فوق تنورة وردية منسدلة.", en: "Classic, contemporary, dramatic or minimal — your vision determines the direction. A beaded ivory corset over a flowing blush skirt." } },
  { id: 9, img: IMG.p02, cat: "occasion", price: 12500,
    name: { ar: "«جمال التفصيل»", en: "“The Beauty of Custom”" },
    sub: { ar: "يُفصَّل على مقاسك في الأتيليه", en: "Made to your measure at the atelier" },
    desc: { ar: "حرية الاختيار، ومتعة الصنع، وإحساس ارتداء شيء صُنع لك وحدك.", en: "The freedom to choose, the pleasure of creating, the feeling of wearing something uniquely yours." } },
  { id: 10, img: IMG.p05, cat: "occasion", price: 9800,
    name: { ar: "«لمسة من الوردي»", en: "“A Touch of Pink”" },
    sub: { ar: "شيفون وردي منسدل، أكتاف مكشوفة", en: "Draped pink chiffon, off-shoulder" },
    desc: { ar: "درجة لون جميلة وتفاصيل راقية وتصميم يقدّم الأناقة الأنثوية من منظور جديد.", en: "A beautiful shade, refined details, and a design that brings a fresh perspective to feminine elegance." } },
  { id: 11, img: IMG.p04, cat: "occasion", price: 9800,
    name: { ar: "«عن قرب» — شيفون الحديقة", en: "“A Closer Look” — Garden Chiffon" },
    sub: { ar: "قصّة متقنة وتفاصيل رقيقة", en: "Beautifully tailored, delicate details" },
    desc: { ar: "مفصّل بإتقان وتفاصيل رقيقة تمنح هذا التصميم شخصيته المميزة.", en: "Beautifully tailored with delicate details that give this design its own distinctive character." } },
  { id: 12, img: IMG.p13, cat: "redcarpet", price: 22000, tag: { ar: "مهرجان الجونة", en: "El Gouna Festival" },
    name: { ar: "«أيقوني» — فستان السجادة الحمراء", en: "“Iconic Silhouette” — Red Carpet" },
    sub: { ar: "صُنع لدعاء حكم في مهرجان الجونة", en: "Created for Doaa Hakam at El Gouna" },
    desc: { ar: "لحظة على السجادة الحمراء صُنعت بشغف — تشرّفنا بصنع فستان خاص لدعاء حكم في مهرجان الجونة السينمائي.", en: "A red-carpet moment, crafted with passion — we were honoured to create a special gown for Doaa Hakam at El Gouna Film Festival." } },
];
const CATS = [
  { id: "all", ar: "كل الإطلالات", en: "All looks" },
  { id: "bridal", ar: "زفاف", en: "Bridal" },
  { id: "occasion", ar: "سهرة ومناسبات", en: "Occasion" },
  { id: "redcarpet", ar: "سجادة حمراء", en: "Red carpet" },
];
const GOVS = [
  ["القاهرة", "Cairo", 150], ["الجيزة", "Giza", 150], ["الإسكندرية", "Alexandria", 200],
  ["الدقهلية", "Dakahlia", 200], ["الشرقية", "Sharqia", 200], ["القليوبية", "Qalyubia", 170],
  ["الغربية", "Gharbia", 200], ["المنوفية", "Monufia", 190], ["البحيرة", "Beheira", 210],
  ["كفر الشيخ", "Kafr El Sheikh", 210], ["دمياط", "Damietta", 220], ["بورسعيد", "Port Said", 220],
  ["الإسماعيلية", "Ismailia", 210], ["السويس", "Suez", 210], ["الفيوم", "Faiyum", 200],
  ["بني سويف", "Beni Suef", 210], ["المنيا", "Minya", 240], ["أسيوط", "Assiut", 260],
  ["سوهاج", "Sohag", 280], ["قنا", "Qena", 300], ["الأقصر", "Luxor", 320],
  ["أسوان", "Aswan", 340], ["البحر الأحمر", "Red Sea", 340], ["الوادي الجديد", "New Valley", 360],
  ["مطروح", "Matrouh", 340], ["شمال سيناء", "North Sinai", 350], ["جنوب سيناء", "South Sinai", 360],
];
const SLOTS = ["12:00", "13:30", "15:00", "16:30", "18:00", "19:30"];
const T = {
  ar: { dir: "rtl", egp: "ج.م", demo: "نسخة تجريبية للعرض — الأسعار تقديرية والسعر النهائي يُؤكَّد في جلسة القياس",
    collection: "المجموعة", branches: "الفروع", story: "الدار", book: "احجزي موعد قياس", search: "ابحثي عن إطلالة…",
    heroEyebrow: "الشيخ زايد · زهراء المعادي — بالموعد فقط",
    heroTitle: "فستان يُصنع\nليُتذكَّر", heroLead: "فساتين زفاف وسهرة من دار ندى حسن — دانتيل عاجي، درابيه منسدل وتفاصيل تُنهى يدوياً. تصفّحي المجموعة، احجزي موعد قياسك في الفرع الأقرب، أو احجزي إطلالتك بعربون.",
    heroCta: "احجزي موعد قياس", heroCta2: "تصفّحي المجموعة",
    trust: ["بالموعد فقط", "تفصيل على المقاس", "فرعان: زايد والمعادي"],
    shopTitle: "المجموعة", shopSub: "كل صورة من حساب الدار على إنستجرام — إطلالات حقيقية لعميلاتنا",
    est: "سعر تقديري (ديمو)", reserve: "احجزي بعربون", fitting: "قياس في الفرع", added: "أُضيفت إلى حقيبتك",
    noRes: "لا توجد إطلالات مطابقة… جرّبي كلمة أخرى",
    aptTitle: "موعد قياس", aptSub: "اختاري الفرع واليوم والوقت — جلسة خاصة بك وحدك مع فريق الدار",
    branch: "الفرع", zayed: "الشيخ زايد", maadi: "زهراء المعادي",
    zayedSub: "جلسات قياس وتفصيل — بالموعد", maadiSub: "جلسات قياس وتفصيل — بالموعد",
    date: "اليوم", time: "الوقت", occasion: "المناسبة", look: "الإطلالة (اختياري)", anyLook: "لم أقرّر بعد — أريد المشورة",
    occOpts: ["زفاف", "خطوبة", "سهرة / مناسبة", "سجادة حمراء", "أخرى"],
    name: "الاسم بالكامل", phone: "رقم الموبايل (واتساب)", email: "البريد الإلكتروني", notes: "ملاحظات (اختياري)",
    aptNotesPh: "تاريخ المناسبة، المقاس التقريبي، أي تفاصيل تهمّك…",
    confirmApt: "تأكيد الموعد", confirming: "جارٍ تأكيد موعدك…",
    aptDone: "موعدك مؤكّد", aptDoneSub: "ننتظرك في الفرع — سيصلك تأكيد على موبايلك قبل الموعد",
    aptNo: "رقم الموعد", atBranch: "الفرع", onDate: "الموعد",
    perks: [["قياس خاص", "جلسة قياس خاصة بالموعد فقط في زايد أو زهراء المعادي، بلا انتظار وبلا زحام."],
      ["تفصيل على مقاسك", "كل فستان يُضبط على قوامك في أتيليه الدار حتى يليق بك وحدك."],
      ["عربون فقط أونلاين", "احجزي إطلالتك بـ٣٠٪ عربون، والسعر النهائي والباقي يُؤكَّدان في جلسة القياس."],
      ["من المصنع إلى الفرع", "تصنيعنا في مصنعنا الخاص — جودة نتحكّم فيها من أول غرزة."]],
    stats: [["61.9K", "متابِعة على إنستجرام"], ["1,212", "إطلالة منشورة"], ["2", "فرعان في القاهرة الكبرى"]],
    storyTitle: "دار ندى حسن", storyText: "من فساتين الزفاف المحتشمة بأكمام الدانتيل الطويلة إلى فستان السجادة الحمراء في مهرجان الجونة، تصنع دار ندى حسن إطلالات تحتفي بكل امرأة مصرية — قصّات تليق بكل قوام وتصاميم ترفع الأناقة المحتشمة إلى مستوى آخر. اليوم، بدلاً من انتظار ردّ الرسائل، يمكنك تصفّح المجموعة وحجز موعدك أو إطلالتك مباشرة.",
    cart: "حقيبة الحجز", empty: "حقيبتك فارغة بعد", emptySub: "اختاري إطلالة من المجموعة وستظهر هنا",
    subtotal: "المجموع التقديري", shipping: "التوصيل", total: "الإجمالي التقديري",
    deposit: "العربون المستحق الآن (٣٠٪)", balance: "الباقي عند القياس / الاستلام",
    checkout: "إتمام الحجز", cont: "متابعة التصفّح", remove: "حذف", qty: "الكمية",
    coTitle: "إتمام الحجز", coSub: "ادفعي العربون فقط الآن — السعر النهائي يُؤكَّد في جلسة القياس",
    contactT: "بيانات التواصل", addressT: "عنوان التوصيل (بعد التفصيل)",
    gov: "المحافظة", govPh: "اختاري المحافظة", city: "المدينة / المركز", area: "المنطقة / الحي",
    street: "الشارع", building: "رقم العمارة والشقة والدور", landmark: "علامة مميزة (اختياري)",
    coNotes: "ملاحظات (اختياري) — تاريخ المناسبة أو المقاس",
    payT: "طريقة دفع العربون", cod: "الدفع عند الاستلام", codSub: "العربون نقداً عند أول زيارة للفرع",
    instapay: "إنستاباي", instapaySub: "حوّلي العربون واكتبي اسم المُرسل",
    fawry: "فوري", fawrySub: "سيصلك كود دفع فوري على موبايلك",
    card: "بطاقة بنكية", cardSub: "دفع تجريبي — لن يُخصم شيء",
    sender: "اسم المُرسل على إنستاباي", fawryPhone: "رقم الموبايل لكود فوري",
    cardNum: "رقم البطاقة", cardName: "الاسم على البطاقة", cardExp: "تاريخ الانتهاء (MM/YY)", cardCvv: "CVV",
    summary: "ملخص الحجز", place: "تأكيد الحجز ودفع العربون", placing: "جارٍ تأكيد حجزك…",
    back: "عودة إلى الدار", free: "مجاني",
    errName: "اكتبي الاسم بالكامل", errPhone: "اكتبي رقم موبايل مصري صحيح (١١ رقماً يبدأ بـ01)",
    errEmail: "اكتبي بريداً إلكترونياً صحيحاً", errGov: "اختاري المحافظة", errCity: "اكتبي المدينة / المركز",
    errArea: "اكتبي المنطقة / الحي", errStreet: "اكتبي الشارع", errBuilding: "اكتبي رقم العمارة والشقة",
    errSender: "اكتبي اسم المُرسل على إنستاباي", errFawry: "اكتبي رقم موبايل صحيح لكود فوري",
    errCard: "اكتبي رقم بطاقة صحيح من ١٦ رقماً", errCardName: "اكتبي الاسم على البطاقة",
    errExp: "اكتبي تاريخ انتهاء صحيح في المستقبل", errCvv: "اكتبي CVV من ٣ أرقام",
    errCart: "حقيبتك فارغة — اختاري إطلالة أولاً", errBranch: "اختاري الفرع",
    errDate: "اختاري يوماً من الغد فصاعداً", errTime: "اختاري وقت الجلسة", errOcc: "اختاري المناسبة",
    doneTitle: "حجزك مؤكّد", doneSub: "سنتصل بك لتحديد جلسة القياس وضبط الفستان على مقاسك",
    orderNo: "رقم الحجز", eta: "التسليم المتوقع بعد القياس", payWith: "دفع العربون", deliverTo: "التوصيل إلى",
    again: "عودة إلى المجموعة", ig: "تابعينا على إنستجرام @nadahassancouture",
    footerNote: "نسخة تجريبية (Demo) لعرض فكرة الموقع على دار ندى حسن — الأسعار ورسوم التوصيل تقديرية للعرض فقط، والصور من إنستجرام الدار. الحجز الحقيقي حالياً عبر رسائل إنستجرام.",
    rights: "Nada Hassan Couture — الشيخ زايد · زهراء المعادي (بالموعد)",
    home: "الرئيسية", close: "إغلاق",
  },
  en: { dir: "ltr", egp: "EGP", demo: "Demo concept — prices are estimates; final price confirmed at your fitting",
    collection: "Collection", branches: "Branches", story: "The House", book: "Book a fitting", search: "Search looks…",
    heroEyebrow: "Sheikh Zayed · Zahraa El Maadi — by appointment",
    heroTitle: "A dress made\nto be remembered", heroLead: "Bridal and occasion couture by Nada Hassan — ivory lace, flowing drape and hand-finished detail. Browse the collection, book a fitting at the branch nearest you, or reserve your look with a deposit.",
    heroCta: "Book a fitting", heroCta2: "Browse the collection",
    trust: ["By appointment only", "Made to your measure", "Two branches: Zayed & Maadi"],
    shopTitle: "The Collection", shopSub: "Every photo is from the house Instagram — real looks, real clients",
    est: "Estimated price (demo)", reserve: "Reserve with deposit", fitting: "Fitting at branch", added: "Added to your bag",
    noRes: "No matching looks… try another word",
    aptTitle: "Fitting appointment", aptSub: "Choose your branch, day and time — a private session with the house team",
    branch: "Branch", zayed: "Sheikh Zayed", maadi: "Zahraa El Maadi",
    zayedSub: "Fittings & made-to-measure — by appointment", maadiSub: "Fittings & made-to-measure — by appointment",
    date: "Day", time: "Time", occasion: "Occasion", look: "Look (optional)", anyLook: "Not decided yet — I would like advice",
    occOpts: ["Wedding", "Engagement", "Evening / occasion", "Red carpet", "Other"],
    name: "Full name", phone: "Mobile number (WhatsApp)", email: "Email address", notes: "Notes (optional)",
    aptNotesPh: "Event date, approximate size, anything we should know…",
    confirmApt: "Confirm appointment", confirming: "Confirming your appointment…",
    aptDone: "Your appointment is confirmed", aptDoneSub: "We look forward to seeing you — a reminder will reach your mobile before the session",
    aptNo: "Appointment number", atBranch: "Branch", onDate: "When",
    perks: [["Private fittings", "Appointment-only fitting sessions in Zayed or Zahraa El Maadi — no waiting, no crowds."],
      ["Made to your measure", "Every gown is fitted to your silhouette in the house atelier, for you alone."],
      ["Deposit only online", "Reserve your look with a 30% deposit; final price and balance are confirmed at the fitting."],
      ["From our factory", "Made in our own factory — quality we control from the first stitch."]],
    stats: [["61.9K", "Instagram followers"], ["1,212", "looks published"], ["2", "Greater Cairo branches"]],
    storyTitle: "The House of Nada Hassan", storyText: "From modest bridal gowns with long lace sleeves to the red carpet at El Gouna Film Festival, Nada Hassan Couture celebrates every Egyptian woman — silhouettes that flatter every shape and designs that take modest fashion to the next level. Now, instead of waiting for a DM reply, you can browse the collection and book your fitting or reserve your look directly.",
    cart: "Reservation bag", empty: "Your bag is still empty", emptySub: "Choose a look from the collection and it will appear here",
    subtotal: "Estimated subtotal", shipping: "Delivery", total: "Estimated total",
    deposit: "Deposit due now (30%)", balance: "Balance at fitting / collection",
    checkout: "Complete reservation", cont: "Continue browsing", remove: "Remove", qty: "Qty",
    coTitle: "Complete your reservation", coSub: "Pay the deposit only now — the final price is confirmed at your fitting",
    contactT: "Contact details", addressT: "Delivery address (after fitting)",
    gov: "Governorate", govPh: "Choose governorate", city: "City / district", area: "Area / neighbourhood",
    street: "Street", building: "Building, apartment & floor", landmark: "Landmark (optional)",
    coNotes: "Notes (optional) — event date or size",
    payT: "Deposit payment method", cod: "Cash", codSub: "Deposit in cash at your first branch visit",
    instapay: "InstaPay", instapaySub: "Transfer the deposit and write the sender name",
    fawry: "Fawry", fawrySub: "A Fawry payment code will be sent to your mobile",
    card: "Bank card", cardSub: "Demo payment — nothing will be charged",
    sender: "Sender name on InstaPay", fawryPhone: "Mobile number for the Fawry code",
    cardNum: "Card number", cardName: "Name on card", cardExp: "Expiry (MM/YY)", cardCvv: "CVV",
    summary: "Reservation summary", place: "Confirm & pay deposit", placing: "Confirming your reservation…",
    back: "Back to the house", free: "Free",
    errName: "Enter your full name", errPhone: "Enter a valid Egyptian mobile (11 digits starting 01)",
    errEmail: "Enter a valid email address", errGov: "Choose your governorate", errCity: "Enter city / district",
    errArea: "Enter area / neighbourhood", errStreet: "Enter your street", errBuilding: "Enter building & apartment",
    errSender: "Enter the InstaPay sender name", errFawry: "Enter a valid mobile for the Fawry code",
    errCard: "Enter a valid 16-digit card number", errCardName: "Enter the name on the card",
    errExp: "Enter a valid future expiry date", errCvv: "Enter the 3-digit CVV",
    errCart: "Your bag is empty — choose a look first", errBranch: "Choose a branch",
    errDate: "Choose a day from tomorrow onwards", errTime: "Choose a session time", errOcc: "Choose the occasion",
    doneTitle: "Your reservation is confirmed", doneSub: "We will call you to arrange your fitting and tailor the gown to your measure",
    orderNo: "Reservation number", eta: "Expected delivery after fitting", payWith: "Deposit payment", deliverTo: "Deliver to",
    again: "Back to the collection", ig: "Follow us on Instagram @nadahassancouture",
    footerNote: "Demo concept store for Nada Hassan Couture — prices and delivery fees are estimates for presentation only; photos are from the house Instagram. Real bookings are currently via Instagram DM.",
    rights: "Nada Hassan Couture — Sheikh Zayed · Zahraa El Maadi (by appointment)",
    home: "Home", close: "Close",
  },
};
const fmt = (n) => n.toLocaleString("en-US");
const validPhone = (s) => /^01[0125]\d{8}$/.test((s || "").replace(/[\s-]/g, ""));
const validEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((s || "").trim());

export default function Page() {
  const [lang, setLang] = useState("ar");
  const t = T[lang];
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const [cart, setCart] = useState({});
  const [view, setView] = useState("home"); // home | appointment | aptDone | checkout | done
  const [cartOpen, setCartOpen] = useState(false);
  const [quick, setQuick] = useState(null);
  const [toast, setToast] = useState("");
  const [order, setOrder] = useState(null);
  const [apt, setApt] = useState(null);
  const [busy, setBusy] = useState(false);
  const [pay, setPay] = useState("instapay");
  const [f, setF] = useState({ name: "", phone: "", email: "", gov: "", city: "", area: "", street: "", building: "", landmark: "", notes: "", sender: "", fawryPhone: "", cardNum: "", cardName: "", cardExp: "", cardCvv: "" });
  const [a, setA] = useState({ branch: "", date: "", time: "", occasion: "", look: "", name: "", phone: "", email: "", notes: "" });
  const [errs, setErrs] = useState({});
  const [aerrs, setAerrs] = useState({});

  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = t.dir; }, [lang, t.dir]);
  useEffect(() => { window.scrollTo(0, 0); }, [view]);

  const items = useMemo(() => Object.entries(cart).map(([id, qty]) => ({ p: PRODUCTS.find((x) => x.id === +id), qty })).filter((x) => x.p), [cart]);
  const count = items.reduce((s, x) => s + x.qty, 0);
  const subtotal = items.reduce((s, x) => s + x.p.price * x.qty, 0);
  const govRow = GOVS.find((g) => g[0] === f.gov);
  const shipping = !govRow ? 0 : govRow[2];
  const total = subtotal + shipping;
  const deposit = Math.round(total * 0.3);
  const balance = total - deposit;
  const tomorrow = new Date(Date.now() + 864e5).toISOString().slice(0, 10);

  const filtered = PRODUCTS.filter((p) => (cat === "all" || p.cat === cat) &&
    (!q.trim() || (p.name.ar + p.name.en + p.sub.ar + p.sub.en).toLowerCase().includes(q.trim().toLowerCase())));

  const add = (p) => { setCart((c) => ({ ...c, [p.id]: (c[p.id] || 0) + 1 })); setToast(t.added); setTimeout(() => setToast(""), 1800); };
  const setQty = (id, qty) => setCart((c) => { const n = { ...c }; if (qty <= 0) delete n[id]; else n[id] = qty; return n; });
  const upd = (k) => (e) => { setF((s) => ({ ...s, [k]: e.target.value })); setErrs((s) => ({ ...s, [k]: "" })); };
  const updA = (k) => (e) => { setA((s) => ({ ...s, [k]: e.target.value })); setAerrs((s) => ({ ...s, [k]: "" })); };
  const bookLook = (p) => { setA((s) => ({ ...s, look: String(p.id) })); setQuick(null); setView("appointment"); };
  const scrollErr = () => { const el = document.querySelector("[data-err='1']"); if (el) el.scrollIntoView({ behavior: "smooth", block: "center" }); };

  const confirmApt = () => {
    const e = {};
    if (!a.branch) e.branch = t.errBranch;
    if (!a.date || a.date < tomorrow) e.date = t.errDate;
    if (!a.time) e.time = t.errTime;
    if (!a.occasion) e.occasion = t.errOcc;
    if (a.name.trim().length < 3) e.name = t.errName;
    if (!validPhone(a.phone)) e.phone = t.errPhone;
    if (!validEmail(a.email)) e.email = t.errEmail;
    setAerrs(e);
    if (Object.keys(e).length) { setTimeout(scrollErr, 50); return; }
    setBusy(true);
    setTimeout(() => {
      const d = new Date(a.date + "T12:00:00");
      setApt({ no: "NH-APT-" + Math.floor(100000 + Math.random() * 900000),
        branch: a.branch === "zayed" ? t.zayed : t.maadi,
        when: d.toLocaleDateString(lang === "ar" ? "ar-EG" : "en-GB", { weekday: "long", day: "numeric", month: "long" }) + " · " + a.time,
        occasion: a.occasion, name: a.name,
        look: a.look ? PRODUCTS.find((p) => p.id === +a.look)?.name[lang] : t.anyLook });
      setBusy(false); setView("aptDone");
    }, 900);
  };

  const place = () => {
    const e = {};
    if (!items.length) e.cart = t.errCart;
    if (f.name.trim().length < 3) e.name = t.errName;
    if (!validPhone(f.phone)) e.phone = t.errPhone;
    if (!validEmail(f.email)) e.email = t.errEmail;
    if (!f.gov) e.gov = t.errGov;
    if (!f.city.trim()) e.city = t.errCity;
    if (!f.area.trim()) e.area = t.errArea;
    if (!f.street.trim()) e.street = t.errStreet;
    if (!f.building.trim()) e.building = t.errBuilding;
    if (pay === "instapay" && f.sender.trim().length < 3) e.sender = t.errSender;
    if (pay === "fawry" && !validPhone(f.fawryPhone)) e.fawryPhone = t.errFawry;
    if (pay === "card") {
      if (!/^\d{16}$/.test(f.cardNum.replace(/[\s-]/g, ""))) e.cardNum = t.errCard;
      if (f.cardName.trim().length < 3) e.cardName = t.errCardName;
      const m = f.cardExp.match(/^(\d{2})\/(\d{2})$/); const now = new Date();
      if (!m || +m[1] < 1 || +m[1] > 12 || (2000 + +m[2]) * 12 + +m[1] < now.getFullYear() * 12 + now.getMonth() + 1) e.cardExp = t.errExp;
      if (!/^\d{3}$/.test(f.cardCvv)) e.cardCvv = t.errCvv;
    }
    setErrs(e);
    if (Object.keys(e).length) { setTimeout(scrollErr, 50); return; }
    setBusy(true);
    setTimeout(() => {
      const eta = new Date(Date.now() + 21 * 864e5);
      setOrder({ no: "NH-" + Math.floor(100000 + Math.random() * 900000),
        eta: eta.toLocaleDateString(lang === "ar" ? "ar-EG" : "en-GB", { weekday: "long", day: "numeric", month: "long" }),
        total, subtotal, shipping, deposit, balance, pay, items: items.map((x) => ({ ...x })),
        name: f.name, gov: lang === "ar" ? f.gov : govRow[1], city: f.city, area: f.area });
      setCart({}); setBusy(false); setView("done");
    }, 900);
  };

  const payLabel = (k) => ({ cod: t.cod, instapay: t.instapay, fawry: t.fawry, card: t.card }[k]);
  const field = (k, label, props = {}) => (
    <label className="fld" key={k}><span>{label}</span>
      <input value={f[k]} onChange={upd(k)} data-err={errs[k] ? "1" : undefined} aria-invalid={!!errs[k]} {...props} />
      {errs[k] && <em className="err">{errs[k]}</em>}</label>
  );
  const afield = (k, label, props = {}) => (
    <label className="fld" key={k}><span>{label}</span>
      <input value={a[k]} onChange={updA(k)} data-err={aerrs[k] ? "1" : undefined} aria-invalid={!!aerrs[k]} {...props} />
      {aerrs[k] && <em className="err">{aerrs[k]}</em>}</label>
  );

  return (
    <div className="wrap">
      <div className="ribbon">{t.demo}</div>
      <header className="head">
        <button className="logo" onClick={() => setView("home")} aria-label="Nada Hassan Couture">
          <span className="logoMark">nada<em>hassan</em></span>
          <span className="logoSub">COUTURE</span>
        </button>
        <nav className="nav">
          <a href="#collection" onClick={() => setView("home")}>{t.collection}</a>
          <a href="#branches" onClick={() => setView("home")}>{t.branches}</a>
          <a href="#story" onClick={() => setView("home")}>{t.story}</a>
        </nav>
        <div className="headBtns">
          <button className="bookBtn" onClick={() => setView("appointment")}>{t.book}</button>
          <button className="langBtn" onClick={() => setLang(lang === "ar" ? "en" : "ar")}>{lang === "ar" ? "EN" : "عربي"}</button>
          <button className="cartBtn" onClick={() => setCartOpen(true)} aria-label={t.cart}>👜{count > 0 && <b>{count}</b>}</button>
        </div>
      </header>

      {view === "home" && (
        <main>
          <section className="hero">
            <div className="heroText">
              <p className="eyebrow">{t.heroEyebrow}</p>
              <h1>{t.heroTitle.split("\n").map((l, i) => <span key={i}>{l}<br /></span>)}</h1>
              <p className="lead">{t.heroLead}</p>
              <div className="heroCtas">
                <button className="btn primary" onClick={() => setView("appointment")}>{t.heroCta}</button>
                <a className="btn ghost" href="#collection">{t.heroCta2}</a>
              </div>
              <ul className="trust">{t.trust.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div className="heroArch">
              <img src={IMG.p06} alt={PRODUCTS[0].name[lang]} />
              <button className="heroTag" onClick={() => bookLook(PRODUCTS[0])}>{PRODUCTS[0].name[lang]} · {t.fitting}</button>
            </div>
          </section>

          <svg className="drape" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0,10 C240,70 480,0 720,35 C960,70 1200,0 1440,30 L1440,70 L0,70 Z" />
          </svg>

          <section id="collection" className="section">
            <h2>{t.shopTitle}</h2>
            <p className="sub">{t.shopSub} · {t.est}</p>
            <div className="tools">
              <div className="cats">
                {CATS.map((c) => <button key={c.id} className={cat === c.id ? "on" : ""} onClick={() => setCat(c.id)}>{c[lang]}</button>)}
              </div>
              <input className="search" placeholder={t.search} value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            {filtered.length === 0 && <p className="noRes">{t.noRes}</p>}
            <div className="grid">
              {filtered.map((p) => (
                <article className="card" key={p.id}>
                  <button className="cardImg" onClick={() => setQuick(p)} aria-label={p.name[lang]}>
                    <img src={p.img} alt={p.name[lang]} loading="lazy" />
                    {p.tag && <span className="tag">{p.tag[lang]}</span>}
                  </button>
                  <div className="cardBody">
                    <h3>{p.name[lang]}</h3>
                    <p>{p.sub[lang]}</p>
                    <div className="priceRow"><strong>{fmt(p.price)} {t.egp}</strong></div>
                    <small className="est">{t.est}</small>
                    <div className="cardCtas">
                      <button className="btn primary small" onClick={() => add(p)}>{t.reserve}</button>
                      <button className="btn ghost small" onClick={() => bookLook(p)}>{t.fitting}</button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="branches" className="branches">
            <h2>{t.branches}</h2>
            <div className="branchGrid">
              {[["zayed", t.zayed, t.zayedSub, IMG.p03], ["maadi", t.maadi, t.maadiSub, IMG.p04]].map(([id, h, s, img]) => (
                <article className="branch" key={id}>
                  <img src={img} alt={h} loading="lazy" />
                  <div><h3>{h}</h3><p>{s}</p>
                    <button className="btn primary small" onClick={() => { setA((x) => ({ ...x, branch: id })); setView("appointment"); }}>{t.book}</button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="perks">
            {t.perks.map(([h, b]) => <div className="perk" key={h}><h3>{h}</h3><p>{b}</p></div>)}
          </section>
          <section className="stats">
            {t.stats.map(([n, l]) => <div key={l}><strong>{n}</strong><span>{l}</span></div>)}
          </section>

          <section id="story" className="story">
            <div className="storyArch"><img src={IMG.p13} alt={PRODUCTS[11].name[lang]} loading="lazy" /></div>
            <div>
              <h2>{t.storyTitle}</h2>
              <p>{t.storyText}</p>
              <div className="heroCtas">
                <button className="btn primary" onClick={() => setView("appointment")}>{t.heroCta}</button>
                <a className="btn ghost" href={IG} target="_blank" rel="noreferrer">{t.ig}</a>
              </div>
            </div>
          </section>
        </main>
      )}

      {view === "appointment" && (
        <main className="checkout">
          <button className="backBtn" onClick={() => setView("home")}>← {t.back}</button>
          <h1>{t.aptTitle}</h1>
          <p className="sub">{t.aptSub}</p>
          <form className="coForm single" onSubmit={(e) => { e.preventDefault(); confirmApt(); }} noValidate>
            <fieldset>
              <legend>{t.branch}</legend>
              <div className="branchPick" data-err={aerrs.branch ? "1" : undefined}>
                {[["zayed", t.zayed, t.zayedSub], ["maadi", t.maadi, t.maadiSub]].map(([id, h, s]) => (
                  <button type="button" key={id} className={"branchOpt" + (a.branch === id ? " on" : "")}
                    onClick={() => { setA((x) => ({ ...x, branch: id })); setAerrs((x) => ({ ...x, branch: "" })); }}>
                    <strong>{h}</strong><small>{s}</small>
                  </button>
                ))}
              </div>
              {aerrs.branch && <em className="err">{aerrs.branch}</em>}
              <div className="two">
                {afield("date", t.date, { type: "date", min: tomorrow })}
                <label className="fld"><span>{t.time}</span>
                  <select value={a.time} onChange={updA("time")} data-err={aerrs.time ? "1" : undefined} aria-invalid={!!aerrs.time}>
                    <option value="">—</option>
                    {SLOTS.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  {aerrs.time && <em className="err">{aerrs.time}</em>}</label>
              </div>
              <div className="two">
                <label className="fld"><span>{t.occasion}</span>
                  <select value={a.occasion} onChange={updA("occasion")} data-err={aerrs.occasion ? "1" : undefined} aria-invalid={!!aerrs.occasion}>
                    <option value="">—</option>
                    {t.occOpts.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                  {aerrs.occasion && <em className="err">{aerrs.occasion}</em>}</label>
                <label className="fld"><span>{t.look}</span>
                  <select value={a.look} onChange={updA("look")}>
                    <option value="">{t.anyLook}</option>
                    {PRODUCTS.map((p) => <option key={p.id} value={p.id}>{p.name[lang]}</option>)}
                  </select></label>
              </div>
            </fieldset>
            <fieldset>
              <legend>{t.contactT}</legend>
              {afield("name", t.name, { autoComplete: "name", placeholder: lang === "ar" ? "مثال: مريم أحمد" : "e.g. Mariam Ahmed" })}
              <div className="two">
                {afield("phone", t.phone, { inputMode: "tel", autoComplete: "tel", placeholder: "01xxxxxxxxx", dir: "ltr" })}
                {afield("email", t.email, { type: "email", autoComplete: "email", placeholder: "name@email.com", dir: "ltr" })}
              </div>
              <label className="fld"><span>{t.notes}</span>
                <textarea value={a.notes} onChange={updA("notes")} rows={2} placeholder={t.aptNotesPh} /></label>
            </fieldset>
            <button className="btn primary placeBtn" type="submit" disabled={busy}>{busy ? t.confirming : t.confirmApt}</button>
          </form>
          <div className="stickyPlace">
            <div><small>{t.aptTitle}</small><strong>{a.branch ? (a.branch === "zayed" ? t.zayed : t.maadi) : "—"}</strong></div>
            <button className="btn primary" onClick={confirmApt} disabled={busy}>{busy ? t.confirming : t.confirmApt}</button>
          </div>
        </main>
      )}

      {view === "aptDone" && apt && (
        <main className="done">
          <div className="doneCard">
            <span className="doneIc">🤍</span>
            <h1>{t.aptDone}</h1>
            <p>{t.aptDoneSub}</p>
            <dl>
              <div><dt>{t.aptNo}</dt><dd dir="ltr">{apt.no}</dd></div>
              <div><dt>{t.atBranch}</dt><dd>{apt.branch}</dd></div>
              <div><dt>{t.onDate}</dt><dd>{apt.when}</dd></div>
              <div><dt>{t.occasion}</dt><dd>{apt.occasion}</dd></div>
              <div><dt>{t.look}</dt><dd>{apt.look}</dd></div>
              <div><dt>{t.name}</dt><dd>{apt.name}</dd></div>
            </dl>
            <button className="btn primary" onClick={() => setView("home")}>{t.again}</button>
            <a className="helpLink" href={IG} target="_blank" rel="noreferrer">{t.ig}</a>
          </div>
        </main>
      )}

      {view === "checkout" && (
        <main className="checkout">
          <button className="backBtn" onClick={() => setView("home")}>← {t.back}</button>
          <h1>{t.coTitle}</h1>
          <p className="sub">{t.coSub}</p>
          {errs.cart && <p className="err big" data-err="1">{errs.cart}</p>}
          <div className="coGrid">
            <form className="coForm" onSubmit={(e) => { e.preventDefault(); place(); }} noValidate>
              <fieldset>
                <legend>{t.contactT}</legend>
                {field("name", t.name, { autoComplete: "name", placeholder: lang === "ar" ? "مثال: مريم أحمد" : "e.g. Mariam Ahmed" })}
                <div className="two">
                  {field("phone", t.phone, { inputMode: "tel", autoComplete: "tel", placeholder: "01xxxxxxxxx", dir: "ltr" })}
                  {field("email", t.email, { type: "email", autoComplete: "email", placeholder: "name@email.com", dir: "ltr" })}
                </div>
              </fieldset>
              <fieldset>
                <legend>{t.addressT}</legend>
                <label className="fld"><span>{t.gov}</span>
                  <select value={f.gov} onChange={upd("gov")} data-err={errs.gov ? "1" : undefined} aria-invalid={!!errs.gov}>
                    <option value="">{t.govPh}</option>
                    {GOVS.map((g) => <option key={g[0]} value={g[0]}>{lang === "ar" ? g[0] : g[1]} — {g[2]} {t.egp}</option>)}
                  </select>
                  {errs.gov && <em className="err">{errs.gov}</em>}</label>
                <div className="two">
                  {field("city", t.city, { placeholder: lang === "ar" ? "مثال: مدينة نصر" : "e.g. Nasr City" })}
                  {field("area", t.area, { placeholder: lang === "ar" ? "مثال: الحي الثامن" : "e.g. District 8" })}
                </div>
                <div className="two">{field("street", t.street)}{field("building", t.building)}</div>
                {field("landmark", t.landmark)}
                <label className="fld"><span>{t.coNotes}</span>
                  <textarea value={f.notes} onChange={upd("notes")} rows={2} /></label>
              </fieldset>
              <fieldset>
                <legend>{t.payT}</legend>
                {[["cod", t.cod, t.codSub], ["instapay", t.instapay, t.instapaySub],
                  ["fawry", t.fawry, t.fawrySub], ["card", t.card, t.cardSub]].map(([k, h, s]) => (
                  <label className={"payOpt" + (pay === k ? " on" : "")} key={k}>
                    <input type="radio" name="pay" checked={pay === k} onChange={() => setPay(k)} />
                    <span><strong>{h}</strong><small>{s}</small></span>
                  </label>
                ))}
                {pay === "instapay" && field("sender", t.sender)}
                {pay === "fawry" && field("fawryPhone", t.fawryPhone, { inputMode: "tel", placeholder: "01xxxxxxxxx", dir: "ltr" })}
                {pay === "card" && (<>
                  {field("cardNum", t.cardNum, { inputMode: "numeric", placeholder: "4242 4242 4242 4242", dir: "ltr", autoComplete: "cc-number" })}
                  {field("cardName", t.cardName, { autoComplete: "cc-name" })}
                  <div className="two">
                    {field("cardExp", t.cardExp, { placeholder: "MM/YY", dir: "ltr", inputMode: "numeric" })}
                    {field("cardCvv", t.cardCvv, { placeholder: "123", dir: "ltr", inputMode: "numeric" })}
                  </div>
                </>)}
              </fieldset>
              <button className="btn primary placeBtn" type="submit" disabled={busy}>
                {busy ? t.placing : `${t.place} · ${fmt(deposit)} ${t.egp}`}
              </button>
              <a className="helpLink" href={IG} target="_blank" rel="noreferrer">{t.ig}</a>
            </form>

            <aside className="summary">
              <h2>{t.summary}</h2>
              {items.length === 0 && <p>{t.empty}</p>}
              {items.map(({ p, qty }) => (
                <div className="sumItem" key={p.id}>
                  <img src={p.img} alt="" />
                  <div><strong>{p.name[lang]}</strong><small>{t.qty}: {qty}</small></div>
                  <span>{fmt(p.price * qty)} {t.egp}</span>
                </div>
              ))}
              <dl>
                <div><dt>{t.subtotal}</dt><dd>{fmt(subtotal)} {t.egp}</dd></div>
                <div><dt>{t.shipping}{govRow ? ` (${lang === "ar" ? govRow[0] : govRow[1]})` : ""}</dt>
                  <dd>{!govRow ? "—" : `${fmt(shipping)} ${t.egp}`}</dd></div>
                <div><dt>{t.total}</dt><dd>{fmt(total)} {t.egp}</dd></div>
                <div className="grand"><dt>{t.deposit}</dt><dd>{fmt(deposit)} {t.egp}</dd></div>
                <div><dt>{t.balance}</dt><dd>{fmt(balance)} {t.egp}</dd></div>
              </dl>
              <p className="freeNote">{t.est}</p>
            </aside>
          </div>
          <div className="stickyPlace">
            <div><small>{t.deposit}</small><strong>{fmt(deposit)} {t.egp}</strong></div>
            <button className="btn primary" onClick={place} disabled={busy}>{busy ? t.placing : t.place}</button>
          </div>
        </main>
      )}

      {view === "done" && order && (
        <main className="done">
          <div className="doneCard">
            <span className="doneIc">🤍</span>
            <h1>{t.doneTitle}</h1>
            <p>{t.doneSub}</p>
            <dl>
              <div><dt>{t.orderNo}</dt><dd dir="ltr">{order.no}</dd></div>
              <div><dt>{t.eta}</dt><dd>{order.eta}</dd></div>
              <div><dt>{t.payWith}</dt><dd>{payLabel(order.pay)}</dd></div>
              <div><dt>{t.deliverTo}</dt><dd>{order.name} — {order.gov}، {order.city}، {order.area}</dd></div>
              <div><dt>{t.subtotal}</dt><dd>{fmt(order.subtotal)} {t.egp}</dd></div>
              <div><dt>{t.shipping}</dt><dd>{fmt(order.shipping)} {t.egp}</dd></div>
              <div><dt>{t.total}</dt><dd>{fmt(order.total)} {t.egp}</dd></div>
              <div className="grand"><dt>{t.deposit}</dt><dd>{fmt(order.deposit)} {t.egp}</dd></div>
              <div><dt>{t.balance}</dt><dd>{fmt(order.balance)} {t.egp}</dd></div>
            </dl>
            <div className="doneItems">
              {order.items.map(({ p, qty }) => (
                <div className="sumItem" key={p.id}><img src={p.img} alt="" />
                  <div><strong>{p.name[lang]}</strong><small>{t.qty}: {qty}</small></div>
                  <span>{fmt(p.price * qty)} {t.egp}</span></div>
              ))}
            </div>
            <button className="btn primary" onClick={() => setView("home")}>{t.again}</button>
            <button className="btn ghost" onClick={() => setView("appointment")}>{t.book}</button>
          </div>
        </main>
      )}

      <footer className="foot">
        <span className="logoMark">nada<em>hassan</em></span>
        <p>{t.footerNote}</p>
        <p>{t.rights} · <a href={IG} target="_blank" rel="noreferrer">@nadahassancouture</a></p>
      </footer>

      {view === "home" && (
        <nav className="bottomNav">
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>⌂<span>{t.home}</span></button>
          <a href="#collection">✦<span>{t.collection}</span></a>
          <button onClick={() => setView("appointment")}>◷<span>{t.book}</span></button>
          <button onClick={() => setCartOpen(true)}>👜<span>{t.cart}{count ? ` (${count})` : ""}</span></button>
        </nav>
      )}

      {cartOpen && (
        <div className="overlay" onClick={() => setCartOpen(false)}>
          <aside className="drawer" onClick={(e) => e.stopPropagation()} aria-label={t.cart}>
            <div className="drawerHead"><h2>{t.cart}</h2>
              <button className="iconBtn" onClick={() => setCartOpen(false)} aria-label={t.close}>✕</button></div>
            {items.length === 0 ? <div className="emptyBox"><p>{t.empty}</p><small>{t.emptySub}</small></div> : (<>
              {items.map(({ p, qty }) => (
                <div className="cartItem" key={p.id}>
                  <img src={p.img} alt="" />
                  <div className="cartInfo">
                    <strong>{p.name[lang]}</strong>
                    <span>{fmt(p.price)} {t.egp}</span>
                    <div className="qtyRow">
                      <button onClick={() => setQty(p.id, qty - 1)} aria-label="-">−</button>
                      <b>{qty}</b>
                      <button onClick={() => setQty(p.id, qty + 1)} aria-label="+">+</button>
                      <button className="removeBtn" onClick={() => setQty(p.id, 0)}>{t.remove}</button>
                    </div>
                  </div>
                  <strong>{fmt(p.price * qty)}</strong>
                </div>
              ))}
              <dl className="cartTotals">
                <div><dt>{t.subtotal}</dt><dd>{fmt(subtotal)} {t.egp}</dd></div>
                <div className="grand"><dt>{t.deposit}</dt><dd>{fmt(Math.round(subtotal * 0.3))} {t.egp}</dd></div>
              </dl>
              <p className="freeNote">{t.est}</p>
              <button className="btn primary wide" onClick={() => { setCartOpen(false); setView("checkout"); }}>{t.checkout}</button>
              <button className="btn ghost wide" onClick={() => setCartOpen(false)}>{t.cont}</button>
            </>)}
          </aside>
        </div>
      )}

      {quick && (
        <div className="overlay" onClick={() => setQuick(null)}>
          <div className="quick" onClick={(e) => e.stopPropagation()}>
            <button className="iconBtn quickClose" onClick={() => setQuick(null)} aria-label={t.close}>✕</button>
            <img src={quick.img} alt={quick.name[lang]} />
            <div className="quickBody">
              <h3>{quick.name[lang]}</h3>
              <p className="quickSub">{quick.sub[lang]}</p>
              <p>{quick.desc[lang]}</p>
              <div className="priceRow"><strong>{fmt(quick.price)} {t.egp}</strong></div>
              <small className="est">{t.est} · {t.deposit}: {fmt(Math.round(quick.price * 0.3))} {t.egp}</small>
              <button className="btn primary wide" onClick={() => { add(quick); setQuick(null); setCartOpen(true); }}>{t.reserve}</button>
              <button className="btn ghost wide" onClick={() => bookLook(quick)}>{t.fitting}</button>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
