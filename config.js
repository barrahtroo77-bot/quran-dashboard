/* =========================================================
   إعدادات اللوحة — هذا الملف الوحيد الذي تحتاج تعديله
   ========================================================= */
window.APP_CONFIG = {
  // اسم الجهة (يظهر أعلى اللوحة)
  schoolName: "حلقات تحفيظ القرآن الكريم",

  // عنوان اللوحة والوصف المختصر تحته
  title: "لوحة متابعة القراءة",
  subtitle: "متابعة مواضع قراءة الطلاب واعتمادها من المعلّم لحظيًا",

  // التقويم في عرض التواريخ: "hijri" أو "gregorian"
  calendar: "hijri",

  // يُضاف هذا النطاق إلى اسم المستخدم داخليًا لتسجيل الدخول (لا يحتاج بريدًا حقيقيًا)
  // لا تغيّره بعد إنشاء الحسابات.
  usernameDomain: "halaqa.local",

  // ---- إعدادات Firebase ----
  // انسخها من: Firebase Console ← Project settings ← Your apps ← SDK setup and configuration (Config)
  // اتركها فارغة لتشغيل اللوحة في "الوضع التجريبي" المحلي.
  firebase: {
    apiKey: "AIzaSyD6t0alSCR7l8WQlgPf33zMr2-PfT6JynE",
    authDomain: "quran-halaqa-7787.firebaseapp.com",
    projectId: "quran-halaqa-7787",
    storageBucket: "quran-halaqa-7787.firebasestorage.app",
    messagingSenderId: "176524791515",
    appId: "1:176524791515:web:25e232bced4a012ddd46fe"
  }
};
