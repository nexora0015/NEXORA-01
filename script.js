const body = document.body;
const loader = document.getElementById("loader");
const header = document.getElementById("siteHeader");
const themeToggle = document.getElementById("themeToggle");
const adminOpen = document.getElementById("adminOpen");
const adminClose = document.getElementById("adminClose");
const adminModal = document.getElementById("adminModal");
const adminForm = document.getElementById("adminForm");
const loginMessage = document.getElementById("loginMessage");
const menuOpen = document.getElementById("menuOpen");
const menuClose = document.getElementById("menuClose");
const mobileSidebar = document.getElementById("mobileSidebar");
const backdrop = document.getElementById("backdrop");
const cursorGlow = document.querySelector(".cursor-glow");
const scrollProgress = document.getElementById("scrollProgress");
const coursesGrid = document.getElementById("coursesGrid");
const courseDetail = document.getElementById("courseDetail");
const courseDetailContent = document.getElementById("courseDetailContent");
const paymentPage = document.getElementById("paymentPage");
const toastWrap = document.getElementById("toastWrap");
const backToTop = document.getElementById("backToTop");
const adminDashboard = document.getElementById("adminDashboard");
const qrPaymentStep = document.getElementById("qrPaymentStep");
const bgSwitchBtn = document.getElementById("bgSwitchBtn");

const STORAGE_KEYS = {
  courses: "nexora-courses-v2",
  settings: "nexora-settings-v2",
  coupons: "nexora-coupons-v1",
  bgMode: "nexora-bg-mode",
};

const defaultSettings = {
  whatsappNumber: "919523760371",
  upiId: "9523430395@pthdfc",
  qrUrl: "assets/qr-payment.jpeg",
  demoLink: "https://forms.gle/1ZuiZFzhowzmabn6A",
  telegramLink: "https://t.me/+Ri2H6HtwuRY2NWM1",
  whatsappGroupLink: "https://chat.whatsapp.com/GnwH6guh7h9LyMdV9JEL7l?s=sw&p=a&mlu=4",
  instagramLink: "https://www.instagram.com/kaushal__0015?igsh=NTRzZW8xdmJ2N3Y4",
  certificationLink: "https://nexora0015.github.io/NEXORA-CERTIFICATION/",
  opportunityVideo: "https://nexora0015.github.io/nexora-video-editing/nexora-website.html",
  opportunityDigital: "https://nexora0015.github.io/nexora/",
};

