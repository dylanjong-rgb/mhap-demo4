// Demo 1 (v2) content added for tender T-20260481 phase B, 2026-12-07.
// Everything here is sample content for design demonstration, not official project information.
// Strings are [en, hant, hans]; records use {en, hant, hans} like assets/js/data.js.
const L3 = (en, hant, hans) => ({ en, hant, hans });

export const B_STRINGS = {
  // Experts Answer
  'qa.all': ['All experts', '所有專家', '所有专家'],
  'qa.allTopics': ['All topics', '所有主題', '所有主题'],
  'qa.count': ['Answers: {n}', '{n} 個解答', '{n} 个解答'],
  'qa.none': ['No answers for this choice yet. Try another expert or topic.', '此選項暫時未有解答，請選擇其他專家或主題。', '此选项暂时未有解答，请选择其他专家或主题。'],
  'qa.read': ['Read the answer', '閱讀解答', '阅读解答'],
  'qa.answeredBy': ['Answered by', '解答專家', '解答专家'],
  'qa.questionLabel': ['Question', '問題', '问题'],
  'qa.more': ['More expert answers', '更多專家解答', '更多专家解答'],
  'qa.back': ['Back to Experts Answer', '返回專家解答', '返回专家解答'],
  'qa.notFound': ['This answer could not be found.', '找不到這個解答。', '找不到这个解答。'],
  'qa.relatedTitle': ['Keep exploring this topic.', '繼續探索這個主題。', '继续探索这个主题。'],
  'qa.relatedActivities': ['Related activities', '相關活動', '相关活动'],
  'qa.relatedResources': ['Related resources', '相關資源', '相关资源'],
  'qa.onTopic': ['Expert answers on this topic', '這個主題的專家解答', '这个主题的专家解答'],
  'expert.nurse.one': ['Registered nurse (sample)', '註冊護士（示例）', '注册护士（示例）'],
  'expert.physio.one': ['Physiotherapist (sample)', '物理治療師（示例）', '物理治疗师（示例）'],
  'expert.dietitian.one': ['Dietitian (sample)', '營養師（示例）', '营养师（示例）'],
  'expert.speech.one': ['Speech therapist (sample)', '言語治療師（示例）', '言语治疗师（示例）'],
  'expert.psych.one': ['Psychologist (sample)', '心理學家（示例）', '心理学家（示例）'],
  'expert.research.one': ['Researcher (sample)', '研究人員（示例）', '研究人员（示例）'],
  // Sharing
  'share.title': ['Share this page', '分享此頁', '分享此页'],
  'share.copy': ['Copy link', '複製連結', '复制链接'],
  'share.copied': ['Link copied.', '已複製連結。', '已复制链接。'],
  'share.failed': ['Could not copy. Please copy the address from your browser.', '未能複製，請從瀏覽器網址列複製。', '未能复制，请从浏览器地址栏复制。'],
  // Resource library
  'res.format': ['Format', '格式', '格式'],
  'res.allFormats': ['All formats', '所有格式', '所有格式'],
  'res.download': ['Downloadable material', '下載資料', '下载资料'],
  'res.infographic': ['Infographic', '資訊圖表', '信息图'],
  'res.tool': ['Practical tool', '實用工具', '实用工具'],
  'res.qa': ['Expert Q&A', '專家問答', '专家问答'],
  'res.community': ['Community resource', '社區資源', '社区资源'],
  'res.count': ['Resources: {n}', '{n} 項資源', '{n} 项资源'],
  'res.mapTitle': ['Find community resources near you', '尋找附近的社區資源', '寻找附近的社区资源'],
  'res.mapText': ['Search centres, health services, exercise spaces and carer support on a map or as a list.', '以地圖或列表搜尋社區中心、健康服務、運動場地及照顧者支援。', '以地图或列表搜索社区中心、健康服务、运动场地及照顾者支援。'],
  'res.mapCta': ['Open the community resource map', '開啟社區資源地圖', '打开社区资源地图'],
  // Stories
  'story.all': ['All stories', '所有故事', '所有故事'],
  'story.haStories': ['Healthy ageing stories', '健康樂齡故事', '健康乐龄故事'],
  'story.voices': ['Older people’s voices', '長者心聲', '长者心声'],
  'story.centreStories': ['Community centre stories', '社區中心故事', '社区中心故事'],
  'story.partnerStories': ['Partner stories', '夥伴故事', '伙伴故事'],
  'story.research': ['Research making a difference', '研究帶來改變', '研究带来改变'],
  'story.filter': ['Story type', '故事類別', '故事类别'],
  // Community partners
  'partners.explore': ['Information for partners', '夥伴資訊', '伙伴资讯'],
  // Community resource map
  'map.title': ['Community resource map', '社區資源地圖', '社区资源地图'],
  'map.intro': ['Find community services for older people and carers. Search by name, choose a type or district, then select a place on the list or the map.', '尋找為長者及照顧者而設的社區服務。可按名稱搜尋，或選擇類別及地區，再在列表或地圖上選取地點。', '寻找为长者及照顾者而设的社区服务。可按名称搜索，或选择类别及地区，再在列表或地图上选取地点。'],
  'map.search': ['Search by name or keyword', '按名稱或關鍵字搜尋', '按名称或关键字搜索'],
  'map.type': ['Type of resource', '資源類別', '资源类别'],
  'map.allTypes': ['All types', '所有類別', '所有类别'],
  'map.district': ['District', '地區', '地区'],
  'map.allDistricts': ['All districts', '所有地區', '所有地区'],
  'map.clear': ['Clear filters', '清除篩選', '清除筛选'],
  'map.view': ['View', '顯示方式', '显示方式'],
  'map.viewBoth': ['Map and list', '地圖及列表', '地图及列表'],
  'map.viewList': ['List only', '只顯示列表', '只显示列表'],
  'map.count': ['Places found: {n}', '找到 {n} 個地點', '找到 {n} 个地点'],
  'map.none': ['No places match your search. Try a different word, or clear the filters.', '沒有符合的地點。請試用其他字詞，或清除篩選。', '没有符合的地点。请试用其他字词，或清除筛选。'],
  'map.showOnMap': ['Show on map', '在地圖上顯示', '在地图上显示'],
  'map.details': ['Details', '詳細資料', '详细资料'],
  'map.address': ['Address', '地址', '地址'],
  'map.phone': ['Phone', '電話', '电话'],
  'map.hours': ['Opening hours', '開放時間', '开放时间'],
  'map.services': ['Services', '服務', '服务'],
  'map.website': ['Visit website', '瀏覽網站', '浏览网站'],
  'map.region': ['Map of community resources', '社區資源地圖', '社区资源地图'],
  'map.unavailable': ['The map cannot be shown right now. Every place is still listed here.', '地圖暫時未能顯示，所有地點仍列於此列表。', '地图暂时未能显示，所有地点仍列于此列表。'],
  'map.sample': ['All places, addresses and phone numbers are sample content for design demonstration. Map data © OpenStreetMap contributors.', '所有地點、地址及電話均為設計示範用的示例內容。地圖資料 © OpenStreetMap 貢獻者。', '所有地点、地址及电话均为设计示范用的示例内容。地图资料 © OpenStreetMap 贡献者。'],
  'cat.centre': ['Elderly and community centres', '長者及社區中心', '长者及社区中心'],
  'cat.health': ['Health services', '健康服務', '健康服务'],
  'cat.exercise': ['Exercise and leisure', '運動及休閒', '运动及休闲'],
  'cat.carer': ['Carer support', '照顧者支援', '照顾者支援'],
};

