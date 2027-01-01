(function () {
  "use strict";
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector("#primary-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.setAttribute("aria-label", open ? "Open navigation" : "Close navigation");
      nav.classList.toggle("is-open", !open);
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation");
        nav.classList.remove("is-open");
      });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation");
        nav.classList.remove("is-open");
      }
    });
  }

  // Automatically rotate project images while keeping each image accessible.
  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".auto-slideshow").forEach(function (group) {
    var slides = Array.from(group.querySelectorAll(":scope > img"));
    if (slides.length < 2) return;
    var current = slides.findIndex(function (slide) { return slide.classList.contains("is-active"); });
    if (current < 0) current = 0;
    slides.forEach(function (slide, index) {
      slide.classList.toggle("is-active", index === current);
      slide.setAttribute("aria-hidden", index === current ? "false" : "true");
    });
    if (reducedMotion) return;
    var interval = Math.max(2500, Number(group.getAttribute("data-interval")) || 4500);
    var paused = false;
    group.addEventListener("mouseenter", function () { paused = true; });
    group.addEventListener("mouseleave", function () { paused = false; });
    group.addEventListener("focusin", function () { paused = true; });
    group.addEventListener("focusout", function () { paused = false; });
    window.setInterval(function () {
      if (paused || document.hidden) return;
      slides[current].classList.remove("is-active");
      slides[current].setAttribute("aria-hidden", "true");
      current = (current + 1) % slides.length;
      slides[current].classList.add("is-active");
      slides[current].setAttribute("aria-hidden", "false");
    }, interval);
  });
  document.querySelectorAll("[data-year]").forEach(function (element) {
    element.textContent = String(new Date().getFullYear());
  });

  // Persistent light/dark mode and a compact Arabic/English switch.
  var root = document.documentElement;
  var savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "dark") root.setAttribute("data-theme", "dark");
  var controls = document.createElement("div");
  controls.className = "utility-controls";
  controls.innerHTML = '<button class="utility-button" type="button" data-theme-toggle aria-label="Toggle dark mode">☾ <span>Dark</span></button><button class="utility-button" type="button" data-language-toggle aria-label="Switch language">عربي</button>';
  var navWrap = document.querySelector(".nav-wrap");
  if (navWrap) navWrap.appendChild(controls);
  var themeButton = controls.querySelector("[data-theme-toggle]");
  function syncThemeButton(){if(themeButton) themeButton.innerHTML = root.getAttribute("data-theme")==="dark" ? "☀ <span>Light</span>" : "☾ <span>Dark</span>";}
  syncThemeButton();
  if(themeButton) themeButton.addEventListener("click",function(){
    var next=root.getAttribute("data-theme")==="dark"?"light":"dark";
    root.setAttribute("data-theme",next);localStorage.setItem("portfolio-theme",next);syncThemeButton();
  });

  var translations = {
    "Home":"الرئيسية","Projects":"المشاريع","About":"نبذة عني","Services":"الخدمات","Contact":"تواصل","Resume":"السيرة الذاتية","Let’s talk ↗":"لنتحدث ↗",
    "SENIOR DATA ANALYST · OPERATIONS & BUSINESS INTELLIGENCE":"محلل بيانات أول · تحليل العمليات وذكاء الأعمال",
    "Make your data work for you.":"اجعل بياناتك تعمل لصالحك.",
    "I analyse business and operational data to uncover performance trends, monitor key indicators and cost movements, and turn complex information into clear reports and practical insights.":"أحلل بيانات الأعمال والعمليات لاكتشاف اتجاهات الأداء ومتابعة المؤشرات الرئيسية والتكاليف، وتحويل المعلومات المعقدة إلى تقارير واضحة ورؤى قابلة للتنفيذ.",
    "Operational Analytics · SQL · Power BI · Excel · Python":"تحليل العمليات · SQL · Power BI · Excel · Python",
    "Explore my work ↗":"استكشف أعمالي ↗","Get in touch":"تواصل معي","View resume":"عرض السيرة الذاتية",
    "PROFESSIONAL EXPERIENCE":"الخبرات المهنية","Data Analysis & Operations":"تحليل البيانات والعمليات",
    "At Xeed, I analyse operational data to support performance evaluation, KPI monitoring and cost visibility. I prepare reports, review performance variations and help teams make better-informed operational decisions.":"في Xeed، أحلل البيانات التشغيلية لدعم تقييم الأداء ومتابعة مؤشرات الأداء والتكاليف. أعد التقارير وأراجع تغيرات الأداء لمساعدة فرق العمل على اتخاذ قرارات أفضل.",
    "View professional experience →":"عرض الخبرات المهنية ←","SELECTED PROJECTS":"مشاريع مختارة",
    "Analysis built around real business questions.":"تحليلات مبنية على أسئلة العمل الحقيقية.",
    "CERTIFICATIONS":"الشهادات المهنية","Professional learning, backed by certificates.":"تطوير مهني مدعوم بالشهادات.",
    "View education & certifications ↗":"عرض التعليم والشهادات ↗","HOW I ADD VALUE":"كيف أضيف قيمة",
    "Good analysis starts with the right question.":"التحليل الجيد يبدأ بالسؤال الصحيح.",
    "Understand the business":"افهم طبيعة العمل","Prepare trustworthy data":"جهّز بيانات موثوقة","Communicate what matters":"اعرض ما يهم",
    "HAVE A PROJECT IN MIND?":"هل لديك مشروع؟","Let’s make your data more useful.":"لنجعل بياناتك أكثر فائدة.","Contact Mohamed ↗":"تواصل مع محمد ↗",
    "Professional course certificates.":"شهادات الدورات المهنية.","DataCamp · January 2026":"DataCamp · يناير 2026","DataCamp · February 2026":"DataCamp · فبراير 2026"
  };
  var languageButton=controls.querySelector("[data-language-toggle]");
  var originalNodes=[];
  function setLanguage(lang){
    var arabic=lang==="ar";
    root.lang=arabic?"ar":"en";root.dir=arabic?"rtl":"ltr";
    document.querySelectorAll("[data-ar]").forEach(function(el){
      if(!el.dataset.enHtml)el.dataset.enHtml=el.innerHTML;
      el.innerHTML=arabic?el.getAttribute("data-ar"):el.dataset.enHtml;
    });
    document.querySelectorAll("a,button,h1,h2,h3,p,span,small,strong,li").forEach(function(el){
      if(el.children.length===0){
        if(!el.dataset.enText)el.dataset.enText=el.textContent;
        var source=el.dataset.enText.trim();
        if(translations[source])el.textContent=arabic?translations[source]:el.dataset.enText;
      }
    });
    if(languageButton)languageButton.textContent=arabic?"English":"عربي";
    localStorage.setItem("portfolio-language",lang);
  }
  if(languageButton)languageButton.addEventListener("click",function(){setLanguage(root.lang==="ar"?"en":"ar");});
  setLanguage(localStorage.getItem("portfolio-language")==="ar"?"ar":"en");

  // Reveal the data-inspired background only around an active mouse pointer.
  if(!document.getElementById("data-ambient")){
    var ambient=document.createElement("div");ambient.id="data-ambient";ambient.setAttribute("aria-hidden","true");
    ["POWER BI","SQL","PYTHON","DAX","010101","Σ KPI","↗ 24.8%","▥ SALES","DATA","∑ 125,480","JOIN","📊","CSV","MODEL","ETL","↘ 8.2%","TABLEAU","VLOOKUP","SUMIFS","42.6%","1,024,800"].forEach(function(label,i){
      var node=document.createElement("span");node.textContent=label;
      node.style.left=((i*37)%94)+"%";node.style.top=((i*23)%91)+"%";node.style.animationDelay=(-i*1.7)+"s";node.style.fontSize=(10+(i%4)*3)+"px";ambient.appendChild(node);
    });
    document.body.prepend(ambient);
    var glow=document.createElement("div");glow.id="data-cursor-glow";glow.setAttribute("aria-hidden","true");document.body.prepend(glow);
    var pointerFine=window.matchMedia && window.matchMedia("(pointer:fine)").matches;
    var hideCursorTimer=null;
    if(pointerFine && !reducedMotion){
      document.addEventListener("pointermove",function(e){
        document.documentElement.style.setProperty("--pointer-x",e.clientX+"px");
        document.documentElement.style.setProperty("--pointer-y",e.clientY+"px");
        glow.style.left=e.clientX+"px";glow.style.top=e.clientY+"px";
        document.body.classList.add("data-cursor-active");
        if(hideCursorTimer)window.clearTimeout(hideCursorTimer);
        hideCursorTimer=window.setTimeout(function(){document.body.classList.remove("data-cursor-active");},1100);
      },{passive:true});
      document.addEventListener("pointerleave",function(){document.body.classList.remove("data-cursor-active");});
    }else{
      ambient.style.display="none";
      glow.style.display="none";
    }
  }
})();
