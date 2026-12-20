const chatForm = document.getElementById("chatForm");
const questionInput = document.getElementById("questionInput");
const chatContent = document.getElementById("chatContent");
const newChatBtn = document.getElementById("newChatBtn");
const suggestions = document.getElementById("suggestions");

const mobileMenu = document.getElementById("mobileMenu");
const sidebar = document.getElementById("sidebar");

const attachBtn = document.getElementById("attachBtn");
const fileInput = document.getElementById("fileInput");
const historyBtn = document.getElementById("historyBtn");

const languageBtn = document.getElementById("languageBtn");

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

const historyModal = document.getElementById("historyModal");
const historyList = document.getElementById("historyList");
const historyClose = document.getElementById("historyClose");
const historyOverlay = document.getElementById("historyOverlay");

const aboutModal = document.getElementById("aboutModal");
const aboutClose = document.getElementById("aboutClose");
const aboutOverlay = document.getElementById("aboutOverlay");

const aboutLinks = document.querySelectorAll('a[href="#about"]');

const welcomeMarkup = chatContent.innerHTML;


/* =====================================================
   2. GLOBAL VARIABLES
===================================================== */

let currentLanguage = localStorage.getItem("facultyLanguage") || "fa";

let currentConversation = [];

let activeConversationId = null;

const HISTORY_KEY = "facultyAssistantHistory";

let conversations = [];

try {
  conversations = JSON.parse(
    localStorage.getItem(HISTORY_KEY) || "[]"
  );

  if (!Array.isArray(conversations)) {
    conversations = [];
  }
} catch {
  conversations = [];
}


/* =====================================================
   3. TRANSLATIONS
===================================================== */