// ---------- Menu sub-pages (both demos): one template page, one short intro per menu item. Sample content. ----------
export const PAGE_STRINGS = {
  'page.overview': ['Overview', '概覽', '概览'],
  'page.sample1': ['This page shows how the section will be organised. The final text, photos and documents will be supplied by the project team and published through the content management system.', '此頁展示這個欄目的編排方式。正式文字、相片及文件將由計劃團隊提供，並透過內容管理系統發布。', '此页展示这个栏目的编排方式。正式文字、相片及文件将由计划团队提供，并通过内容管理系统发布。'],
  'page.highlights': ['On this page', '本頁內容', '本页内容'],
  'page.h1': ['Key information in plain language', '以淺白文字介紹重點資訊', '以浅白文字介绍重点信息'],
  'page.h2': ['Photos, stories or documents where helpful', '按需要配合相片、故事或文件', '按需要配合相片、故事或文件'],
  'page.h3': ['Where to find more help or information', '哪裏可以找到更多支援或資訊', '哪里可以找到更多支援或信息'],
  'page.inSection': ['More in {section}', '{section}的其他內容', '{section}的其他内容'],
  'page.contactTitle': ['Questions about this page?', '對本頁有疑問？', '对本页有疑问？'],
  'page.contactText': ['Speak to the project team or a participating community centre.', '歡迎聯絡計劃團隊或參與計劃的社區中心。', '欢迎联络计划团队或参与计划的社区中心。'],
  'page.notFound': ['This page could not be found.', '找不到這個頁面。', '找不到这个页面。'],
  'page.lead.assess': ['How healthy ageing assessments work at participating community centres. Screening and assessment are done in person with centre staff, never online.', '介紹參與計劃的社區中心如何進行健康樂齡評估。篩查及評估均由中心職員親身進行，不設網上評估。', '介绍参与计划的社区中心如何进行健康乐龄评估。筛查及评估均由中心职员亲身进行，不设网上评估。'],
  'page.lead.ahs': ['How physiotherapists, occupational therapists, dietitians and other allied health professionals support participants who need extra help.', '介紹物理治療師、職業治療師、營養師等專職醫療人員，如何支援有需要的參加者。', '介绍物理治疗师、职业治疗师、营养师等专职医疗人员，如何支援有需要的参加者。'],
  'page.lead.families': ['What older people and their families can expect from MHAP, and how family members and carers can help.', '長者及家人可以從 MHAP 得到甚麼，以及家人和照顧者可以怎樣幫忙。', '长者及家人可以从 MHAP 得到什么，以及家人和照顾者可以怎样帮忙。'],
  'page.lead.centres': ['A list of community centres taking part in MHAP, with district and contact details.', '參與 MHAP 的社區中心一覽，附地區及聯絡資料。', '参与 MHAP 的社区中心一览，附地区及联络资料。'],
  'page.lead.faq': ['Answers to common questions about joining MHAP, schedules and what to bring.', '解答有關參加 MHAP、時間表及需要攜帶物品的常見問題。', '解答有关参加 MHAP、时间表及需要携带物品的常见问题。'],
  'page.lead.voices': ['Older people share, in their own words, what healthy ageing means in their daily lives.', '長者以自己的說話，分享健康樂齡在日常生活中的意義。', '长者以自己的话语，分享健康乐龄在日常生活中的意义。'],
  'page.lead.centreStories': ['Community centres share how MHAP activities bring neighbours together.', '社區中心分享 MHAP 活動如何把街坊連繫起來。', '社区中心分享 MHAP 活动如何把街坊联系起来。'],
  'page.lead.partnerStories': ['Service partners share how they work with centres to support older people.', '服務夥伴分享如何與中心合作，支援長者。', '服务伙伴分享如何与中心合作，支援长者。'],
  'page.lead.team': ['Meet the people behind MHAP: researchers, health professionals and centre staff.', '認識 MHAP 背後的團隊：研究人員、醫護專業人員及中心職員。', '认识 MHAP 背后的团队：研究人员、医护专业人员及中心职员。'],
  'page.lead.research': ['How the project’s research turns into practical changes for older people and communities.', '計劃的研究如何轉化為長者及社區生活中的實際改變。', '计划的研究如何转化为长者及社区生活中的实际改变。'],
  'page.lead.forCentres': ['How community centres can take part in MHAP, and the support the project team provides.', '社區中心如何參與 MHAP，以及計劃團隊提供的支援。', '社区中心如何参与 MHAP，以及计划团队提供的支援。'],
  'page.lead.training': ['Training and capacity building for centre staff and partners delivering MHAP.', '為推行 MHAP 的中心職員及夥伴而設的培訓及能力建設。', '为推行 MHAP 的中心职员及伙伴而设的培训及能力建设。'],
  'page.lead.ngo': ['Guides, templates and materials for NGOs running healthy ageing activities.', '供非政府機構舉辦健康樂齡活動使用的指南、範本及資料。', '供非政府机构举办健康乐龄活动使用的指南、范本及资料。'],
  'page.lead.professional': ['Resources for health and social care professionals working with older people.', '供照顧長者的醫護及社福專業人員使用的資源。', '供照顾长者的医护及社福专业人员使用的资源。'],
  'page.lead.partnerFaq': ['Common questions from centres and service partners about working with MHAP.', '中心及服務夥伴就與 MHAP 合作的常見問題。', '中心及服务伙伴就与 MHAP 合作的常见问题。'],
  'page.lead.approach': ['The principles behind MHAP: evidence-based, community-led and centred on what matters to older people.', 'MHAP 的理念：以實證為本、以社區為主導，並以長者重視的事為中心。', 'MHAP 的理念：以实证为本、以社区为主导，并以长者重视的事为中心。'],
  'page.lead.ourExperts': ['The nurses, therapists, dietitians and researchers who write the Experts Answer content.', '撰寫「專家解答」內容的護士、治療師、營養師及研究人員。', '撰写“专家解答”内容的护士、治疗师、营养师及研究人员。'],
  'page.lead.aboutUs': ['About the CUHK Jockey Club School of Public Health and Primary Care project team behind MHAP.', '認識推行 MHAP 的香港中文大學賽馬會公共衞生及基層醫療學院計劃團隊。', '认识推行 MHAP 的香港中文大学赛马会公共卫生及基层医疗学院计划团队。'],
};

