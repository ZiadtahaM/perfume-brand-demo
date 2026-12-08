/* =========================================================
   عَبق — دار عطور
   1) إعداد رقم واتساب
   2) بناء روابط الطلب تلقائياً من بيانات كل زر
   3) قائمة الجوال + تأثيرات بسيطة
   ========================================================= */

/* ---------- 1. الإعدادات ---------- */
/* اترك الرقم فارغاً ("") وسيفتح الزر واتساب مع الرسالة جاهزة،
   ويختار العميل المحادثة بنفسه.
   أو اكتب رقم المتجر بالصيغة الدولية بدون علامة + مثل:
   const STORE_WHATSAPP = "966500000000";                              */
const STORE_WHATSAPP = "";

/* ---------- 2. روابط الطلب ---------- */
(function buildOrderLinks() {
  const buttons = document.querySelectorAll("[data-order]");
  const digits = STORE_WHATSAPP.replace(/\D/g, "");

  buttons.forEach(function (btn) {
    const product = btn.dataset.product || "";
    const price = btn.dataset.price || "";
    const size = btn.dataset.size || "";

    let text;
    if (product && product !== "استفسار" && price) {
      text = "السلام عليكم، أرغب بطلب «" + product + "» — " + price + " ر.س";
      if (size) text += " (" + size + ")";
      text += ". هل هو متوفر؟";
    } else {
      text = "السلام عليكم، أرغب بالاستفسار عن عطوركم.";
    }

    if (digits) {
      btn.href = "https://wa.me/" + digits + "?text=" + encodeURIComponent(text);
      btn.target = "_blank";
      btn.rel = "noopener";
    } else {
      /* No store number configured: the buttons stay in-page links to the contact
         section rather than opening WhatsApp with no conversation. */
      btn.href = "#contact";
      btn.removeAttribute("target");
    }
  });
})();

/* ---------- 3. الهيدر والقائمة ---------- */
(function headerAndNav() {
  const header = document.querySelector(".site-header");
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("nav");

  if (header) {
    const onScroll = function () {
      header.classList.toggle("is-stuck", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  if (!toggle || !nav) return;

  function setOpen(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة");
    nav.classList.toggle("is-open", open);
  }

  toggle.addEventListener("click", function () {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () { setOpen(false); });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setOpen(false);
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth >= 960) setOpen(false);
  });
})();

/* ---------- 4. الظهور التدريجي ---------- */
(function revealOnScroll() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("is-visible"); });
    return;
  }

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

  items.forEach(function (el) { observer.observe(el); });

  /* شبكة أمان: إن لم يعمل المراقب لأي سبب، يظهر كل شيء بعد لحظة. */
  window.setTimeout(function () {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  }, 1500);
})();

/* ---------- 5. السنة في الفوتر ---------- */
(function year() {
  const el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
})();