const translations = {

  fa: {

    brand: "دانشگاه شهید چمران اهواز",
    faculty: "دانشکده علوم ریاضی و کامپیوتر",

    help: "راهنما",
    about: "درباره پروژه",
    language: "فارسی",

    assistant: "دستیار هوشمند دانشکده",
    assistantDescription: "پاسخ‌گوی پرسش‌های شما درباره دانشکده و دانشگاه",

    home: "صفحه اصلی",
    history: "تاریخچه گفتگوها",
    ready: "سامانه آماده پاسخ‌گویی است",

    eyebrow: "دستیار هوشمند دانشکده",
    heroTitle: "پاسخ پرسش‌های دانشگاهی",
    heroEm: "سریع‌تر و هوشمندتر",

    heroDescription:
      "برای دسترسی به آیین‌نامه‌ها، تقویم آموزشی و اطلاعات دانشکده سؤال خود را بپرسید",

    tag1: "پاسخ‌گویی هوشمند",
    tag2: "منابع معتبر",
    tag3: "همیشه در دسترس",

    online: "آنلاین",
    status: "آماده پاسخ‌گویی",

    newChat: "شروع گفتگوی جدید",

    hello: "سلام!",
    welcome: "به دستیار هوشمند دانشکده خوش آمدید",

    welcomeText:
      "برای دریافت پاسخ، سؤال خود را در کادر زیر بنویسید یا از پیشنهادهای زیر استفاده کنید",

    question1: "تقویم آموزشی این ترم چیست؟",
    question2: "شرایط انتخاب واحد چیست؟",
    question3: "آیین‌نامه آموزشی را از کجا پیدا کنم؟",
    question4: "آخرین اطلاعیه‌های دانشکده چیست؟",

    placeholder: "سؤال خود را اینجا بنویسید...",

    disclaimer:
      "پاسخ‌های دستیار را با منابع و اطلاعیه‌های رسمی تطبیق دهید.",

    footer1: "دانشکده علوم ریاضی و کامپیوتر",
    footer2: "با همکاری دانشکده علوم ریاضی و کامپیوتر",

    aboutEyebrow: "معرفی سامانه",
    aboutTitle: "درباره پروژه",

    aboutDescription:
      "دستیار هوشمند دانشکده، سامانه‌ای برای دسترسی سریع‌تر و آسان‌تر به اطلاعات آموزشی و دانشگاهی است.",

    aboutCard1Title: "هدف پروژه",

    aboutCard1Text:
      "فراهم کردن بستری هوشمند برای پاسخ‌گویی به پرسش‌های دانشجویان و دسترسی آسان به اطلاعات دانشگاهی.",

    aboutCard2Title: "امکانات سامانه",

    aboutCard2Text:
      "پاسخ‌گویی به سؤالات، دسترسی به آیین‌نامه‌ها، تقویم آموزشی و اطلاعیه‌های دانشکده.",

    aboutCard3Title: "فناوری پروژه",

    aboutCard3Text:
      "طراحی رابط کاربری با HTML و CSS و پیاده‌سازی تعاملات با JavaScript؛ قابلیت اتصال به بک‌اند و سامانه RAG.",

    aboutFooter:
      "این پروژه با هدف بهبود تجربه دسترسی به اطلاعات آموزشی در دانشکده علوم ریاضی و کامپیوتر دانشگاه شهید چمران اهواز طراحی شده است.",

    dashboardEyebrow: "خدمات دانشکده",
    dashboardTitle: "چطور می‌توانم کمکتان کنم؟",

    dashboardDescription:
      "برای دسترسی سریع، یکی از موضوعات زیر را انتخاب کنید.",

    quick1: "تقویم آموزشی",
    quick1Desc: "تاریخ‌های مهم ترم",

    quick2: "انتخاب واحد",
    quick2Desc: "قوانین و راهنمای انتخاب واحد",

    quick3: "آیین‌نامه‌ها",
    quick3Desc: "قوانین و مقررات آموزشی",

    quick4: "اطلاعیه‌ها",
    quick4Desc: "اخبار و اطلاعیه‌های دانشکده",

    quick5: "معرفی استادان",
    quick5Desc: "اطلاعات اعضای هیئت علمی",

    quick6: "ارتباط با دانشکده",
    quick6Desc: "راه‌های ارتباط و پشتیبانی",

    faqEyebrow: "پرسش‌های متداول",
    faqTitle: "سؤالات پرتکرار دانشجویان",

    faq1: "تقویم آموزشی را از کجا پیدا کنم؟",
    faq1Answer:
      "می‌توانید از دستیار بخواهید تقویم آموزشی را برای شما پیدا کند. اطلاعات باید به اسناد رسمی دانشکده متصل شوند.",

    faq2: "چگونه از اطلاعیه‌های جدید مطلع شوم؟",
    faq2Answer:
      "از بخش اطلاعیه‌ها یا دستیار هوشمند برای جست‌وجوی اطلاعیه‌های منتشرشده استفاده کنید.",

    faq3: "آیا می‌توانم درباره آیین‌نامه‌ها سؤال بپرسم؟",
    faq3Answer:
      "بله، پس از اتصال سامانه به اسناد آیین‌نامه‌ها، می‌توانید درباره مفاد آن‌ها سؤال کنید.",

    faq4: "آیا دستیار به زبان انگلیسی هم پاسخ می‌دهد؟",
    faq4Answer:
      "رابط کاربری از زبان فارسی و انگلیسی پشتیبانی می‌کند. پاسخ انگلیسی نیز باید در سرویس بک‌اند پشتیبانی شود.",

    typing: "دستیار در حال پاسخ‌گویی است...",
    thinking: "در حال بررسی سؤال شما...",

    connectionError:
      "در حال حاضر امکان دریافت پاسخ از سرور وجود ندارد. لطفاً اتصال بک‌اند را بررسی کنید.",

    noHistory: "هنوز گفتگویی ذخیره نشده است.",
    delete: "حذف",
    historyTitle: "تاریخچه گفتگوها",
    historyDescription: "گفتگوهای ذخیره‌شده شما",

    fileSelected: "فایل انتخاب شد.",
    fileError: "برای بارگذاری واقعی فایل، باید آپلود در بک‌اند پیاده‌سازی شود.",

    sources: "منابع پاسخ:",
    close: "بستن",

    helpTitle: "راهنمای استفاده",
    helpWelcome: "به دستیار هوشمند دانشگاه خوش آمدید!",
    helpStep1Title: "شروع گفتگو",
    helpStep1Text: "برای شروع، سؤال یا درخواست خود را در کادر گفتگو وارد کنید تا دستیار هوشمند به شما پاسخ دهد.",
    helpStep2Title: "استفاده از امکانات",
    helpStep2Text: "می‌توانید برای دریافت توضیحات، کمک درسی، ایده‌پردازی و پاسخ به پرسش‌های دانشگاهی از دستیار استفاده کنید.",
    helpStep3Title: "تغییر زبان",
    helpStep3Text: "از قسمت تغییر زبان می‌توانید زبان رابط کاربری را بین فارسی و انگلیسی تغییر دهید.",
    helpContactTitle: "سؤال یا پیشنهاد بیشتری دارید؟",
    helpContactText: "برای اطلاعات بیشتر از طریق تلگرام با من در ارتباط باشید.",
    helpTelegram: "ارتباط در تلگرام",
    helpFooter: "ساخته‌شده برای تجربه بهتر شما ✦"

  },


  en: {

    brand: "Shahid Chamran University of Ahvaz",
    faculty: "Faculty of Mathematical Sciences and Computer Science",

    help: "Help",
    about: "About Project",
    language: "English",

    assistant: "Faculty AI Assistant",
    assistantDescription:
      "Your assistant for questions about the faculty and university",

    home: "Home",
    history: "Chat History",
    ready: "The system is ready to answer",

    eyebrow: "Faculty AI Assistant",
    heroTitle: "Your university questions,",
    heroEm: "answered faster and smarter",

    heroDescription:
      "Ask your questions to access academic regulations, the academic calendar, and faculty information.",

    tag1: "Smart Responses",
    tag2: "Reliable Sources",
    tag3: "Always Available",

    online: "Online",
    status: "Ready to assist",

    newChat: "Start New Chat",

    hello: "Hello!",
    welcome: "Welcome to the Faculty AI Assistant.",

    welcomeText:
      "Type your question below or choose one of the suggested questions.",

    question1: "What is the academic calendar for this semester?",
    question2: "What are the course registration requirements?",
    question3: "Where can I find the academic regulations?",
    question4: "What are the latest faculty announcements?",

    placeholder: "Type your question here...",

    disclaimer:
      "Please verify the assistant's answers using official sources and announcements.",

    footer1: "Faculty of Mathematical Sciences and Computer Science",

    footer2:
      "In collaboration with the Faculty of Mathematical Sciences and Computer Science",

    aboutEyebrow: "System Introduction",
    aboutTitle: "About the Project",

    aboutDescription:
      "The Faculty AI Assistant is a platform designed to provide faster and easier access to academic and university information.",

    aboutCard1Title: "Project Goal",

    aboutCard1Text:
      "To provide an intelligent platform for answering students' questions and offering easy access to university information.",

    aboutCard2Title: "System Features",

    aboutCard2Text:
      "Answering questions and providing access to academic regulations, the academic calendar, and faculty announcements.",

    aboutCard3Title: "Project Technologies",

    aboutCard3Text:
      "The user interface is developed with HTML and CSS, while JavaScript handles interactions. The system can be connected to a backend and a RAG system.",

    aboutFooter:
      "This project aims to improve access to academic information at the Faculty of Mathematical Sciences and Computer Science, Shahid Chamran University of Ahvaz.",

    dashboardEyebrow: "Faculty Services",
    dashboardTitle: "How can I help you?",

    dashboardDescription:
      "Choose one of the following topics for quick access.",

    quick1: "Academic Calendar",
    quick1Desc: "Important semester dates",

    quick2: "Course Registration",
    quick2Desc: "Registration rules and guide",

    quick3: "Academic Regulations",
    quick3Desc: "Academic rules and regulations",

    quick4: "Announcements",
    quick4Desc: "Faculty news and announcements",

    quick5: "Faculty Members",
    quick5Desc: "Academic staff information",

    quick6: "Contact the Faculty",
    quick6Desc: "Contact and support information",

    faqEyebrow: "Frequently Asked Questions",
    faqTitle: "Students' Frequently Asked Questions",

    faq1: "Where can I find the academic calendar?",
    faq1Answer:
      "You can ask the assistant to find the academic calendar. The system must be connected to official faculty documents.",

    faq2: "How can I find the latest announcements?",
    faq2Answer:
      "Use the announcements section or the AI assistant to search published announcements.",

    faq3: "Can I ask questions about academic regulations?",
    faq3Answer:
      "Yes. Once the system is connected to the regulations, you can ask questions about their contents.",

    faq4: "Does the assistant support English?",
    faq4Answer:
      "The user interface supports Persian and English. English responses must also be supported by the backend service.",

    typing: "Assistant is responding...",
    thinking: "Checking your question...",

    connectionError:
      "The server is currently unavailable. Please check the backend connection.",

    noHistory: "No saved conversations yet.",
    delete: "Delete",
    historyTitle: "Chat History",
    historyDescription: "Your saved conversations",

    fileSelected: "File selected.",
    fileError: "Backend implementation is required for actual file uploads.",

    sources: "Answer sources:",
    close: "Close",

    helpTitle: "User Guide",
    helpWelcome: "Welcome to the University AI Assistant!",
    helpStep1Title: "Start a Conversation",
    helpStep1Text: "To get started, enter your question or request in the chat box and the AI assistant will respond.",
    helpStep2Title: "Explore the Features",
    helpStep2Text: "You can use the assistant for explanations, study support, brainstorming, and answers to university-related questions.",
    helpStep3Title: "Change the Language",
    helpStep3Text: "Use the language switch to change the interface language between Persian and English.",
    helpContactTitle: "Have a question or suggestion?",
    helpContactText: "For more information, feel free to contact me on Telegram.",
    helpTelegram: "Contact on Telegram",
    helpFooter: "Made to create a better experience for you ✦"

  }

};


