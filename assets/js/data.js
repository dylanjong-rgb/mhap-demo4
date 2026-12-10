// Mock content shaped like CMS records. EVERY item is sample content for the
// design demonstration: dates, venues, quotes and names are not confirmed
// project information (tender guidelines section 28).
// Optional fields (time, location, source, gallery) may be missing, and the
// components must cope with that.

export const IMG = {
  'hero-walk': { en: 'An older couple in warm jackets walking side by side outdoors, smiling', hant: '一對長者夫婦穿著外套在戶外並肩散步，面帶笑容', hans: '一对长者夫妇穿着外套在户外并肩散步，面带笑容' },
  'intro-field': { en: 'Two older adults laughing together in a field of yellow flowers', hant: '兩位長者在黃色花田中開懷大笑', hans: '两位长者在黄色花田中开怀大笑' },
  'event-walk': { en: 'People exercising together along a tree-lined waterfront path', hant: '一群人在海濱林蔭小徑一起做運動', hans: '一群人在海滨林荫小径一起做运动' },
  'event-taichi': { en: 'People practising tai chi on a sunny lawn in a park', hant: '一群人在陽光下的公園草地上耍太極', hans: '一群人在阳光下的公园草地上练太极' },
  'event-dance': { en: 'A group dancing with raised arms by the water in the morning', hant: '一群人清晨在水邊舉手跳舞', hans: '一群人清晨在水边举手跳舞' },
  'event-photo': { en: 'An older man taking a photograph with a camera', hant: '一位長者用相機拍照', hans: '一位长者用相机拍照' },
  'topic-active': { en: 'A group of women exercising together in a leafy park', hant: '一群女士在綠樹成蔭的公園一起做運動', hans: '一群女士在绿树成荫的公园一起做运动' },
  'topic-eat': { en: 'An older woman in an apron preparing food in her kitchen', hant: '一位穿著圍裙的長者在廚房準備食物', hans: '一位穿着围裙的长者在厨房准备食物' },
  'topic-mind': { en: 'An older woman reading a book outdoors', hant: '一位長者在戶外閱讀', hans: '一位长者在户外阅读' },
  'topic-community': { en: 'Older neighbours playing cards together outdoors and laughing', hant: '幾位長者鄰居在戶外一起玩紙牌，談笑風生', hans: '几位长者邻居在户外一起玩纸牌，谈笑风生' },
  'news-friends': { en: 'An older man and woman sitting together and smiling', hant: '一對長者並肩而坐，面露笑容', hans: '一对长者并肩而坐，面露笑容' },
  'news-market': { en: 'Two older friends chatting at a food counter', hant: '兩位長者朋友在食店櫃檯前聊天', hans: '两位长者朋友在食店柜台前聊天' },
  'news-skyline': { en: 'An older couple photographing the city from a balcony', hant: '一對長者夫婦在露台上拍攝城市景色', hans: '一对长者夫妇在露台上拍摄城市景色' },
  'res-stretch': { en: 'An older woman stretching her arms wide on a lawn', hant: '一位長者在草地上張開雙臂伸展', hans: '一位长者在草地上张开双臂伸展' },
  'res-market': { en: 'Fresh fruit and vegetables on display at a market stall', hant: '街市攤檔上的新鮮蔬果', hans: '市场摊档上的新鲜蔬果' },
  'res-garden': { en: 'A smiling older woman resting in a garden', hant: '一位長者在花園中休息，面帶笑容', hans: '一位长者在花园中休息，面带笑容' },
  'story-wong': { en: 'Portrait of a smiling older woman with white hair', hant: '一位白髮長者的笑容肖像', hans: '一位白发长者的笑容肖像' },
  'story-lee': { en: 'Portrait of a smiling older man wearing glasses', hant: '一位戴眼鏡長者的笑容肖像', hans: '一位戴眼镜长者的笑容肖像' },
  'story-grandpa': { en: 'A grandfather holding his laughing grandson outdoors', hant: '爺爺在戶外抱著開懷大笑的孫兒', hans: '爷爷在户外抱着开怀大笑的孙儿' },
  'jcsphpc-logo': { en: 'CUHK Jockey Club School of Public Health and Primary Care', hant: '香港中文大學賽馬會公共衞生及基層醫療學院', hans: '香港中文大学赛马会公共卫生及基层医疗学院' },
  'portrait-smile': { en: 'Portrait of a smiling older woman at home', hant: '一位長者在家中的笑容肖像', hans: '一位长者在家中的笑容肖像' },
};