const defaultCourses = [
  {
    id: "video-editing",
    name: "Video Editing Course",
    duration: "20+ Hours",
    price: 999,
    badge: "Bestseller",
    thumbnail: "assets/course-video-editing.jpeg",
    description: "Learn professional mobile and PC video editing from beginner to advanced level. Create cinematic videos, reels, YouTube content, and social media edits using practical projects.",
    whatYouWillLearn: ["Professional video editing workflow", "Transitions and effects", "Color correction and grading", "Reels and Shorts editing", "Audio editing and synchronization", "Export settings for social media"],
    benefits: ["Lifetime Access", "WhatsApp Support", "Certification Included", "Beginner Friendly"],
  },
  {
    id: "ai-tools-25",
    name: "25+ AI Productive Tools Course",
    duration: "10+ Hours",
    price: 499,
    badge: "Popular",
    thumbnail: "assets/course-ai-tools.jpeg",
    description: "Discover powerful AI tools that help you save time, increase productivity, create content faster, and automate daily tasks.",
    whatYouWillLearn: ["AI content creation tools", "Productivity boosting tools", "AI image generation", "AI video creation tools", "Prompt engineering basics", "Business and freelancing AI tools"],
    benefits: ["Lifetime Access", "WhatsApp Support", "Certification Included", "Practical Tools"],
  },
  {
    id: "weekly-mentorship",
    name: "Weekly Mentorship Guide",
    duration: "Weekly Sessions",
    price: 1199,
    badge: "New",
    thumbnail: "assets/course-mentorship.jpeg",
    description: "Get weekly mentorship sessions, guidance, learning roadmaps, and personalized support to accelerate your digital skills journey.",
    whatYouWillLearn: ["Goal setting", "Learning roadmap planning", "Career guidance", "Freelancing tips", "Skill development strategies", "Personal growth techniques"],
    benefits: ["Weekly Guidance", "Personal Support", "Roadmap Planning", "Community Learning"],
  },
  {
    id: "facebook-creator",
    name: "Facebook Creator Course",
    duration: "15+ Hours",
    price: 999,
    badge: "Popular",
    thumbnail: "assets/course-facebook.jpeg",
    description: "Learn how to build a strong presence on Facebook, create engaging content, grow your audience, and become a successful Facebook creator.",
    whatYouWillLearn: ["Facebook profile/page optimization", "Content creation strategy", "Audience engagement techniques", "Facebook creator tools", "Facebook monetization basics", "Growth strategies"],
    benefits: ["Lifetime Access", "WhatsApp Support", "Certification Included", "Creator Growth Skills"],
  },
  {
    id: "youtube-creator",
    name: "YouTube Creator Course",
    duration: "15+ Hours",
    price: 999,
    badge: "Bestseller",
    thumbnail: "assets/course-youtube.jpeg",
    description: "Learn the complete journey of becoming a successful YouTube creator, from content planning to audience growth and channel optimization.",
    whatYouWillLearn: ["YouTube channel setup", "Content planning", "Thumbnail creation", "YouTube SEO basics", "Audience growth strategies", "Creator monetization fundamentals"],
    benefits: ["Lifetime Access", "WhatsApp Support", "Certification Included", "YouTube Growth Skills"],
  },
  {
    id: "wps-office",
    name: "WPS Office Complete Course",
    duration: "10+ Hours",
    price: 1499,
    badge: "New",
    thumbnail: "assets/course-website.jpeg",
    description: "Learn WPS Office from beginner to advanced level and improve productivity using Writer, Spreadsheet, and Presentation tools.",
    whatYouWillLearn: ["WPS Writer", "Spreadsheet management", "Presentation design", "Professional formatting", "Productivity shortcuts", "Office workflow management"],
    benefits: ["Lifetime Access", "WhatsApp Support", "Certification Included", "Office Productivity Skills"],
  },
  {
    id: "earn-money-pdf",
    name: "100 Ways To Earn Money PDF",
    duration: "Digital PDF Guide",
    price: 99,
    badge: "New",
    thumbnail: "assets/course-money.jpeg",
    description: "A practical digital guide containing 100 online and offline earning ideas suitable for students, freelancers, and beginners.",
    whatYouWillLearn: ["Freelancing ideas", "Online earning methods", "Digital business concepts", "Passive income ideas", "Skill-based opportunities", "Beginner earning strategies"],
    benefits: ["Digital PDF Access", "Beginner Friendly", "Affordable Guide", "Practical Ideas"],
  },
  {
    id: "ai-tools-pdf",
    name: "100 Productive AI Tools PDF",
    duration: "Digital PDF Guide",
    price: 49,
    badge: "Popular",
    thumbnail: "assets/course-ai-100.jpeg",
    description: "Explore a collection of 100 powerful AI tools designed to improve productivity, creativity, business, and content creation.",
    whatYouWillLearn: ["AI writing tools", "AI image tools", "AI video tools", "Business AI tools", "Productivity AI tools", "Automation tools"],
    benefits: ["Digital PDF Access", "AI Tools List", "Beginner Friendly", "Productivity Focused"],
  },
  {
    id: "digital-product",
    name: "Digital Product Creation & Selling Course",
    duration: "18+ Hours",
    price: 999,
    badge: "Bestseller",
    thumbnail: "assets/course-digital-product.jpeg",
    description: "Learn how to create digital products and sell them online to build scalable income streams.",
    whatYouWillLearn: ["Digital product creation", "Market research", "Pricing strategy", "Sales funnels", "Marketing methods", "Product delivery systems"],
    benefits: ["Lifetime Access", "WhatsApp Support", "Certification Included", "Digital Business Skills"],
  },
  {
    id: "canva-mastery",
    name: "Canva Mastery Course",
    duration: "20+ Hours",
    price: 1099,
    badge: "Popular",
    thumbnail: "assets/course-canva.jpeg",
    description: "Master Canva and create professional social media designs, presentations, thumbnails, certificates, and marketing materials.",
    whatYouWillLearn: ["Canva interface", "Social media design", "Thumbnail creation", "Branding basics", "Presentation design", "Advanced Canva tools"],
    benefits: ["Lifetime Access", "WhatsApp Support", "Certification Included", "Design Skills"],
  },
  {
    id: "website-building",
    name: "Website Building Course",
    duration: "25+ Hours",
    price: 1299,
    badge: "Bestseller",
    thumbnail: "assets/course-website.jpeg",
    description: "Learn how to create modern responsive websites and landing pages for personal brands, businesses, and online projects.",
    whatYouWillLearn: ["Website structure", "HTML fundamentals", "CSS styling", "Responsive design", "Modern UI principles", "Website deployment basics"],
    benefits: ["Lifetime Access", "WhatsApp Support", "Certification Included", "Web Development Skills"],
  },
  {
    id: "animation-2d",
    name: "2D Animation Course",
    duration: "15+ Hours",
    price: 899,
    badge: "New",
    thumbnail: "assets/course-animation.jpeg",
    description: "Learn the fundamentals of 2D animation and create engaging animated content for social media, marketing, and creative projects.",
    whatYouWillLearn: ["Animation principles", "Character movement", "Motion graphics basics", "Scene creation", "Timing and transitions", "Export and publishing"],
    benefits: ["Lifetime Access", "WhatsApp Support", "Certification Included", "Creative Animation Skills"],
  },
];

