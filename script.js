let lang = localStorage.getItem("lang") || "ar";

const translations = {
  ar: {
    title: "منظّم مهامي",
    home: "منظّم مهامي",
    add: "إضافة",
    nav_home: "الرئيسية",
    nav_tasks: "المهام",
    nav_appointments: "المواعيد",
    nav_about: "عنّا",
    nav_profile: "حسابي",
    welcome: "مرحبًا بك في منظّم مهامك",
    desc: "نظّم مهامك ومواعيدك بسهولة وتابع إنجازاتك يومًا بيوم.",
    tasks: "المهام",
    task_placeholder: "اكتب المهمة",
    appointments: "المواعيد",
    event_name: "اسم الموعد",
    about: "عن التطبيق",

    aboutTitle: "ما هو هذا التطبيق؟",
    aboutDesc:
      "هذا التطبيق يساعدك على تنظيم مهامك اليومية ومواعيدك الشهرية بطريقة بسيطة وواضحة.",

    featuresTitle: "ماذا يقدّم لك؟",
    featuresList: `
      <li>📌 إضافة مهام مع وقت وتاريخ</li>
      <li>🔔 إشعارات للتنبيه بالمهام</li>
      <li>📅 تقويم شهري للمواعيد</li>
      <li>💾 حفظ تلقائي للبيانات</li>
      <li>🌍 دعم اللغة العربية والإنجليزية</li>
    `,

    privacyTitle: "الخصوصية",
    privacyDesc:
      "جميع بياناتك محفوظة على جهازك فقط، ولا يتم إرسال أي معلومات إلى الإنترنت.",

    helpTitle: "نصائح للاستخدام",
    helpList: `
      <li>احرص على تفعيل الإشعارات عند الطلب</li>
      <li>راجع مهامك يوميًا</li>
      <li>حدّث مواعيدك أولًا بأول</li>
    `,

    profile_title: "حسابي",
    name: "الاسم:",
    username: "اسم المستخدم:",
    email: "البريد الإلكتروني:",
    logout: "تسجيل خروج",
login: "تسجيل الدخول",

  },

  en: {
    title: "My Planner",
    home: "My Planner",
    add: "Add",
    nav_home: "Home",
    nav_tasks: "Tasks",
    nav_appointments: "Appointments",
    nav_about: "About",
    nav_profile: "My Profile",
    welcome: "Welcome to your task organizer",
    desc: "Organize your tasks and appointments easily.",
    tasks: "Tasks",
    task_placeholder: "Write task",
    appointments: "Appointments",
    event_name: "Event name",
    about: "About",

    aboutTitle: "What is this app?",
    aboutDesc:
      "This app helps you organize your daily tasks and monthly appointments in a simple and clear way.",

    featuresTitle: "What does it offer?",
    featuresList: `
      <li>📌 Add tasks with date and time</li>
      <li>🔔 Task notifications</li>
      <li>📅 Monthly appointment calendar</li>
      <li>💾 Automatic saving</li>
      <li>🌍 Arabic & English support</li>
    `,

    privacyTitle: "Privacy",
    privacyDesc:
      "All your data is stored locally on your device. No information is sent online.",

    helpTitle: "Usage Tips",
    helpList: `
      <li>Allow notifications when prompted</li>
      <li>Check your tasks daily</li>
      <li>Keep your appointments updated</li>
    `,

    profile_title: "My Profile",
    name: "Name:",
    username: "Username:",
    email: "Email:",
    logout: "Logout",
login: "Login",

  }
};

function applyLang() {
  document.documentElement.lang = lang;
  document.body.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-key]").forEach(el => {
    const key = el.getAttribute("data-key");
    if (translations[lang] && translations[lang][key]) {
      if (el.tagName === "UL") {
        el.innerHTML = translations[lang][key];
      } else {
        el.textContent = translations[lang][key];
      }
    }
  });

  document.querySelectorAll("[data-key-placeholder]").forEach(el => {
    const key = el.getAttribute("data-key-placeholder");
    if (translations[lang] && translations[lang][key]) {
      el.placeholder = translations[lang][key];
    }
  });
}

function toggleLang() {
  lang = lang === "ar" ? "en" : "ar";
  localStorage.setItem("lang", lang);
  applyLang();
}

document.addEventListener("DOMContentLoaded", applyLang);
const quotes = {
  ar: [
    "ابدأ الآن، ليس غدًا ✨",
    "كل إنجاز صغير يقربك من هدفك 💪",
    "استمر… أنت تستطيع 🔥",
 "إنجازك اليوم هو فخرك غدًا 🌟",
  "رتّب أولوياتك… وابدأ بالأهم 🎯",
  "النجاح عادة، مو صدفة 💼",
  "كل يوم صفحة جديدة فاكتبها صح 📖",
  "التقدم أهم من الكمال 🚶‍♀️",
  "لا تنتظر الحافز… اصنعه 💥",
  "أنجز مهمة الآن وارتاح بعدها ☕",
  "حلمك يستاهل تعبك 💫",
  "الاستمرارية تصنع الفرق 🔁",
  "ابدأ ولو بخطوة بسيطة 👣"
  ],
  en: [
    "Start now, not tomorrow ✨",
    "Every small progress counts 💪",
    "Keep going… you can do it 🔥",
"Success is built daily 🏗️",
  "Focus on progress, not perfection 🎯",
  "One task at a time ✔️",
  "Discipline creates freedom 💼",
  "Your future self will thank you 🙌",
  "Small steps lead to big results 🚀",
  "Make today productive 💡",
  "Consistency beats motivation 🔥",
  "Start simple, start now ⏳",
  "You are closer than you think 🌟"
  ]
};

function showQuote() {
  const lang = localStorage.getItem("lang") || "ar";
  const randomIndex = Math.floor(Math.random() * quotes[lang].length);
  document.getElementById("quoteBox").textContent =
    quotes[lang][randomIndex];
}

document.addEventListener("DOMContentLoaded", showQuote);

function updateProgress() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  const completed = tasks.filter(task => task.completed).length;
  const percent = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  document.getElementById("progressText").textContent =
    "نسبة الإنجاز: " + percent + "%";

  // نحفظ نسبة اليوم
  localStorage.setItem("lastProgress", percent);
  localStorage.setItem("lastDate", new Date().toDateString());
}

function checkYesterdayProgress() {
  const today = new Date().toDateString();
  const savedDate = localStorage.getItem("lastDate");
  const savedProgress = localStorage.getItem("lastProgress");

  if (savedDate && savedDate !== today && savedProgress !== null) {
    alert("👏 أحسنت! أنجزت أمس بنسبة " + savedProgress + "% شكراً لالتزامك!");

    // بعد ما نعرض الرسالة نمسحها
    localStorage.removeItem("lastProgress");
  }
}
document.addEventListener("DOMContentLoaded", function() {
  renderTasks();
 updateProgress();   // ⬅️ أضيفي هذا
  checkYesterdayProgress();
});