// ---------- Experts Answer: Question → Expert answer → Practical tips → When to seek further help ----------
export const EXPERTS = ['nurse', 'physio', 'dietitian', 'speech', 'psych', 'research'];
export const QA = [
  { id: 'q-falls', expert: 'physio', topic: 'active',
    q: L3('How can I lower my risk of falling at home?', '怎樣減低在家跌倒的風險？', '怎样减低在家跌倒的风险？'),
    answer: L3('Most falls happen during everyday tasks at home. Regular balance and strength exercise, good lighting and clear walkways all lower the risk.', '大部分跌倒都在家中進行日常活動時發生。恆常做平衡及肌力運動、保持光線充足和通道暢通，都有助減低風險。', '大部分跌倒都在家中进行日常活动时发生。经常做平衡及肌力运动、保持光线充足和通道畅通，都有助减低风险。'),
    tips: [
      L3('Practise standing on one leg while holding a stable chair, a few times a day.', '扶著穩固的椅子練習單腳站立，每天做幾次。', '扶着稳固的椅子练习单脚站立，每天做几次。'),
      L3('Keep a night light on the way to the bathroom.', '在往洗手間的路上開一盞夜燈。', '在往洗手间的路上开一盏夜灯。'),
      L3('Wear shoes that fit well and have non-slip soles.', '穿合腳及防滑的鞋子。', '穿合脚及防滑的鞋子。'),
    ],
    help: L3('Speak to a doctor or physiotherapist if you have fallen recently, feel unsteady, or have become afraid of falling.', '如最近曾跌倒、感到站不穩，或開始害怕跌倒，請向醫生或物理治療師查詢。', '如最近曾跌倒、感到站不稳，或开始害怕跌倒，请向医生或物理治疗师查询。') },
  { id: 'q-protein', expert: 'dietitian', topic: 'eat',
    q: L3('Do I need more protein as I get older?', '年紀大了，需要多吃蛋白質嗎？', '年纪大了，需要多吃蛋白质吗？'),
    answer: L3('Protein helps keep muscles strong. Many older adults eat less than they need, especially at breakfast.', '蛋白質有助保持肌肉力量。不少長者攝取不足，早餐尤其明顯。', '蛋白质有助保持肌肉力量。不少长者摄取不足，早餐尤其明显。'),
    tips: [
      L3('Add an egg, tofu or a glass of milk to breakfast.', '早餐加一隻蛋、豆腐或一杯奶。', '早餐加一个蛋、豆腐或一杯奶。'),
      L3('Include some protein at every meal.', '每餐都包括一些蛋白質。', '每餐都包括一些蛋白质。'),
      L3('Choose soft options such as fish or steamed egg if chewing is difficult.', '如咀嚼有困難，可選魚或蒸蛋等較軟的食物。', '如咀嚼有困难，可选鱼或蒸蛋等较软的食物。'),
    ],
    help: L3('Talk to a dietitian if you are losing weight without trying, or have a long-term condition such as kidney disease.', '如體重無故下降，或患有腎病等長期病患，請諮詢營養師。', '如体重无故下降，或患有肾病等长期病患，请咨询营养师。') },
  { id: 'q-memory', expert: 'psych', topic: 'brain',
    q: L3('Is it normal to forget names more often?', '經常忘記別人的名字正常嗎？', '经常忘记别人的名字正常吗？'),
    answer: L3('Taking longer to recall names is common with age. Forgetting that affects daily life is different and is worth checking.', '年紀漸長，想起名字需時較長是常見的。但如果健忘影響日常生活，就值得檢查。', '年纪渐长，想起名字需时较长是常见的。但如果健忘影响日常生活，就值得检查。'),
    tips: [
      L3('Use a calendar or notebook for appointments.', '用日曆或筆記簿記下約會。', '用日历或笔记本记下约会。'),
      L3('Keep learning something new, such as a song or a craft.', '持續學習新事物，例如一首歌或一門手藝。', '持续学习新事物，例如一首歌或一门手艺。'),
      L3('Stay socially active. Conversation is good exercise for the brain.', '多參與社交活動，與人傾談也是腦部運動。', '多参与社交活动，与人交谈也是脑部运动。'),
    ],
    help: L3('See a doctor if memory changes worry you or your family, or make daily tasks harder.', '如記憶轉變令你或家人擔心，或令日常事務變得困難，請求醫。', '如记忆转变令你或家人担心，或令日常事务变得困难，请就医。') },
  { id: 'q-hearing', expert: 'speech', topic: 'senses',
    q: L3('How can I follow conversations in noisy places?', '在嘈雜的地方，怎樣才聽得清楚別人說話？', '在嘈杂的地方，怎样才听得清楚别人说话？'),
    answer: L3('Background noise makes speech harder to follow, especially with hearing loss. Small changes to where and how you talk can help.', '背景噪音會令人較難聽清楚說話，聽力下降時更明顯。調整談話的位置和方式會有幫助。', '背景噪音会令人较难听清楚说话，听力下降时更明显。调整谈话的位置和方式会有帮助。'),
    tips: [
      L3('Sit facing the speaker, with light on their face.', '面向說話的人坐，讓光線照在對方臉上。', '面向说话的人坐，让光线照在对方脸上。'),
      L3('Ask people to speak clearly rather than more loudly.', '請對方說得清楚一點，而不是大聲一點。', '请对方说得清楚一点，而不是大声一点。'),
      L3('Choose a quieter corner in restaurants.', '在餐廳選較安靜的位置。', '在餐厅选较安静的位置。'),
    ],
    help: L3('Arrange a hearing test if you often ask people to repeat themselves or need the television louder than others do.', '如經常要別人重複說話，或需要把電視調得比別人大聲，請安排聽力檢查。', '如经常要别人重复说话，或需要把电视调得比别人大声，请安排听力检查。') },
  { id: 'q-medicines', expert: 'nurse', topic: 'medication',
    q: L3('How can I keep track of several medicines?', '要同時服用幾種藥，怎樣才不會混亂？', '要同时服用几种药，怎样才不会混乱？'),
    answer: L3('Taking several medicines is common. A simple routine and an up-to-date list make it safer.', '同時服用幾種藥很常見。建立簡單的習慣，並保持最新的藥物清單，可以更安全。', '同时服用几种药很常见。建立简单的习惯，并保持最新的药物清单，可以更安全。'),
    tips: [
      L3('Use a weekly pill box.', '使用一星期的藥盒。', '使用一星期的药盒。'),
      L3('Keep a list of all medicines, including vitamins and herbal products.', '列出所有藥物，包括維他命及中草藥產品。', '列出所有药物，包括维生素及中草药产品。'),
      L3('Bring the list to every medical appointment.', '每次覆診都帶備清單。', '每次复诊都带备清单。'),
    ],
    help: L3('Ask a doctor, nurse or pharmacist before stopping a medicine, or if you notice new side effects.', '停藥前或發現新的副作用時，請先向醫生、護士或藥劑師查詢。', '停药前或发现新的副作用时，请先向医生、护士或药剂师查询。') },
  { id: 'q-lonely', expert: 'research', topic: 'social',
    q: L3('Does staying socially active really help health?', '多參與社交活動，真的對健康有幫助嗎？', '多参与社交活动，真的对健康有帮助吗？'),
    answer: L3('Research links regular social contact with better mood, memory and physical activity. It does not need to be a big group: regular contact with a few people counts.', '研究顯示，恆常的社交接觸與較好的情緒、記憶及活動量有關。不一定要參加大型聚會，與幾個人保持聯絡已經有幫助。', '研究显示，经常的社交接触与较好的情绪、记忆及活动量有关。不一定要参加大型聚会，与几个人保持联系已经有帮助。'),
    tips: [
      L3('Join one regular activity, such as a weekly walking group.', '參加一項恆常活動，例如每週的步行小組。', '参加一项经常性活动，例如每周的步行小组。'),
      L3('Arrange a regular phone or video call with family or friends.', '與家人朋友定時通電話或視像通話。', '与家人朋友定时通电话或视频通话。'),
      L3('Ask your community centre about volunteer roles.', '向社區中心查詢義工機會。', '向社区中心查询义工机会。'),
    ],
    help: L3('If you often feel lonely or low for more than two weeks, talk to a social worker, doctor or someone you trust.', '如經常感到孤單或情緒低落超過兩星期，請與社工、醫生或信任的人傾談。', '如经常感到孤单或情绪低落超过两星期，请与社工、医生或信任的人交谈。') },
];

