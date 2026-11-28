(() => {
    const translations = {
        "搭把手首页": "Campus Helper home",
        "主导航": "Main navigation",
        "页面导航": "Page navigation",
        "切换到英文": "Switch to English",
        "首页": "Home",
        "平台介绍": "About",
        "联系我们": "Contact",
        "发布需求": "Post a request",
        "同一所校园，互相搭把手": "Helping one another on the same campus",
        "校园里的小事，": "Small campus errands,",
        "有人顺路帮你。": "handled by someone nearby.",
        "取快递、买杯咖啡、送份资料。把忙不过来的小事交给身边同学，也让每一次顺路都变成善意。": "Pick up a parcel, grab a coffee, or deliver some materials. Let a fellow student help with the little things, and turn every convenient trip into a kind gesture.",
        "发布跑腿需求": "Post a request",
        "看看附近需求": "Browse nearby requests",
        "林": "L",
        "周": "Z",
        "陈": "C",
        "同学之间互相帮忙": "Students helping students",
        "校内互助，从一件小事开始": "Campus support starts with one small favor",
        "校园同学互助示意图": "Illustration of students helping each other on campus",
        "顺路帮个忙": "A little help along the way",
        "温暖刚刚好": "A kindness at just the right time",
        "校园互助 · 从你我开始": "Campus support · It starts with us",
        "平台特点": "What makes us different",
        "需求说清楚": "Clear requests",
        "地点、酬劳一目了然": "Locations and rewards at a glance",
        "同校更方便": "Closer on campus",
        "让顺路的同学看见": "Be seen by students going your way",
        "过程有回应": "Stay in touch",
        "沟通细节更安心": "Clear communication brings peace of mind",
        "校园日常，": "Campus life, ",
        "轻松一点": "made a little easier",
        "从宿舍到驿站，从教学楼到食堂，": "From dorms to parcel stations, from classrooms to dining halls,",
        "让同学间的互助自然发生。": "let students help each other naturally.",
        "代取快递": "Parcel pickup",
        "包": "P",
        "下课不赶路，包裹也能及时到手。": "Skip the rush after class and still get your parcel on time.",
        "代买物资": "Errand shopping",
        "买": "S",
        "一瓶水、一份夜宵，顺路带给你。": "A bottle of water or a late-night snack, brought along the way.",
        "文件递送": "Document delivery",
        "递": "D",
        "资料、作业在校园里安心交接。": "Pass along notes and assignments safely on campus.",
        "其他小忙": "Other favors",
        "帮": "+",
        "写下你的需要，让同学来搭把手。": "Tell us what you need and let a fellow student lend a hand.",
        "现在不方便？": "Can't make it right now?",
        "发个需求就好。": "Just post a request.",
        "把要做的事、交接地点和愿意支付的酬劳说清楚。信息越明确，同学越容易帮上忙。": "Describe the task, handoff location, and reward. The clearer the details, the easier it is for a fellow student to help.",
        "请勿填写门禁密码、证件号码等敏感信息。": "Do not include sensitive information such as access codes or ID numbers.",
        "NEW REQUEST": "NEW REQUEST",
        "发布一条需求": "Post a request",
        "演示": "Demo",
        "跑腿类型": "Request type",
        "请选择服务类型": "Select a service type",
        "需求描述": "Request details",
        "例如：从东门驿站取一个小包裹，送到 3 号宿舍楼下": "e.g. Pick up a small parcel from the East Gate station and bring it to Dorm 3",
        "交接地点": "Handoff location",
        "例如：3 号宿舍楼下": "e.g. Outside Dorm 3",
        "酬劳（元）": "Reward (CNY)",
        "发布演示需求": "Post demo request",
        "这是前端演示，提交内容只会显示在当前页面，不会发送给他人。": "This is a front-end demo. Your submission will only appear on this page and will not be sent to anyone.",
        "附近的": "Nearby ",
        "互助需求": "requests",
        "A LITTLE HELP GOES A LONG WAY": "A LITTLE HELP GOES A LONG WAY",
        "示例内容": "Sample listings",
        "筛选需求类型": "Filter requests by type",
        "全部需求": "All requests",
        "全部": "All",
        "约 10 分钟前": "About 10 minutes ago",
        "驿站取一个小包裹": "Pick up a small parcel",
        "东门驿站 → 5 号宿舍楼下，包裹不大。": "East Gate station → Dorm 5. The parcel is small.",
        "⌖ 东门驿站": "⌖ East Gate station",
        "了解接单": "View request",
        "代取快递示例：了解接单": "Sample parcel pickup: view request",
        "约 25 分钟前": "About 25 minutes ago",
        "食堂顺带一杯温豆浆": "Bring a warm soy milk from the dining hall",
        "一食堂窗口购买，送到图书馆门口。": "Buy it at Dining Hall 1 and bring it to the library entrance.",
        "⌖ 一食堂": "⌖ Dining Hall 1",
        "代买物资示例：了解接单": "Sample shopping errand: view request",
        "约 1 小时前": "About 1 hour ago",
        "帮忙送一份课程资料": "Deliver some course materials",
        "从文科楼一楼，送至南区教学楼 204。": "From the first floor of the Humanities Building to Room 204 in the South Campus teaching building.",
        "⌖ 文科楼": "⌖ Humanities Building",
        "文件递送示例：了解接单": "Sample document delivery: view request",
        "当前分类还没有示例需求，试试查看全部。": "There are no sample requests in this category. Try viewing all requests.",
        "MORE THAN A DELIVERY": "MORE THAN A DELIVERY",
        "不只是跑腿，": "More than errands,",
        "也是同学间的照应。": "it's students looking out for each other.",
        "了解我们如何让校园互助更清楚、更友好。": "Learn how we make campus support clearer and friendlier.",
        "认识搭把手": "Meet Campus Helper",
        "WE'D LOVE TO HEAR FROM YOU": "WE'D LOVE TO HEAR FROM YOU",
        "你的想法，": "Your ideas",
        "值得被听见。": "deserve to be heard.",
        "无论是使用建议、合作想法，还是发现了页面问题，都欢迎告诉我们。每一条反馈，都能让校园互助更进一步。": "Whether you have a suggestion, a collaboration idea, or spotted an issue, we'd love to hear from you. Every piece of feedback helps campus support grow.",
        "你好！": "Hello!",
        "把你的": "Send us",
        "想法寄来": "your ideas",
        "SAY HELLO": "SAY HELLO",
        "和我们": "Let's",
        "聊一聊。": "talk.",
        "选择合适的主题，留下你想说的话。当前为网页演示，表单暂未连接到真实收件系统。": "Choose a topic and leave us a message. This is a website demo; the form is not connected to a real inbox.",
        "建议与反馈": "Suggestions & feedback",
        "告诉我们你希望改进的地方": "Tell us what you'd like to improve",
        "合作与校园活动": "Partnerships & campus events",
        "一起探索更多互助可能": "Let's explore new ways to help",
        "保护个人信息": "Protect your personal information",
        "请勿在留言中填写密码、身份证号、支付信息等敏感内容。": "Do not include sensitive information such as passwords, ID numbers, or payment details.",
        "DROP US A NOTE": "DROP US A NOTE",
        "给我们留言": "Send us a message",
        "怎么称呼你": "Your name",
        "你的称呼": "Your name",
        "留言主题": "Message topic",
        "请选择一个主题": "Select a topic",
        "使用建议": "Suggestion",
        "问题反馈": "Report an issue",
        "合作交流": "Partnership",
        "其他": "Other",
        "你想告诉我们什么": "Your message",
        "请简单描述你的想法或遇到的问题…": "Tell us about your idea or the issue you encountered...",
        "检查并预览留言": "Review message",
        "无需填写联系方式": "No contact details required",
        "演示模式：点击后只在本页显示确认，不会保存或发送留言。": "Demo mode: confirmation appears on this page only. Messages are not saved or sent.",
        "GOOD TO KNOW": "GOOD TO KNOW",
        "常见": "Frequently asked ",
        "小问题": "questions",
        "先了解一下页面目前的": "Learn about the current",
        "功能范围与使用方式。": "features and how to use them.",
        "提交的跑腿需求会有人接单吗？": "Will someone accept my request?",
        "目前网页是前端演示，需求只在当前浏览器页面显示，不会被发布或通知给其他同学。": "This website is currently a front-end demo. Requests appear only in this browser and are not published or sent to other students.",
        "我可以在这里申请退款或处理纠纷吗？": "Can I request a refund or resolve a dispute here?",
        "当前版本没有真实订单、支付或客服系统，因此无法在网页中申请退款或处理真实纠纷。": "This version has no live orders, payments, or support system, so refunds and real disputes cannot be handled here.",
        "留言提交后团队会收到吗？": "Will the team receive my message?",
        "不会。留言表单仅展示本地确认效果，没有连接邮件或后端服务。正式上线前需要配置真实收件渠道。": "No. The form only displays a local confirmation and is not connected to email or a back end. A real contact channel must be configured before launch.",
        "可以提出新的校园服务点子吗？": "Can I suggest a new campus service?",
        "当然可以。你可以通过上方演示表单预览留言内容；如需正式收集反馈，请先由网站维护者接入联系渠道。": "Of course. You can preview a message using the demo form above. To collect feedback, the site maintainer must first connect a contact channel.",
        "A LITTLE HELP, A LOT OF HEART": "A LITTLE HELP, A LOT OF HEART",
        "让互相帮忙，": "Let's make helping each other",
        "成为校园日常。": "part of everyday campus life.",
        "搭把手是一个校园跑腿互助服务的网页概念。我们希望让求助更容易开口，让顺路帮忙的人更容易找到彼此。": "Campus Helper is a web concept for a campus errand-sharing service. We want to make it easier to ask for help and for nearby students to find one another.",
        "看看我们能做什么": "See what we can do",
        "同校": "Same campus ",
        "互助": "Support ",
        "顺路": "Along the way",
        "WHY WE STARTED": "WHY WE STARTED",
        "01 — 初心": "01 — Our purpose",
        "有些小事，": "Some little things",
        "一个人忙不过来，": "are too much for one person,",
        "两个人刚好。": "but just right for two.",
        "快递站快关门了，手头的事却还没做完；想买点东西，又正好赶着去上课。校园生活里，这些琐碎时刻并不少见。": "The parcel station is about to close, but you're still busy; you need to pick something up, but class is about to start. These small moments are part of campus life.",
        "搭把手想做的，是让一条清楚的需求连接到愿意帮忙的同学。不是陌生的远距离服务，而是同一个校园里的一次顺路、一份回应。": "Campus Helper connects a clear request with a student who's happy to help. It's not a distant service from a stranger, but a convenient trip and a helping hand from someone on the same campus.",
        "让求助更轻松，": "Make it easier to ask,",
        "让帮忙也有回响。": "and let every favor be appreciated.",
        "搭把手 · 服务愿景": "Campus Helper · Our vision",
        "WHAT MATTERS TO US": "WHAT MATTERS TO US",
        "把每次互助，": "Making every favor ",
        "做得更明白": "clear and simple",
        "简单的规则和清楚的沟通，": "Simple guidelines and clear communication",
        "让小事也能放心托付。": "make it easier to ask for help.",
        "信息清楚": "Clear information",
        "把任务、交接地点和酬劳提前说清楚，减少来回确认。": "Share the task, handoff location, and reward in advance to avoid unnecessary back-and-forth.",
        "彼此尊重": "Mutual respect",
        "沟通礼貌、约定明确；遇到变化及时联系对方。": "Be courteous and agree on the details. Let the other person know promptly if plans change.",
        "安全优先": "Safety first",
        "只分享完成任务必要的信息，不公开敏感个人资料。": "Share only what's needed to complete the task. Never disclose sensitive personal information.",
        "HOW IT WORKS": "HOW IT WORKS",
        "三步完成": "Three steps to ",
        "一次互助": "help each other",
        "流程尽量简单，": "We keep the process simple",
        "让需求和帮忙都不费劲。": "so asking and helping are both easy.",
        "STEP 01": "STEP 01",
        "写下需求": "Post a request",
        "说明要做什么、在哪里交接，以及酬劳和时间要求。": "Describe the task, where to meet, and any reward or timing requirements.",
        "STEP 02": "STEP 02",
        "同学回应": "A student responds",
        "由顺路的同学联系确认细节，双方达成一致再行动。": "A student heading your way will confirm the details with you before proceeding.",
        "STEP 03": "STEP 03",
        "交接完成": "Complete the handoff",
        "按约定完成交接，及时互相确认，友好结束这次互助。": "Complete the handoff as agreed, confirm with each other, and wrap up on a friendly note.",
        "服务流程为产品概念说明；当前网页为前端演示，尚未接入账号、订单、支付或纠纷处理系统。": "This workflow describes the product concept. The current website is a front-end demo with no accounts, orders, payments, or dispute resolution.",
        "READY WHEN YOU ARE": "READY WHEN YOU ARE",
        "校园里，总有人愿意": "There's always someone on campus",
        "顺路帮你一把。": "ready to lend a hand.",
        "选择你想访问的页面：": "Choose a page:",
        "首页 · 发布与浏览互助需求": "Home · Post and browse requests",
        "平台介绍 · 了解服务理念与流程": "About · Learn about our values and process",
        "联系我们 · 提交建议与反馈": "Contact · Send suggestions and feedback"
    };

    const titles = {
        "搭把手 · 校园互助跑腿": "Campus Helper · Campus Errands",
        "联系我们 · 搭把手": "Contact · Campus Helper",
        "平台介绍 · 搭把手": "About · Campus Helper",
        "搭把手 · 页面导航": "Campus Helper · Page navigation"
    };
    const descriptions = {
        "搭把手校园互助，让取快递、买物资、送文件这些校园小事更省心。": "Campus Helper makes campus errands like parcel pickup, shopping, and document delivery easier.",
        "联系搭把手校园互助团队，提交建议、合作想法或使用反馈。": "Contact the Campus Helper team with suggestions, partnership ideas, or feedback.",
        "了解搭把手校园互助跑腿平台的服务理念、互助流程与安全建议。": "Learn about Campus Helper's service values, how it works, and safety recommendations.",
        "搭把手校园互助服务页面导航。": "Navigation for Campus Helper pages."
    };

    const languageKey = "campus-helper-language";
    const sourceText = new WeakMap();
    const sourceAttributes = new WeakMap();
    const toggle = document.querySelector(".language-toggle");
    const originalTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const originalDescription = description ? description.content : "";
    window.siteLanguage = localStorage.getItem(languageKey) === "en" ? "en" : "zh";

    function applyLanguage(language) {
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
            if (!sourceText.has(node)) sourceText.set(node, node.nodeValue);
            const original = sourceText.get(node);
            const trimmed = original.trim();
            if (!trimmed) continue;
            const leading = original.match(/^\s*/)[0];
            const trailing = original.match(/\s*$/)[0];
            const translated = language === "en" ? translations[trimmed] : original;
            node.nodeValue = translated ? `${leading}${translated}${trailing}` : original;
        }

        document.querySelectorAll("[data-language-zh][data-language-en]").forEach((element) => {
            element.textContent = language === "en"
                ? element.dataset.languageEn
                : element.dataset.languageZh;
        });

        document.querySelectorAll("[placeholder], [aria-label], [title]").forEach((element) => {
            if (!sourceAttributes.has(element)) {
                sourceAttributes.set(element, {
                    placeholder: element.getAttribute("placeholder"),
                    ariaLabel: element.getAttribute("aria-label"),
                    title: element.getAttribute("title")
                });
            }
            const original = sourceAttributes.get(element);
            [["placeholder", original.placeholder], ["aria-label", original.ariaLabel], ["title", original.title]]
                .forEach(([attribute, value]) => {
                    if (value !== null) {
                        element.setAttribute(attribute, language === "en" ? (translations[value] || value) : value);
                    }
                });
        });

        document.documentElement.lang = language === "en" ? "en" : "zh-CN";
        document.title = language === "en" ? (titles[originalTitle] || originalTitle) : originalTitle;
        if (description) {
            description.content = language === "en"
                ? (descriptions[originalDescription] || originalDescription)
                : originalDescription;
        }
        toggle.textContent = language === "en" ? "中文" : "EN";
        toggle.setAttribute("aria-label", language === "en" ? "Switch to Chinese" : "切换到英文");
        toggle.setAttribute("aria-pressed", language === "en" ? "true" : "false");
        window.siteLanguage = language;
        localStorage.setItem(languageKey, language);
    }

    toggle.addEventListener("click", () => {
        applyLanguage(window.siteLanguage === "en" ? "zh" : "en");
    });

    const style = document.createElement("style");
    style.textContent = `
        .language-toggle {
            border: 1px solid currentColor;
            border-radius: 999px;
            background: transparent;
            color: inherit;
            cursor: pointer;
            font: inherit;
            font-size: 0.8rem;
            font-weight: 700;
            min-width: 2.5rem;
            padding: 0.45rem 0.65rem;
        }
        .language-toggle:focus-visible {
            outline: 2px solid currentColor;
            outline-offset: 3px;
        }
    `;
    document.head.appendChild(style);
    applyLanguage(window.siteLanguage);
})();
