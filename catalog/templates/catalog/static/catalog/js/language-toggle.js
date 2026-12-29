(function () {
  const translations = {
    "Phone": "ဖုန်း",
    "Phone:": "ဖုန်း:",
    "Email": "အီးမေးလ်",
    "Email:": "အီးမေးလ်:",
    "Address": "လိပ်စာ",
    "Address:": "လိပ်စာ:",
    "Home": "ပင်မစာမျက်နှာ",
    "About": "အကြောင်း",
    "Services": "ဝန်ဆောင်မှုများ",
    "Projects": "ပရောဂျက်များ",
    "Contact": "ဆက်သွယ်ရန်",
    "Search": "ရှာဖွေရန်",
    "Login": "အကောင့်ဝင်ရန်",
    "Factory Electrical Solutions": "စက်ရုံသုံး လျှပ်စစ်ဖြေရှင်းချက်များ",
    "Innovative Electronic Solutions for the Future": "အနာဂတ်အတွက် ဆန်းသစ်သော အီလက်ထရွန်နစ်ဖြေရှင်းချက်များ",
    "Electronics delivers cutting-edge industrial and consumer electronic solutions, integrating advanced automation, IoT, and smart manufacturing technologies to elevate your business performance.": "စက်မှုလုပ်ငန်းနှင့် လူသုံးအီလက်ထရွန်နစ်ဖြေရှင်းချက်များကို အဆင့်မြင့် အလိုအလျောက်စနစ်၊ IoT နှင့် စမတ်ထုတ်လုပ်မှုနည်းပညာများနှင့် ပေါင်းစပ်ကာ သင့်လုပ်ငန်းစွမ်းဆောင်ရည်ကို မြှင့်တင်ပေးပါသည်။",
    "Explore Services": "ဝန်ဆောင်မှုများကို ကြည့်ရှုရန်",
    "Smart Factory Automation": "စမတ်စက်ရုံ အလိုအလျောက်စနစ်",
    "Drive efficiency with industrial automation and real-time control systems.": "စက်မှုလုပ်ငန်းသုံး အလိုအလျောက်စနစ်နှင့် အချိန်နှင့်တစ်ပြေးညီ ထိန်းချုပ်မှုစနစ်များဖြင့် ထိရောက်မှုကို မြှင့်တင်ပါ။",
    "Advanced IoT Solutions": "အဆင့်မြင့် IoT ဖြေရှင်းချက်များ",
    "Connect devices, monitor performance, and unlock smarter operations.": "စက်ပစ္စည်းများကို ချိတ်ဆက်ပြီး စွမ်းဆောင်ရည်ကို စောင့်ကြည့်ကာ ပိုမိုစမတ်ကျသော လုပ်ငန်းလည်ပတ်မှုကို ရရှိပါ။",
    "Precision Electrical Design": "တိကျသော လျှပ်စစ်ဒီဇိုင်း",
    "High-quality engineering for robust industrial and consumer electronics.": "ခိုင်ခံ့သော စက်မှုလုပ်ငန်းသုံးနှင့် လူသုံးအီလက်ထရွန်နစ်ပစ္စည်းများအတွက် အရည်အသွေးမြင့် အင်ဂျင်နီယာဝန်ဆောင်မှု။",
    "Smart Manufacturing": "စမတ်ထုတ်လုပ်မှု",
    "Integrate advanced technologies for next-generation production.": "မျိုးဆက်သစ်ထုတ်လုပ်မှုအတွက် အဆင့်မြင့်နည်းပညာများကို ပေါင်းစပ်ပါ။",
    "Innovative Solutions": "ဆန်းသစ်သော ဖြေရှင်းချက်များ",
    "Cutting-edge electronics for modern industry demands.": "ခေတ်မီစက်မှုလုပ်ငန်းလိုအပ်ချက်များအတွက် နောက်ဆုံးပေါ် အီလက်ထရွန်နစ်နည်းပညာများ။",
    "About Power Tech": "Power Tech အကြောင်း",
    "Trusted Industrial Electrical Solutions": "ယုံကြည်စိတ်ချရသော စက်မှုလျှပ်စစ်ဖြေရှင်းချက်များ",
    "Power Tech combines factory electrical design, industrial automation, and IoT integration to deliver safer, smarter production systems with clear results.": "Power Tech သည် စက်ရုံလျှပ်စစ်ဒီဇိုင်း၊ စက်မှုအလိုအလျောက်စနစ်နှင့် IoT ပေါင်းစပ်မှုတို့ကို ပေါင်းစည်းကာ ပိုမိုဘေးကင်း၍ စမတ်ကျသော ထုတ်လုပ်မှုစနစ်များကို ရလဒ်ကောင်းများနှင့်အတူ ပံ့ပိုးပေးပါသည်။",
    "Years serving manufacturing and industrial clients.": "ကုန်ထုတ်လုပ်မှုနှင့် စက်မှုလုပ်ငန်းဖောက်သည်များကို ဝန်ဆောင်မှုပေးခဲ့သော နှစ်များ။",
    "Successful electrical and automation projects completed.": "အောင်မြင်စွာ ပြီးစီးခဲ့သော လျှပ်စစ်နှင့် အလိုအလျောက်စနစ် ပရောဂျက်များ။",
    "Support for production facilities, installation, and maintenance.": "ထုတ်လုပ်ရေးလုပ်ငန်းခွင်များ၊ တပ်ဆင်ခြင်းနှင့် ပြုပြင်ထိန်းသိမ်းခြင်းအတွက် ပံ့ပိုးမှု။",
    "Our Services": "ကျွန်ုပ်တို့၏ ဝန်ဆောင်မှုများ",
    "We provide a comprehensive range of electronic engineering and smart automation services tailored to modern industry needs.": "ခေတ်မီစက်မှုလုပ်ငန်းလိုအပ်ချက်များနှင့် ကိုက်ညီသော အီလက်ထရွန်နစ်အင်ဂျင်နီယာနှင့် စမတ်အလိုအလျောက်စနစ် ဝန်ဆောင်မှုများကို အပြည့်အစုံ ပံ့ပိုးပေးပါသည်။",
    "Panel Design": "ထိန်းချုပ်ခုံ ဒီဇိုင်း",
    "Smart industrial automation systems designed for efficiency and scalability.": "ထိရောက်မှုနှင့် တိုးချဲ့နိုင်မှုအတွက် ဒီဇိုင်းထုတ်ထားသော စမတ်စက်မှု အလိုအလျောက်စနစ်များ။",
    "Installation of PLC Program": "PLC ပရိုဂရမ် တပ်ဆင်ခြင်း",
    "Advanced IoT integration for real-time monitoring and control.": "အချိန်နှင့်တစ်ပြေးညီ စောင့်ကြည့်ထိန်းချုပ်ရန် အဆင့်မြင့် IoT ပေါင်းစပ်မှု။",
    "Installation of VFD and Softstarter": "VFD နှင့် Softstarter တပ်ဆင်ခြင်း",
    "Expert installation to maximize motor control, safety, and energy efficiency.": "မော်တာထိန်းချုပ်မှု၊ ဘေးကင်းရေးနှင့် စွမ်းအင်ထိရောက်မှုတို့ကို အမြင့်ဆုံးရရှိစေရန် ကျွမ်းကျင်စွာ တပ်ဆင်ပေးခြင်း။",
    "System Maintenance": "စနစ် ပြုပြင်ထိန်းသိမ်းခြင်း",
    "Preventive maintenance to keep your production systems running smoothly.": "ထုတ်လုပ်မှုစနစ်များ ချောမွေ့စွာ လည်ပတ်နိုင်ရန် ကြိုတင်ကာကွယ် ပြုပြင်ထိန်းသိမ်းခြင်း။",
    "Factory Automation": "စက်ရုံ အလိုအလျောက်စနစ်",
    "End-to-end automation solutions for higher productivity and reliability.": "ထုတ်လုပ်မှုစွမ်းအားနှင့် ယုံကြည်စိတ်ချရမှု မြင့်မားစေရန် အစမှအဆုံး အလိုအလျောက်စနစ် ဖြေရှင်းချက်များ။",
    "Projects and Sites": "ပရောဂျက်များနှင့် လုပ်ငန်းခွင်များ",
    "Discover our featured project portfolio, including infrastructure, road works, and construction sites built with precision and strong execution.": "တိကျမှုနှင့် ကောင်းမွန်သော အကောင်အထည်ဖော်မှုတို့ဖြင့် ဆောင်ရွက်ထားသော အခြေခံအဆောက်အအုံ၊ လမ်းလုပ်ငန်းနှင့် ဆောက်လုပ်ရေးလုပ်ငန်းခွင်များအပါအဝင် ကျွန်ုပ်တို့၏ ထင်ရှားသော ပရောဂျက်များကို ကြည့်ရှုပါ။",
    "View All Projects": "ပရောဂျက်အားလုံး ကြည့်ရန်",
    "Open Gallery": "ဓာတ်ပုံပြခန်း ဖွင့်ရန်",
    "View Gallery": "ဓာတ်ပုံပြခန်း ကြည့်ရန်",
    "Cement Factory Project": "ဘိလပ်မြေစက်ရုံ ပရောဂျက်",
    "Cement Factory Site Development": "ဘိလပ်မြေစက်ရုံ လုပ်ငန်းခွင် ဖွံ့ဖြိုးရေး",
    "A state-of-the-art cement factory site designed for efficient production and environmental sustainability.": "ထိရောက်သော ထုတ်လုပ်မှုနှင့် ပတ်ဝန်းကျင်ရေရှည်တည်တံ့ရေးအတွက် ခေတ်မီစွာ ဒီဇိုင်းထုတ်ထားသော ဘိလပ်မြေစက်ရုံလုပ်ငန်းခွင်။",
    "Cartoon Snack Factory": "Cartoon Snack စက်ရုံ",
    "Snack Project": "Snack ပရောဂျက်",
    "Major road infrastructure enhancing goods movement and local connectivity.": "ကုန်စည်သယ်ယူပို့ဆောင်ရေးနှင့် ဒေသတွင်းဆက်သွယ်မှုကို တိုးတက်စေသော အဓိကလမ်းအခြေခံအဆောက်အအုံ။",
    "Electrical Project": "လျှပ်စစ်ပရောဂျက်",
    "BEER Factory Project": "ဘီယာစက်ရုံ ပရောဂျက်",
    "Highway construction delivering smooth travel through challenging terrain.": "ခက်ခဲသော မြေမျက်နှာသွင်ပြင်များကို ဖြတ်သန်းသွားလာရလွယ်ကူစေသော အဝေးပြေးလမ်း တည်ဆောက်ရေး။",
    "All Projects Gallery": "ပရောဂျက်အားလုံး၏ ဓာတ်ပုံပြခန်း",
    "Browse all gallery images from all projects": "ပရောဂျက်အားလုံး၏ ဓာတ်ပုံများကို ကြည့်ရှုပါ",
    "© 2026 POWER TECH Electronics. All Rights Reserved.": "© ၂၀၂၆ POWER TECH Electronics။ မူပိုင်ခွင့်အားလုံး ရယူထားသည်။",
    "Power Tech": "Power Tech",
    "Project Showcase": "ပရောဂျက်ပြသမှု",
    "Project Gallery": "ပရောဂျက်ဓာတ်ပုံပြခန်း",
    "Professional project visuals for modern industrial work.": "ခေတ်မီစက်မှုလုပ်ငန်းအတွက် ပရော်ဖက်ရှင်နယ် ပရောဂျက်ပုံရိပ်များ။",
    "Explore a curated portfolio of completed plant installations, automation builds, and production site deliveries. Each image demonstrates our commitment to clean execution, technical quality, and strong electrical design.": "ပြီးစီးခဲ့သော စက်ရုံတပ်ဆင်မှုများ၊ အလိုအလျောက်စနစ်များနှင့် ထုတ်လုပ်ရေးလုပ်ငန်းခွင် ပရောဂျက်များကို ရွေးချယ်စုစည်းထားသည့် ကျွန်ုပ်တို့၏လက်ရာများကို ကြည့်ရှုပါ။ ဓာတ်ပုံတစ်ပုံချင်းစီတွင် သပ်ရပ်သောအကောင်အထည်ဖော်မှု၊ နည်းပညာအရည်အသွေးနှင့် ခိုင်မာသောလျှပ်စစ်ဒီဇိုင်းအပေါ် ကျွန်ုပ်တို့၏ အလေးထားမှုကို တွေ့မြင်နိုင်ပါသည်။",
    "View Gallery": "ဓာတ်ပုံပြခန်း ကြည့်ရန်",
    "Request Consultation": "ဆွေးနွေးတိုင်ပင်ရန်",
    "Featured Project Photos": "ထင်ရှားသော ပရောဂျက်ဓာတ်ပုံများ",
    "High-resolution images from our latest site deployments, factory builds, and electrical installations. Designed for clear presentation and professional impact.": "နောက်ဆုံးလုပ်ငန်းခွင်တပ်ဆင်မှုများ၊ စက်ရုံတည်ဆောက်မှုများနှင့် လျှပ်စစ်တပ်ဆင်မှုများမှ ကြည်လင်ပြတ်သားသော ဓာတ်ပုံများ။ ပရော်ဖက်ရှင်နယ်ကျကျ တင်ပြနိုင်ရန် စီစဉ်ထားပါသည်။",
    "Control Panel": "ထိန်းချုပ်ခုံ",
    "Factory Control Room": "စက်ရုံ ထိန်းချုပ်ခန်း",
    "A premium control panel layout installed for motor and process automation. Clean wiring and modern component placement highlight our quality standards.": "မော်တာနှင့် လုပ်ငန်းစဉ်အလိုအလျောက်စနစ်အတွက် တပ်ဆင်ထားသော အရည်အသွေးမြင့် ထိန်းချုပ်ခုံ။ သပ်ရပ်သောဝါယာကြိုးစီစဉ်မှုနှင့် ခေတ်မီအစိတ်အပိုင်းနေရာချထားမှုတို့က ကျွန်ုပ်တို့၏ အရည်အသွေးစံနှုန်းကို ဖော်ပြပါသည်။",
    "Assembly": "တပ်ဆင်ရေး",
    "Electrical Assembly": "လျှပ်စစ်တပ်ဆင်ရေး",
    "Precision electrical assembly featuring organized cable management and robust switchgear solutions for heavy equipment environments.": "လေးလံသောစက်ပစ္စည်းလုပ်ငန်းခွင်များအတွက် စနစ်တကျကေဘယ်လ်စီမံမှုနှင့် ခိုင်ခံ့သော switchgear ဖြေရှင်းချက်များပါဝင်သည့် တိကျသောလျှပ်စစ်တပ်ဆင်မှု။",
    "Site Work": "လုပ်ငန်းခွင်ဆောင်ရွက်မှု",
    "Project Site Infrastructure": "ပရောဂျက်လုပ်ငန်းခွင် အခြေခံအဆောက်အအုံ",
    "Infrastructure works supporting industrial sites and cement plant facilities, completed with safety and durability in mind.": "စက်မှုလုပ်ငန်းခွင်များနှင့် ဘိလပ်မြေစက်ရုံများကို ပံ့ပိုးပေးသော အခြေခံအဆောက်အအုံလုပ်ငန်းများကို ဘေးကင်းမှုနှင့် တာရှည်ခံမှုကို ဦးစားပေးပြီး ဆောင်ရွက်ထားပါသည်။",
    "Automation": "အလိုအလျောက်စနစ်",
    "Automation Rack": "အလိုအလျောက်စနစ် Rack",
    "Installed automation racks showing PLC cabinets, human-machine interface panels, and integrated power distribution systems.": "PLC ဗီရိုများ၊ လူနှင့်စက် အပြန်အလှန်ထိန်းချုပ်ခုံများနှင့် ပေါင်းစပ်လျှပ်စစ်ဖြန့်ဖြူးရေးစနစ်များပါဝင်သော တပ်ဆင်ပြီး အလိုအလျောက်စနစ် Rack များ။",
    "Electrical Room": "လျှပ်စစ်ခန်း",
    "Clean Electrical Room": "သပ်ရပ်သော လျှပ်စစ်ခန်း",
    "High-quality electrical room execution with tidy layouts, durable conduits, and easy service access for operators.": "သပ်ရပ်သော အစီအစဉ်၊ တာရှည်ခံသော လျှပ်ကူးပြွန်များနှင့် လုပ်ငန်းရှင်များအတွက် ဝန်ဆောင်မှုရယူရလွယ်ကူမှုတို့ပါဝင်သော အရည်အသွေးမြင့် လျှပ်စစ်ခန်းလုပ်ငန်း။",
    "Installation": "တပ်ဆင်ခြင်း",
    "Industrial Installation": "စက်မှုလုပ်ငန်းသုံး တပ်ဆင်ခြင်း",
    "Heavy-duty installation visuals from industrial environments, demonstrating our capability in large-scale projects.": "အကြီးစားပရောဂျက်များကို ဆောင်ရွက်နိုင်စွမ်းကို ပြသသော စက်မှုလုပ်ငန်းခွင်မှ ခိုင်ခံ့သောတပ်ဆင်မှုများ။",
    "© 2026 POWER TECH Electronic Solutions": "© ၂၀၂၆ POWER TECH Electronic Solutions",
    "Contact: +95 882299923 | ChanMyathazi Township, Mandalay": "ဆက်သွယ်ရန်: +95 882299923 | ချမ်းမြသာစည်မြို့နယ်၊ မန္တလေး",
    "Contact Us": "ဆက်သွယ်ရန်",
    "Padauk Street, Hmantan Region (5),": "ပိတောက်လမ်း၊ ဟမန်တန်ဒေသ (၅)၊",
    " Amarapura, Mandalay": " အမရပူရ၊ မန္တလေး",
    "Business Hours": "ရုံးဖွင့်ချိန်",
    "Monday - Friday: 9:00 AM - 6:00 PM": "တနင်္လာ - သောကြာ: နံနက် ၉:၀၀ - ညနေ ၆:၀၀",
    "Saturday: 10:00 AM - 4:00 PM": "စနေ: နံနက် ၁၀:၀၀ - ညနေ ၄:၀၀",
    "Sunday: Closed": "တနင်္ဂနွေ: ပိတ်သည်",
    "Tik Tok": "TikTok",
    "Follow us on Tik Tok": "TikTok တွင် ကျွန်ုပ်တို့ကို လိုက်နာပါ",
    "Find Us": "ကျွန်ုပ်တို့ကို ရှာဖွေရန်"
  };

  const originalText = new WeakMap();
  const excludedElements = new Set(["SCRIPT", "STYLE", "NOSCRIPT"]);
  let language = "en";

  function translateNode(node, refreshOriginal) {
    if (refreshOriginal || !originalText.has(node)) {
      originalText.set(node, node.nodeValue);
    }

    const source = originalText.get(node);
    const trimmed = source.trim();
    if (!trimmed) return;

    const translated = language === "my" ? translations[trimmed] : null;
    if (translated) {
      const start = source.indexOf(trimmed);
      node.nodeValue = source.slice(0, start) + translated + source.slice(start + trimmed.length);
    } else if (language === "en") {
      node.nodeValue = source;
    }
  }

  function translateTree(root, refreshOriginal) {
    if (root.nodeType === Node.TEXT_NODE) {
      translateNode(root, refreshOriginal);
      return;
    }

    if (root.nodeType !== Node.ELEMENT_NODE || excludedElements.has(root.tagName)) return;

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        return node.parentElement && !excludedElements.has(node.parentElement.tagName)
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_REJECT;
      }
    });

    while (walker.nextNode()) {
      translateNode(walker.currentNode, refreshOriginal);
    }
  }

  function updateToggle() {
    document.documentElement.lang = language;
    document.querySelectorAll("[data-language-toggle]").forEach((button) => {
      button.textContent = language === "en" ? "မြန်မာ" : "English";
      button.setAttribute("aria-label", language === "en" ? "Switch to Burmese" : "Switch to English");
      button.setAttribute("aria-pressed", language === "my" ? "true" : "false");
    });
  }

  function setLanguage(nextLanguage) {
    language = nextLanguage;
    localStorage.setItem("powertech-language", language);
    translateTree(document.body, false);
    updateToggle();
  }

  function initialize() {
    language = localStorage.getItem("powertech-language") === "my" ? "my" : "en";
    translateTree(document.body, false);
    updateToggle();

    document.querySelectorAll("[data-language-toggle]").forEach((button) => {
      button.addEventListener("click", () => setLanguage(language === "en" ? "my" : "en"));
    });

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => translateTree(node, false));
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }
})();
