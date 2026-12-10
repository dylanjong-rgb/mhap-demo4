// Sample records for the page templates in Dylan's brief (2026-12-08), shared by both demos.
// EVERYTHING here is sample content for design demonstration, not official project information.
const L3 = (en, hant, hans) => ({ en, hant, hans });

// ---------- A1 / A2 / A3 · Knowledge articles ----------
// Three "Understanding healthy ageing" articles and one article per health topic.
export const ARTICLES = [
  { id: 'ha-what', topic: 'understanding', img: 'intro-field', minutes: 4,
    title: L3('What is healthy ageing?', '甚麼是健康樂齡？', '什么是健康乐龄？'),
    summary: L3('Healthy ageing means keeping the abilities that let you do the things that matter to you.', '健康樂齡是指保持能力，繼續做自己重視的事。', '健康乐龄是指保持能力，继续做自己重视的事。') },
  { id: 'ha-capacity', topic: 'understanding', img: 'res-stretch', minutes: 5,
    title: L3('Intrinsic capacity and functional ability', '內在能力與功能能力', '内在能力与功能能力'),
    summary: L3('How your physical and mental capacity, and your surroundings, shape daily life.', '身體與心智能力，加上身邊環境，如何影響日常生活。', '身体与心智能力，加上身边环境，如何影响日常生活。') },
  { id: 'ha-beyond', topic: 'understanding', img: 'topic-community', minutes: 4,
    title: L3('More than disease prevention', '不只是預防疾病', '不只是预防疾病'),
    summary: L3('Healthy ageing is about living well, not only about avoiding illness.', '健康樂齡著重活得好，而不只是避免生病。', '健康乐龄着重活得好，而不只是避免生病。') },
  { id: 'a-brain', topic: 'brain', img: 'topic-mind', minutes: 5,
    title: L3('Keeping your mind active every day', '每天保持頭腦活躍', '每天保持头脑活跃'),
    summary: L3('Reading, learning and talking with others all give the brain useful exercise.', '閱讀、學習和與人傾談，都是有益的腦部運動。', '阅读、学习和与人交谈，都是有益的脑部运动。') },
  { id: 'a-active', topic: 'active', img: 'topic-active', minutes: 5,
    title: L3('Strength and balance: why both matter', '肌力與平衡：兩者同樣重要', '肌力与平衡：两者同样重要'),
    summary: L3('Stronger legs and steadier balance make everyday tasks easier and safer.', '雙腳有力、平衡穩定，日常生活更輕鬆安全。', '双脚有力、平衡稳定，日常生活更轻松安全。') },
  { id: 'a-eat', topic: 'eat', img: 'topic-eat', minutes: 4,
    title: L3('Eating well when your appetite changes', '胃口轉變時如何吃得好', '胃口转变时如何吃得好'),
    summary: L3('Smaller, regular meals with enough protein can help you keep your energy up.', '少吃多餐並攝取足夠蛋白質，有助保持精力。', '少吃多餐并摄取足够蛋白质，有助保持精力。') },
  { id: 'a-senses', topic: 'senses', img: 'portrait-smile', minutes: 4,
    title: L3('Looking after your hearing and eyesight', '護理聽力與視力', '护理听力与视力'),
    summary: L3('Regular checks and a few simple habits help you stay confident in conversation.', '定期檢查加上簡單習慣，與人溝通更有信心。', '定期检查加上简单习惯，与人沟通更有信心。') },
  { id: 'a-mood', topic: 'mood', img: 'res-garden', minutes: 4,
    title: L3('Simple ways to sleep better', '改善睡眠的簡單方法', '改善睡眠的简单方法'),
    summary: L3('A steady routine and a calm evening make a good night’s rest more likely.', '規律作息和平靜的晚上，有助睡得更好。', '规律作息和平静的晚上，有助睡得更好。') },
  { id: 'a-social', topic: 'social', img: 'news-friends', minutes: 4,
    title: L3('Staying connected after retirement', '退休後保持聯繫', '退休后保持联系'),
    summary: L3('Friends, neighbours and community groups are good for body and mind.', '朋友、鄰里和社區小組，對身心都有益。', '朋友、邻里和社区小组，对身心都有益。') },
  { id: 'a-medication', topic: 'medication', img: 'news-market', minutes: 5,
    title: L3('Taking medicines safely', '安全用藥', '安全用药'),
    summary: L3('Keep an up-to-date list of your medicines and bring it to every appointment.', '備存最新的藥物紀錄，每次覆診都帶備。', '备存最新的药物记录，每次复诊都带备。') },
  { id: 'a-continence', topic: 'continence', img: 'res-market', minutes: 4,
    title: L3('Bladder and bowel health: you are not alone', '膀胱及腸道健康：你並不孤單', '膀胱及肠道健康：你并不孤单'),
    summary: L3('Bladder and bowel problems are common and there is help available.', '膀胱及腸道問題很常見，而且有途徑求助。', '膀胱及肠道问题很常见，而且有途径求助。') },
];