const WHO_DEFAULT = {
  en: 'Older adults, family members and carers. No experience is needed. Please wear comfortable clothes and shoes.',
  hant: '長者、家人及照顧者均可參加，無需經驗。請穿著舒適的衣服和鞋子。',
  hans: '长者、家人及照顾者均可参加，无需经验。请穿着舒适的衣服和鞋子。',
};

export const ITEMS = [
  // ---------- Events ----------
  {
    id: 'community-walk', type: 'event', topic: 'active', featured: true,
    date: '2026-10-17', time: '08:30-10:00', img: 'event-walk',
    title: { en: 'Saturday Morning Walking Group', hant: '星期六晨早步行小組', hans: '星期六晨早步行小组' },
    summary: { en: 'An easy-paced group walk with warm-up stretches. Walk at your own speed, with rest stops along the way.', hant: '輕鬆步速的小組步行，先做熱身伸展。按自己步伐行走，沿途設有休息點。', hans: '轻松步速的小组步行，先做热身伸展。按自己步伐行走，沿途设有休息点。' },
    location: { en: 'Sha Tin waterfront (sample venue)', hant: '沙田海濱（示例地點）', hans: '沙田海滨（示例地点）' },
    lang: { en: 'Cantonese', hant: '粵語', hans: '粤语' },
    expect: [
      { en: 'A 10-minute warm-up led by a trained walk leader', hant: '由受訓步行領隊帶領 10 分鐘熱身', hans: '由受训步行领队带领 10 分钟热身' },
      { en: 'A flat, shaded route of about 3 km with benches along the way', hant: '平坦而有樹蔭的路線，約 3 公里，沿途設有長椅', hans: '平坦而有树荫的路线，约 3 公里，沿途设有长椅' },
      { en: 'Tea and a chat together at the end', hant: '完結後一起喝茶聊天', hans: '结束后一起喝茶聊天' },
    ],
    gallery: ['event-walk', 'topic-active', 'res-stretch', 'news-friends'],
  },
  {
    id: 'tai-chi-beginners', type: 'event', topic: 'active',
    date: '2026-10-24', time: '10:00-11:30', img: 'event-taichi',
    title: { en: 'Tai Chi for Beginners', hant: '太極入門班', hans: '太极入门班' },
    summary: { en: 'Learn a short, gentle tai chi sequence step by step. No experience needed.', hant: '循序漸進學習一套簡短柔和的太極動作，無需經驗。', hans: '循序渐进学习一套简短柔和的太极动作，无需经验。' },
    location: { en: 'Community hall, Kwun Tong (sample venue)', hant: '觀塘社區會堂（示例地點）', hans: '观塘社区会堂（示例地点）' },
    lang: { en: 'Cantonese', hant: '粵語', hans: '粤语' },
    expect: [
      { en: 'Slow, standing movements you can also do seated', hant: '緩慢的站立動作，亦可坐著進行', hans: '缓慢的站立动作，亦可坐着进行' },
      { en: 'A printed sheet so you can practise at home', hant: '派發練習單張，方便在家練習', hans: '派发练习单张，方便在家练习' },
    ],
    gallery: ['event-taichi', 'res-stretch', 'topic-active'],
  },
  {
    id: 'dance-harbour', type: 'event', topic: 'active',
    date: '2026-11-07', time: '09:00-10:30', img: 'event-dance',
    title: { en: 'Line Dancing by the Harbour', hant: '海濱排排舞', hans: '海滨排排舞' },
    summary: { en: 'Move to familiar music in a friendly group. Steps are taught slowly and repeated.', hant: '跟隨熟悉的音樂，與友善的組員一起跳舞。舞步慢慢教，重複練習。', hans: '跟随熟悉的音乐，与友善的组员一起跳舞。舞步慢慢教，重复练习。' },
    location: { en: 'Tsuen Wan promenade (sample venue)', hant: '荃灣海濱長廊（示例地點）', hans: '荃湾海滨长廊（示例地点）' },
    gallery: ['event-dance', 'topic-active', 'event-walk'],
  },
  {
    id: 'photo-walk', type: 'event', topic: 'brain',
    date: '2026-11-14', time: '14:00-16:30', img: 'event-photo',
    title: { en: 'Photo Walk: Our Neighbourhood', hant: '攝影漫步：我們的社區', hans: '摄影漫步：我们的社区' },
    summary: { en: 'Explore the streets with a camera or phone, then share the stories behind your photos.', hant: '用相機或手機走訪街道，再分享照片背後的故事。', hans: '用相机或手机走访街道，再分享照片背后的故事。' },
    location: { en: 'Sham Shui Po (sample meeting point)', hant: '深水埗（示例集合地點）', hans: '深水埗（示例集合地点）' },
    gallery: ['event-photo', 'news-skyline', 'news-market'],
  },
  {
    id: 'healthy-cooking', type: 'event', topic: 'eat',
    date: '2026-11-21', time: '10:30-12:30', img: 'topic-eat',
    title: { en: 'Healthy Home Cooking Workshop', hant: '健康家常菜工作坊', hans: '健康家常菜工作坊' },
    summary: { en: 'Cook two simple, balanced dishes with less salt and oil, then enjoy them together.', hant: '動手煮兩道少鹽少油的均衡家常菜，然後一起品嚐。', hans: '动手煮两道少盐少油的均衡家常菜，然后一起品尝。' },
    location: { en: 'Community kitchen, Wong Tai Sin (sample venue)', hant: '黃大仙社區廚房（示例地點）', hans: '黄大仙社区厨房（示例地点）' },
    gallery: ['topic-eat', 'res-market', 'news-market'],
  },
  {
    id: 'talk-sleep', type: 'event', topic: 'mood',
    date: '2026-12-05', time: '15:00-16:00', img: 'topic-mind',
    title: { en: 'Public Talk: Sleeping Better', hant: '公開講座：改善睡眠', hans: '公开讲座：改善睡眠' },
    summary: { en: 'A short talk on everyday habits that support good rest, followed by time for questions.', hant: '簡短講座介紹有助休息的日常習慣，並設答問時間。', hans: '简短讲座介绍有助休息的日常习惯，并设答问时间。' },
    location: { en: 'Online and at a community centre (sample)', hant: '網上及社區中心同步舉行（示例）', hans: '网上及社区中心同步举行（示例）' },
  },

  // ---------- News ----------
  {
    id: 'project-first-year', type: 'news', topic: 'mood',
    date: '2026-09-15', img: 'news-friends',
    title: { en: 'The Healthy Ageing project begins its first year', hant: '健康樂齡計劃展開首年工作', hans: '健康乐龄计划展开首年工作' },
    summary: { en: 'An update from the project team on plans for the first year of community activities.', hant: '計劃團隊分享首年社區活動的籌備進展。', hans: '计划团队分享首年社区活动的筹备进展。' },
  },
  {
    id: 'stretch-leaflet', type: 'news', topic: 'active',
    date: '2026-09-22', img: 'res-stretch',
    title: { en: 'New leaflet: five gentle stretches for every day', hant: '新單張：每天五個輕柔伸展動作', hans: '新单张：每天五个轻柔伸展动作' },
    summary: { en: 'A printable guide with large pictures and simple steps, available in three languages.', hant: '附大圖和簡單步驟的可列印指南，備有三種語言版本。', hans: '附大图和简单步骤的可打印指南，备有三种语言版本。' },
  },
  {
    id: 'volunteers-walking', type: 'news', topic: 'mood',
    date: '2026-09-10', img: 'news-market',
    title: { en: 'Community volunteers wanted for walking groups', hant: '招募社區義工協助步行小組', hans: '招募社区义工协助步行小组' },
    summary: { en: 'Help lead or support a weekly walking group in your district.', hant: '協助帶領或支援區內的每週步行小組。', hans: '协助带领或支援区内的每周步行小组。' },
  },
  {
    id: 'partners-meet', type: 'news', topic: 'mood',
    date: '2026-09-04', img: 'topic-community',
    title: { en: 'Community partners meet to plan the year ahead', hant: '社區夥伴聚首，共同籌劃來年工作', hans: '社区伙伴聚首，共同筹划来年工作' },
    summary: { en: 'Partner organisations shared ideas on reaching older adults in their neighbourhoods.', hant: '夥伴機構就如何接觸區內長者交流意見。', hans: '伙伴机构就如何接触区内长者交流意见。' },
  },

  // ---------- Media coverage ----------
  {
    id: 'radio-ageing-well', type: 'media', topic: 'brain',
    date: '2026-09-18', img: 'news-skyline',
    source: { en: 'Sample radio programme', hant: '示例電台節目', hans: '示例电台节目' },
    title: { en: 'Radio interview: what does ageing well look like?', hant: '電台訪問：怎樣才算健康樂齡？', hans: '电台访问：怎样才算健康乐龄？' },
    summary: { en: 'Members of the project team talk about active ageing in everyday life.', hant: '計劃團隊成員暢談日常生活中的積極樂齡。', hans: '计划团队成员畅谈日常生活中的积极乐龄。' },
  },
  {
    id: 'feature-grandparents', type: 'media', topic: 'mood',
    date: '2026-09-26', img: 'story-grandpa',
    source: { en: 'Sample newspaper', hant: '示例報章', hans: '示例报章' },
    title: { en: 'Feature: grandparents and grandchildren staying active together', hant: '專題：祖孫一起保持活躍', hans: '专题：祖孙一起保持活跃' },
    summary: { en: 'How families are building short walks and play into their weekly routine.', hant: '家庭如何把散步和遊戲融入每週生活。', hans: '家庭如何把散步和游戏融入每周生活。' },
  },
];

