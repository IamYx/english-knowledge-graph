/* ============================================================
 * 小学英语知识图谱数据 (2026 · 义务教育英语课程标准2022年版)
 * 结构: 分类(categories) + 节点(nodes) + 关系(edges)
 * 每个知识点节点: id / name / cat / level / 考点points / 例句examples / 易错pitfalls
 * ============================================================ */

const KNOWLEDGE = {
  version: '2026',
  title: '小学英语知识图谱',
  note: '依据《义务教育英语课程标准（2022年版）》，覆盖小学阶段（3~6年级）全部考试知识点。',

  categories: [
    { id: 'phonetics', name: '语音' },
    { id: 'vocab',     name: '词汇' },
    { id: 'grammar',   name: '语法' },
    { id: 'tenses',    name: '时态' },
    { id: 'sentences', name: '句型' },
    { id: 'comm',      name: '交际用语' },
    { id: 'topics',    name: '话题' },
    { id: 'rw',        name: '读写技巧' },
    { id: 'culture',   name: '文化' },
  ],

  /* ---------------- 节点 ---------------- */
  nodes: [
    /* ===== 语音 ===== */
    { id: 'phon', name: '语音', cat: 'phonetics', level: 1, desc: '字母、音标与自然拼读',
      details: { points: ['掌握26个字母的认读与书写', '元音字母：a e i o u', '辅音字母发音', '自然拼读（Phonics）', '单词重音与句子语调'], examples: [], pitfalls: [] } },
    { id: 'phon-letters', name: '26个字母', cat: 'phonetics', level: 2, desc: '字母认读与书写',
      details: { points: ['26个字母大小写正确书写（四线三格）', '5个元音字母：Aa Ee Ii Oo Uu', '字母顺序与字母歌', '常见字母缩略词：BBC, CCTV, OK'], examples: ['Aa Bb Cc Dd Ee', '元音：a e i o u'], pitfalls: ['b与d、p与q易混淆', 'G与J、I与L发音易混'] } },
    { id: 'phon-sound', name: '元音字母发音', cat: 'phonetics', level: 2, desc: '五个元音字母的短音与长音',
      details: { points: ['短音：a/e/i/o/u在闭音节中', '长音：a_e, e_e, i_e, o_e, u_e 开音节', '字母组合发音：ai/ay, ee/ea, oo, ou/ow'], examples: ['cat, bed, pig, dog, bus', 'cake, bee, bike, nose, tube'], pitfalls: ['oo 短音 look/book 与长音 zoo/food', 'ea 在 bread 中发短音 e'] } },
    { id: 'phon-cons', name: '辅音字母组合', cat: 'phonetics', level: 2, desc: '常见辅音组合',
      details: { points: ['ck, ch, sh, th, wh, ph, ng, nk', 'th 清音 three / 浊音 this', 'wh 发/w/：what, where'], examples: ['chicken, ship, three, what', 'phone, ring, bank'], pitfalls: ['th 清浊音区分', 'ph 发 /f/：photo'] } },
    { id: 'phon-phonics', name: '自然拼读', cat: 'phonetics', level: 2, desc: '见词能读、听音能写',
      details: { points: ['CVC 结构拼读：c-a-t → cat', '字母组合规律拼读', '高频词认读（sight words）'], examples: ['c-a-t / b-i-g / h-e-n', 'sh-ip, ch-air, th-ree'], pitfalls: ['不规则词不可拼读硬套，需整体记忆'] } },

    /* ===== 词汇 ===== */
    { id: 'voc', name: '词汇', cat: 'vocab', level: 1, desc: '小学核心词汇分类（约600~800词）',
      details: { points: ['掌握课标要求词汇的认读、拼写与运用', '按话题分类记忆', '掌握常用词组搭配'], examples: [], pitfalls: ['近义词区分：look/see/watch', '易混词：their/there'] } },
    { id: 'voc-number', name: '数字与数量', cat: 'vocab', level: 2, desc: '1~1000及序数词',
      details: { points: ['基数词：one~hundred', '序数词：first, second, third…', '数字在时间、价格、电话号码中的应用'], examples: ['one, two, three… twenty', 'first, second, third, fourth'], pitfalls: ['thirteen 与 thirty 区分', 'twelve/twenty 拼写易错'] } },
    { id: 'voc-color', name: '颜色', cat: 'vocab', level: 2, desc: '常见颜色词',
      details: { points: ['red, yellow, blue, green, black, white…', '描述物品颜色：It is red.'], examples: ['My bag is blue.', 'What colour is it?'], pitfalls: ['colour 与 color 拼写（英/美）'] } },
    { id: 'voc-animal', name: '动物', cat: 'vocab', level: 2, desc: '常见动物',
      details: { points: ['cat, dog, bird, fish, tiger, panda…', '动物相关短语：zoo, farm'], examples: ['I like pandas.', 'There is a monkey in the zoo.'], pitfalls: ['sheep 单复数同形'] } },
    { id: 'voc-food', name: '食物与饮料', cat: 'vocab', level: 2, desc: '饮食类词汇',
      details: { points: ['food: rice, bread, noodles, egg, meat', 'drink: milk, water, juice, tea', 'fruit: apple, banana, orange'], examples: ['I would like some rice.', 'Would you like some juice?'], pitfalls: ['some 用于肯定句，any 用于否定/疑问句'] } },
    { id: 'voc-body', name: '身体部位', cat: 'vocab', level: 2, desc: 'head, eye, ear, nose, mouth…',
      details: { points: ['head, face, eye, ear, nose, mouth, hand, leg', '相关动词：touch, clap, stamp'], examples: ['Touch your nose.', 'I have two hands.'], pitfalls: ['eye/ear 的复数变化'] } },
    { id: 'voc-family', name: '家庭与人物', cat: 'vocab', level: 2, desc: '家庭成员与职业',
      details: { points: ['father, mother, brother, sister, family', '职业：teacher, doctor, driver, farmer'], examples: ['This is my mother.', 'My father is a doctor.'], pitfalls: ['grandfather/grandmother 长词拼写'] } },
    { id: 'voc-school', name: '学校与文具', cat: 'vocab', level: 2, desc: 'school, book, pen, ruler…',
      details: { points: ['classroom, book, pen, pencil, ruler, bag', '课程：English, maths, Chinese, PE'], examples: ['I have a new pen.', 'We have English class today.'], pitfalls: ['maths 不可数，无复数'] } },
    { id: 'voc-time', name: '时间与日期', cat: 'vocab', level: 2, desc: '星期、月份、季节',
      details: { points: ['星期：Monday~Sunday', '月份：January~December', '季节：spring, summer, autumn, winter'], examples: ['Today is Monday.', 'My birthday is in May.'], pitfalls: ['星期/月份首字母大写', 'in+月/季节，on+星期/日期'] } },
    { id: 'voc-clothes', name: '衣服', cat: 'vocab', level: 2, desc: 'clothes, shirt, dress, shoes…',
      details: { points: ['shirt, T-shirt, dress, skirt, coat, shoes', '颜色+衣服表达：a red dress'], examples: ['She wears a yellow dress.', 'Put on your coat.'], pitfalls: ['shoes/trousers 通常用复数'] } },
    { id: 'voc-transport', name: '交通工具', cat: 'vocab', level: 2, desc: 'bus, car, bike, plane…',
      details: { points: ['bus, car, bike, taxi, train, plane, ship', '介词搭配：by bus / on foot'], examples: ['I go to school by bus.', 'He walks to school on foot.'], pitfalls: ['by+交通工具（无冠词）', 'on foot 用 on 不用 by'] } },
    { id: 'voc-verb', name: '常用动词', cat: 'vocab', level: 2, desc: '高频行为动词',
      details: { points: ['go, come, do, have, like, play, run, eat', '动词三单/ing/过去式变化'], examples: ['I like playing football.', 'She goes to school.'], pitfalls: ['go home 无 to', 'play+球类无 the，play+乐器有 the'] } },
    { id: 'voc-adj', name: '常用形容词', cat: 'vocab', level: 2, desc: 'big, small, tall, short, happy…',
      details: { points: ['big/small, tall/short, long, new/old', 'feel+形容词：I feel happy.'], examples: ['The elephant is big.', 'I am tall.'], pitfalls: ['形容词修饰名词：a big apple'] } },
    { id: 'voc-wh', name: '疑问词', cat: 'vocab', level: 2, desc: 'what/who/where/when/why/how',
      details: { points: ['what 什么, who 谁, where 哪里', 'when 何时, why 为什么, how 怎样', 'how many/how much/how old 用法'], examples: ['What is this?', 'How old are you?'], pitfalls: ['how many+可数名词复数', 'how much+不可数名词/问价格'] } },
    { id: 'voc-job', name: '职业', cat: 'vocab', level: 2, desc: 'teacher/doctor/nurse/farmer…',
      details: { points: ['常见职业名称', '询问职业：What does he do?', 'He is a… 表达'], examples: ['What does your father do?', 'He is a doctor.'], pitfalls: ['职业名词加冠词：a teacher'] } },
    { id: 'voc-pronoun', name: '代词', cat: 'vocab', level: 2, desc: '人称/物主/指示代词',
      details: { points: ['人称代词：I/you/he/she/it/we/they', '物主代词：my/your/his/her/its/our/their', '指示代词：this/that/these/those'], examples: ['This is my book. That is your pen.'], pitfalls: ['形容词性物主代词后接名词'] } },
    { id: 'voc-place', name: '地点场所', cat: 'vocab', level: 2, desc: 'home/school/park/hospital…',
      details: { points: ['家庭场所：bedroom, kitchen, bathroom', '公共地点：park, zoo, hospital, library', '自然地点：mountain, river, sea'], examples: ['There is a park near my home.'], pitfalls: ['地点名词前介词：at school, in the park'] } },

    /* ===== 语法 ===== */
    { id: 'gram', name: '语法', cat: 'grammar', level: 1, desc: '词法：名词/代词/冠词/数词/形容词/副词/介词/连词/动词',
      details: { points: ['掌握各类词的基本用法', '重点：名词复数、代词、动词变化'], examples: [], pitfalls: [] } },
    { id: 'gram-noun', name: '名词', cat: 'grammar', level: 2, desc: '可数与不可数、单复数、所有格',
      details: { points: ['可数名词单复数：加-s/-es/不规则', '不可数名词：water, milk, bread', '名词所有格：Tom\'s, my mother\'s'], examples: ['one apple → two apples', 'Tom\'s book'], pitfalls: ['以s/x/ch/sh结尾加-es', 'child→children, man→men 不规则'] } },
    { id: 'gram-pronoun', name: '代词', cat: 'grammar', level: 2, desc: '人称、物主、指示、疑问代词',
      details: { points: ['人称代词主格：I, you, he, she, it, we, they', '宾格：me, you, him, her, it, us, them', '物主代词：my/your/his/her/its/our/their', '指示代词：this/that/these/those'], examples: ['He is my friend. I like him.', 'This is my book.'], pitfalls: ['主格做主语、宾格做宾语', '形容词性物主代词后必须接名词'] } },
    { id: 'gram-article', name: '冠词', cat: 'grammar', level: 2, desc: 'a/an/the 与零冠词',
      details: { points: ['a/an 不定冠词（元音音素前用 an）', 'the 定冠词：特指、世界上独一无二', '零冠词：球类、三餐、by+交通工具'], examples: ['an apple, an orange, a book', 'the sun, the moon'], pitfalls: ['an hour 用 an（h不发音）', 'play football 无 the'] } },
    { id: 'gram-numeral', name: '数词', cat: 'grammar', level: 2, desc: '基数词与序数词',
      details: { points: ['基数词：one, two…', '序数词：first, second, third…', '时间表达：at 7 o\'clock'], examples: ['There are three cats.', 'He is the first in class.'], pitfalls: ['序数词前通常加 the'] } },
    { id: 'gram-adjadv', name: '形容词与副词', cat: 'grammar', level: 2, desc: '比较级与最高级',
      details: { points: ['比较级：-er / more + adj', '最高级：-est / most + adj', '不规则：good→better→best'], examples: ['Tom is taller than Jim.', 'She is the best student.'], pitfalls: ['than 后用比较级', 'good/well→better, bad→worse'] } },
    { id: 'gram-prep', name: '介词', cat: 'grammar', level: 2, desc: '时间/地点/方位介词',
      details: { points: ['时间：at+时刻, on+星期/日期, in+月/年/季节', '地点：in/on/at/under/behind/near', '方位：in front of, next to'], examples: ['at 7:00, on Monday, in May', 'The cat is under the chair.'], pitfalls: ['in the morning / on Monday morning', 'in front of（在…前面）与 behind 相对'] } },
    { id: 'gram-conj', name: '连词', cat: 'grammar', level: 2, desc: 'and/or/but/so/because',
      details: { points: ['and 和，or 或者/否则，but 但是', 'so 所以，because 因为'], examples: ['I like apples and bananas.', 'I am tired, so I go to bed.'], pitfalls: ['because 与 so 不连用'] } },
    { id: 'gram-verb', name: '动词', cat: 'grammar', level: 2, desc: 'be动词/实义动词/情态动词/助动词',
      details: { points: ['be 动词：am/is/are 用法', '情态动词：can, may, must, should', '助动词：do/does/did', '动词三单、-ing、过去式变化'], examples: ['I am a student. He is my friend.', 'She can swim.'], pitfalls: ['be 动词随主语变化：I am / you are / he is', 'like+doing：like swimming'] } },

    /* ===== 时态 ===== */
    { id: 'tense', name: '时态', cat: 'tenses', level: 1, desc: '小学四大核心时态',
      details: { points: ['一般现在时、现在进行时、一般将来时、一般过去时'], examples: [], pitfalls: ['注意时间标志词判断时态'] } },
    { id: 'tense-simple', name: '一般现在时', cat: 'tenses', level: 2, desc: '经常性、习惯性动作',
      details: { points: ['标志词：always, usually, often, sometimes, every day', '主语三单时动词加-s/-es', '否定/疑问用 doesn\'t / Does'], examples: ['I get up at six.', 'She watches TV every day.'], pitfalls: ['三单变化：go→goes, study→studies', 'Does he…? 后动词还原'] } },
    { id: 'tense-ing', name: '现在进行时', cat: 'tenses', level: 2, desc: '正在进行的动作',
      details: { points: ['结构：be(am/is/are) + 动词ing', '标志词：now, look, listen'], examples: ['I am reading a book.', 'Look! He is running.'], pitfalls: ['动词ing变化：swim→swimming, make→making', 'be 动词不能漏'] } },
    { id: 'tense-future', name: '一般将来时', cat: 'tenses', level: 2, desc: '将要发生的动作',
      details: { points: ['结构：be going to + 动词原形 / will + 动词原形', '标志词：tomorrow, next week, soon'], examples: ['I am going to visit Beijing.', 'She will come tomorrow.'], pitfalls: ['be going to 的 be 随主语变化', 'will 后动词原形'] } },
    { id: 'tense-past', name: '一般过去时', cat: 'tenses', level: 2, desc: '过去发生的动作',
      details: { points: ['结构：主语 + 动词过去式', '标志词：yesterday, last week, ago', '否定/疑问用 didn\'t / Did'], examples: ['I watched TV yesterday.', 'Did you go to the park?'], pitfalls: ['不规则过去式：go→went, see→saw, eat→ate', 'Did 后动词还原原形'] } },

    /* ===== 句型 ===== */
    { id: 'sent', name: '句型', cat: 'sentences', level: 1, desc: '小学核心句型结构',
      details: { points: ['陈述句、疑问句、祈使句、感叹句、There be'], examples: [], pitfalls: [] } },
    { id: 'sent-decl', name: '陈述句', cat: 'sentences', level: 2, desc: '肯定句与否定句',
      details: { points: ['肯定句：主语+谓语+其他', '否定句：be/情态/助动词后加 not'], examples: ['I like apples.', 'He is not a teacher.'], pitfalls: ['doesn\'t 后动词还原'] } },
    { id: 'sent-yesno', name: '一般疑问句', cat: 'sentences', level: 2, desc: '用 Yes/No 回答',
      details: { points: ['be 动词提前：Are you…?', '助动词：Do/Does/Did + 主语 + 动词原形', '情态动词提前：Can you…?'], examples: ['Are you a student? Yes, I am.', 'Do you like milk? No, I don\'t.'], pitfalls: ['回答中 Yes/No 与肯定/否定一致', 'Does/Did 开头，动词用原形'] } },
    { id: 'sent-wh', name: '特殊疑问句', cat: 'sentences', level: 2, desc: '疑问词提问',
      details: { points: ['What/Who/Where/When/Why/How', 'How many/How much/How old/How often', '疑问词+一般疑问句语序'], examples: ['What is your name?', 'Where do you live?', 'How many books do you have?'], pitfalls: ['Who 做主语时语序不变：Who is your teacher?', '回答不用 Yes/No'] } },
    { id: 'sent-therebe', name: 'There be 句型', cat: 'sentences', level: 2, desc: '某处有某物',
      details: { points: ['There is + 单数/不可数', 'There are + 复数', '就近原则'], examples: ['There is a book on the desk.', 'There are two cats in the room.'], pitfalls: ['就近原则：There is a pen and two books.', '否定：There isn\'t…；疑问：Is there…?'] } },
    { id: 'sent-imper', name: '祈使句', cat: 'sentences', level: 2, desc: '命令、请求、建议',
      details: { points: ['动词原形开头：Open the door.', '否定：Don\'t + 动词原形', 'Let\'s + 动词原形'], examples: ['Stand up, please.', 'Don\'t run in the classroom.', 'Let\'s go to the zoo.'], pitfalls: ['Let\'s 后动词原形', '否定祈使句用 Don\'t 开头'] } },
    { id: 'sent-excl', name: '感叹句', cat: 'sentences', level: 2, desc: 'What / How 引导',
      details: { points: ['What + a/an + 形容词 + 名词!', 'What + 形容词 + 复数/不可数名词!', 'How + 形容词/副词!'], examples: ['What a beautiful flower!', 'How tall he is!'], pitfalls: ['可数单数前用 What a/an', 'How 后直接接形容词'] } },
    { id: 'sent-choice', name: '选择疑问句', cat: 'sentences', level: 2, desc: 'or 连接选项',
      details: { points: ['一般疑问句+or+选项', '选择其中一个回答，不用 Yes/No'], examples: ['Do you like tea or coffee? I like tea.'], pitfalls: ['回答必须二选一'] } },

    /* ===== 交际用语 ===== */
    { id: 'comm', name: '交际用语', cat: 'comm', level: 1, desc: '课标要求的功能意念与情景交际',
      details: { points: ['问候、介绍、感谢、道歉、请求、建议、问路、购物等'], examples: [], pitfalls: ['注意应答的固定搭配'] } },
    { id: 'comm-greet', name: '问候与告别', cat: 'comm', level: 2, desc: 'Greetings & Farewells',
      details: { points: ['Hello! Hi! Good morning/afternoon/evening!', 'How are you? — I\'m fine, thank you.', 'Goodbye! See you!'], examples: ['— How are you? — I\'m fine, thanks.', '— See you tomorrow! — See you!'], pitfalls: ['How are you? 回答 I\'m fine；How do you do? 回答 How do you do?'] } },
    { id: 'comm-intro', name: '介绍与个人信息', cat: 'comm', level: 2, desc: '自我介绍与他人',
      details: { points: ['I am… / My name is…', 'This is my friend…', '询问：What\'s your name? How old are you?'], examples: ['My name is Tom. I am ten.', 'This is my mother.'], pitfalls: ['What\'s your name? 回答 My name is…'] } },
    { id: 'comm-thanks', name: '感谢与应答', cat: 'comm', level: 2, desc: 'Thanks & Responses',
      details: { points: ['Thank you. / Thanks.', 'You\'re welcome. / Not at all.'], examples: ['— Thank you very much. — You\'re welcome.'], pitfalls: ['回答不要用 No thanks'] } },
    { id: 'comm-sorry', name: '道歉与应答', cat: 'comm', level: 2, desc: 'Apologies',
      details: { points: ['Sorry. / I\'m sorry.', 'That\'s OK. / Never mind.'], examples: ['— I\'m sorry. — That\'s all right.'], pitfalls: [] } },
    { id: 'comm-request', name: '请求与许可', cat: 'comm', level: 2, desc: 'Requests & Permission',
      details: { points: ['Can I…? / May I…?', '回答：Sure. / Of course. / Sorry, you can\'t.'], examples: ['— Can I use your pen? — Sure, here you are.'], pitfalls: ['May I…? 更正式'] } },
    { id: 'comm-suggest', name: '建议与邀请', cat: 'comm', level: 2, desc: 'Suggestions & Invitations',
      details: { points: ['Let\'s… / Shall we…? / How about…?', 'Would you like…?', '回答：Good idea! / Yes, please.'], examples: ['Let\'s go swimming! Good idea!', 'Would you like some tea? Yes, please.'], pitfalls: ['How about+doing', 'Would you like…? 用 Yes, please./No, thanks.'] } },
    { id: 'comm-askway', name: '问路与指路', cat: 'comm', level: 2, desc: 'Asking the way',
      details: { points: ['Excuse me, where is…? / How can I get to…?', 'Go straight. Turn left/right.', 'It\'s near/next to…'], examples: ['— Where is the zoo? — Go straight and turn left.'], pitfalls: ['Excuse me 用于打断/问路，Sorry 用于道歉'] } },
    { id: 'comm-shop', name: '购物', cat: 'comm', level: 2, desc: 'Shopping',
      details: { points: ['Can I help you?', 'How much is/are…?', 'I\'d like… / I want…'], examples: ['— How much is the dress? — It\'s 100 yuan.'], pitfalls: ['How much 问价格；How many 问数量'] } },
    { id: 'comm-phone', name: '打电话', cat: 'comm', level: 2, desc: 'Telephone',
      details: { points: ['Hello, this is… speaking.', 'May I speak to…?', 'Who is speaking?'], examples: ['— Hello! This is Tom. — Hello, Tom!'], pitfalls: ['打电话用 this/that，不用 I/you'] } },
    { id: 'comm-date', name: '时间与天气', cat: 'comm', level: 2, desc: 'Date & Weather',
      details: { points: ['What time is it? — It\'s 7 o\'clock.', 'What day is it today? — It\'s Monday.', 'What\'s the weather like? — It\'s sunny.'], examples: ['— What\'s the weather like? — It\'s rainy.'], pitfalls: ['It\'s + 天气形容词'] } },

    /* ===== 话题 ===== */
    { id: 'topic', name: '话题', cat: 'topics', level: 1, desc: '课标要求的主题语境',
      details: { points: ['人与自我、人与社会、人与自然三大主题'], examples: [], pitfalls: [] } },
    { id: 'topic-self', name: '个人与家庭', cat: 'topics', level: 2, desc: '自我介绍、家人、爱好',
      details: { points: ['个人信息：name, age, hobby', '家庭成员介绍', '我的爱好：I like…'], examples: ['I like drawing and singing.'], pitfalls: [] } },
    { id: 'topic-school', name: '学校生活', cat: 'topics', level: 2, desc: '课程、活动、作息',
      details: { points: ['学科名称', '学校活动：sports, party', '作息：get up, have breakfast'], examples: ['We have four classes in the morning.'], pitfalls: [] } },
    { id: 'topic-daily', name: '日常生活', cat: 'topics', level: 2, desc: '三餐、作息、家务',
      details: { points: ['一日三餐', '日常活动：wash, clean, help'], examples: ['I help my mother clean the room.'], pitfalls: [] } },
    { id: 'topic-food2', name: '饮食与健康', cat: 'topics', level: 2, desc: '食物喜好、健康习惯',
      details: { points: ['喜好：I like/don\'t like…', '健康：exercise, healthy food'], examples: ['Eating vegetables is good for us.'], pitfalls: [] } },
    { id: 'topic-holiday', name: '节假日', cat: 'topics', level: 2, desc: '中外节日',
      details: { points: ['春节、中秋节、圣诞节', '节日活动与祝福'], examples: ['Happy New Year! Merry Christmas!'], pitfalls: [] } },
    { id: 'topic-travel', name: '交通与旅行', cat: 'topics', level: 2, desc: '出行方式、计划',
      details: { points: ['交通方式表达', '旅行计划：I\'m going to…'], examples: ['We are going to Shanghai by train.'], pitfalls: [] } },
    { id: 'topic-nature', name: '自然与环境', cat: 'topics', level: 2, desc: '天气、季节、动物、环保',
      details: { points: ['季节与天气', '动物与自然', '环保：protect, save water'], examples: ['We should save water.'], pitfalls: [] } },

    /* ===== 读写技巧 ===== */
    { id: 'rw', name: '读写技巧', cat: 'rw', level: 1, desc: '听力、阅读、写作应试方法',
      details: { points: ['听力技巧、阅读理解方法、写作模板'], examples: [], pitfalls: [] } },
    { id: 'rw-listening', name: '听力技巧', cat: 'rw', level: 2, desc: '听力题型应对',
      details: { points: ['听前预测：读题找关键词', '听中速记：数字、时间、人名', '听后检查'], examples: ['注意数字、颜色、动作词的听辨'], pitfalls: ['注意同音词：two/to/too, our/hour'] } },
    { id: 'rw-reading', name: '阅读理解', cat: 'rw', level: 2, desc: '阅读方法与题型',
      details: { points: ['先读题再读文，找关键词定位', '细节题：原文定位', '判断题：注意 not/never 等否定词'], examples: ['阅读短文后回答 Who/What/Where 问题'], pitfalls: ['选项中的绝对词 all/never 要警惕'] } },
    { id: 'rw-writing', name: '书面表达', cat: 'rw', level: 2, desc: '写作模板与技巧',
      details: { points: ['常用模板：自我介绍、My Family、My Day、My Favourite…', '写作结构：开头-主体-结尾', '检查：时态、三单、标点、大小写'], examples: ['My name is… I am… I like…'], pitfalls: ['时态一致性：My Day 用一般现在时', '首字母大写、句末标点'] } },

    /* ===== 文化 ===== */
    { id: 'cult', name: '文化', cat: 'culture', level: 1, desc: '中西方文化差异',
      details: { points: ['英语国家、节日、习俗、中英差异'], examples: [], pitfalls: [] } },
    { id: 'cult-country', name: '英语国家', cat: 'culture', level: 2, desc: '主要英语国家与地标',
      details: { points: ['UK, USA, Canada, Australia', '标志物：Big Ben, Statue of Liberty'], examples: ['London is in the UK.'], pitfalls: ['UK/USA 前加 the'] } },
    { id: 'cult-festival', name: '西方节日', cat: 'culture', level: 2, desc: 'Christmas, Halloween…',
      details: { points: ['Christmas: Santa Claus, presents', 'Halloween: pumpkin, costume', 'Thanksgiving: turkey'], examples: ['Merry Christmas!'], pitfalls: ['节日名称首字母大写'] } },
    { id: 'cult-diff', name: '中英文化差异', cat: 'culture', level: 2, desc: '礼貌用语与习惯差异',
      details: { points: ['见面问候：How are you? 而非吃了吗', '称呼习惯：Mr/Mrs/Miss+姓', '年龄、收入为隐私话题'], examples: ['Mr Wang, this is my friend.'], pitfalls: ['称呼用 Mr/Miss+姓氏，不加名字'] } },
  ],

  /* ---------------- 关系 ---------------- */
  edges: [
    /* 分类 → 子节点 */
    ['phon', 'phon-letters'], ['phon', 'phon-sound'], ['phon', 'phon-cons'], ['phon', 'phon-phonics'],
    ['voc', 'voc-number'], ['voc', 'voc-color'], ['voc', 'voc-animal'], ['voc', 'voc-food'],
    ['voc', 'voc-body'], ['voc', 'voc-family'], ['voc', 'voc-school'], ['voc', 'voc-time'],
    ['voc', 'voc-clothes'], ['voc', 'voc-transport'], ['voc', 'voc-verb'], ['voc', 'voc-adj'], ['voc', 'voc-wh'],
    ['voc', 'voc-job'], ['voc', 'voc-pronoun'], ['voc', 'voc-place'],
    ['gram', 'gram-noun'], ['gram', 'gram-pronoun'], ['gram', 'gram-article'], ['gram', 'gram-numeral'],
    ['gram', 'gram-adjadv'], ['gram', 'gram-prep'], ['gram', 'gram-conj'], ['gram', 'gram-verb'],
    ['tense', 'tense-simple'], ['tense', 'tense-ing'], ['tense', 'tense-future'], ['tense', 'tense-past'],
    ['sent', 'sent-decl'], ['sent', 'sent-yesno'], ['sent', 'sent-wh'], ['sent', 'sent-therebe'],
    ['sent', 'sent-imper'], ['sent', 'sent-excl'], ['sent', 'sent-choice'],
    ['comm', 'comm-greet'], ['comm', 'comm-intro'], ['comm', 'comm-thanks'], ['comm', 'comm-sorry'],
    ['comm', 'comm-request'], ['comm', 'comm-suggest'], ['comm', 'comm-askway'], ['comm', 'comm-shop'],
    ['comm', 'comm-phone'], ['comm', 'comm-date'],
    ['topic', 'topic-self'], ['topic', 'topic-school'], ['topic', 'topic-daily'], ['topic', 'topic-food2'],
    ['topic', 'topic-holiday'], ['topic', 'topic-travel'], ['topic', 'topic-nature'],
    ['rw', 'rw-listening'], ['rw', 'rw-reading'], ['rw', 'rw-writing'],
    ['cult', 'cult-country'], ['cult', 'cult-festival'], ['cult', 'cult-diff'],

    /* 跨类别关联（核心考点逻辑关系） */
    ['tense-simple', 'gram-verb'],          // 一般现在时 → 动词三单
    ['tense-ing', 'gram-verb'],             // 现在进行时 → 动词ing
    ['tense-future', 'gram-verb'],
    ['tense-past', 'gram-verb'],            // 一般过去时 → 动词过去式
    ['sent-therebe', 'gram-noun'],          // There be → 名词单复数
    ['sent-yesno', 'gram-verb'],            // 一般疑问句 → 助动词
    ['sent-wh', 'voc-wh'],                  // 特殊疑问句 → 疑问词
    ['comm-shop', 'voc-number'],            // 购物 → 数字价格
    ['comm-date', 'voc-time'],              // 时间天气 → 时间词汇
    ['comm-askway', 'gram-prep'],           // 问路 → 方位介词
    ['rw-writing', 'tense-simple'],         // 写作 → 一般现在时
    ['rw-writing', 'sent-decl'],            // 写作 → 陈述句
    ['rw-listening', 'phon-sound'],         // 听力 → 语音辨析
    ['topic-food2', 'voc-food'],            // 饮食话题 → 食物词汇
    ['topic-holiday', 'cult-festival'],     // 节日话题 → 西方节日
    ['gram-adjadv', 'sent-excl'],           // 形容词 → 感叹句
    ['gram-article', 'sent-excl'],          // 冠词 → What a/an…
    ['voc-time', 'gram-prep'],              // 时间词汇 → 时间介词
  ],
};
