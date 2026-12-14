/* 진진 jinjin — interactions & KO/EN switching */
(function () {
  "use strict";

  var I18N = {
    ko: {
      "meta.title": "진진 jinjin — 글로벌 비즈니스 & AI 전환(AX) 스튜디오",
      "meta.desc":
        "진진(jinjin)은 한국과 스페인을 잇는 글로벌 비즈니스와 조직의 일하는 방식을 바꾸는 AX(AI 전환)를 함께 설계하는 스튜디오입니다.",
      "a11y.skip": "본문으로 건너뛰기",
      "a11y.menu": "메뉴 열기",

      "nav.services": "서비스",
      "nav.approach": "접근 방식",
      "nav.about": "소개",
      "nav.contact": "문의",
      "nav.cta": "프로젝트 문의",

      "marquee.items":
        "AX 컨설팅|업무 자동화|AI 에이전트|전시 · 컨벤션|B2B 매칭|브랜드 디자인|디지털 마케팅|한국 ↔ 스페인",

      "hero.eyebrow": "Global Business & AI Transformation Studio",
      "hero.line1": "국경을 넘는 사업,",
      "hero.line2": "경계를 허무는 <em>AI</em>.",
      "hero.lead":
        "진진은 한국과 스페인을 잇는 글로벌 비즈니스와, 조직이 일하는 방식을 바꾸는 AX(AI 전환)를 함께 설계하는 스튜디오입니다. 낯선 시장과 반복되는 업무, 두 가지를 동시에 정리합니다.",
      "hero.cta1": "프로젝트 문의",
      "hero.cta2": "서비스 보기",
      "hero.fact1k": "한국어 · English · Español",
      "hero.fact1v": "3개 언어로 직접 소통합니다",
      "hero.fact2k": "Seoul ↔ Madrid · Barcelona",
      "hero.fact2v": "한–스페인 양방향 프로젝트",
      "hero.fact3k": "Strategy → Build",
      "hero.fact3v": "기획에서 실행·정착까지",

      "services.eyebrow": "01 — Services",
      "services.title": "세 가지 축으로,<br />사업의 속도를 바꿉니다.",
      "services.lead":
        "보고서로 끝나지 않습니다. 실제 업무에 붙는 자동화와, 실제로 만나는 사람과 시장을 함께 만듭니다.",

      "svc1.title": "AX · AI 업무 자동화 컨설팅",
      "svc1.desc":
        "기업과 1인 사업자에게 맞는 AI 워크플로우를 설계합니다. 반복 업무를 줄이고, 판단에 필요한 정보가 제때 도착하게 만듭니다.",
      "svc1.b1": "업무 진단과 AI 워크플로우 설계",
      "svc1.b2": "에이전트 시스템 구축 — 문서·메일·리서치 자동화",
      "svc1.b3": "실무자 대상 프롬프트·도구 교육",
      "svc1.b4": "Notion · Slack · Google Workspace 연동",
      "svc1.t1": "워크플로우 설계",
      "svc1.t2": "에이전트",
      "svc1.t3": "교육 · 정착",

      "svc2.title": "한–스페인 글로벌 비즈니스 · 전시·행사",
      "svc2.desc":
        "스페인·유럽 진출과 방한 사절단, B2B 매칭을 처음부터 끝까지 함께합니다. 현지 기관·기업과의 대화를 세 개 언어로 직접 이어갑니다.",
      "svc2.b1": "진출 · 방한 사절단 · B2B 매칭",
      "svc2.b2": "리테일 · 항만·물류 · 산업 전시 및 컨벤션 기획",
      "svc2.b3": "통역 · 의전 · 현장 운영",
      "svc2.b4": "시장 조사와 파트너 발굴",
      "svc2.t1": "3개 언어",
      "svc2.t2": "현지 네트워크",
      "svc2.t3": "현장 운영",

      "svc3.title": "브랜드 디자인 · 디지털 마케팅",
      "svc3.desc":
        "처음 만나는 사람에게 신뢰를 주도록, 브랜드의 아이덴티티와 웹·콘텐츠를 정리합니다.",
      "svc3.b1": "브랜드 아이덴티티 · 시각 디자인",
      "svc3.b2": "웹사이트 · 랜딩페이지 제작",
      "svc3.b3": "콘텐츠 전략과 채널 운영",
      "svc3.b4": "광고 · 캠페인 기획",
      "svc3.t1": "브랜딩",
      "svc3.t2": "웹",
      "svc3.t3": "콘텐츠",

      "approach.eyebrow": "02 — Approach",
      "approach.title": "일하는 방식은<br />네 단계입니다.",
      "approach.note":
        "프로젝트 규모와 기간은 진단 결과에 맞춰 제안합니다. 짧은 자문부터 상시 운영까지.",
      "step1.title": '진단 <span class="step__en">Diagnose</span>',
      "step1.desc": "현장 인터뷰와 데이터로, 어디서 시간이 새는지 찾습니다.",
      "step2.title": '설계 <span class="step__en">Design</span>',
      "step2.desc":
        "도구를 먼저 고르지 않습니다. 일의 흐름과 의사결정 구조를 먼저 그립니다.",
      "step3.title": '구축 <span class="step__en">Build</span>',
      "step3.desc":
        "실제 업무에 붙는 자동화·에이전트·콘텐츠를 만들고 함께 써 봅니다.",
      "step4.title": '정착 <span class="step__en">Enable</span>',
      "step4.desc": "쓰는 사람이 남도록, 교육과 운영 매뉴얼까지 넘깁니다.",

      "about.eyebrow": "03 — About",
      "about.title": "현장을 아는 사람이<br />설계합니다.",
      "about.p1":
        "진진은 박은진이 운영하는 글로벌 비즈니스 & AX 스튜디오입니다. 모듈러 주택 제조사에서 운영이사(COO)로 원가·견적·생산·수출을 총괄하며, 전사 시스템과 업무 자동화를 직접 만들어 왔습니다.",
      "about.p2":
        "한국과 스페인을 오가며 스페인 상공회의소·지역개발기관과 함께하는 전시·방한 미션 프로젝트를 기획·운영하고 있습니다. 국내 AX 파트너십과 AI 에이전트 구축 자문에도 참여해 왔습니다.",
      "about.l1k": "도메인",
      "about.l1v": "제조 · 물류 · 리테일 · 공공 분야 실무",
      "about.l2k": "언어",
      "about.l2v": "한국어 · 영어 · 스페인어 비즈니스 커뮤니케이션",
      "about.l3k": "범위",
      "about.l3v": "기획부터 실행·운영까지 한 팀으로",
      "about.l4k": "원칙",
      "about.l4v": "AI 도구 도입에서 끝내지 않고, 조직에 정착할 때까지",

      "contact.eyebrow": "04 — Contact",
      "contact.title": "지금 하고 있는 일을<br />들려주세요.",
      "contact.lead":
        "프로젝트 문의, 협업 제안, 강연·자문 요청 모두 이메일로 받습니다. 확인하는 대로 답장 드리겠습니다.",
      "contact.button": "이메일 보내기",
      "contact.note":
        "한국어 · English · Español 모두 가능합니다. — 서울 · 마드리드 · 바르셀로나",

      "footer.copy": "© 2026 진진 (jinjin)",
      "footer.ceo": "대표 박은진",
      "footer.reg": "사업자등록번호 375-53-01141"
    },

    en: {
      "meta.title": "jinjin — Global Business & AI Transformation Studio",
      "meta.desc":
        "jinjin is a Seoul-based studio connecting Korean and Spanish markets, and redesigning the way teams work with AI (AX) — from strategy to daily adoption.",
      "a11y.skip": "Skip to content",
      "a11y.menu": "Open menu",

      "nav.services": "Services",
      "nav.approach": "Approach",
      "nav.about": "About",
      "nav.contact": "Contact",
      "nav.cta": "Start a project",

      "marquee.items":
        "AX consulting|Workflow automation|AI agents|Exhibitions & events|B2B matching|Brand design|Digital marketing|Korea ↔ Spain",

      "hero.eyebrow": "Global Business & AI Transformation Studio",
      "hero.line1": "Business across borders,",
      "hero.line2": "AI beyond <em>busywork</em>.",
      "hero.lead":
        "jinjin is a studio that designs two things at once: growth between Korea and Spain, and the way a team actually works with AI. Unfamiliar markets and repetitive work — solved together.",
      "hero.cta1": "Start a project",
      "hero.cta2": "See services",
      "hero.fact1k": "Korean · English · Español",
      "hero.fact1v": "We work in all three, directly",
      "hero.fact2k": "Seoul ↔ Madrid · Barcelona",
      "hero.fact2v": "Projects running both ways",
      "hero.fact3k": "Strategy → Build",
      "hero.fact3v": "From the plan to adoption",

      "services.eyebrow": "01 — Services",
      "services.title": "Three practices,<br />one faster business.",
      "services.lead":
        "We don't stop at a deck. We build the automation that lands in daily work — and the rooms where you meet real buyers.",

      "svc1.title": "AX & AI Workflow Consulting",
      "svc1.desc":
        "AI workflows shaped around how your company already works — for teams and solo operators alike. Less repetitive work, better information when a decision is made.",
      "svc1.b1": "Workflow audit and AI process design",
      "svc1.b2": "Agent systems — documents, email, research",
      "svc1.b3": "Prompt and tool training for your team",
      "svc1.b4": "Notion · Slack · Google Workspace integration",
      "svc1.t1": "Workflow design",
      "svc1.t2": "Agents",
      "svc1.t3": "Training & adoption",

      "svc2.title": "Korea–Spain Business, Exhibitions & Events",
      "svc2.desc":
        "Market entry into Spain and Europe, inbound delegations, and B2B matching — end to end. We hold the conversation with local institutions and companies in three languages.",
      "svc2.b1": "Market entry · inbound delegations · B2B matching",
      "svc2.b2": "Retail, port & logistics, and industry exhibitions and conventions",
      "svc2.b3": "Interpretation, protocol, and on-site operations",
      "svc2.b4": "Market research and partner sourcing",
      "svc2.t1": "Three languages",
      "svc2.t2": "Local network",
      "svc2.t3": "On-site delivery",

      "svc3.title": "Brand Design & Digital Marketing",
      "svc3.desc":
        "Identity, websites, and content that make a first impression feel like trust.",
      "svc3.b1": "Brand identity and visual design",
      "svc3.b2": "Websites and landing pages",
      "svc3.b3": "Content strategy and channel operations",
      "svc3.b4": "Advertising and campaign planning",
      "svc3.t1": "Branding",
      "svc3.t2": "Web",
      "svc3.t3": "Content",

      "approach.eyebrow": "02 — Approach",
      "approach.title": "Four steps,<br />no guesswork.",
      "approach.note":
        "Scope and timeline follow the diagnosis — from a short advisory sprint to ongoing operations.",
      "step1.title": 'Diagnose <span class="step__en">진단</span>',
      "step1.desc": "Interviews and data show where the hours actually leak.",
      "step2.title": 'Design <span class="step__en">설계</span>',
      "step2.desc":
        "We don't pick tools first. We map the work and the decisions it feeds.",
      "step3.title": 'Build <span class="step__en">구축</span>',
      "step3.desc":
        "We build the automation, agents, and content — and use them with you.",
      "step4.title": 'Enable <span class="step__en">정착</span>',
      "step4.desc":
        "Training and operating manuals, so the work stays with your team.",

      "about.eyebrow": "03 — About",
      "about.title": "Designed by someone<br />who runs the work.",
      "about.p1":
        "jinjin is the global business and AX studio of Park Eunjin. As COO of a modular housing manufacturer, she has run cost, estimating, production, and exports — and built the company's own systems and automations.",
      "about.p2":
        "Between Korea and Spain, she plans and runs exhibition and inbound-mission programmes with Spanish chambers of commerce and regional development agencies. She has also taken part in Korean AX partnerships and AI agent advisory work.",
      "about.l1k": "Domain",
      "about.l1v": "Manufacturing, logistics, retail, and public sector",
      "about.l2k": "Languages",
      "about.l2v": "Business communication in Korean, English, and Spanish",
      "about.l3k": "Scope",
      "about.l3v": "One team, from planning to operations",
      "about.l4k": "Principle",
      "about.l4v": "AI adoption isn't finished until it sticks",

      "contact.eyebrow": "04 — Contact",
      "contact.title": "Tell us what<br />you're building.",
      "contact.lead":
        "Project enquiries, partnership ideas, and speaking or advisory requests — all by email. We'll reply as soon as we've read it.",
      "contact.button": "Email us",
      "contact.note":
        "Korean · English · Español — Seoul · Madrid · Barcelona",

      "footer.copy": "© 2026 진진 (jinjin)",
      "footer.ceo": "CEO Park Eunjin",
      "footer.reg": "Business Registration No. 375-53-01141"
    }
  };

  var STORAGE_KEY = "jinjin.lang";

  function readStored() {
    try {
      var v = window.localStorage.getItem(STORAGE_KEY);
      return v === "en" || v === "ko" ? v : null;
    } catch (e) {
      return null;
    }
  }

  function store(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* private mode — ignore */
    }
  }

  function setMeta(name, value, attr) {
    var el = document.querySelector(attr + '="' + name + '"');
    if (el) el.setAttribute("content", value);
  }

  function applyLang(lang) {
    var dict = I18N[lang] || I18N.ko;
    var nodes = document.querySelectorAll("[data-i18n]");
    var i;

    for (i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (dict[key] !== undefined) nodes[i].textContent = dict[key];
    }

    nodes = document.querySelectorAll("[data-i18n-html]");
    for (i = 0; i < nodes.length; i++) {
      var hkey = nodes[i].getAttribute("data-i18n-html");
      if (dict[hkey] !== undefined) nodes[i].innerHTML = dict[hkey];
    }

    var track = document.querySelector("[data-i18n-marquee]");
    if (track && dict["marquee.items"]) {
      var parts = dict["marquee.items"].split("|");
      var chunk = "";
      for (i = 0; i < parts.length; i++) {
        chunk += "<span>" + parts[i] + "</span><i>·</i>";
      }
      track.innerHTML = chunk + chunk;
    }

    document.documentElement.setAttribute("lang", lang);    document.title = dict["meta.title"];
    setMeta("description", dict["meta.desc"], 'meta[name');
    setMeta("og:title", dict["meta.title"], 'meta[property');
    setMeta("og:description", dict["meta.desc"], 'meta[property');
    setMeta("og:locale", lang === "ko" ? "ko_KR" : "en_US", 'meta[property');
    setMeta("twitter:title", dict["meta.title"], 'meta[name');
    setMeta("twitter:description", dict["meta.desc"], 'meta[name');
    var ogUrl = document.querySelector('link[rel="canonical"]');
    if (ogUrl) ogUrl.setAttribute("href", "https://thejinjin.com/");

    var skip = document.querySelector(".skip-link");
    if (skip) skip.setAttribute("aria-label", dict["a11y.skip"]);

    var btns = document.querySelectorAll(".lang__btn");
    for (i = 0; i < btns.length; i++) {
      var active = btns[i].getAttribute("data-lang") === lang;
      btns[i].classList.toggle("is-active", active);
      btns[i].setAttribute("aria-pressed", active ? "true" : "false");
    }

    var mail = document.querySelector(".mailto");
    if (mail) {
      var subject =
        lang === "ko"
          ? "진진 프로젝트 문의"
          : "Project enquiry — jinjin";
      mail.setAttribute(
        "href",
        "mailto:info@thejinjin.com?subject=" + encodeURIComponent(subject)
      );
    }

    store(lang);
  }

  /* language switch */
  var langButtons = document.querySelectorAll(".lang__btn");
  for (var b = 0; b < langButtons.length; b++) {
    langButtons[b].addEventListener("click", function () {
      applyLang(this.getAttribute("data-lang"));
    });
  }

  applyLang(resolveLang());

  function resolveLang() {
    var fromUrl = null;
    try {
      fromUrl = new URLSearchParams(window.location.search).get("lang");
    } catch (e) {
      fromUrl = null;
    }
    if (fromUrl === "ko" || fromUrl === "en") return fromUrl;
    return readStored() || "ko";
  }

  /* header state on scroll */
  var header = document.querySelector(".site-header");
  var ticking = false;

  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        if (window.scrollY > 24) {
          header.classList.add("is-scrolled");
        } else {
          header.classList.remove("is-scrolled");
        }
        ticking = false;
      });
      ticking = true;
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* mobile menu */
  var menuBtn = document.getElementById("menu-btn");
  var nav = document.getElementById("site-nav");

  function closeMenu() {
    document.body.classList.remove("nav-open");
    header.classList.remove("nav-open");
    if (menuBtn) {
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.setAttribute("aria-label", I18N[document.documentElement.lang]["a11y.menu"]);
    }
  }

  if (menuBtn) {
    menuBtn.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      header.classList.toggle("nav-open", open);
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  if (nav) {
    var navLinks = nav.querySelectorAll("a");
    for (var n = 0; n < navLinks.length; n++) {
      navLinks[n].addEventListener("click", closeMenu);
    }
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 900) closeMenu();
  });

  /* scroll reveal */
  var reveals = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && reveals.length) {
    for (var r = 0; r < reveals.length; r++) {
      var siblings = reveals[r].parentNode
        ? reveals[r].parentNode.querySelectorAll(":scope > .reveal")
        : [];
      var idx = Array.prototype.indexOf.call(siblings, reveals[r]);
      reveals[r].style.transitionDelay = Math.min(idx, 4) * 90 + "ms";
    }

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    for (var o = 0; o < reveals.length; o++) io.observe(reveals[o]);
  } else {
    for (var f = 0; f < reveals.length; f++) reveals[f].classList.add("is-in");
  }
})();