export const RESOURCES = [
  // Titles follow MHAP core-course topics; the resources themselves are samples.
  { id: 'r-balance', type: 'article', topic: 'active',
    title: { en: 'Balance and falls prevention: simple moves at home', hant: '平衡與防跌：在家可做的簡單動作', hans: '平衡与防跌：在家可做的简单动作' },
    meta: { en: '5 min read', hant: '閱讀約 5 分鐘', hans: '阅读约 5 分钟' } },
  { id: 'r-protein', type: 'guide', topic: 'eat',
    title: { en: 'Protein and muscle: eating to stay strong', hant: '蛋白質與肌肉：吃得好，保持有力', hans: '蛋白质与肌肉：吃得好，保持有力' },
    meta: { en: '8 pages, large print', hant: '8 頁，大字版', hans: '8 页，大字版' } },
  { id: 'r-memory', type: 'video', topic: 'brain',
    title: { en: 'Everyday memory strategies', hant: '日常記憶策略', hans: '日常记忆策略' },
    meta: { en: 'Video, 8 min, with subtitles', hant: '影片，8 分鐘，附字幕', hans: '视频，8 分钟，附字幕' } },
  { id: 'r-sleep', type: 'download', topic: 'mood',
    title: { en: 'Sleeping better: a printable checklist', hant: '改善睡眠：可列印清單', hans: '改善睡眠：可打印清单' },
    meta: { en: 'PDF, 1 MB', hant: 'PDF，1 MB', hans: 'PDF，1 MB' } },
  { id: 'r-water', type: 'article', topic: 'eat',
    title: { en: 'Drinking enough water every day', hant: '每天喝足夠的水', hans: '每天喝足够的水' },
    meta: { en: '4 min read', hant: '閱讀約 4 分鐘', hans: '阅读约 4 分钟' } },
  { id: 'r-medication', type: 'guide', topic: 'brain',
    title: { en: 'Medication safety: a guide for older adults and carers', hant: '用藥安全：長者及照顧者指南', hans: '用药安全：长者及照顾者指南' },
    meta: { en: '12 pages', hant: '12 頁', hans: '12 页' } },
];