// ---------- Resource library additions (formats from §3.2 Resources) ----------
// Existing v1 records keep their data; 'guide' is shown as a downloadable material.
export const RESOURCE_TOPIC = { 'r-medication': 'medication' };
export const LIBRARY_EXTRA = [
  { id: 'r-plate', type: 'infographic', topic: 'eat',
    title: L3('A healthy plate for older adults', '長者健康餐盤', '长者健康餐盘'),
    meta: L3('Infographic, 1 page', '資訊圖表，1 頁', '信息图，1 页') },
  { id: 'r-hearing', type: 'infographic', topic: 'senses',
    title: L3('Five signs of hearing loss', '聽力下降的五個徵兆', '听力下降的五个征兆'),
    meta: L3('Infographic, 1 page', '資訊圖表，1 頁', '信息图，1 页') },
  { id: 'r-planner', type: 'tool', topic: 'active',
    title: L3('My weekly activity planner', '我的每週活動計劃表', '我的每周活动计划表'),
    meta: L3('Printable tool, large print', '可列印工具，大字版', '可打印工具，大字版') },
  { id: 'r-medlist', type: 'tool', topic: 'medication',
    title: L3('My medicine list', '我的藥物紀錄卡', '我的药物记录卡'),
    meta: L3('Fill-in record card', '填寫式紀錄卡', '填写式记录卡') },
  { id: 'r-bladder', type: 'article', topic: 'continence',
    title: L3('Bladder health: everyday habits that help', '膀胱健康：有幫助的日常習慣', '膀胱健康：有帮助的日常习惯'),
    meta: L3('4 min read', '閱讀約 4 分鐘', '阅读约 4 分钟') },
  { id: 'r-map', type: 'community', topic: 'social', href: 'map',
    title: L3('Community resource map', '社區資源地圖', '社区资源地图'),
    meta: L3('Interactive map and list', '互動地圖及列表', '互动地图及列表') },
];