/* =====================================================
   4. HELPER FUNCTIONS
===================================================== */

function getTranslation(key) {
  return translations[currentLanguage][key] || key;
}

function setText(selector, value) {
  const element = document.querySelector(selector);

  if (element) {
    element.textContent = value;
  }
}

function setHTML(selector, value) {
  const element = document.querySelector(selector);

  if (element) {
    element.innerHTML = value;
  }
}

function saveHistory() {
  try {
    localStorage.setItem(
      HISTORY_KEY,
      JSON.stringify(conversations)
    );
  } catch (error) {
    console.error("Could not save conversation history:", error);
  }
}


/* =====================================================
   5. CHAT MESSAGE FUNCTIONS
===================================================== */

function addMessage(text, type, sources = []) {

  const message = document.createElement("div");

  message.className = `message ${type}`;

  const textElement = document.createElement("div");

  textElement.textContent = text;

  message.appendChild(textElement);

  if (Array.isArray(sources) && sources.length > 0) {

    const sourceList = document.createElement("div");

    sourceList.className = "source-list";

    const sourceTitle = document.createElement("strong");

    sourceTitle.textContent = getTranslation("sources");

    sourceList.appendChild(sourceTitle);

    sources.forEach(source => {

      if (!source.url) return;

      try {

        const url = new URL(source.url);

        if (!["http:", "https:"].includes(url.protocol)) {
          return;
        }

        const link = document.createElement("a");

        link.href = url.href;

        link.textContent = source.title || "View source";

        link.target = "_blank";

        link.rel = "noopener noreferrer";

        sourceList.appendChild(link);

      } catch (error) {
        console.warn("Invalid source URL:", source.url);
      }

    });

    if (sourceList.children.length > 1) {
      message.appendChild(sourceList);
    }

  }

  chatContent.appendChild(message);

  chatContent.scrollTop = chatContent.scrollHeight;

}