export const STORIES = [
  { id: 's-wong', img: 'story-wong',
    title: { en: 'Walking into a new routine', hant: '走出新的生活節奏', hans: '走出新的生活节奏' },
    quote: { en: 'The morning walk gives me a reason to get up early, and friends to talk to on the way.', hant: '晨早步行讓我有動力早起，沿路還有朋友傾偈。', hans: '晨早步行让我有动力早起，沿路还有朋友聊天。' },
    name: { en: 'Mrs Wong, 72', hant: '黃太，72 歲', hans: '黄太，72 岁' },
    role: { en: 'Walking group member', hant: '步行小組組員', hans: '步行小组组员' } },
  { id: 's-lee', img: 'story-lee',
    title: { en: 'Finding calm in tai chi', hant: '在太極中找到平靜', hans: '在太极中找到平静' },
    quote: { en: 'I used to think tai chi was too slow for me. Now it is the calmest hour of my week.', hant: '以前覺得太極太慢，現在它是我一星期最平靜的時光。', hans: '以前觉得太极太慢，现在它是我一星期最平静的时光。' },
    name: { en: 'Mr Lee, 78', hant: '李先生，78 歲', hans: '李先生，78 岁' },
    role: { en: 'Tai chi class participant', hant: '太極班學員', hans: '太极班学员' } },
  { id: 's-chan', img: 'story-grandpa',
    title: { en: 'Sunday walks, two generations', hant: '兩代人的星期日散步', hans: '两代人的星期日散步' },
    quote: { en: 'Our Sunday walks are time for both of us. He runs ahead, and I keep up.', hant: '星期日散步是我們兩爺孫的時間。他跑在前面，我就跟上。', hans: '星期日散步是我们爷孙俩的时间。他跑在前面，我就跟上。' },
    name: { en: 'Mr Chan and his grandson', hant: '陳先生和孫兒', hans: '陈先生和孙儿' },
    role: { en: 'Family carer', hant: '家庭照顧者', hans: '家庭照顾者' } },
];

export const WHO = WHO_DEFAULT;