// ---------- Story categories (§3.2 Stories) ----------
export const STORY_CAT = { 's-wong': 'voices', 's-lee': 'haStories', 's-chan': 'haStories' };
export const STORIES_EXTRA = [
  { id: 's-centre', img: 'topic-community', cat: 'centreStories',
    title: L3('A centre that brings neighbours together', '把街坊連在一起的中心', '把街坊连在一起的中心'),
    quote: L3('Members now arrive early to chat before the class starts. That is when friendships begin.', '會員現在會提早到來，在課堂開始前聊天，友誼就是這樣開始的。', '会员现在会提早到来，在课堂开始前聊天，友谊就是这样开始的。'),
    name: L3('Centre social worker (sample)', '中心社工（示例）', '中心社工（示例）'),
    role: L3('Participating community centre', '參與計劃的社區中心', '参与计划的社区中心') },
  { id: 's-partner', img: 'news-market', cat: 'partnerStories',
    title: L3('Healthier lunches, made locally', '在區內做出更健康的午餐', '在区内做出更健康的午餐'),
    quote: L3('After the nutrition workshop, we added more protein and less salt to our lunch boxes.', '參加營養工作坊後，我們的午餐飯盒加多了蛋白質，也減少了鹽。', '参加营养工作坊后，我们的午餐饭盒加多了蛋白质，也减少了盐。'),
    name: L3('Partner kitchen team (sample)', '夥伴廚房團隊（示例）', '伙伴厨房团队（示例）'),
    role: L3('Service partner', '服務夥伴', '服务伙伴') },
  { id: 's-research', img: 'res-garden', cat: 'research',
    title: L3('From research to daily life', '由研究走進日常生活', '由研究走进日常生活'),
    quote: L3('We want each finding to become something older people can use at home.', '我們希望每項研究結果，都能變成長者在家可以用到的東西。', '我们希望每项研究结果，都能变成长者在家可以用到的东西。'),
    name: L3('Project researcher (sample)', '計劃研究人員（示例）', '计划研究人员（示例）'),
    role: L3('CUHK JCSPHPC project team', '中大賽馬會公共衞生及基層醫療學院計劃團隊', '中大赛马会公共卫生及基层医疗学院计划团队') },
];

