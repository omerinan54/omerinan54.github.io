(function () {
  const I18N = {
    tr: {
      page_title: "Ömer Faruk İnan · Veri Analisti",
      brand: "Ömer Faruk İnan",
      nav_home: "Ana Sayfa",
      nav_projects: "Projeler",
      nav_skills: "Yetenekler",
      nav_about: "Hakkımda",
      nav_experience: "Deneyim",
      nav_resume: "Özgeçmiş",
      nav_contact: "İletişim",
      search_label: "Ara",
      search_placeholder: "Proje, araç, deneyim veya sertifika ara...",
      hero_kicker: "VERİ ANALİSTİ · KADIKÖY, İSTANBUL",
      hero_display: "ÖMER İNAN",
      hero_bio_mini:
        "Verinin arkasındaki hikâyeyi keşfediyor, analitik düşünce ve teknolojiyi birleştirerek iş problemlerine veri odaklı çözümler geliştiriyorum.",
      stat_lang_lvl: "İleri",
      stat_lang: "İngilizce",
      bento_heading: "Öne çıkan çalışmalar",
      bento_yelp_tag: "Makine Öğrenmesi & BI",
      bento_yelp_title:
        "Yelp Restaurant Analyze: 0.90 ROC-AUC ile Kapanma Riski Erken Uyarı Sistemi",
      bento_yelp_desc:
        "ABD genelindeki restoran, değerlendirme ve check-in verilerini BigQuery ve Python ile analiz ettim; K-Means ile 6 restoran profili çıkarıp SHAP açıklanabilirliğiyle erken uyarı panosu tasarladım.",
      bento_aidev_tag: "Veri Analitiği",
      bento_aidev_title:
        "AIDev: GitHub Üzerinde Yapay Zeka Kodlama Ajanlarının İncelenmesi",
      bento_aidev_desc:
        "GitHub verileri üzerinde Python ve BigQuery SQL ile veri temizleme ve EDA uygulayarak yapay zeka kodlama ajanlarının performansını Looker Studio panolarında görselleştirdim.",
      bento_wt_desc:
        "432 saat · 70+ proje kapsamında veri temizleme, SQL, keşifsel analiz ve veri görselleştirme.",
      bento_mev_desc:
        "Uluslararası müşteri sunumları, fuar temsili, proje süreç koordinasyonu ve iş geliştirme.",
      btn_dashboard: "Canlı Dashboard ↗",
      proj_eyebrow: "VAKA ANALİZLERİ & PANOLAR",
      proj_heading: "Projeler",
      yelp_tab0: "Mimari",
      yelp_tab1: "Model & SHAP",
      yelp_tab2: "Dashboard",
      yelp_full_desc:
        "Amerika genelindeki Yelp restoran, değerlendirme ve check-in verilerini BigQuery ve Python ile analiz ettim. Coğrafi, kategorik ve işletme niteliği içgörülerinin ardından K-Means ile 6 restoran profili oluşturdum; kapanma riskini öngörmek için SHAP açıklanabilirliğine sahip LightGBM erken uyarı modeli (0.90 ROC-AUC) eğittim ve Looker Studio'da yüksek riskli restoran izleme listeleri hazırladım.",
      aidev_tab0: "Veri Akışı",
      aidev_tab1: "EDA & SQL",
      aidev_tab2: "Dashboard",
      aidev_title: "AIDev: GitHub Üzerinde Yapay Zeka Kodlama Ajanlarının İncelenmesi",
      aidev_full_desc:
        "Yapay zeka kodlama ajanlarının performansını incelemek ve değerlendirmek amacıyla GitHub verilerini analiz ettim. Python ve BigQuery kullanarak veri temizleme, SQL sorguları ve keşifsel veri analizi (EDA) gerçekleştirdim; elde edilen bulguları Looker Studio panoları üzerinden görselleştirip sundum.",
      btn_visit_dash: "Dashboard'ı İncele",
      about_greeting: "Selam, ben Ömer 👋",
      about_p1:
        "Sürekli öğrenme ve mesleki gelişim tutkusuna sahip bir Veri Analistiyim. Teknoloji ve veriye duyduğum uzun süreli ilgiyle, Workintech bünyesindeki yoğun 3 aylık Data Analyst & AI programını (432 saat, 70+ proje) tamamlayarak veri analitiği alanında uzmanlaştım.",
      about_p2:
        "İngilizce Mütercim ve Tercümanlık eğitimim ile uluslararası satış danışmanlığı geçmişim sayesinde SQL, Python, BigQuery, makine öğrenmesi ve BI araçlarıyla ürettiğim bulguları iş paydaşlarının kolayca karara dönüştürebileceği net hikayelere çeviriyorum.",
      skills_eyebrow: "TEKNİK ARAÇ SETİ",
      skills_heading: "Yetenekler",
      flt_all: "Tümü",
      flt_data: "Veri & BI",
      flt_ml: "Python & ML",
      flt_elt: "ELT & İş Akışı",
      edu_eyebrow: "EĞİTİM",
      edu1_prog: "Data Analyst & AI Programı",
      edu1_meta: "3 ay · 432 saat · 70+ proje · 2026",
      edu2_inst: "İstanbul Şişli Üniversitesi",
      edu2_prog: "İngilizce Mütercim ve Tercümanlık",
      cert_eyebrow: "SERTİFİKALAR & DİL",
      lang_en: "İngilizce: İleri Seviye",
      ref_pill: "Referans: Ceren Ayder (Workintech)",
      exp_eyebrow: "KARİYER ZAMAN ÇİZELGESİ",
      exp_heading: "İş Deneyimi",
      btn_onepager: "Tek Sayfa PDF CV ister misiniz?",
      job1_role: "Veri Analisti Stajyeri",
      job1_date: "2026 – Günümüz",
      job1_b1:
        "Yoğun Workintech Veri Analisti programı kapsamında veri temizleme, keşifsel analiz, SQL ve veri görselleştirme konularında uygulamalı deneyim kazandım.",
      job1_b2:
        "Karar alma süreçlerini güçlendirmek ve genel veri uzmanlığımı artırmak için analitik becerilerimi eyleme dönüştürülebilir içgörüler üretmede uyguladım.",
      job2_role: "Satış Danışmanı",
      job2_b1:
        "Potansiyel müşterilere şirket projelerini sunup tanıtarak yeni iş fırsatları belirledim ve satış gelişimine destek oldum.",
      job2_b2:
        "Uluslararası müşterilere ve iş ortaklarına proje sunumları gerçekleştirerek küresel iş geliştirme çalışmalarına katkıda bulundum.",
      job2_b3:
        "Yurt içi ve yurt dışı fuarlarda şirketi temsil ederek projeleri sundum ve potansiyel iş birlikleri kurdum.",
      job2_b4:
        "Proje süreçlerini yönettim, ilgili aktiviteleri koordine ettim ve müşteriler ile iç ekipler arasında etkin iletişimi sağladım.",
      job2_b5:
        "İş ihtiyaçlarını anlayıp özel proje çözümleri sunarak güçlü müşteri ilişkileri kurdum ve sürdürdüm.",
      contact_eyebrow: "İLETİŞİM",
      contact_heading: "Bağlantı Kuralım",
      contact_desc:
        "Veri Analisti pozisyonları, analitik danışmanlık veya yeni projeler için bana doğrudan ulaşabilirsiniz.",
      btn_copy_email: "E-postayı Kopyala",
      footer_copy: "© 2026 Ömer Faruk İnan",
      btn_save_pdf: "PDF Olarak Kaydet",
      btn_close: "Kapat ✕"
    },
    en: {
      page_title: "Ömer Faruk Inan · Data Analyst",
      brand: "Ömer Faruk Inan",
      nav_home: "Home",
      nav_projects: "Projects",
      nav_skills: "Skills",
      nav_about: "About",
      nav_experience: "Experience",
      nav_resume: "Resume",
      nav_contact: "Contact",
      search_label: "Search",
      search_placeholder: "Search projects, tools, experience, or certs...",
      hero_kicker: "DATA ANALYST · KADIKÖY, İSTANBUL",
      hero_display: "OMER INAN",
      hero_bio_mini:
        "Uncovering the story behind the data and combining analytical thinking with technology to build data-driven solutions for business problems.",
      stat_lang_lvl: "Advanced",
      stat_lang: "English",
      bento_heading: "Fresh from my portfolio",
      bento_yelp_tag: "ML & BI",
      bento_yelp_title:
        "Yelp Restaurant Analyze: Business Closure Early-Warning System (0.90 ROC-AUC)",
      bento_yelp_desc:
        "Analyzed US Yelp restaurant, review, and check-in data in BigQuery and Python; segmented 6 restaurant profiles via K-Means and built a SHAP-explained early-warning dashboard.",
      bento_aidev_tag: "Data Analytics",
      bento_aidev_title: "AIDev: Studying AI Coding Agents on GitHub",
      bento_aidev_desc:
        "Cleaned GitHub datasets and executed SQL queries and Python EDA in BigQuery to evaluate AI coding agent performance in Looker Studio dashboards.",
      bento_wt_desc:
        "432 hours · 70+ hands-on projects in data cleaning, exploratory analysis, SQL, and visualization.",
      bento_mev_desc:
        "International client presentations, trade fairs, project process coordination, and business development.",
      btn_dashboard: "Live Dashboard ↗",
      proj_eyebrow: "CASE STUDIES & DASHBOARDS",
      proj_heading: "Projects",
      yelp_tab0: "Pipeline",
      yelp_tab1: "Model & SHAP",
      yelp_tab2: "Dashboard",
      yelp_full_desc:
        "Analyzed Yelp restaurant, review, and check-in data across America using BigQuery and Python to uncover geographical, category, and business attribute insights. Built K-Means clustering to segment restaurants into 6 distinct profiles, trained a LightGBM early-warning model (0.90 ROC-AUC) with SHAP explainability, and designed Looker Studio high-risk monitoring lists.",
      aidev_tab0: "Workflow",
      aidev_tab1: "EDA & SQL",
      aidev_tab2: "Dashboard",
      aidev_title: "AIDev: Studying AI Coding Agents on GitHub",
      aidev_full_desc:
        "Analyzed GitHub data to explore and evaluate the performance of AI coding agents. Performed data cleaning, SQL queries, and exploratory data analysis using Python and BigQuery, and visualized insights through Looker Studio dashboards.",
      btn_visit_dash: "Open Dashboard",
      about_greeting: "Hey, I'm Ömer 👋",
      about_p1:
        "I am a Data Analyst with a strong growth mindset and passion for continuous learning. Driven by my long-standing interest in technology and data, I completed Workintech's intensive 3-month Data Analyst & AI program (432 hours, 70+ projects).",
      about_p2:
        "With an academic background in English Translation & Interpreting and international Sales Consultant experience, I combine SQL, Python, BigQuery, ML, and BI skills with clear stakeholder storytelling.",
      skills_eyebrow: "TECH STACK",
      skills_heading: "Skills",
      flt_all: "All",
      flt_data: "Data & BI",
      flt_ml: "Python & ML",
      flt_elt: "ELT & Workflow",
      edu_eyebrow: "EDUCATION",
      edu1_prog: "Data Analyst & AI Program",
      edu1_meta: "3 months · 432 hours · 70+ projects · 2026",
      edu2_inst: "Istanbul Sisli University",
      edu2_prog: "English Translation and Interpreting",
      cert_eyebrow: "CERTIFICATES & LANGUAGE",
      lang_en: "English: Advanced",
      ref_pill: "Reference: Ceren Ayder (Workintech)",
      exp_eyebrow: "CAREER TIMELINE",
      exp_heading: "Work Experience",
      btn_onepager: "Want a 1-pager PDF?",
      job1_role: "Data Analyst Trainee",
      job1_date: "2026 – Present",
      job1_b1:
        "Gained hands-on experience in data cleaning, exploratory analysis, SQL, and data visualization through the intensive Workintech Data Analyst program.",
      job1_b2:
        "Applied analytical skills to generate actionable insights, enhancing decision-making and strengthening overall data expertise.",
      job2_role: "Sales Consultant",
      job2_b1:
        "Presented and promoted company projects to prospective clients, identifying business opportunities and supporting sales development.",
      job2_b2:
        "Delivered project presentations to international clients and business partners, contributing to global business development efforts.",
      job2_b3:
        "Represented the company at domestic and international trade fairs, presenting projects and establishing potential business relationships.",
      job2_b4:
        "Managed project processes, coordinated relevant activities, and ensured effective communication between clients and internal teams.",
      job2_b5:
        "Built and maintained client relationships by understanding business needs and presenting tailored project solutions.",
      contact_eyebrow: "CONTACT",
      contact_heading: "Let's Connect",
      contact_desc:
        "Feel free to reach out directly for Data Analyst opportunities, analytics collaborations, or project inquiries.",
      btn_copy_email: "Copy Email",
      footer_copy: "© 2026 Ömer Faruk Inan",
      btn_save_pdf: "Save as PDF",
      btn_close: "Close ✕"
    }
  };

  const TYPEWRITER_PHRASES = {
    tr: [
      "Veri Analizi",
      "İş Zekâsı",
      "Python & SQL",
      "Power BI & Looker Studio",
      "Keşifsel Veri Analizi",
      "Veri Görselleştirme"
    ],
    en: [
      "Data Analytics",
      "Business Intelligence",
      "Python & SQL",
      "Power BI & Looker Studio",
      "Exploratory Data Analysis",
      "Data Visualization"
    ]
  };

  const PROJECT_SLIDES = {
    yelp: {
      tr: [
        {
          label: "01 / VERİ MİMARİSİ",
          title: "BigQuery → Python → K-Means → LightGBM → Looker Studio",
          body: "ABD genelindeki restoran, review ve check-in tabloları BigQuery'de sorgulandı; coğrafi, kategori ve işletme niteliği içgörüleri çıkarıldı.",
          nodes: ["Yelp US Data", "BigQuery", "Python EDA", "6 Profil"]
        },
        {
          label: "02 / MODEL & AÇIKLANABİLİRLİK",
          title: "LightGBM (0.90 ROC-AUC) + SHAP + 6 K-Means Profili",
          body: "K-Means ile 6 restoran segmenti tanımlandı; kapanma riskini tahminlemek için 0.90 ROC-AUC skorlu LightGBM modeli SHAP ile yorumlandı.",
          nodes: ["K-Means: 6", "LightGBM", "0.90 ROC-AUC", "SHAP"]
        },
        {
          label: "03 / CANLI TESLİMAT",
          title: "Looker Studio İzleme Listeleri & İstatistiksel Görseller",
          body: "Yüksek riskli restoran izleme listeleri ve segment analizleri karar vericiler için canlı Looker Studio panosuna dönüştürüldü.",
          nodes: ["Looker Studio", "Risk Monitoring", "Actionable BI"]
        }
      ],
      en: [
        {
          label: "01 / PIPELINE ARCHITECTURE",
          title: "BigQuery → Python → K-Means → LightGBM → Looker Studio",
          body: "Queried US-wide restaurant, review, and check-in tables in BigQuery and Python to uncover geographical, category, and attribute patterns.",
          nodes: ["Yelp US Data", "BigQuery", "Python EDA", "6 Profiles"]
        },
        {
          label: "02 / MODEL & EXPLAINABILITY",
          title: "LightGBM (0.90 ROC-AUC) + SHAP + 6 K-Means Segments",
          body: "Segmented restaurants into 6 distinct profiles with K-Means and trained an explainable LightGBM closure-risk model achieving 0.90 ROC-AUC.",
          nodes: ["K-Means: 6", "LightGBM", "0.90 ROC-AUC", "SHAP"]
        },
        {
          label: "03 / LIVE BI DELIVERABLE",
          title: "Looker Studio Dashboards & High-Risk Monitoring Lists",
          body: "Designed interactive statistical visualizations and high-risk restaurant monitoring lists in Looker Studio.",
          nodes: ["Looker Studio", "Risk Monitoring", "Actionable BI"]
        }
      ]
    },
    aidev: {
      tr: [
        {
          label: "01 / VERİ AKIŞI",
          title: "GitHub Verisi → BigQuery SQL → Python → Looker Studio",
          body: "Yapay zeka kodlama ajanlarının gerçek performansını ölçmek için GitHub kaynak verileri temizlenip yapılandırıldı.",
          nodes: ["GitHub Data", "BigQuery SQL", "Data Cleaning"]
        },
        {
          label: "02 / KEŞİFSEL ANALİZ",
          title: "Python & BigQuery ile EDA ve Ajan Değerlendirmesi",
          body: "SQL sorguları ve Python keşifsel veri analiziyle AI kodlama ajanlarının performans örüntüleri ortaya çıkarıldı.",
          nodes: ["Python", "BigQuery", "SQL Queries", "EDA"]
        },
        {
          label: "03 / CANLI RAPOR",
          title: "Looker Studio Görselleştirme Panosu",
          body: "Bulgular paydaşların inceleyebileceği etkileşimli Looker Studio panoları üzerinden sunuldu.",
          nodes: ["Looker Studio", "Live Report", "GitHub Repo"]
        }
      ],
      en: [
        {
          label: "01 / DATA WORKFLOW",
          title: "GitHub Data → BigQuery SQL → Python → Looker Studio",
          body: "Cleaned and structured GitHub datasets to explore and evaluate the performance of AI coding agents.",
          nodes: ["GitHub Data", "BigQuery SQL", "Data Cleaning"]
        },
        {
          label: "02 / EXPLORATORY ANALYSIS",
          title: "SQL Querying & Python EDA on AI Coding Agents",
          body: "Performed SQL queries and exploratory data analysis using Python and BigQuery to measure agent outcomes.",
          nodes: ["Python", "BigQuery", "SQL Queries", "EDA"]
        },
        {
          label: "03 / LIVE REPORT",
          title: "Interactive Looker Studio Dashboard",
          body: "Visualized findings and presented clear analytical insights through Looker Studio dashboards.",
          nodes: ["Looker Studio", "Live Report", "GitHub Repo"]
        }
      ]
    }
  };

  const SEARCH_ITEMS = {
    tr: [
      { title: "Yelp Restaurant Analyze", sub: "BigQuery, Python, K-Means (6), LightGBM (0.90 ROC-AUC), SHAP, Looker Studio", badge: "PROJE", target: "#projeler" },
      { title: "AIDev: Studying AI Coding Agents on GitHub", sub: "SQL, Python, BigQuery, Looker Studio", badge: "PROJE", target: "#projeler" },
      { title: "Workintech — Veri Analisti Stajyeri", sub: "2026 – Günümüz · Veri temizleme, EDA, SQL, görselleştirme", badge: "DENEYİM", target: "#deneyim" },
      { title: "Maliyetine EV — Satış Danışmanı", sub: "12.2025 – 04.2026 · Uluslararası sunum, fuarlar, iş geliştirme", badge: "DENEYİM", target: "#deneyim" },
      { title: "Teknik Yetenekler & Araçlar", sub: "Python, SQL, BigQuery, Power BI, Looker Studio, Excel, Pandas, Scikit-Learn, dbt, Fivetran, Zapier, Trello", badge: "YETENEK", target: "#yetenekler" },
      { title: "Workintech Data Analyst & AI Programı", sub: "3 ay · 432 saat · 70+ proje · 2026", badge: "EĞİTİM", target: "#hakkimda" },
      { title: "İstanbul Şişli Üniversitesi — İngilizce Mütercim Tercümanlık", sub: "2023 – 2025 · İleri Seviye İngilizce · IELTS UKVI (12.2025) · Worldef Dubai (02.2026)", badge: "SERTİFİKA", target: "#hakkimda" },
      { title: "Tek Sayfa PDF Özgeçmiş", sub: "Yazdırılabilir 1 sayfalık özgeçmiş görünümünü aç", badge: "PDF CV", action: "resume" },
      { title: "İletişim & Bağlantılar", sub: "inanomr3454@gmail.com · +90 544 404 85 01 · Kadıköy, İstanbul", badge: "İLETİŞİM", target: "#iletisim" }
    ],
    en: [
      { title: "Yelp Restaurant Analyze", sub: "BigQuery, Python, K-Means (6), LightGBM (0.90 ROC-AUC), SHAP, Looker Studio", badge: "PROJECT", target: "#projeler" },
      { title: "AIDev: Studying AI Coding Agents on GitHub", sub: "SQL, Python, BigQuery, Looker Studio", badge: "PROJECT", target: "#projeler" },
      { title: "Workintech — Data Analyst Trainee", sub: "2026 – Present · Data cleaning, EDA, SQL, visualization", badge: "EXPERIENCE", target: "#deneyim" },
      { title: "Maliyetine EV — Sales Consultant", sub: "12.2025 – 04.2026 · International presentations, trade fairs, business dev", badge: "EXPERIENCE", target: "#deneyim" },
      { title: "Technical Skills & Tools", sub: "Python, SQL, BigQuery, Power BI, Looker Studio, Excel, Pandas, Scikit-Learn, dbt, Fivetran, Zapier, Trello", badge: "SKILLS", target: "#yetenekler" },
      { title: "Workintech Data Analyst & AI Program", sub: "3 months · 432 hours · 70+ projects · 2026", badge: "EDUCATION", target: "#hakkimda" },
      { title: "Istanbul Sisli University — English Translation & Interpreting", sub: "2023 – 2025 · Advanced English · IELTS UKVI (12.2025) · Worldef Dubai (02.2026)", badge: "CERTIFICATE", target: "#hakkimda" },
      { title: "1-Pager Printable Resume", sub: "Open print-ready 1-page resume sheet", badge: "PDF CV", action: "resume" },
      { title: "Contact & Links", sub: "inanomr3454@gmail.com · +90 544 404 85 01 · Kadıköy, İstanbul", badge: "CONTACT", target: "#iletisim" }
    ]
  };

  let currentLang = "tr";
  const activeSlides = { yelp: 0, aidev: 0 };

  try {
    const saved = localStorage.getItem("omer_mehdio_lang");
    if (saved === "en" || saved === "tr") currentLang = saved;
  } catch (e) {}

  // Render Project Preview Stage
  function renderProjectSlide(proj, idx) {
    activeSlides[proj] = idx;
    const slide = PROJECT_SLIDES[proj]?.[currentLang]?.[idx];
    const stage = document.getElementById(`preview-${proj}`);
    if (!slide || !stage) return;

    stage.innerHTML = `
      <div class="preview-top">
        <span class="preview-dots" aria-hidden="true"><i></i><i></i><i></i></span>
        <span>${slide.label}</span>
      </div>
      <div>
        <div class="preview-title">${slide.title}</div>
        <p class="preview-body" style="margin-top:8px;">${slide.body}</p>
      </div>
      <div class="preview-flow">
        ${slide.nodes.map((n) => `<span class="pf-box">${n}</span>`).join("")}
      </div>
    `;

    document.querySelectorAll(`.thumb-btn[data-proj="${proj}"]`).forEach((btn) => {
      const isActive = Number(btn.dataset.slide) === idx;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });
  }

  document.querySelectorAll(".thumb-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      renderProjectSlide(btn.dataset.proj, Number(btn.dataset.slide));
    });
  });

  // Typewriter Effect
  const twEl = document.getElementById("typewriterText");
  let twPhraseIdx = 0;
  let twCharIdx = 0;
  let twDeleting = false;
  let twTimer = null;

  function tickTypewriter() {
    const phrases = TYPEWRITER_PHRASES[currentLang];
    const currentPhrase = phrases[twPhraseIdx % phrases.length];

    if (!twDeleting) {
      twCharIdx++;
      twEl.textContent = currentPhrase.slice(0, twCharIdx);
      if (twCharIdx >= currentPhrase.length) {
        twDeleting = true;
        twTimer = setTimeout(tickTypewriter, 1750);
        return;
      }
      twTimer = setTimeout(tickTypewriter, 56);
    } else {
      twCharIdx--;
      twEl.textContent = currentPhrase.slice(0, twCharIdx);
      if (twCharIdx <= 0) {
        twDeleting = false;
        twPhraseIdx = (twPhraseIdx + 1) % phrases.length;
        twTimer = setTimeout(tickTypewriter, 320);
        return;
      }
      twTimer = setTimeout(tickTypewriter, 32);
    }
  }

  function resetTypewriter() {
    clearTimeout(twTimer);
    twPhraseIdx = 0;
    twCharIdx = 0;
    twDeleting = false;
    tickTypewriter();
  }

  // Language Switcher
  function applyLanguage(lang) {
    currentLang = lang;
    const dict = I18N[lang] || I18N.tr;
    document.documentElement.lang = lang;
    document.title = dict.page_title;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k] !== undefined) el.textContent = dict[k];
    });

    const searchInput = document.getElementById("searchInput");
    if (searchInput) searchInput.placeholder = dict.search_placeholder;

    document.querySelectorAll(".lang-switch button").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    renderProjectSlide("yelp", activeSlides.yelp);
    renderProjectSlide("aidev", activeSlides.aidev);
    resetTypewriter();
    renderSearchResults(searchInput ? searchInput.value : "");

    try {
      localStorage.setItem("omer_mehdio_lang", lang);
    } catch (e) {}
  }

  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // Skills Icon Tile Filter
  const sfButtons = document.querySelectorAll(".sf-btn");
  const skillTiles = document.querySelectorAll("#skillIconGrid .skill-tile");

  sfButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.sf;
      sfButtons.forEach((b) => b.classList.toggle("active", b === btn));
      skillTiles.forEach((tile) => {
        const show = cat === "all" || tile.dataset.cat === cat;
        tile.classList.toggle("is-hidden", !show);
      });
    });
  });

  // Mobile Menu Drawer
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  mobileMenuBtn.addEventListener("click", () => {
    const isHidden = mobileDrawer.hasAttribute("hidden");
    if (isHidden) {
      mobileDrawer.removeAttribute("hidden");
      mobileMenuBtn.setAttribute("aria-expanded", "true");
    } else {
      mobileDrawer.setAttribute("hidden", "");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    }
  });

  mobileDrawer.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", () => {
      mobileDrawer.setAttribute("hidden", "");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Resume 1-Pager Modal
  const resumeModal = document.getElementById("resumeModal");
  function openResume() {
    resumeModal.removeAttribute("hidden");
    resumeModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeResume() {
    resumeModal.setAttribute("hidden", "");
    resumeModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  ["openResumeNav", "openResumeMobile", "openResumeBtn", "openResumeFooter"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", openResume);
  });

  document.getElementById("closeResumeBtn").addEventListener("click", closeResume);
  document.getElementById("printResumeBtn").addEventListener("click", () => window.print());
  resumeModal.addEventListener("click", (e) => {
    if (e.target === resumeModal) closeResume();
  });

  // Search ⌘K Modal
  const searchModal = document.getElementById("searchModal");
  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");

  function renderSearchResults(query) {
    const q = (query || "").trim().toLowerCase();
    const items = SEARCH_ITEMS[currentLang];
    const filtered = q
      ? items.filter(
          (item) =>
            item.title.toLowerCase().includes(q) ||
            item.sub.toLowerCase().includes(q) ||
            item.badge.toLowerCase().includes(q)
        )
      : items;

    if (!filtered.length) {
      searchResults.innerHTML = `<div class="sr-empty">${
        currentLang === "tr" ? "Eşleşen sonuç bulunamadı." : "No matching results found."
      }</div>`;
      return;
    }

    searchResults.innerHTML = filtered
      .map(
        (item, idx) => `
        <button type="button" class="sr-item" data-sr-idx="${idx}">
          <div>
            <strong>${item.title}</strong>
            <small>${item.sub}</small>
          </div>
          <span class="sr-badge">${item.badge}</span>
        </button>
      `
      )
      .join("");

    searchResults.querySelectorAll(".sr-item").forEach((btn, i) => {
      btn.addEventListener("click", () => {
        const chosen = filtered[i];
        closeSearch();
        if (chosen.action === "resume") {
          openResume();
        } else if (chosen.target) {
          const targetEl = document.querySelector(chosen.target);
          if (targetEl) targetEl.scrollIntoView({ behavior: "smooth" });
        }
      });
    });
  }

  function openSearch() {
    searchModal.removeAttribute("hidden");
    searchModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    renderSearchResults(searchInput.value);
    setTimeout(() => searchInput.focus(), 30);
  }

  function closeSearch() {
    searchModal.setAttribute("hidden", "");
    searchModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.getElementById("openSearchBtn").addEventListener("click", openSearch);
  document.getElementById("closeSearchBtn").addEventListener("click", closeSearch);
  searchModal.addEventListener("click", (e) => {
    if (e.target === searchModal) closeSearch();
  });
  searchInput.addEventListener("input", () => renderSearchResults(searchInput.value));

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (searchModal.hasAttribute("hidden")) openSearch();
      else closeSearch();
    } else if (e.key === "Escape") {
      if (!searchModal.hasAttribute("hidden")) closeSearch();
      if (!resumeModal.hasAttribute("hidden")) closeResume();
    }
  });

  // Copy Email + Toast
  const toast = document.getElementById("toast");
  let toastTimer = null;
  document.querySelectorAll(".copy-email-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.dataset.email;
      const msg =
        currentLang === "tr" ? `Kopyalandı: ${email}` : `Copied: ${email}`;
      try {
        await navigator.clipboard.writeText(email);
      } catch (e) {}
      toast.textContent = msg;
      toast.removeAttribute("hidden");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.setAttribute("hidden", ""), 2400);
    });
  });

  // Scroll Reveal
  const rvEls = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    rvEls.forEach((el) => io.observe(el));
  } else {
    rvEls.forEach((el) => el.classList.add("in"));
  }

  // Init
  applyLanguage(currentLang);
})();
