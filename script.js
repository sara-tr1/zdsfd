// البحث والتصفية في صفحة الكليات.
const search = document.querySelector("#search");
const filters = document.querySelectorAll("[data-filter]");
const colleges = document.querySelectorAll(".college");
const params = new URLSearchParams(location.search);
let category = "all";
function filterColleges() {
  let visible = 0;
  colleges.forEach(card => {
    const matches = card.textContent.includes(search.value.trim());
    const allowed = category === "all" || card.dataset.category === category;
    card.hidden = !(matches && allowed);
    if (!card.hidden) visible++;
  });
  document.querySelector("#empty").hidden = visible !== 0;
}
function chooseCategory(value) {
  category = value;
  filters.forEach(button => {
    const active = button.dataset.filter === category;
    button.classList.toggle("selected", active);
    button.setAttribute("aria-pressed", String(active));
  });
  filterColleges();
}
if (search) {
  search.addEventListener("input", filterColleges);
  filters.forEach(button => button.addEventListener("click", () => chooseCategory(button.dataset.filter)));
  const field = params.get("field");
  if (["medical", "engineering", "humanities"].includes(field)) chooseCategory(field);
}
// تعبئة الموضوع تلقائياً وإنشاء استفسار محلي.
const form = document.querySelector("#contactForm");
if (form) {
  const subject = document.querySelector("#subject");
  const message = document.querySelector("#message");
  const counter = document.querySelector("#counter");
  const college = params.get("college");
  if ([...subject.options].some(option => option.value === college)) subject.value = college;
  message.addEventListener("input", () => counter.textContent = message.value.length + " / 500");
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!document.querySelector("#name").value.trim() || !message.value.trim()) {
      alert("يرجى كتابة الاسم والرسالة.");
      return;
    }
    const result = document.querySelector("#result");
    result.textContent = "تم إنشاء استفسار تجريبي عن: " + subject.selectedOptions[0].text + ". لم يتم إرسال أي بيانات.";
    result.hidden = false;
    form.reset();
    counter.textContent = "0 / 500";
  });
}
