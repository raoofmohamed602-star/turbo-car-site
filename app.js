const menuButton = document.getElementById("menuButton");
const nav = document.getElementById("nav");
const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");

menuButton.addEventListener("click", () => {
  nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(bookingForm);
  const name = data.get("name").trim();
  const phone = data.get("phone").trim();
  const service = data.get("service");
  const message = `السلام عليكم، أريد حجز خدمة في Turbo Car:\n\nالاسم: ${name}\nرقم الهاتف: ${phone}\nالخدمة: ${service}`;
  formMessage.textContent = `سيتم فتح واتساب لإرسال طلب الحجز يا ${name}.`;
  window.open(`https://wa.me/201128966063?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  bookingForm.reset();
});

const services = {
  exterior: {
    title: "غسيل خارجي",
    description: "غسيل يدوي شامل للسيارة، تنظيف العجلات والجنوط، وشطف سريع قبل التجفيف والتشطيب اللامع.",
    price: "75 ج.م",
    image: "images/turbo-car-work.jpg"
  },
  interior: {
    title: "تنظيف داخلي",
    description: "شفط وفرش ومقاعد وتطهير الأسطح، وتنظيف المرايا الداخلية والسجاد والدواليب بمواد مناسبة.",
    price: "150 ج.م",
    image: "images/turbo-car-front.jpg"
  },
  detailing: {
    title: "غسيل كامل",
    description: "غسيل شامل للسيارة من الخارج والداخل، مع تنظيف الأسطح والفرش وتنظيف العجلات وتجهيز السيارة بالكامل.",
    price: "150 ج.م",
    image: "images/turbo-car-front.jpg"
  },
  oil: {
    title: "تغيير زيت للسيارات والموتوسيكلات",
    description: "تغيير الزيت والفلتر لجميع أنواع العربيات والموتوسيكلات حسب مواصفات المحرك ونوع الزيت المطلوب.",
    price: "يحدد حسب نوع العربية",
    image: "images/workshop-car.jpg"
  },
  chemical: {
    title: "غسيل كيماوي",
    description: "تنظيف كيماوي عميق للفرش والسجاد والديكور والأجزاء الداخلية المعرضة للأوساخ، حسب نوع وحالة العربية.",
    price: "400 ج.م كحد أدنى",
    image: "images/turbo-car-work.jpg"
  },
  wax: {
    title: "شمع وحماية الطلاء",
    description: "تطبيق شمع أو طبقة حماية لامعة تساعد على تقليل تأثير الغبار والماء وتحافظ على لون الطلاء.",
    price: "يحدد بعد معاينة السيارة",
    image: "images/turbo-car-work.jpg"
  },
  polish: {
    title: "تلميع البوليستر",
    description: "إزالة الخدوش السطحية البسيطة واستعادة اللمعان والعمق في دهان السيارة مع تشطيب احترافي.",
    price: "يحدد بعد معاينة السيارة",
    image: "images/turbo-car-work.jpg"
  },
  leather: {
    title: "تنظيف الجلد",
    description: "تنظيف المقاعد الجلدية بمواد مناسبة، إزالة الأوساخ وحماية الجلد من الجفاف والتشقق.",
    price: "يحدد بعد معاينة السيارة",
    image: "images/turbo-car-front.jpg"
  },
  engine: {
    title: "تنظيف حجرة المحرك",
    description: "تنظيف ظاهر وآمن لحجرة المحرك لإزالة الغبار والأوساخ مع تجنب ملامسة أجزاء حساسة مباشرة.",
    price: "يحدد بعد معاينة السيارة",
    image: "images/turbo-car-work.jpg"
  }
};

const modal = document.getElementById("serviceModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalPrice = document.getElementById("modalPrice");
const modalBookButton = document.getElementById("modalBookButton");

function openServiceModal(serviceId) {
  const service = services[serviceId];
  modalImage.src = service.image;
  modalImage.alt = service.title;
  modalTitle.textContent = service.title;
  modalDescription.textContent = service.description;
  modalPrice.textContent = service.price;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeServiceModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll(".service-details").forEach((button) => {
  button.addEventListener("click", () => openServiceModal(button.dataset.service));
});

document.querySelectorAll("[data-close-modal]").forEach((element) => {
  element.addEventListener("click", closeServiceModal);
});

modalBookButton.addEventListener("click", () => {
  const selectedName = modalTitle.textContent;
  const select = bookingForm.elements.service;
  select.value = selectedName;
  closeServiceModal();
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeServiceModal();
});
