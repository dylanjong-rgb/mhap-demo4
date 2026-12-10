// Page bodies for menu items that use the standard content page (B6) but need their own text
// (2026-12-08). Sample content in EN / 繁 / 简. Assessment wording follows CUHK's own description
// (addendum, Query 4): in-person basic assessment by NGO staff, in-depth assessment if needed,
// then group activities, allied health sessions or referral. No online test, prices or real names.
const L = (en, hant, hans) => ({ en, hant, hans });

// Each section: h (heading), p (paragraph), ul / ol (list items), links ([[template, params, labelKey]]).
export const PAGE_BODY = {
  assess: [
    { h: L('How an assessment works', '評估如何進行', '评估如何进行'),
      ol: [
        L('Basic check at your community centre. Trained centre staff ask simple questions and do short checks of everyday abilities, such as walking, memory, eyesight and hearing.',
          '在社區中心進行基本評估。受過訓練的中心職員會問一些簡單問題，並簡單檢查日常能力，例如步行、記憶、視力及聽力。',
          '在社区中心进行基本评估。受过训练的中心职员会问一些简单问题，并简单检查日常能力，例如步行、记忆、视力及听力。'),
        L('A closer look if needed. If the basic check suggests a possible difficulty, an in-depth assessment is arranged.',
          '有需要時作深入評估。如基本評估顯示可能有困難，便會安排深入評估。',
          '有需要时作深入评估。如基本评估显示可能有困难，便会安排深入评估。'),
        L('Talking about the results. Staff explain the results in plain language and agree next steps with you.',
          '講解結果。職員會以淺白的說話解釋結果，並和你一起商量下一步。',
          '讲解结果。职员会以浅白的说话解释结果，并和你一起商量下一步。'),
        L('Next steps. These may be group activities, individual sessions with allied health professionals, or referral to other health services.',
          '下一步。可以是小組活動、與專職醫療人員的個別環節，或轉介至其他健康服務。',
          '下一步。可以是小组活动、与专职医疗人员的个别环节，或转介至其他健康服务。'),
      ] },
    { h: L('Good to know', '注意事項', '注意事项'),
      ul: [
        L('Assessments take place in person at participating centres. There is no online test on this website.', '評估在參與計劃的中心面對面進行，本網站不設網上測試。', '评估在参与计划的中心面对面进行，本网站不设网上测试。'),
        L('You are welcome to bring a family member or carer.', '歡迎家人或照顧者陪同。', '欢迎家人或照顾者陪同。'),
        L('An assessment does not replace advice from your doctor.', '評估不能取代醫生的意見。', '评估不能取代医生的意见。'),
      ] },
    { h: L('How to start', '如何開始', '如何开始'),
      p: L('Ask the staff at a participating community centre near you.', '請向就近參與計劃的社區中心職員查詢。', '请向就近参与计划的社区中心职员查询。'),
      links: [['centres', {}, 'sub.centres'], ['faq', {}, 'sub.faq']] },
  ],

  ahs: [
    { h: L('Who may help', '誰會提供支援', '谁会提供支援'),
      ul: [
        L('Physiotherapists: movement, balance and strength', '物理治療師：活動能力、平衡及肌力', '物理治疗师：活动能力、平衡及肌力'),
        L('Occupational therapists: managing everyday tasks at home', '職業治療師：處理家中日常事務', '职业治疗师：处理家中日常事务'),
        L('Dietitians: eating well and nutrition', '營養師：健康飲食及營養', '营养师：健康饮食及营养'),
        L('Speech therapists: speaking and swallowing', '言語治療師：說話及吞嚥', '言语治疗师：说话及吞咽'),
        L('Nurses: general health advice', '護士：一般健康建議', '护士：一般健康建议'),
        L('Psychologists: mood and wellbeing', '心理學家：情緒及身心健康', '心理学家：情绪及身心健康'),
      ] },
    { h: L('How support is arranged', '支援如何安排', '支援如何安排'),
      p: L('Allied health support is offered when an assessment shows that a participant may benefit from extra help. Sessions may be one to one or in small groups at the community centre.',
        '當評估顯示參加者可能需要額外幫助時，便會安排專職醫療支援。環節可以是一對一，或在社區中心以小組形式進行。',
        '当评估显示参加者可能需要额外帮助时，便会安排专职医疗支援。环节可以是一对一，或在社区中心以小组形式进行。') },
    { h: L('Good to know', '注意事項', '注意事项'),
      ul: [
        L('Support is planned with the participant and, if they wish, their family.', '支援會與參加者一起計劃；如參加者願意，家人亦可參與。', '支援会与参加者一起计划；如参加者愿意，家人亦可参与。'),
        L('If another service is needed, staff help to arrange a referral.', '如需要其他服務，職員會協助安排轉介。', '如需要其他服务，职员会协助安排转介。'),
      ],
      links: [['people', { set: 'experts' }, 'sub.ourExperts'], ['how', {}, 'sub.how']] },
  ],

  families: [
    { h: L('What older people can expect', '長者可以期待甚麼', '长者可以期待什么'),
      ul: [
        L('A friendly check of everyday abilities at a local community centre', '在就近的社區中心，輕鬆檢查日常能力', '在就近的社区中心，轻松检查日常能力'),
        L('Group activities on staying active, eating well, memory and mood', '關於保持活躍、健康飲食、記憶及情緒的小組活動', '关于保持活跃、健康饮食、记忆及情绪的小组活动'),
        L('Extra support from health professionals when needed', '有需要時由醫護專業人員提供額外支援', '有需要时由医护专业人员提供额外支援'),
        L('Clear information in English and Chinese', '以中英文提供清楚的資訊', '以中英文提供清楚的信息'),
      ] },
    { h: L('How family members and carers can help', '家人及照顧者可以怎樣幫忙', '家人及照顾者可以怎样帮忙'),
      ul: [
        L('Come along to the first visit', '陪同出席第一次到訪', '陪同出席第一次到访'),
        L('Talk through the results and goals together', '一起了解評估結果和目標', '一起了解评估结果和目标'),
        L('Encourage regular activity at home, such as a daily walk', '鼓勵在家保持恆常活動，例如每天散步', '鼓励在家保持恒常活动，例如每天散步'),
        L('Ask the centre staff when something is unclear', '有不清楚的地方，可向中心職員查詢', '有不清楚的地方，可向中心职员查询'),
      ] },
    { h: L('Where to start', '從哪裏開始', '从哪里开始'),
      p: L('Find a participating community centre near you, or read the frequently asked questions.', '找一間就近參與計劃的社區中心，或閱讀常見問題。', '找一间就近参与计划的社区中心，或阅读常见问题。'),
      links: [['centres', {}, 'sub.centres'], ['faq', {}, 'sub.faq']] },
  ],

  forCentres: [
    { h: L('What taking part involves', '參與計劃包括甚麼', '参与计划包括什么'),
      ol: [
        L('Agree with the project team how the centre will take part.', '與計劃團隊商定中心的參與方式。', '与计划团队商定中心的参与方式。'),
        L('Centre staff join training on basic assessments and group activities.', '中心職員參加基本評估及小組活動的培訓。', '中心职员参加基本评估及小组活动的培训。'),
        L('The centre runs assessments and activities for its members.', '中心為會員進行評估及舉辦活動。', '中心为会员进行评估及举办活动。'),
        L('The centre shares progress with the project team.', '中心與計劃團隊分享進展。', '中心与计划团队分享进展。'),
      ] },
    { h: L('Support from the project team', '計劃團隊提供的支援', '计划团队提供的支援'),
      ul: [
        L('Training and refresher sessions for staff', '職員培訓及進修環節', '职员培训及进修环节'),
        L('Activity guides and printed materials', '活動指引及印刷資料', '活动指引及印刷资料'),
        L('Advice from health professionals', '醫護專業人員的意見', '医护专业人员的意见'),
        L('Regular contact with the project team', '與計劃團隊定期聯繫', '与计划团队定期联系'),
      ] },
    { h: L('Find out more', '了解更多', '了解更多'),
      p: L('Read the partner questions, or contact the project team.', '請閱讀合作夥伴常見問題，或聯絡計劃團隊。', '请阅读合作伙伴常见问题，或联络计划团队。'),
      links: [['faq', { set: 'partner' }, 'sub.partnerFaq'], ['contact', {}, 'sub.contactTeam']] },
  ],

  aboutUs: [
    { h: L('Who we are', '我們是誰', '我们是谁'),
      p: L('MHAP is run by a project team at the CUHK Jockey Club School of Public Health and Primary Care, working with community centres and health professionals.',
        'MHAP 由香港中文大學賽馬會公共衞生及基層醫療學院的計劃團隊推行，並與社區中心及醫護專業人員合作。',
        'MHAP 由香港中文大学赛马会公共卫生及基层医疗学院的计划团队推行，并与社区中心及医护专业人员合作。') },
    { h: L('Our team includes', '團隊成員包括', '团队成员包括'),
      ul: [
        L('Researchers in public health and primary care', '公共衞生及基層醫療研究人員', '公共卫生及基层医疗研究人员'),
        L('Nurses and allied health professionals', '護士及專職醫療人員', '护士及专职医疗人员'),
        L('Programme and community engagement staff', '計劃統籌及社區聯絡職員', '计划统筹及社区联络职员'),
      ] },
    { h: L('How we work', '我們的工作方式', '我们的工作方式'),
      ul: [
        L('We work through community centres, so support is close to home.', '我們透過社區中心推行計劃，讓支援就在身邊。', '我们透过社区中心推行计划，让支援就在身边。'),
        L('We use research evidence to plan activities.', '我們以研究實證規劃活動。', '我们以研究实证规划活动。'),
        L('We review and improve the programme as it runs.', '我們在推行期間檢討及改善計劃。', '我们在推行期间检讨及改善计划。'),
      ],
      links: [['people', {}, 'sub.team'], ['partners', {}, 'sub.collab']] },
  ],
};

// Returns the page body for id, or null so the template keeps its generic sample body.
export function pageBody(id, { lang, esc, t, url, btn }) {
  const secs = PAGE_BODY[id];
  if (!secs) return null;
  const x = (s) => esc(s[lang] || s.en);
  const list = (tag, items) => `<${tag}>${items.map((i) => `<li>${x(i)}</li>`).join('')}</${tag}>`;
  return secs.map((s) => `<h2>${x(s.h)}</h2>${s.p ? `<p>${x(s.p)}</p>` : ''}${s.ol ? list('ol', s.ol) : ''}${s.ul ? list('ul', s.ul) : ''}${s.links
    ? `<p class="tp-actions">${s.links.map(([name, p, key]) => `<a class="${btn}" href="${url(name, p)}">${esc(t(key))}</a>`).join('')}</p>` : ''}`).join('');
}