function showTyping() {

  removeTyping();

  const typing = document.createElement("div");

  typing.className = "typing-message";

  typing.id = "typingIndicator";

  const label = document.createElement("span");

  label.textContent = getTranslation("typing");

  const dots = document.createElement("div");

  dots.className = "typing-dots";

  for (let i = 0; i < 3; i++) {

    const dot = document.createElement("span");

    dots.appendChild(dot);

  }

  typing.append(label, dots);

  chatContent.appendChild(typing);

  chatContent.scrollTop = chatContent.scrollHeight;

}


function removeTyping() {

  const typing = document.getElementById("typingIndicator");

  if (typing) {
    typing.remove();
  }

}


/* =====================================================
   6. CONVERSATION HISTORY
===================================================== */

function saveCurrentConversation() {

  if (!currentConversation.length) return;

  const firstMessage = currentConversation.find(
    message => message.role === "user"
  );

  if (!firstMessage) return;

  if (!activeConversationId) {
    activeConversationId = Date.now();
  }

  const conversation = {

    id: activeConversationId,

    title: firstMessage.content.slice(0, 45),

    date: new Date().toLocaleString(),

    messages: [...currentConversation]

  };

  const index = conversations.findIndex(
    item => item.id === activeConversationId
  );

  if (index >= 0) {

    conversations[index] = conversation;

  } else {

    conversations.unshift(conversation);

  }

  conversations.sort((a, b) => b.id - a.id);

  conversations = conversations.slice(0, 30);

  saveHistory();

}