// One sample body used by every article: it shows the full set of article blocks.
export const ARTICLE_BODY = {
  intro: L3('Small, regular habits make a difference at any age. This article explains the basics in plain language and suggests a few things to try this week.', '細小而恆常的習慣，在任何年紀都有幫助。本文以淺白文字介紹基本知識，並建議本星期可以嘗試的事。', '细小而恒常的习惯，在任何年纪都有帮助。本文以浅白文字介绍基本知识，并建议本星期可以尝试的事。'),
  whyTitle: L3('Why it matters', '為甚麼重要', '为什么重要'),
  why: L3('Staying able to do the things you value depends on your body, your mind, and the people and places around you. Looking after one area often helps the others.', '能否繼續做自己重視的事，取決於身體、心智，以及身邊的人和環境。照顧好其中一方面，往往對其他方面也有幫助。', '能否继续做自己重视的事，取决于身体、心智，以及身边的人和环境。照顾好其中一方面，往往对其他方面也有帮助。'),
  tryTitle: L3('Things you can try', '可以嘗試的事', '可以尝试的事'),
  tries: [
    L3('Start small and choose one change at a time.', '由小做起，每次只改變一件事。', '由小做起，每次只改变一件事。'),
    L3('Link it to something you already do every day.', '把它連繫到每天已經在做的事。', '把它联系到每天已经在做的事。'),
    L3('Do it with a friend, a family member or a group.', '與朋友、家人或小組一起做。', '与朋友、家人或小组一起做。'),
    L3('Write down how it goes, so you can see your progress.', '記下進度，看見自己的進步。', '记下进度，看见自己的进步。'),
  ],
  hardTitle: L3('If something feels difficult', '如果感到困難', '如果感到困难'),
  hard: L3('Stop and rest. Changes should feel manageable. If a symptom worries you, speak to a doctor or another health professional.', '先停下來休息。改變應該是做得到的。如有令你擔心的徵狀，請向醫生或其他醫護人員查詢。', '先停下来休息。改变应该是做得到的。如有令你担心的征状，请向医生或其他医护人员查询。'),
  caption: L3('Doing things together makes new habits easier to keep. (Sample photo)', '一起做，新習慣更容易持續。（示例相片）', '一起做，新习惯更容易持续。（示例相片）'),
  glanceTitle: L3('At a glance: building a new habit', '一覽：建立新習慣', '一览：建立新习惯'),
  steps: [
    L3('Choose one small change', '選一個小改變', '选一个小改变'),
    L3('Pick a time each day', '每天定一個時間', '每天定一个时间'),
    L3('Do it with someone', '找人一起做', '找人一起做'),
    L3('Look back after a week', '一星期後回顧', '一星期后回顾'),
  ],
  watchTitle: L3('Watch: a walk around the neighbourhood', '觀看：在社區散步', '观看：在社区散步'),
  videoNote: L3('Sample video slot. The programme’s own videos, with spoken captions, will be supplied. This clip has no sound.', '示例影片位置。計劃的正式影片（附對白字幕）將會提供。此片段沒有聲音。', '示例视频位置。计划的正式视频（附对白字幕）将会提供。此片段没有声音。'),
  transcript: L3('[No sound] An older couple walks together along a neighbourhood street, talking and smiling.', '［無聲］一對長者在社區街道上一同散步，邊走邊談，面帶笑容。', '［无声］一对长者在社区街道上一同散步，边走边谈，面带笑容。'),
  points: [
    L3('Small, regular steps matter more than big changes.', '細小而恆常的步驟，比大改變更重要。', '细小而恒常的步骤，比大改变更重要。'),
    L3('Doing things with other people helps you keep going.', '與人一起做，更容易堅持。', '与人一起做，更容易坚持。'),
    L3('Ask a health professional if anything worries you.', '如有擔心，請向醫護人員查詢。', '如有担心，请向医护人员查询。'),
  ],
  sources: [
    L3('World Health Organization. World report on ageing and health. 2015.', '世界衞生組織。《關於老齡化與健康的全球報告》。2015 年。', '世界卫生组织。《关于老龄化与健康的全球报告》。2015 年。'),
    L3('World Health Organization. Decade of Healthy Ageing: baseline report. 2020.', '世界衞生組織。《健康老齡化十年：基線報告》。2020 年。', '世界卫生组织。《健康老龄化十年：基线报告》。2020 年。'),
    L3('Reviewed by the MHAP project team (sample).', '由 MHAP 計劃團隊審閱（示例）。', '由 MHAP 计划团队审阅（示例）。'),
  ],
};