const reviews = [
  ["Rahul Kumar", "5.0", "The Video Editing Course was very easy to understand and beginner-friendly. The lessons were practical and helped me improve my editing skills quickly."],
  ["Priya Sharma", "5.0", "I really liked the AI Tools Course. It introduced many useful tools that save time and improve productivity. Highly recommended."],
  ["Aman Verma", "5.0", "The mentor explains every topic in a simple and clear way. The learning experience was smooth and easy to follow."],
  ["Neha Gupta", "5.0", "Canva Mastery Course helped me create professional designs and thumbnails. Great value for money and lifetime access is a big advantage."],
  ["Rohit Singh", "5.0", "The Website Building Course was well structured and practical. I learned how to create modern websites step by step."],
  ["Anjali Kumari", "5.0", "Nexora Online Institution provides quality learning content with excellent support. The courses are affordable and beginner-friendly."],
];

const faqs = [
  ["Is the demo class free?", "Yes, the demo class is free. You can book it through the Google Form link."],
  ["How will I get course access?", "After payment, send your payment proof on WhatsApp. Our team will provide course access."],
  ["How do I make payment?", "You can scan the QR code shown on the payment page and pay using UPI."],
  ["Will I get lifetime access?", "Yes, selected courses include lifetime access."],
  ["Is certification included?", "Yes, certification is included after course completion."],
  ["How can I contact support?", "You can contact support through WhatsApp at +91 9523760371."],
  ["Can beginners join these courses?", "Yes, all courses are beginner-friendly and explained step by step."],
  ["Will I get free updates?", "Yes, free updates and announcements will be shared through Telegram and WhatsApp Group."],
];

const defaultCoupons = [
  { id: "welcome50", code: "WELCOME50", type: "flat", value: 50, courseId: "all" },
  { id: "ai100", code: "AI100", type: "flat", value: 100, courseId: "all" },
  { id: "student20", code: "STUDENT20", type: "percent", value: 20, courseId: "all" },
  { id: "firstbuy", code: "FIRSTBUY", type: "flat", value: 150, courseId: "all" },
];

let courses = loadJson(STORAGE_KEYS.courses, defaultCourses).map((course) => {
  const original = defaultCourses.find((item) => item.id === course.id);
  return original && !course.thumbnail ? { ...course, thumbnail: original.thumbnail } : course;
});
let settings = { ...defaultSettings, ...loadJson(STORAGE_KEYS.settings, {}) };
let coupons = loadJson(STORAGE_KEYS.coupons, defaultCoupons);
let bgMode = localStorage.getItem(STORAGE_KEYS.bgMode) || "grid";
let selectedCourse = null;
let activeDiscount = 0;