function renderHistory() {

  if (!historyList) return;

  historyList.innerHTML = "";

  if (conversations.length === 0) {

    const empty = document.createElement("p");

    empty.className = "history-empty";

    empty.textContent = getTranslation("noHistory");

    historyList.appendChild(empty);

    return;

  }

  conversations.forEach(conversation => {

    const item = document.createElement("div");

    item.className = "history-entry";

    const openButton = document.createElement("button");

    openButton.className = "history-open";

    openButton.textContent = conversation.title;

    openButton.addEventListener("click", () => {

      currentConversation = [...conversation.messages];

      activeConversationId = conversation.id;

      chatContent.innerHTML = "";

      currentConversation.forEach(message => {

        addMessage(
          message.content,
          message.role === "user" ? "user" : "assistant",
          message.sources || []
        );

      });

      closeHistoryModal();

      document.getElementById("home")?.scrollIntoView({
        behavior: "smooth"
      });

    });

    const deleteButton = document.createElement("button");

    deleteButton.className = "history-delete";

    deleteButton.textContent = getTranslation("delete");

    deleteButton.addEventListener("click", () => {

      conversations = conversations.filter(
        item => item.id !== conversation.id
      );

      if (activeConversationId === conversation.id) {
        activeConversationId = null;
        currentConversation = [];
      }

      saveHistory();

      renderHistory();

    });

    item.append(openButton, deleteButton);

    historyList.appendChild(item);

  });

}


function openHistoryModal() {

  if (!historyModal) {

    alert(
      getTranslation("noHistory")
    );

    return;

  }

  renderHistory();

  historyModal.classList.add("active");

  historyModal.setAttribute("aria-hidden", "false");

}


function closeHistoryModal() {

  if (!historyModal) return;

  historyModal.classList.remove("active");

  historyModal.setAttribute("aria-hidden", "true");

}


/* =====================================================
   7. SEND QUESTION
===================================================== */

let requestInProgress = false;

async function sendQuestion(question) {

  const cleanQuestion = question.trim();

  if (!cleanQuestion || requestInProgress) return;

  requestInProgress = true;

  if (suggestions) {
    suggestions.hidden = true;
  }

  addMessage(cleanQuestion, "user");

  currentConversation.push({

    role: "user",

    content: cleanQuestion

  });

  saveCurrentConversation();

  questionInput.value = "";

  showTyping();

  if (chatForm) {
    chatForm.classList.add("loading");
  }

  try {

    /*
      این مسیر نمونه است.

      برای دریافت پاسخ واقعی باید بک‌اند
      و سامانه RAG راه‌اندازی شده باشند.
    */

    const response = await fetch("/api/chat", {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({

        question: cleanQuestion,

        language: currentLanguage,

        history: currentConversation.slice(-10)

      })

    });

    if (!response.ok) {
      throw new Error("Backend connection failed");
    }

    const data = await response.json();

    if (
      typeof data.answer !== "string" ||
      !data.answer.trim()
    ) {
      throw new Error("Invalid server response");
    }

    removeTyping();

    const sources = Array.isArray(data.sources)
      ? data.sources
      : [];

    addMessage(
      data.answer,
      "assistant",
      sources
    );

    currentConversation.push({

      role: "assistant",

      content: data.answer,

      sources: sources

    });

    saveCurrentConversation();

  } catch (error) {

    console.error("Chat error:", error);

    removeTyping();

    addMessage(
      getTranslation("connectionError"),
      "assistant"
    );

    currentConversation.push({

      role: "assistant",

      content: getTranslation("connectionError")

    });

    saveCurrentConversation();

  } finally {

    requestInProgress = false;

    if (chatForm) {
      chatForm.classList.remove("loading");
    }

    questionInput.focus();

  }

}


/* =====================================================
   8. CHAT FORM EVENTS
===================================================== */

if (chatForm) {

  chatForm.addEventListener("submit", event => {

    event.preventDefault();

    sendQuestion(questionInput.value);

  });

}


/* =====================================================
   9. SUGGESTIONS AND QUICK CARDS
===================================================== */

/*
  از event delegation استفاده شده تا بعد از شروع
  گفتگوی جدید نیز دکمه‌های پیشنهاد کار کنند.
*/

chatContent.addEventListener("click", event => {

  const suggestion = event.target.closest(".suggestion");

  if (!suggestion) return;

  sendQuestion(
    suggestion.dataset.question ||
    suggestion.textContent
  );

});


document.querySelectorAll(".quick-card").forEach(card => {

  card.addEventListener("click", () => {

    sendQuestion(card.dataset.question || "");

    document.getElementById("home")?.scrollIntoView({
      behavior: "smooth"
    });

  });

});


/* =====================================================
   10. NEW CHAT
===================================================== */

if (newChatBtn) {

  newChatBtn.addEventListener("click", () => {

    if (requestInProgress) return;

    currentConversation = [];

    activeConversationId = null;

    chatContent.innerHTML = welcomeMarkup;

    questionInput.value = "";

    if (suggestions) {
      suggestions.hidden = false;
    }

    applyLanguage(currentLanguage);

    chatContent.scrollTop = 0;

    questionInput.focus();

  });

}


