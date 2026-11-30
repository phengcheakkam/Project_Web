const playerForm = document.querySelector(".player-form");
const userIdInput = document.getElementById("user-id-input");
const serverIdInput = document.getElementById("server-id-input");
const checkButton = document.querySelector(".check-button");
const formDescription = document.querySelector(".player-form p");
const summaryPlayerInput = document.querySelector("#player-id-server span:last-child");
const cardsInput = document.querySelectorAll(".package-card input");
const summaryPackageSelect = document.querySelector("#package-selected span:last-child");
const submitOrder = document.querySelector(".payment-button");
const themeBtn = document.querySelector(".icon-button");
const langBtn = document.querySelector(".language-button");
let currentLang = localStorage.getItem("lang") || "en";
const aboutLink = document.querySelector('.text-link[href="#about"]');
const aboutModal = document.getElementById("aboutModal");
const closeModalIcon = document.getElementById("closeModalIcon");
const closeModalBtn = document.getElementById("closeModalBtn");
const loginModal = document.getElementById("loginModal");
const loginBtn = document.getElementById("loginBtn");
const closeLoginIcon = document.getElementById("closeLoginIcon");
const continueGuestBtn = document.getElementById("continueGuestBtn");
const loginForm = document.getElementById("loginForm");
const togglePassword = document.getElementById("togglePassword");
const visibilityOff = document.getElementById("visibilityOff");
const visibilityOn = document.getElementById("visibilityOn");
const loginPassword = document.getElementById("loginPassword");
let validPlayerInfo = false;
let packageSelected = false;

const translations = {
  en: {
    aboutUs: "About us",
    login: "Log in",
    allGames: "← All games",
    tokensTopup: "Tokens top-up",
    playerInfoTitle: "Player information",
    playerInfoDesc: "Enter your game details to verify your account.",
    gameId: "Game ID",
    enterGameId: "Enter your game ID",
    serverId: "Server ID",
    enterServerId: "Enter server ID",
    checkId: "Check ID",
    popularTitle: "Popular choices",
    popularDesc: "Most purchased by players this week.",
    allOptionsTitle: "All top-up options",
    allOptionsDesc: "Choose the amount you want to receive.",
    orderSummary: "Order summary",
    playerLabel: "Player",
    verifyPrompt: "Verify your player ID to see it here",
    packageLabel: "Package",
    noPackage: "No package selected yet",
    paymentMethod: "Payment method",
    totalLabel: "Total",
    submitOrder: "Submit Order",
    secureNote: "Payments are encrypted and processed securely.",
    tagline: "Play more. Pay less.",
    paymentPartners: "Payment partners",
    needHelp: "Need help?",
    popularTag: "POPULAR", 
    tokens: "Tokens", 
    bonus: "bonus", 
    telegram: "Telegram", 
    messenger: "Messenger", 
    copyright: "© 2025 topupStore. All rights reserved.",
    aboutModalTitle: "Top-ups made simple.",   
    aboutModalDesc: "topupStore helps Cambodian gamers buy diamonds and tokens quickly, safely, and at a fair price. We support local payments and are here when you need help.",   
    closeBtn: "Close",
    loginTitle: "Welcome back",   
    loginDesc: "Log in to view your orders. You can also continue without an account.",   
    emailLabel: "Email address",   
    emailPlaceholder: "name@example.com",   
    passwordLabel: "Password",   
    continueGuest: "Continue as guest"
  },
  ខ្មែរ: {
    aboutUs: "អំពីយើង",
    login: "ចូលគណនី",
    allGames: "← ហ្គេមទាំងអស់",
    tokensTopup: "បញ្ចូល Tokens",
    playerInfoTitle: "ព័ត៌មានអ្នកលេង",
    playerInfoDesc: "បញ្ចូលព័ត៌មានហ្គេមរបស់អ្នកដើម្បីផ្ទៀងផ្ទាត់គណនី។",
    gameId: "លេខសម្គាល់ហ្គេម (Game ID)",
    enterGameId: "បញ្ចូល Game ID របស់អ្នក",
    serverId: "លេខសម្គាល់ម៉ាស៊ីនមេ (Server ID)",
    enterServerId: "បញ្ចូល Server ID",
    checkId: "ពិនិត្យ ID",
    popularTitle: "ជម្រើសពេញនិយម",
    popularDesc: "ត្រូវបានទិញច្រើនជាងគេដោយអ្នកលេងក្នុងសប្តាហ៍នេះ។",
    allOptionsTitle: "ជម្រើសបញ្ចូលទឹកប្រាក់ទាំងអស់",
    allOptionsDesc: "ជ្រើសរើសចំនួនដែលអ្នកចង់ទទួលបាន។",
    orderSummary: "សង្ខេបការបញ្ជាទិញ",
    playerLabel: "អ្នកលេង",
    verifyPrompt: "ផ្ទៀងផ្ទាត់ ID របស់អ្នកដើម្បីបង្ហាញនៅទីនេះ",
    packageLabel: "កញ្ចប់",
    noPackage: "មិនទាន់បានជ្រើសរើសកញ្ចប់នៅឡើយទេ",
    paymentMethod: "វិធីសាស្ត្រទូទាត់",
    totalLabel: "សរុប",
    submitOrder: "បញ្ជាទិញឥឡូវនេះ",
    secureNote: "ការទូទាត់ត្រូវបានការពារ និងដំណើរការដោយសុវត្ថិភាព។",
    tagline: "លេងកាន់តែច្រើន ចំណាយកាន់តែតិច។",
    paymentPartners: "ដៃគូទូទាត់ប្រាក់",
    needHelp: "ត្រូវការជំនួយ?",
    popularTag: "ពេញនិយម", 
    tokens: "Tokens", 
    bonus: "បន្ថែម", 
    telegram: "តេឡេក្រាម", 
    messenger: "មេសេនជឺ", 
    copyright: "© 2025 topupStore. រក្សាសិទ្ធិគ្រប់យ៉ាង។",
    aboutModalTitle: "ការបញ្ចូលទឹកប្រាក់កាន់តែងាយស្រួល។",
    aboutModalDesc: "topupStore ជួយអ្នកលេងហ្គេមនៅកម្ពុជាទិញពេជ្រ និង Tokens បានយ៉ាងរហ័ស សុវត្ថិភាព និងតម្លៃសមរម្យ។ យើងគាំទ្រការទូទាត់ក្នុងស្រុក និងត្រៀមខ្លួនជួយអ្នកគ្រប់ពេល។",
    closeBtn: "បិទ",
    loginTitle: "សូមស្វាគមន៍ការត្រឡប់មកវិញ",
    loginDesc: "ចូលគណនីដើម្បីមើលការបញ្ជាទិញរបស់អ្នក។ អ្នកក៏អាចបន្តដោយមិនបាច់មានគណនីបានដែរ។",
    emailLabel: "អាសយដ្ឋានអ៊ីមែល",
    emailPlaceholder: "name@example.com",
    passwordLabel: "ពាក្យសម្ងាត់",
    continueGuest: "បន្តជាភ្ញៀវ"
  }
};