// ---------- Community resource map (§3.3) ----------
export const CATEGORIES = ['centre', 'health', 'exercise', 'carer'];
export const DISTRICTS = {
  shatin: L3('Sha Tin', '沙田', '沙田'), kwuntong: L3('Kwun Tong', '觀塘', '观塘'), tsuenwan: L3('Tsuen Wan', '荃灣', '荃湾'),
  ssp: L3('Sham Shui Po', '深水埗', '深水埗'), wts: L3('Wong Tai Sin', '黃大仙', '黄大仙'), tuenmun: L3('Tuen Mun', '屯門', '屯门'),
  eastern: L3('Eastern', '東區', '东区'), cw: L3('Central and Western', '中西區', '中西区'), taipo: L3('Tai Po', '大埔', '大埔'),
  kwaitsing: L3('Kwai Tsing', '葵青', '葵青'),
};
const PLACE_NAME = {
  centre: L3('Neighbourhood Elderly Centre', '長者鄰舍中心', '长者邻舍中心'),
  health: L3('Community Health Point', '社區健康站', '社区健康站'),
  exercise: L3('Outdoor Fitness Corner', '戶外健體角', '户外健体角'),
  carer: L3('Carer Support Hub', '照顧者支援站', '照顾者支援站'),
};
const PLACE_DESC = {
  centre: L3('Social and learning activities, meals and enquiries for older people in the district.', '為區內長者提供社交及學習活動、膳食和查詢服務。', '为区内长者提供社交及学习活动、膳食和查询服务。'),
  health: L3('Health checks, talks and advice on staying well, run with local health professionals.', '與區內醫護人員合作，提供健康檢查、講座及保健建議。', '与区内医护人员合作，提供健康检查、讲座及保健建议。'),
  exercise: L3('Free outdoor equipment for gentle strength and balance exercise, with benches and shade.', '免費戶外器材，適合輕量肌力及平衡運動，設有長椅及遮蔭。', '免费户外器材，适合轻量肌力及平衡运动，设有长椅及遮荫。'),
  carer: L3('Information, training and peer support for family members caring for an older person.', '為照顧長者的家人提供資訊、培訓及同路人支援。', '为照顾长者的家人提供资讯、培训及同路人支援。'),
};
const PLACE_SERVICES = {
  centre: L3('Interest classes · Meals · Social activities', '興趣班 · 膳食 · 社交活動', '兴趣班 · 膳食 · 社交活动'),
  health: L3('Health checks · Health talks · Referrals', '健康檢查 · 健康講座 · 轉介', '健康检查 · 健康讲座 · 转介'),
  exercise: L3('Fitness equipment · Walking route · Seating', '健體器材 · 步行徑 · 座椅', '健体器材 · 步行径 · 座椅'),
  carer: L3('Carer training · Support groups · Enquiries', '照顧者培訓 · 互助小組 · 查詢', '照顾者培训 · 互助小组 · 查询'),
};
const PLACE_HOURS = {
  centre: L3('Mon to Sat, 9am to 6pm (sample)', '星期一至六，上午 9 時至下午 6 時（示例）', '星期一至六，上午 9 时至下午 6 时（示例）'),
  health: L3('Mon to Fri, 9am to 5pm (sample)', '星期一至五，上午 9 時至下午 5 時（示例）', '星期一至五，上午 9 时至下午 5 时（示例）'),
  exercise: L3('Open daily, 6am to 11pm (sample)', '每日開放，上午 6 時至晚上 11 時（示例）', '每日开放，上午 6 时至晚上 11 时（示例）'),
  carer: L3('Mon to Fri, 10am to 7pm (sample)', '星期一至五，上午 10 時至晚上 7 時（示例）', '星期一至五，上午 10 时至晚上 7 时（示例）'),
};
const SAMPLE = L3(' (sample)', '（示例）', '（示例）');
// [district, category, latitude, longitude]: positions are approximate district locations for the demo.
export const PLACES = [
  ['shatin', 'centre', 22.3826, 114.1890], ['shatin', 'exercise', 22.3790, 114.1950],
  ['kwuntong', 'health', 22.3120, 114.2250], ['kwuntong', 'carer', 22.3145, 114.2195],
  ['tsuenwan', 'centre', 22.3710, 114.1140], ['ssp', 'centre', 22.3305, 114.1620],
  ['wts', 'health', 22.3418, 114.1935], ['tuenmun', 'exercise', 22.3910, 113.9775],
  ['eastern', 'carer', 22.2660, 114.2375], ['cw', 'health', 22.2840, 114.1505],
  ['taipo', 'centre', 22.4505, 114.1685], ['kwaitsing', 'exercise', 22.3575, 114.1305],
].map(([district, cat, lat, lng], i) => ({
  id: `place-${i + 1}`, district, cat, lat, lng,
  name: L3(...['en', 'hant', 'hans'].map(l => `${DISTRICTS[district][l]}${l === 'en' ? ' ' : ''}${PLACE_NAME[cat][l]}${SAMPLE[l]}`)),
  desc: PLACE_DESC[cat], services: PLACE_SERVICES[cat], hours: PLACE_HOURS[cat],
  address: L3(`Sample address, ${DISTRICTS[district].en}`, `${DISTRICTS[district].hant}（示例地址）`, `${DISTRICTS[district].hans}（示例地址）`),
  phone: 'XXXX XXXX',
}));