/* =====================================================
   11. MOBILE MENU
===================================================== */

if (mobileMenu && sidebar) {
  mobileMenu.addEventListener("click", () => {
    sidebar.classList.toggle("open");
  });

  // Close the mobile drawer when the dimmed backdrop is clicked.
  const layout = document.querySelector(".layout");
  layout?.addEventListener("click", (event) => {
    if (event.target === layout && sidebar.classList.contains("open")) {
      sidebar.classList.remove("open");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") sidebar.classList.remove("open");
  });
}

/* =====================================================
   12. HISTORY BUTTON EVENTS
===================================================== */

if (historyBtn) {
  historyBtn.addEventListener("click", () => {
    openHistoryModal();
  });
}

if (historyClose) {

  historyClose.addEventListener("click", closeHistoryModal);

}

if (historyOverlay) {

  historyOverlay.addEventListener("click", closeHistoryModal);

}


/* =====================================================
   13. FILE ATTACHMENT
===================================================== */

if (attachBtn && fileInput) {

  attachBtn.addEventListener("click", () => {

    fileInput.click();

  });

  fileInput.addEventListener("change", () => {

    if (!fileInput.files.length) return;

    const file = fileInput.files[0];

    const maxSize = 10 * 1024 * 1024;

    if (file.size > maxSize) {

      alert(
        currentLanguage === "fa"
          ? "حجم فایل نباید بیشتر از ۱۰ مگابایت باشد."
          : "File size must not exceed 10 MB."
      );

      fileInput.value = "";

      return;

    }

    alert(
      currentLanguage === "fa"
        ? `فایل «${file.name}» انتخاب شد. ${getTranslation("fileError")}`
        : `File "${file.name}" selected. ${getTranslation("fileError")}`
    );

  });

}


/* =====================================================
   14. LANGUAGE SWITCHING
===================================================== */

function applyLanguage(language) {

  if (!translations[language]) return;

  currentLanguage = language;

  localStorage.setItem("facultyLanguage", language);

  const t = translations[language];

  const isEnglish = language === "en";

  document.documentElement.lang = language;

  document.documentElement.dir = isEnglish ? "ltr" : "rtl";


  // Header

  setText(".brand strong", t.brand);

  setText(".brand span", t.faculty);

  const helpLink = document.querySelector(
    '.top-links a[href="#help"]'
  );

  if (helpLink) {
    helpLink.innerHTML =
      `${t.help} <span>${isEnglish ? "?" : "⌘"}</span>`;
  }

  const aboutLink = document.querySelector(
    '.top-links a[href="#about"]'
  );

  if (aboutLink) {
    aboutLink.innerHTML =
      `${t.about} <span>ⓘ</span>`;
  }

  if (languageBtn) {
    languageBtn.innerHTML =
      `${t.language} <span>${isEnglish ? "FA" : "EN"}</span>`;
  }


  // Sidebar

  // Home Sidebar Item
setHTML(
  '.side-nav a[href="#home"]',
  `<span class="nav-icon">⌂</span>${t.home}`
);

  setHTML(
    ".assistant-profile h2",
    isEnglish ? "Faculty AI<br>Assistant" : "دستیار هوشمند<br>دانشکده"
  );

  setText(".assistant-profile p", t.assistantDescription);

const helpSidebarItem = document.getElementById("helpSidebarItem");

if (helpSidebarItem) {
  helpSidebarItem.innerHTML =
    `<span class="nav-icon">▤</span>${t.help}`;
}

  if (historyBtn) {
    historyBtn.innerHTML =
      `<span class="nav-icon">◷</span>${t.history}`;
  }

  setHTML(
    '.side-nav a[href="#about"]',
    `<span class="nav-icon">ⓘ</span>${t.about}`
  );

  setHTML(
    ".sidebar-bottom",
    `<span class="pulse"></span>${t.ready}`
  );


  // Hero

  setText(".hero .eyebrow", t.eyebrow);

  setHTML(
    ".hero h1",
    `${t.heroTitle}<br><em>${t.heroEm}</em>`
  );

  setText(".hero-copy > p", t.heroDescription);

  setHTML(
    ".hero-tags",
    `
      <span>${t.tag1}</span>
      <span>${t.tag2}</span>
      <span>${t.tag3}</span>
    `
  );


  // Chat Toolbar

  setHTML(
    ".status",
    `<span class="pulse"></span>
    <strong>${t.online}</strong>
    <span>•</span>
    ${t.status}`
  );

  if (newChatBtn) {
    newChatBtn.innerHTML =
      `<span>⟳</span>${t.newChat}`;
  }


  // Welcome Message

  setText(".welcome-message h2", t.hello);

  setText(".welcome-message strong", t.welcome);

  setText(".welcome-message p", t.welcomeText);


  // Suggested Questions

  const questions = [
    t.question1,
    t.question2,
    t.question3,
    t.question4
  ];

  document.querySelectorAll(".suggestion").forEach((button, index) => {

    if (!questions[index]) return;

    button.dataset.question = questions[index];

    const text = button.querySelector("span:last-child");

    if (text) {
      text.textContent = questions[index];
    }

  });


  // Input

  if (questionInput) {
    questionInput.placeholder = t.placeholder;
  }

  setText(".disclaimer", t.disclaimer);


  // Footer

  const footerFirst = document.querySelector(
    ".footer span:first-child"
  );

  if (footerFirst) {
    footerFirst.innerHTML =
      `${t.footer1} <b>|</b> ${t.brand}`;
  }

  const footerLast = document.querySelector(
    ".footer span:last-child"
  );

  if (footerLast) {
    footerLast.innerHTML =
      `${t.footer2} <b class="heart">♡</b>`;
  }


  // About Project

  setText("#aboutEyebrow", t.aboutEyebrow);

  setText("#aboutTitle", t.aboutTitle);

  setText("#aboutDescription", t.aboutDescription);

  setText("#aboutCard1Title", t.aboutCard1Title);

  setText("#aboutCard1Text", t.aboutCard1Text);

  setText("#aboutCard2Title", t.aboutCard2Title);

  setText("#aboutCard2Text", t.aboutCard2Text);

  setText("#aboutCard3Title", t.aboutCard3Title);

  setText("#aboutCard3Text", t.aboutCard3Text);

  setText("#aboutFooter", t.aboutFooter);


  // Dashboard

  setText(".dashboard-heading .eyebrow", t.dashboardEyebrow);

  setText(".dashboard-heading h2", t.dashboardTitle);

  setText(".dashboard-heading p", t.dashboardDescription);


  const quickCards = document.querySelectorAll(".quick-card");

  const quickTitles = [
    t.quick1,
    t.quick2,
    t.quick3,
    t.quick4,
    t.quick5,
    t.quick6
  ];

  const quickDescriptions = [
    t.quick1Desc,
    t.quick2Desc,
    t.quick3Desc,
    t.quick4Desc,
    t.quick5Desc,
    t.quick6Desc
  ];

  const quickQuestions = [
    t.question1,
    t.question2,
    t.question3,
    t.question4,
    isEnglish
      ? "Tell me about the faculty members."
      : "اطلاعات استادان دانشکده را می‌خواهم.",
    isEnglish
      ? "How can I contact the faculty?"
      : "راه‌های ارتباط با بخش آموزش دانشکده چیست؟"
  ];

  quickCards.forEach((card, index) => {

    if (!quickTitles[index]) return;

    const title = card.querySelector("strong");

    const description = card.querySelector("small");

    if (title) {
      title.textContent = quickTitles[index];
    }

    if (description) {
      description.textContent = quickDescriptions[index];
    }

    card.dataset.question = quickQuestions[index];

  });


  // FAQ

  setText(".faq-heading .eyebrow", t.faqEyebrow);

  setText(".faq-heading h2", t.faqTitle);

  const faqItems = document.querySelectorAll(".faq-item");

  const faqQuestions = [t.faq1, t.faq2, t.faq3, t.faq4];

  const faqAnswers = [
    t.faq1Answer,
    t.faq2Answer,
    t.faq3Answer,
    t.faq4Answer
  ];

  faqItems.forEach((item, index) => {

    if (!faqQuestions[index]) return;

    setTextFromElement(item.querySelector("summary"), faqQuestions[index]);

    setTextFromElement(item.querySelector("p"), faqAnswers[index]);

  });


  // History
  setText(".history-content h2", t.historyTitle);
  setText(".history-content > p", t.historyDescription);
  if (historyModal && historyModal.classList.contains("active")) {
    renderHistory();
  }

  // Help modal
  setText("#helpModal .help-modal-header h2", t.helpTitle);
  setText("#helpModal .help-modal-header > p", t.helpWelcome);
  const helpItems = document.querySelectorAll("#helpModal .help-item");
  const helpTranslations = [
    [t.helpStep1Title, t.helpStep1Text],
    [t.helpStep2Title, t.helpStep2Text],
    [t.helpStep3Title, t.helpStep3Text]
  ];
  helpItems.forEach((item, index) => {
    if (!helpTranslations[index]) return;
    setTextFromElement(item.querySelector("h3"), helpTranslations[index][0]);
    setTextFromElement(item.querySelector("p"), helpTranslations[index][1]);
  });
  setText("#helpModal .help-contact h3", t.helpContactTitle);
  setText("#helpModal .help-contact p", t.helpContactText);
  setText("#helpModal .telegram-btn span:first-child", t.helpTelegram);
  setText("#helpModal .help-modal-footer", t.helpFooter);

  // Update document direction and language
  document.body.classList.toggle("english-mode", isEnglish);

}


function setTextFromElement(element, value) {

  if (element) {
    element.textContent = value;
  }

}


/* =====================================================
   15. LANGUAGE BUTTON
===================================================== */

if (languageBtn) {

  languageBtn.addEventListener("click", () => {

    applyLanguage(
      currentLanguage === "fa" ? "en" : "fa"
    );

  });

}


/* =====================================================
   16. DARK / LIGHT MODE
===================================================== */

const THEME_STORAGE_KEY = "facultyTheme";

function applyTheme(theme) {
  const selectedTheme = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = selectedTheme;

  if (themeIcon) {
    themeIcon.textContent = selectedTheme === "dark" ? "☀" : "☾";
  }

  if (themeToggle) {
    const isDark = selectedTheme === "dark";
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
    themeToggle.setAttribute("title", isDark ? "Light mode" : "Dark mode");
    themeToggle.setAttribute("aria-pressed", String(isDark));
  }

  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  if (themeColorMeta) {
    themeColorMeta.content = selectedTheme === "dark" ? "#14211F" : "#D7C3F1";
  }

  try {
    localStorage.setItem(THEME_STORAGE_KEY, selectedTheme);
  } catch (error) {
    console.warn("Theme preference could not be saved:", error);
  }
}

let initialTheme = "light";
try {
  initialTheme = localStorage.getItem(THEME_STORAGE_KEY) || "light";
} catch (error) {
  console.warn("Theme preference could not be loaded:", error);
}

applyTheme(initialTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const activeTheme = document.documentElement.dataset.theme || "light";
    applyTheme(activeTheme === "dark" ? "light" : "dark");
  });
}