function loadJson(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function saveCourses() {
  localStorage.setItem(STORAGE_KEYS.courses, JSON.stringify(courses));
}

function saveSettings() {
  localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
}

function saveCoupons() {
  localStorage.setItem(STORAGE_KEYS.coupons, JSON.stringify(coupons));
}

function formatPrice(amount) {
  return `Rs ${Math.max(0, Number(amount) || 0)}`;
}

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || `course-${Date.now()}`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function showToast(message, type = "success") {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = message;
  toastWrap.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

function applyBackgroundMode() {
  body.classList.toggle("bg-grid", bgMode === "grid");
  body.classList.toggle("bg-classic", bgMode === "classic");
  if (bgSwitchBtn) {
    bgSwitchBtn.textContent = "Switch";
  }
}

function switchBackgroundMode() {
  bgMode = bgMode === "grid" ? "classic" : "grid";
  localStorage.setItem(STORAGE_KEYS.bgMode, bgMode);
  applyBackgroundMode();
  showToast(`Background changed.`);
}

function getWhatsappLink(message = "") {
  return `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function applySettingsToPage() {
  document.querySelectorAll(".settings-demo-link").forEach((link) => (link.href = settings.demoLink));
  document.querySelectorAll(".settings-telegram-link").forEach((link) => (link.href = settings.telegramLink));
  document.querySelectorAll(".settings-whatsapp-group-link").forEach((link) => (link.href = settings.whatsappGroupLink));
  document.querySelectorAll(".settings-instagram-link").forEach((link) => (link.href = settings.instagramLink));
  document.querySelectorAll(".settings-certification-link").forEach((link) => (link.href = settings.certificationLink));
  document.querySelectorAll(".settings-whatsapp-link").forEach((link) => (link.href = getWhatsappLink()));
  document.getElementById("opportunityVideo").href = settings.opportunityVideo;
  document.getElementById("opportunityDigital").href = settings.opportunityDigital;
  document.getElementById("upiIdText").textContent = settings.upiId || "UPI ID Placeholder";
  document.getElementById("supportWhatsappText").textContent = `+${settings.whatsappNumber}`;
  renderQr();
}

function renderQr() {
  const qrBox = document.getElementById("qrBox");
  if (!qrBox) return;
  const qrUrl = settings.qrUrl || defaultSettings.qrUrl;
  qrBox.innerHTML = `<img src="${escapeHtml(qrUrl)}" alt="Paytm UPI payment QR code">`;
}

function courseThumb(course, large = false) {
  if (course.thumbnail) {
    return `<img src="${escapeHtml(course.thumbnail)}" alt="${escapeHtml(course.name)} thumbnail">`;
  }
  return `<span>${large ? "Course Thumbnail Placeholder" : escapeHtml(course.name)}</span>`;
}

function renderCourses() {
  coursesGrid.innerHTML = courses
    .map((course, index) => `
      <article class="course-card reveal fade-up" style="transition-delay:${Math.min(index * 0.04, 0.28)}s" data-course-id="${escapeHtml(course.id)}" tabindex="0" role="button" aria-label="Open ${escapeHtml(course.name)}">
        <div class="thumb">${courseThumb(course)}</div>
        <h3>${escapeHtml(course.name)}</h3>
        <div class="course-meta">
          <span class="pill">${escapeHtml(course.duration)}</span>
          <span class="badge">${escapeHtml(course.badge)}</span>
        </div>
        <p>${escapeHtml(course.description).slice(0, 110)}...</p>
        <div class="price">${formatPrice(course.price)}</div>
        <button class="btn btn-primary magnetic buy-card-btn" type="button">Buy Now</button>
      </article>
    `)
    .join("");

  document.querySelectorAll(".course-card").forEach((card) => {
    card.addEventListener("click", () => openCourseDetail(card.dataset.courseId));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter") openCourseDetail(card.dataset.courseId);
    });
  });

  observeReveals();
  bindMagnetic();
}

function openCourseDetail(courseId) {
  selectedCourse = courses.find((course) => course.id === courseId);
  if (!selectedCourse) return;

  courseDetailContent.innerHTML = `
    <div class="detail-thumb reveal zoom-in">${courseThumb(selectedCourse, true)}</div>
    <div class="reveal fade-right">
      <p class="eyebrow">${escapeHtml(selectedCourse.badge)} Course</p>
      <h2>${escapeHtml(selectedCourse.name)}</h2>
      <div class="detail-meta">
        <span class="pill">${escapeHtml(selectedCourse.duration)}</span>
        <span class="pill">${formatPrice(selectedCourse.price)}</span>
        <span class="pill">Lifetime Access</span>
        <span class="pill">WhatsApp Support</span>
        <span class="pill">Certification Included</span>
      </div>
      <p>${escapeHtml(selectedCourse.description)}</p>
      <div class="detail-list-grid">
        <div class="mini-list">
          <h3>What You'll Learn</h3>
          <ul>${selectedCourse.whatYouWillLearn.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>
        <div class="mini-list">
          <h3>Benefits</h3>
          <ul>${selectedCourse.benefits.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>
      </div>
      <button class="btn btn-primary pulse magnetic" id="detailBuyNow">Buy Now</button>
    </div>
  `;

  courseDetail.classList.add("active");
  paymentPage.classList.remove("active");
  courseDetail.scrollIntoView({ behavior: "smooth", block: "start" });
  document.getElementById("detailBuyNow").addEventListener("click", openPaymentPage);
  observeReveals();
  bindMagnetic();
}

function openPaymentPage() {
  if (!selectedCourse) return;
  activeDiscount = 0;
  document.getElementById("couponInput").value = "";
  document.getElementById("paymentCourseName").textContent = selectedCourse.name;
  qrPaymentStep.classList.remove("open");
  paymentPage.classList.add("active");
  updatePaymentPrice();
  paymentPage.scrollIntoView({ behavior: "smooth", block: "start" });
}

function openQrPaymentStep() {
  if (!selectedCourse) return;
  updatePaymentPrice();
  renderQr();
  qrPaymentStep.classList.add("open");
  qrPaymentStep.scrollIntoView({ behavior: "smooth", block: "center" });
}

function updatePaymentPrice() {
  if (!selectedCourse) return;
  const finalPrice = Math.max(0, selectedCourse.price - activeDiscount);
  document.getElementById("originalPrice").textContent = formatPrice(selectedCourse.price);
  document.getElementById("discountAmount").textContent = formatPrice(activeDiscount);
  document.getElementById("finalPrice").textContent = formatPrice(finalPrice);
  document.getElementById("upiIdText").textContent = settings.upiId || "UPI ID Placeholder";
  const message = `Hello Sir,\nI have purchased the ${selectedCourse.name} worth ${formatPrice(finalPrice)}.\nHere is my payment screenshot.\nPlease provide course access.`;
  document.getElementById("proofWhatsapp").href = getWhatsappLink(message);
  renderQr();
}

function applyCoupon() {
  if (!selectedCourse) return;
  const code = document.getElementById("couponInput").value.trim().toUpperCase();
  const price = selectedCourse.price;
  const coupon = coupons.find((item) => {
    const courseMatches = item.courseId === "all" || item.courseId === selectedCourse.id;
    return item.code.toUpperCase() === code && courseMatches;
  });

  if (!coupon) {
    activeDiscount = 0;
    updatePaymentPrice();
    showToast("Invalid coupon code for this course.", "error");
    return;
  }

  const discount = coupon.type === "percent" ? Math.round(price * (coupon.value / 100)) : Number(coupon.value);
  activeDiscount = Math.min(price, discount);
  updatePaymentPrice();
  showToast(`${coupon.code.toUpperCase()} applied successfully.`);
}

function renderReviews() {
  document.getElementById("reviewGrid").innerHTML = reviews
    .map(([name, rating, text]) => `
      <article class="glass-card review-card reveal fade-up">
        <div class="initial">${escapeHtml(name.charAt(0))}</div>
        <h3>${escapeHtml(name)}</h3>
        <p class="stars">${escapeHtml(rating)} / 5.0 *****</p>
        <p>${escapeHtml(text)}</p>
      </article>
    `)
    .join("");
}

function renderFaqs() {
  document.getElementById("faqList").innerHTML = faqs
    .map(([question, answer]) => `
      <article class="faq-item reveal fade-up">
        <button class="faq-question" type="button">
          <span>${escapeHtml(question)}</span>
          <strong>+</strong>
        </button>
        <div class="faq-answer"><p>${escapeHtml(answer)}</p></div>
      </article>
    `)
    .join("");

  document.querySelectorAll(".faq-question").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      item.classList.toggle("open");
      button.querySelector("strong").textContent = item.classList.contains("open") ? "-" : "+";
    });
  });
}

function openSidebar() {
  mobileSidebar.classList.add("open");
  backdrop.classList.add("open");
  body.classList.add("no-scroll");
  mobileSidebar.setAttribute("aria-hidden", "false");
}

function closeSidebar() {
  mobileSidebar.classList.remove("open");
  backdrop.classList.remove("open");
  body.classList.remove("no-scroll");
  mobileSidebar.setAttribute("aria-hidden", "true");
}

function openAdmin() {
  adminModal.classList.add("open");
  body.classList.add("no-scroll");
  adminModal.setAttribute("aria-hidden", "false");
  setTimeout(() => document.getElementById("adminId").focus(), 120);
}

function closeAdmin() {
  adminModal.classList.remove("open");
  body.classList.remove("no-scroll");
  adminModal.setAttribute("aria-hidden", "true");
  loginMessage.textContent = "";
  adminForm.reset();
}

function openDashboard() {
  closeAdmin();
  adminDashboard.classList.add("open");
  body.classList.add("no-scroll");
  adminDashboard.setAttribute("aria-hidden", "false");
  renderAdminCourseList();
  renderAdminCouponList();
  fillSettingsForm();
  clearCourseForm();
  clearCouponForm();
}

function closeDashboard() {
  adminDashboard.classList.remove("open");
  body.classList.remove("no-scroll");
  adminDashboard.setAttribute("aria-hidden", "true");
}

function renderAdminCourseList() {
  document.getElementById("adminCourseList").innerHTML = courses
    .map((course) => `
      <div class="admin-course-row">
        <div>
          <strong>${escapeHtml(course.name)}</strong>
          <span>${escapeHtml(course.duration)} | ${formatPrice(course.price)}</span>
        </div>
        <div class="admin-actions">
          <button class="btn btn-ghost admin-edit" type="button" data-id="${escapeHtml(course.id)}">Edit</button>
          <button class="btn btn-danger admin-delete" type="button" data-id="${escapeHtml(course.id)}">Delete</button>
        </div>
      </div>
    `)
    .join("");

  document.querySelectorAll(".admin-edit").forEach((button) => {
    button.addEventListener("click", () => fillCourseForm(button.dataset.id));
  });
  document.querySelectorAll(".admin-delete").forEach((button) => {
    button.addEventListener("click", () => deleteCourse(button.dataset.id));
  });
  renderCouponCourseSelector();
}

function fillCourseForm(courseId) {
  const course = courses.find((item) => item.id === courseId);
  if (!course) return;
  document.getElementById("courseIdField").value = course.id;
  document.getElementById("courseNameField").value = course.name;
  document.getElementById("courseDurationField").value = course.duration;
  document.getElementById("coursePriceField").value = course.price;
  document.getElementById("courseBadgeField").value = course.badge;
  document.getElementById("courseThumbField").value = course.thumbnail || "";
  document.getElementById("courseDescriptionField").value = course.description;
  document.getElementById("courseLearnField").value = course.whatYouWillLearn.join("\n");
  document.getElementById("courseBenefitsField").value = course.benefits.join("\n");
}

function clearCourseForm() {
  document.getElementById("courseAdminForm").reset();
  document.getElementById("courseIdField").value = "";
}

function saveCourseFromForm(event) {
  event.preventDefault();
  const idField = document.getElementById("courseIdField").value;
  const name = document.getElementById("courseNameField").value.trim();
  const course = {
    id: idField || slugify(name),
    name,
    duration: document.getElementById("courseDurationField").value.trim(),
    price: Number(document.getElementById("coursePriceField").value) || 0,
    badge: document.getElementById("courseBadgeField").value.trim() || "New",
    thumbnail: document.getElementById("courseThumbField").value.trim(),
    description: document.getElementById("courseDescriptionField").value.trim(),
    whatYouWillLearn: document.getElementById("courseLearnField").value.split("\n").map((item) => item.trim()).filter(Boolean),
    benefits: document.getElementById("courseBenefitsField").value.split("\n").map((item) => item.trim()).filter(Boolean),
  };

  const index = courses.findIndex((item) => item.id === course.id);
  if (index >= 0) {
    courses[index] = course;
  } else {
    courses.push(course);
  }

  saveCourses();
  renderCourses();
  renderAdminCourseList();
  clearCourseForm();
  showToast("Course saved successfully.");
}

function deleteCourse(courseId) {
  courses = courses.filter((course) => course.id !== courseId);
  coupons = coupons.map((coupon) => (coupon.courseId === courseId ? { ...coupon, courseId: "all" } : coupon));
  saveCourses();
  saveCoupons();
  renderCourses();
  renderAdminCourseList();
  renderAdminCouponList();
  showToast("Course deleted.");
}

function renderCouponCourseSelector() {
  const select = document.getElementById("couponCourseField");
  if (!select) return;
  const current = select.value || "all";
  select.innerHTML = [
    `<option value="all">All Courses</option>`,
    ...courses.map((course) => `<option value="${escapeHtml(course.id)}">${escapeHtml(course.name)}</option>`),
  ].join("");
  select.value = courses.some((course) => course.id === current) ? current : "all";
}

function renderAdminCouponList() {
  const list = document.getElementById("adminCouponList");
  if (!list) return;
  renderCouponCourseSelector();
  list.innerHTML = coupons
    .map((coupon) => {
      const course = courses.find((item) => item.id === coupon.courseId);
      const target = coupon.courseId === "all" ? "All Courses" : course?.name || "All Courses";
      const value = coupon.type === "percent" ? `${coupon.value}% off` : `Rs ${coupon.value} off`;
      return `
        <div class="admin-course-row">
          <div>
            <strong>${escapeHtml(coupon.code.toUpperCase())}</strong>
            <span>${escapeHtml(value)} | ${escapeHtml(target)}</span>
          </div>
          <div class="admin-actions">
            <button class="btn btn-ghost coupon-edit" type="button" data-id="${escapeHtml(coupon.id)}">Edit</button>
            <button class="btn btn-danger coupon-delete" type="button" data-id="${escapeHtml(coupon.id)}">Delete</button>
          </div>
        </div>
      `;
    })
    .join("");

  document.querySelectorAll(".coupon-edit").forEach((button) => {
    button.addEventListener("click", () => fillCouponForm(button.dataset.id));
  });
  document.querySelectorAll(".coupon-delete").forEach((button) => {
    button.addEventListener("click", () => deleteCoupon(button.dataset.id));
  });
}

function fillCouponForm(couponId) {
  const coupon = coupons.find((item) => item.id === couponId);
  if (!coupon) return;
  document.getElementById("couponIdField").value = coupon.id;
  document.getElementById("couponCodeField").value = coupon.code.toUpperCase();
  document.getElementById("couponTypeField").value = coupon.type;
  document.getElementById("couponValueField").value = coupon.value;
  renderCouponCourseSelector();
  document.getElementById("couponCourseField").value = coupon.courseId;
}

function clearCouponForm() {
  const form = document.getElementById("couponAdminForm");
  if (!form) return;
  form.reset();
  document.getElementById("couponIdField").value = "";
  renderCouponCourseSelector();
}

function saveCouponFromForm(event) {
  event.preventDefault();
  const code = document.getElementById("couponCodeField").value.trim().toUpperCase().replace(/\s+/g, "");
  const idField = document.getElementById("couponIdField").value;
  const coupon = {
    id: idField || slugify(code),
    code,
    type: document.getElementById("couponTypeField").value,
    value: Math.max(1, Number(document.getElementById("couponValueField").value) || 1),
    courseId: document.getElementById("couponCourseField").value || "all",
  };

  const duplicate = coupons.find((item) => item.code.toUpperCase() === coupon.code && item.courseId === coupon.courseId && item.id !== coupon.id);
  if (duplicate) {
    showToast("Same coupon already exists for this course.", "error");
    return;
  }

  const index = coupons.findIndex((item) => item.id === coupon.id);
  if (index >= 0) {
    coupons[index] = coupon;
  } else {
    coupons.push(coupon);
  }
  saveCoupons();
  renderAdminCouponList();
  clearCouponForm();
  showToast("Coupon saved successfully.");
}

function deleteCoupon(couponId) {
  coupons = coupons.filter((coupon) => coupon.id !== couponId);
  saveCoupons();
  renderAdminCouponList();
  clearCouponForm();
  showToast("Coupon deleted.");
}

function fillSettingsForm() {
  const pairs = {
    whatsappNumberField: "whatsappNumber",
    upiIdField: "upiId",
    qrUrlField: "qrUrl",
    demoLinkField: "demoLink",
    telegramLinkField: "telegramLink",
    whatsappGroupLinkField: "whatsappGroupLink",
    instagramLinkField: "instagramLink",
    certificationLinkField: "certificationLink",
    opportunityVideoField: "opportunityVideo",
    opportunityDigitalField: "opportunityDigital",
  };
  Object.entries(pairs).forEach(([field, key]) => {
    document.getElementById(field).value = settings[key] || "";
  });
}

function saveSettingsFromForm(event) {
  event.preventDefault();
  settings = {
    whatsappNumber: document.getElementById("whatsappNumberField").value.replace(/\D/g, "") || defaultSettings.whatsappNumber,
    upiId: document.getElementById("upiIdField").value.trim(),
    qrUrl: document.getElementById("qrUrlField").value.trim() || defaultSettings.qrUrl,
    demoLink: document.getElementById("demoLinkField").value.trim(),
    telegramLink: document.getElementById("telegramLinkField").value.trim(),
    whatsappGroupLink: document.getElementById("whatsappGroupLinkField").value.trim(),
    instagramLink: document.getElementById("instagramLinkField").value.trim(),
    certificationLink: document.getElementById("certificationLinkField").value.trim(),
    opportunityVideo: document.getElementById("opportunityVideoField").value.trim(),
    opportunityDigital: document.getElementById("opportunityDigitalField").value.trim(),
  };
  saveSettings();
  applySettingsToPage();
  updatePaymentPrice();
  showToast("Settings updated successfully.");
}

let revealObserver;

function observeReveals() {
  if (revealObserver) revealObserver.disconnect();
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  document.querySelectorAll(".reveal:not(.visible)").forEach((element) => revealObserver.observe(element));
}

function bindMagnetic() {
  if (!window.matchMedia("(pointer: fine)").matches) return;
  document.querySelectorAll(".magnetic").forEach((button) => {
    if (button.dataset.magneticBound) return;
    button.dataset.magneticBound = "true";
    button.addEventListener("mousemove", (event) => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      button.style.transform = `translate(${x * 0.08}px, ${y * 0.12}px)`;
    });
    button.addEventListener("mouseleave", () => {
      button.style.transform = "";
    });
  });
}

function updateScrollUI() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
  scrollProgress.style.width = `${progress}%`;
  header.classList.toggle("scrolled", window.scrollY > 16);
  backToTop.classList.toggle("show", window.scrollY > 520);

  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const current = sections.reduce((active, section) => {
    const top = section.offsetTop - 150;
    return window.scrollY >= top ? section.id : active;
  }, "home");

  navLinks.forEach((link) => {
    const target = link.getAttribute("href").replace("#", "");
    link.classList.toggle("active", target === current);
  });
}

window.addEventListener("load", () => {
  setTimeout(() => loader.classList.add("hidden"), 650);
});

const savedTheme = localStorage.getItem("nexora-theme");
if (savedTheme === "light") {
  body.classList.add("light");
}

themeToggle.addEventListener("click", () => {
  body.classList.toggle("light");
  localStorage.setItem("nexora-theme", body.classList.contains("light") ? "light" : "dark");
});

menuOpen.addEventListener("click", openSidebar);
menuClose.addEventListener("click", closeSidebar);
backdrop.addEventListener("click", closeSidebar);
document.querySelectorAll(".side-link").forEach((link) => link.addEventListener("click", closeSidebar));

adminOpen.addEventListener("click", openAdmin);
adminClose.addEventListener("click", closeAdmin);
adminModal.addEventListener("click", (event) => {
  if (event.target === adminModal) closeAdmin();
});

adminForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const id = document.getElementById("adminId").value.trim();
  const password = document.getElementById("adminPassword").value;

  if (id === "kaushal_0015" && password === "KAUSHAL@0015@NEXORA") {
    loginMessage.textContent = "Login verified. Opening dashboard...";
    setTimeout(openDashboard, 350);
  } else {
    loginMessage.textContent = "Invalid admin ID or password.";
  }
});

document.getElementById("dashboardClose").addEventListener("click", closeDashboard);
document.getElementById("courseAdminForm").addEventListener("submit", saveCourseFromForm);
document.getElementById("couponAdminForm").addEventListener("submit", saveCouponFromForm);
document.getElementById("settingsForm").addEventListener("submit", saveSettingsFromForm);
document.getElementById("newCourseBtn").addEventListener("click", clearCourseForm);
document.getElementById("newCouponBtn").addEventListener("click", clearCouponForm);
document.getElementById("backToCourses").addEventListener("click", () => {
  courseDetail.classList.remove("active");
  paymentPage.classList.remove("active");
  document.getElementById("courses").scrollIntoView({ behavior: "smooth" });
});
document.getElementById("backToDetail").addEventListener("click", () => {
  paymentPage.classList.remove("active");
  qrPaymentStep.classList.remove("open");
  courseDetail.scrollIntoView({ behavior: "smooth" });
});
document.getElementById("applyCoupon").addEventListener("click", applyCoupon);
document.getElementById("confirmBuyNow").addEventListener("click", openQrPaymentStep);
bgSwitchBtn.addEventListener("click", switchBackgroundMode);
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeSidebar();
    closeAdmin();
    closeDashboard();
  }
});

window.addEventListener("scroll", updateScrollUI);
if (cursorGlow && window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let glowFrame = 0;
  window.addEventListener("pointermove", (event) => {
    if (glowFrame) return;
    glowFrame = requestAnimationFrame(() => {
      cursorGlow.style.opacity = "1";
      cursorGlow.style.left = `${event.clientX}px`;
      cursorGlow.style.top = `${event.clientY}px`;
      glowFrame = 0;
    });
  });
}

renderCourses();
renderReviews();
renderFaqs();
applySettingsToPage();
applyBackgroundMode();
observeReveals();
bindMagnetic();
updateScrollUI();