// ---------- A10 · FAQs (public and partner) ----------
export const FAQ = {
  faq: [
    { cat: L3('Joining MHAP', '參加 MHAP', '参加 MHAP'), items: [
      [L3('Who can join MHAP?', '誰可以參加 MHAP？', '谁可以参加 MHAP？'), L3('MHAP is for older people living in the community. A participating community centre can tell you about the next intake in your district.', 'MHAP 為居於社區的長者而設。參與計劃的社區中心可告訴你區內下一期的安排。', 'MHAP 为居于社区的长者而设。参与计划的社区中心可告诉你区内下一期的安排。')],
      [L3('How do I join?', '如何參加？', '如何参加？'), L3('Speak to staff at a participating community centre. You can find one on the community resource map.', '請向參與計劃的社區中心職員查詢。你可以在社區資源地圖上找到中心。', '请向参与计划的社区中心职员查询。你可以在社区资源地图上找到中心。')],
      [L3('Can a family member come with me?', '家人可以陪同嗎？', '家人可以陪同吗？'), L3('Family members and carers are welcome to ask about activities with you. Each centre will explain its own arrangements.', '歡迎家人及照顧者陪同查詢活動。各中心會說明各自的安排。', '欢迎家人及照顾者陪同查询活动。各中心会说明各自的安排。')],
    ] },
    { cat: L3('Assessments and activities', '評估及活動', '评估及活动'), items: [
      [L3('What happens at the first visit?', '第一次到中心會做甚麼？', '第一次到中心会做什么？'), L3('Centre staff do some basic assessments with you in person. If they think there may be a difficulty, they may suggest a more detailed assessment.', '中心職員會與你面對面進行基本評估。如發現可能有困難，或會建議進行更深入的評估。', '中心职员会与你面对面进行基本评估。如发现可能有困难，或会建议进行更深入的评估。')],
      [L3('Is there an online test?', '有網上測試嗎？', '有网上测试吗？'), L3('No. Screening and assessment are done in person at participating community centres, never on this website.', '沒有。篩查及評估均在參與計劃的社區中心面對面進行，不會在本網站進行。', '没有。筛查及评估均在参与计划的社区中心面对面进行，不会在本网站进行。')],
      [L3('What kinds of activities are there?', '有甚麼活動？', '有什么活动？'), L3('Group activities, individual sessions with allied health professionals, and referral to other services when needed.', '小組活動、與專職醫療人員的個別環節，以及按需要轉介其他服務。', '小组活动、与专职医疗人员的个别环节，以及按需要转介其他服务。')],
    ] },
    { cat: L3('Using this website', '使用本網站', '使用本网站'), items: [
      [L3('Can I make the text bigger?', '可以放大文字嗎？', '可以放大文字吗？'), L3('Yes. Use your browser’s zoom: Ctrl and + on Windows, Command and + on a Mac. Pages are designed to work at 200% zoom.', '可以。請使用瀏覽器的縮放功能：Windows 按 Ctrl 及 +，Mac 按 Command 及 +。網頁在放大至 200% 時仍可正常使用。', '可以。请使用浏览器的缩放功能：Windows 按 Ctrl 及 +，Mac 按 Command 及 +。网页在放大至 200% 时仍可正常使用。')],
      [L3('Which languages can I read this website in?', '網站提供哪些語言？', '网站提供哪些语言？'), L3('English, Traditional Chinese and Simplified Chinese. Use the language buttons at the top of every page.', '英文、繁體中文及簡體中文。請使用每頁頂部的語言按鈕。', '英文、繁体中文及简体中文。请使用每页顶部的语言按钮。')],
    ] },
  ],
  partner: [
    { cat: L3('Taking part as a centre', '以中心身份參與', '以中心身份参与'), items: [
      [L3('How can a community centre take part?', '社區中心如何參與？', '社区中心如何参与？'), L3('Contact the project team. They will explain what is involved and how centres are supported.', '請聯絡計劃團隊，團隊會說明參與內容及對中心的支援。', '请联络计划团队，团队会说明参与内容及对中心的支援。')],
      [L3('What does a centre need to provide?', '中心需要提供甚麼？', '中心需要提供什么？'), L3('Space for group activities and staff time to coordinate sessions. Details are agreed with each centre. (Sample answer)', '小組活動場地及統籌環節的職員時間。細節會與各中心商定。（示例答案）', '小组活动场地及统筹环节的职员时间。细节会与各中心商定。（示例答案）')],
    ] },
    { cat: L3('Training and materials', '培訓及資料', '培训及资料'), items: [
      [L3('Is training provided for centre staff?', '有為中心職員提供培訓嗎？', '有为中心职员提供培训吗？'), L3('Yes. The project team runs training for staff and partners who deliver MHAP activities.', '有。計劃團隊為推行 MHAP 活動的職員及夥伴提供培訓。', '有。计划团队为推行 MHAP 活动的职员及伙伴提供培训。')],
      [L3('Where can partners find materials?', '夥伴可以在哪裏找到資料？', '伙伴可以在哪里找到资料？'), L3('In the NGO resources and Professional resources sections of this website.', '請瀏覽本網站的「非政府機構資源」及「專業人員資源」。', '请浏览本网站的“非政府机构资源”及“专业人员资源”。')],
    ] },
  ],
};