/* =====================================================
   17. ABOUT PROJECT MODAL
===================================================== */

function openAboutModal(event) {

  if (event) {
    event.preventDefault();
  }

  if (!aboutModal) return;

  aboutModal.classList.add("active");

  aboutModal.setAttribute("aria-hidden", "false");

  document.body.classList.add("modal-open");

  aboutClose?.focus();

}


function closeAboutModal() {
  if (!aboutModal) return;
  aboutModal.classList.remove("active");
  aboutModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}


aboutLinks.forEach(link => {

  link.addEventListener("click", openAboutModal);

});


if (aboutClose) {

  aboutClose.addEventListener("click", closeAboutModal);

}

if (aboutOverlay) {

  aboutOverlay.addEventListener("click", closeAboutModal);

}


/* =====================================================
  18. KEYBOARD EVENTS
===================================================== */

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {

    closeAboutModal();

    closeHistoryModal();

  }

});


/* =====================================================
  19. INITIALIZE APPLICATION
===================================================== */

applyLanguage(currentLanguage);

console.log("Faculty AI Assistant initialized successfully.");

// Help modal: open from the sidebar and close by button, backdrop, or Escape.
const helpModal = document.getElementById("helpModal");
const closeHelpModal = document.getElementById("closeHelpModal");
const helpSidebarItem = document.getElementById("helpSidebarItem");
let previouslyFocusedElement = null;

function openHelpModal(event) {
  event?.preventDefault();
  if (!helpModal) return;

  previouslyFocusedElement = document.activeElement;
  helpModal.classList.add("active");
  helpModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  closeHelpModal?.focus();
}

function closeHelpModalFn() {
  if (!helpModal) return;

  helpModal.classList.remove("active");
  helpModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  previouslyFocusedElement?.focus?.();
}

helpSidebarItem?.addEventListener("click", openHelpModal);
closeHelpModal?.addEventListener("click", closeHelpModalFn);

// Clicking the dimmed backdrop closes the dialog; clicking inside does not.
helpModal?.addEventListener("click", event => {
  if (event.target === helpModal) closeHelpModalFn();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && helpModal?.classList.contains("active")) {
    closeHelpModalFn();
  }
});
