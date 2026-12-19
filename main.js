const PAGES = [
    { file: "index.html", label: "Home", key: "home" },
    { file: "faq.html", label: "All FAQs", key: "faq" },
    { file: "popular.html", label: "Popular", key: "popular" },
    { file: "topics.html", label: "By Topic", key: "topics" },
    { file: "contact.html", label: "Contact & Ask", key: "contact" },
];

function renderLayout() {
    const active = document.body.dataset.page;
    const links = PAGES.map(p =>
        `<li><a href="${p.file}" ${p.key === active ? 'class="active" aria-current="page"' : ""}>${p.label}</a></li>`
    ).join("");

    document.getElementById("site-header").innerHTML = `
  <div class="container header-inner">
    <a class="brand" href="index.html">${ORG_NAME} Help Centre</a>
    <button id="nav-toggle" class="nav-toggle" aria-label="Toggle menu" aria-expanded="false">☰</button>
    <nav id="main-nav" aria-label="Main"><ul>${links}</ul></nav>
  </div>`;

    if (active !== "home") {
        const back = document.createElement("a");
        back.href = "index.html";
        back.className = "back-link container";
        back.textContent = "← Back to Help Centre home";
        document.getElementById("site-header").after(back);
    }

    document.getElementById("site-footer").innerHTML = `
    <div class="container">
      <p>Information provided by <strong>${ORG_NAME}</strong>.</p>
      <p>&copy; ${new Date().getFullYear()} ${ORG_NAME}. All rights reserved.</p>
    </div>`;

    document.getElementById("nav-toggle").addEventListener("click", e => {
        const nav = document.getElementById("main-nav");
        const open = nav.classList.toggle("open");
        e.currentTarget.setAttribute("aria-expanded", open);
    });
}

function formatDate(iso) {
    return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

function createFaqItem(f) {
    const item = document.createElement("div");
    item.className = "faq-item";
    item.innerHTML = `
      <h3><button class="faq-question" aria-expanded="false" aria-controls="ans-${f.id}">
        <span></span><span class="icon" aria-hidden="true">+</span></button></h3>
      <div class="faq-answer" id="ans-${f.id}" hidden>
        <p class="answer-text"></p>
        <p class="meta"><span class="tag"></span> Last updated: ${formatDate(f.updated)}</p>
      </div>`;
    item.querySelector(".faq-question span").textContent = f.q;
    item.querySelector(".answer-text").textContent = f.a;
    item.querySelector(".tag").textContent = f.category;

    const btn = item.querySelector(".faq-question");
    const panel = item.querySelector(".faq-answer");
    btn.addEventListener("click", () => {
        const open = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", !open);
        panel.hidden = open;
        btn.querySelector(".icon").textContent = open ? "+" : "−";
    });
    return item;
}

function renderList(container, list) {
    container.innerHTML = "";
    list.forEach(f => container.appendChild(createFaqItem(f)));
}

function initHome() {
    const recent = [...FAQS].sort((a, b) => b.updated.localeCompare(a.updated)).slice(0, 4);
    document.getElementById("recent-list").innerHTML = recent.map(f =>
        `<li><a href="faq.html?q=${encodeURIComponent(f.q)}">${f.q}</a>
         <span class="date">Updated ${formatDate(f.updated)}</span></li>`).join("");

    document.getElementById("category-cards").innerHTML = CATEGORIES.map(c =>
        `<a class="card" href="faq.html?cat=${encodeURIComponent(c)}"><h3>${c}</h3>
         <p>${FAQS.filter(f => f.category === c).length} questions</p></a>`).join("");
}

function initFaq() {
    const list = document.getElementById("faq-list");
    const search = document.getElementById("search");
    const chips = document.getElementById("category-chips");
    const status = document.getElementById("result-count");
    const params = new URLSearchParams(location.search);
    let selected = params.get("cat") || "All";
    search.value = params.get("q") || "";

    ["All", ...CATEGORIES].forEach(c => {
        const b = document.createElement("button");
        b.className = "chip"; b.textContent = c; b.dataset.cat = c;
        b.addEventListener("click", () => { selected = c; update(); });
        chips.appendChild(b);
    });

    function update() {
        const term = search.value.trim().toLowerCase();
        const results = FAQS.filter(f =>
            (selected === "All" || f.category === selected) &&
            (!term || f.q.toLowerCase().includes(term) || f.a.toLowerCase().includes(term)));
        chips.querySelectorAll(".chip").forEach(b => {
            const on = b.dataset.cat === selected;
            b.classList.toggle("selected", on);
            b.setAttribute("aria-pressed", on);
        });
        renderList(list, results);
        status.textContent = results.length
            ? `${results.length} question${results.length > 1 ? "s" : ""} found`
            : "No questions match your search. Try another keyword or ask us on the Contact page.";
    }
    search.addEventListener("input", update);
    update();
}

function initPopular() {
    const top = [...FAQS].sort((a, b) => b.views - a.views).slice(0, 5);
    renderList(document.getElementById("popular-list"), top);
}

function initTopics() {
    const root = document.getElementById("topics-root");
    AUDIENCES.forEach(a => {
        const sec = document.createElement("section");
        sec.className = "topic-group";
        sec.innerHTML = `<h2>${a}</h2><div></div>`;
        renderList(sec.querySelector("div"), FAQS.filter(f => f.audience === a));
        root.appendChild(sec);
    });
}

function initContact() {
    document.getElementById("contact-details").innerHTML = `
      <li><strong>Email:</strong> <a href="mailto:${CONTACT.email}">${CONTACT.email}</a></li>
      <li><strong>Phone:</strong> ${CONTACT.phone}</li>
      <li><strong>Hours:</strong> ${CONTACT.hours}</li>
      <li><strong>Address:</strong> ${CONTACT.address}</li>`;

    const sel = document.getElementById("category");
    CATEGORIES.concat("Other").forEach(c => sel.add(new Option(c, c)));

    const form = document.getElementById("question-form");
    const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

    function setError(id, msg) {
        document.getElementById(id + "-error").textContent = msg;
        document.getElementById(id).classList.toggle("invalid", !!msg);
    }

    form.addEventListener("submit", e => {
        e.preventDefault();
        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const category = form.category.value;
        const question = form.question.value.trim();

        setError("name", name ? "" : "Please enter your name.");
        setError("email", !email ? "Email is required." : emailOk(email) ? "" : "Enter a valid email like name@example.com");
        setError("category", category ? "" : "Please choose a category.");
        setError("question", question.length >= 10 ? "" : "Please write at least 10 characters.");

        if (form.querySelector(".invalid")) return;

        const saved = JSON.parse(localStorage.getItem("submittedQuestions") || "[]");
        saved.push({ name, email, category, question, date: new Date().toISOString() });
        localStorage.setItem("submittedQuestions", JSON.stringify(saved));

        form.reset();
        const msg = document.getElementById("confirmation");
        msg.hidden = false;
        msg.textContent = `Thank you, ${name}! Your question was received. We'll reply to ${email} soon.`;
        msg.scrollIntoView({ behavior: "smooth", block: "center" });
    });
}

document.addEventListener("DOMContentLoaded", () => {
    renderLayout();
    const init = { home: initHome, faq: initFaq, popular: initPopular, topics: initTopics, contact: initContact };
    init[document.body.dataset.page]?.();
});