// ---------- B1 · People (sample people only; no real names) ----------
export const PEOPLE = {
  team: [
    { initials: 'PI', name: L3('Principal investigator (sample)', '首席研究員（示例）', '首席研究员（示例）'), role: L3('Professor, CUHK JCSPHPC', '教授，中大賽馬會公共衞生及基層醫療學院', '教授，中大赛马会公共卫生及基层医疗学院') },
    { initials: 'PM', name: L3('Project manager (sample)', '項目經理（示例）', '项目经理（示例）'), role: L3('Runs the programme with community centres', '與社區中心一同統籌計劃', '与社区中心一同统筹计划') },
    { initials: 'RN', name: L3('Research nurse (sample)', '研究護士（示例）', '研究护士（示例）'), role: L3('Supports assessments and training', '支援評估及培訓', '支援评估及培训') },
    { initials: 'CE', name: L3('Community engagement officer (sample)', '社區聯絡主任（示例）', '社区联络主任（示例）'), role: L3('Works with centres and partners', '與中心及夥伴合作', '与中心及伙伴合作') },
  ],
  experts: [
    { initials: 'RN', expert: 'nurse', name: L3('Registered nurse (sample)', '註冊護士（示例）', '注册护士（示例）'), role: L3('Answers questions on health management', '解答健康管理問題', '解答健康管理问题') },
    { initials: 'PT', expert: 'physio', name: L3('Physiotherapist (sample)', '物理治療師（示例）', '物理治疗师（示例）'), role: L3('Answers questions on mobility and falls', '解答活動能力及防跌問題', '解答活动能力及防跌问题') },
    { initials: 'DT', expert: 'dietitian', name: L3('Dietitian (sample)', '營養師（示例）', '营养师（示例）'), role: L3('Answers questions on eating well', '解答飲食問題', '解答饮食问题') },
    { initials: 'ST', expert: 'speech', name: L3('Speech therapist (sample)', '言語治療師（示例）', '言语治疗师（示例）'), role: L3('Answers questions on hearing and communication', '解答聽力及溝通問題', '解答听力及沟通问题') },
    { initials: 'PS', expert: 'psych', name: L3('Psychologist (sample)', '心理學家（示例）', '心理学家（示例）'), role: L3('Answers questions on mood and memory', '解答情緒及記憶問題', '解答情绪及记忆问题') },
    { initials: 'RS', expert: 'research', name: L3('Researcher (sample)', '研究人員（示例）', '研究人员（示例）'), role: L3('Explains what the research shows', '講解研究結果', '讲解研究结果') },
  ],
};