function openAboutModal(event){
  event.preventDefault();
  aboutModal.hidden = false;
}

function closeAboutModal(){
  aboutModal.hidden = true;
}

aboutLink.addEventListener("click", openAboutModal);
closeModalIcon.addEventListener("click", closeAboutModal);
closeModalBtn.addEventListener("click", closeAboutModal);
aboutModal.addEventListener("click", (event) => {
  if(event.target === aboutModal){
    closeAboutModal();
  }
});

function openLoginModal(event){
  event.preventDefault();
  loginModal.hidden = false;
}

function closeLoginModal(){
  loginModal.hidden = true;
}

loginBtn.addEventListener("click", openLoginModal);
closeLoginIcon.addEventListener("click", closeLoginModal);
continueGuestBtn.addEventListener("click", closeLoginModal);

loginModal.addEventListener("click", event => {
  if(event.target === loginModal){
    closeLoginModal();
  }
});

loginForm.addEventListener("submit", event => {
  event.preventDefault();
  closeLoginModal();
});

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("lang", lang);
  langBtn.textContent = lang.toUpperCase();
  document.querySelectorAll("[data-i18n]").forEach((el =>{
    const key = el.dataset.i18n;
    if(translations[lang][key]){
      el.textContent = translations[lang][key];
    }
  }));
  document.querySelectorAll("[data-i18n-placeholder").forEach((input => {
    const key = input.dataset.i18nPlaceholder;
    if(translations[lang][key]){
      input.placeholder = translations[lang][key];
    }
  }));
}

setLanguage(currentLang);
langBtn.addEventListener("click", () => {
  const nextLang = currentLang === "en" ? "ខ្មែរ" : "en";
  setLanguage(nextLang);
});

if(localStorage.getItem("theme") === "dark"){
  document.body.classList.add("dark");
}

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem(
    "theme",
    document.body.classList.contains("dark") ? "dark" : "light"
  );
});

togglePassword.addEventListener("click", () => {
  const isHidden = loginPassword.type === "password";
  loginPassword.type = isHidden ? "text" : "password";
  visibilityOn.hidden = isHidden;
  visibilityOff.hidden = !isHidden;
});

playerForm.addEventListener("submit", event => {event.preventDefault();});

userIdInput.addEventListener("input", function () {
  this.value = this.value.replace(/[^0-9]/g, "");
});

serverIdInput.addEventListener("input", function () {
  this.value = this.value.replace(/[^0-9]/g, "");
});

cardsInput.forEach(input => {
  input.addEventListener("click", () => {
    const selectValue = input.value;
    summaryPackageSelect.textContent = `${selectValue} Tokens`;
    cardsInput.forEach(c => {
      c.checked = (c.value === selectValue);
    })
    packageSelected = true;
    validForm();
  })
})

function validForm(){
  submitOrder.disabled = !(validPlayerInfo && packageSelected);
}

function submitId(){
  if (playerForm[0].value.trim() === "" || playerForm[1].value.trim() === ""){
    formDescription.textContent = "Please enter valid player information.";
    formDescription.style.color = "red";
    formDescription.style.fontSize = "10px";
  }
  else{
    formDescription.textContent = "✔ Player verified: Player_fadf";
    formDescription.style.color = "green";
    formDescription.style.fontSize = "12px";
    summaryPlayerInput.textContent = `${userIdInput.value}(${serverIdInput.value})`;
    validPlayerInfo = true;
    validForm();
  }
}

const revealElements = document.querySelectorAll(
  ".product-banner, .panel, .summary-panel, .site-footer"
);

// Give each element the starting .reveal class
revealElements.forEach((el) => el.classList.add("reveal"));
console.log(revealElements);
// Watch when elements enter the screen
const scrollObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }else{
        entry.target.classList.remove("active");
      }
    });
  },
  {
    threshold: 0.12,
  }
);

revealElements.forEach((el) => scrollObserver.observe(el));