// ---------- B2 · Participating centres by district (sample list) ----------
export const CENTRES = [
  ['shatin', ['Neighbourhood Elderly Centre A', 'District Elderly Community Centre B']],
  ['kwuntong', ['Neighbourhood Elderly Centre C', 'Social Centre for the Elderly D', 'District Elderly Community Centre E']],
  ['ssp', ['Neighbourhood Elderly Centre F', 'District Elderly Community Centre G']],
  ['tsuenwan', ['Neighbourhood Elderly Centre H']],
  ['taipo', ['District Elderly Community Centre J', 'Neighbourhood Elderly Centre K']],
];
export const CENTRE_ZH = { 'Neighbourhood Elderly Centre': ['長者鄰舍中心', '长者邻舍中心'], 'District Elderly Community Centre': ['長者地區中心', '长者地区中心'], 'Social Centre for the Elderly': ['長者活動中心', '长者活动中心'] };

// ---------- B4 · Partners (placeholders; no invented organisations) ----------
export const PARTNER_GROUPS = [
  { key: 'ngo', logos: [1, 2, 3, 4], title: L3('Participating NGOs', '參與計劃的非政府機構', '参与计划的非政府机构'), text: L3('Community centres that run MHAP screening, activities and referral.', '推行 MHAP 篩查、活動及轉介的社區中心。', '推行 MHAP 筛查、活动及转介的社区中心。') },
  { key: 'service', logos: [5, 6, 7, 8], title: L3('Service partners', '服務夥伴', '服务伙伴'), text: L3('Allied health and community services that support participants.', '支援參加者的專職醫療及社區服務。', '支援参加者的专职医疗及社区服务。') },
];

// ---------- B3 · Activity districts (sample) ----------
export const EVENT_DISTRICT = { 'community-walk': 'shatin', 'tai-chi-beginners': 'kwuntong', 'dance-harbour': 'tsuenwan', 'photo-walk': 'ssp', 'healthy-cooking': 'wts', 'talk-sleep': 'shatin' };

// ---------- A9 · Story body (sample) ----------
export const STORY_BODY = [
  L3('This sample story shows how a story page is laid out: a short introduction, a quote, photos and links to related stories.', '此示例故事展示故事頁的編排：簡短介紹、引言、相片及相關故事連結。', '此示例故事展示故事页的编排：简短介绍、引言、相片及相关故事链接。'),
  L3('Real stories will be written with participants, centres and partners, with their consent, and reviewed by the project team before publishing.', '正式故事會在參加者、中心及夥伴同意下與他們一同撰寫，並經計劃團隊審閱後才發布。', '正式故事会在参加者、中心及伙伴同意下与他们一同撰写，并经计划团队审阅后才发布。'),
];
export const STORY_PHOTOS = { 's-wong': ['story-wong', 'event-walk', 'topic-active'], 's-lee': ['story-lee', 'event-taichi', 'res-stretch'], 's-chan': ['story-grandpa', 'event-walk', 'news-friends'], 's-centre': ['topic-community', 'news-friends', 'event-dance'], 's-partner': ['news-market', 'topic-eat', 'res-market'], 's-research': ['res-garden', 'intro-field', 'topic-mind'] };

// ---------- A7 · Downloads (sample files) ----------
export const DOWNLOADS = [
  { code: 'en', lang: L3('English', '英文', '英文'), href: 'assets/docs/mhap-sample-guide-en.pdf', size: '1 KB' },
  { code: 'tc', lang: L3('Traditional Chinese', '繁體中文', '繁体中文'), href: 'assets/docs/mhap-sample-guide-tc.pdf', size: '1 KB' },
  { code: 'sc', lang: L3('Simplified Chinese', '簡體中文', '简体中文'), href: 'assets/docs/mhap-sample-guide-sc.pdf', size: '1 KB' },
];
export const VIDEO = { src: 'assets/video/hero-community-walk.mp4', poster: 'assets/img/hero-walk-1600.webp',
  tracks: [['en', 'English', 'hero-community-walk.en.vtt'], ['zh-Hant', '繁體中文', 'hero-community-walk.zh-Hant.vtt'], ['zh-Hans', '简体中文', 'hero-community-walk.zh-Hans.vtt']] };
