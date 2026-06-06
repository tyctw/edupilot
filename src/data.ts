import { Pathway, Cluster, QuizQuestion } from './types';

export const pathwaysData: Pathway[] = [
  {
    id: 'general',
    title: '普通型高中 (高中)',
    subtitle: '奠定學術基礎，目標一般大學',
    description: '以學習一般科目為主，如國、英、數、自然、社會。主要目的是為了將來升讀一般大學做準備，適合喜歡讀書、對學術有興趣的學生。',
    features: ['課程以學科為主', '升學目標多為一般大學', '適合對各科目都有基礎或尚未確定興趣的學生'],
    suitableFor: '喜歡思考、擅長紙筆測驗、尚未決定具體職業方向的學生。',
    icon: 'book',
  },
  {
    id: 'vocational',
    title: '技術型高中 (高職)',
    subtitle: '學習專業技能，考取證照，目標科技大學或就業',
    description: '除了學習一般科目，更著重於專業實習科目。主要目的是培養具備專業技能的技術人才，畢業後可選擇升讀科技大學或直接就業。',
    features: ['分為十五大群科', '著重考取技術證照及實作能力', '可選擇升學（科大）或就業'],
    suitableFor: '喜歡動手操作、已有明確興趣方向、希望早點學習專業技能的學生。',
    icon: 'wrench',
  },
  {
    id: 'comprehensive',
    title: '綜合型高中 (綜高)',
    subtitle: '高一試探，高二分流（學術或專門學程）',
    description: '高一學習共同科目並進行生涯試探，高二才決定要選擇「學術學程」（偏向普通高中）或「專門學程」（偏向技術型高中）。',
    features: ['延遲分流，多一年的探索時間', '同時提供高中與高職的課程選擇', '適合還在猶豫的學生'],
    suitableFor: '對於要讀高中還是高職猶豫不決，需要時間探索興趣的學生。',
    icon: 'git-merge',
  },
  {
    id: 'five-year',
    title: '五專',
    subtitle: '五年一貫，取得副學士學位',
    description: '結合高職三年與二專兩年的學制。前三年注重基礎與專業知識，後兩年強調實務應用。畢業後取得副學士學位，可直接就業或插大/考二技。',
    features: ['五年不需面對升學考試', '重視實務與證照', '護理、餐飲、外語等科系特別熱門'],
    suitableFor: '非常確定職業方向（如護理師）、不喜歡頻繁升學考試的學生。',
    icon: 'graduation-cap',
  }
];

export const clustersData: Cluster[] = [
  {
    id: 'mechanical',
    name: '機械群',
    description: '培育機械製造、製圖及微電腦控制等專業技術人才。',
    departments: ['機械科', '模具科', '製圖科', '電腦機械製圖科', '鑄造科', '板金科', '機械木模科', '機電科', '生物產業機電科', '配管科'],
    icon: 'settings',
    industries: '機械工業、汽車工業、電機電子工業、民生工業、航空國防工業等，也可從事銷售及相關材料供應。',
    aptitudeTraits: ['具機械推理、空間關係、科學推理等性向', '具修理機械、工業生產與操作事務等興趣', '對圖形幾何、電腦繪圖有偏好傾向', '對工程科技之整合應用有興趣', '具從事機械加工、製造及設計的企圖心'],
    academicTraits: '對「自然與生活科技」中之作用與應用、「數學」中之幾何代數較具興趣或表現優良者。',
    experienceTraits: ['喜歡拆卸組裝機械（如樂高、模型車）', '喜歡繪圖及創新設計', '喜歡藝術品加工造形', '喜歡機電整合應用（如機器人）'],
    relatedSubjects: '自然與生活科技、數學',
    subDepartments: [
      { name: '機械科', learningGoal: '學習電腦輔助設計(CAD)與製造(CAM)，學習先進數控機械設備。', certs: ['銑床', '車床', '機械加工', '電腦輔助機械設計製圖'] },
      { name: '模具科', learningGoal: '一般機械及電腦化加工，應用於模具設計、製造與量產。', certs: ['銑床', '車床', '機械加工', '模具', '電腦輔助機械設計製圖'] },
      { name: '鑄造科', learningGoal: '金屬元件製作、金屬熔鑄、材料檢驗與電腦輔助製造等。', certs: ['銑床', '車床', '機械加工', '鑄造', '金銀珠寶飾品加工'] },
      { name: '機電科', learningGoal: '機電整合自動化技術及數位化生活之基本知識。', certs: ['機電整合', '機械加工', '氣壓'] }
    ],
    furtherEducation: '機械工程系、機電科技系、飛機工程系、材料科學與工程系、工業設計系等。'
  },
  {
    id: 'power',
    name: '動力機械群',
    description: '汽車、機車、飛機、農業機械等動力系統之檢修。',
    departments: ['汽車科', '重機科', '飛機修護科', '動力機械科', '農業機械科'],
    icon: 'car',
    industries: '汽機車設計維修、美容與改裝、飛行器維修、農業機械及工業動力機械操作等。',
    aptitudeTraits: ['具機械推理、空間關係與邏輯推理', '喜好工業生產、修理與操作機械', '對圖形幾何與電腦繪圖有偏好', '對動力技術充滿熱枕'],
    academicTraits: '對「自然與生活科技」中之運動與力、能量轉換、電磁作用等具興趣。',
    experienceTraits: ['喜歡機車、汽車、飛機等交通工具', '喜歡動手修理腳踏車或模型', '喜歡參觀新車展或航空展', '喜歡駕駛遊戲或模擬器'],
    relatedSubjects: '自然與生活科技、數學',
    subDepartments: [
      { name: '汽車科', learningGoal: '汽車裝配、保養及維修之基本技術。', certs: ['汽車修護', '汽車車體板金', '車輛塗裝', '氣壓'] },
      { name: '飛機修護科', learningGoal: '飛機裝配、檢驗及保養維修之基本實務技能。', certs: ['飛機修護', '氣壓'] },
      { name: '重機科', learningGoal: '重型機械維護與操作及機電整合技術。', certs: ['重機械修護', '堆高機操作', '氣壓'] }
    ],
    furtherEducation: '車輛工程系、航空機械系、動力機械工程系、造船及海洋工程系等。'
  },
  {
    id: 'electrical',
    name: '電機與電子群',
    description: '培育電機、電子、空調、資訊與通信等專業人才。',
    departments: ['電機科', '控制科', '冷凍空調科', '電子科', '資訊科', '航空電子科', '電子通信科'],
    icon: 'zap',
    industries: '半導體產業、電子產業、資訊產業、光電通信產業、冷凍空調自動控制等。',
    aptitudeTraits: ['具數學推理、空間與抽象推理能力', '對於研究與製造新興科技產品具高度興趣', '充滿好奇心，樂於操作電器事務'],
    academicTraits: '對數學之幾何代數，以及自然與科技之電磁作用、能量轉換表現優良。',
    experienceTraits: ['喜歡使用數位娛樂及智慧家電', '喜歡動手安裝應用軟體或作業系統', '喜歡拆解研究家電用品(如液晶電視、吹風機)', '喜歡參觀資訊展、機器人展等'],
    relatedSubjects: '數學、自然與生活科技',
    subDepartments: [
      { name: '電機科', learningGoal: '室內配線設計、工業配線設計、電機機械及微電腦控制。', certs: ['室內配線', '工業配線', '電器修護'] },
      { name: '電子科', learningGoal: '電子視聽與數位產品的電路組裝設計與微電腦程式編寫。', certs: ['儀表電子', '數位電子', '視聽電子', '工業電子'] },
      { name: '資訊科', learningGoal: '電腦系統安裝設定、程式撰寫、網路系統及單晶片控制。', certs: ['電腦硬體裝修', '電腦軟體設計', '網路架設', '網頁設計'] },
      { name: '控制科', learningGoal: '機電整合、可程式邏輯控制與工廠自動化。', certs: ['機電整合', '工業儀器'] }
    ],
    furtherEducation: '電機工程系、電子工程系、資訊工程系、光電工程系、自動化工程系等。'
  },
  {
    id: 'chemical',
    name: '化工群',
    description: '學習化學工業之基礎技術，包含檢驗、製造等。',
    departments: ['化工科', '紡織科', '染整科', '環境檢驗科'],
    icon: 'flask-conical',
    industries: '石化工業、生化科技、半導體材料、醫藥、化妝品及環保檢驗相關產業。',
    aptitudeTraits: ['具邏輯推理與極強的觀察力', '對科學與工業生產具有濃厚興趣', '情緒穩定、細心且具有分析能力'],
    academicTraits: '對「自然」之化學反應、有機化合物、環境污染防治表現優異。',
    experienceTraits: ['喜歡動手做科學實驗', '經常參觀科博館展示', '對服飾設計、材質與色彩變化感興趣'],
    relatedSubjects: '自然與生活科技、數學',
    subDepartments: [
      { name: '化工科', learningGoal: '化工原料產品性質檢驗、儀表各式分析儀器使用。', certs: ['化學', '化工', '石油化學'] },
      { name: '紡織科', learningGoal: '紡織化工基本知識及生產操作、檢驗技術。', certs: ['化學', '化工'] },
      { name: '環境檢驗科', learningGoal: '訓練環境檢驗及採樣實務技術與品管。', certs: ['化學'] }
    ],
    furtherEducation: '化學工程系、分子科學與工程系、生物技術系、醫藥化學系、環境工程系等。'
  },
  {
    id: 'civil',
    name: '土木與建築群',
    description: '以測量、製圖、施工、營建管理等基礎技術為主。',
    departments: ['土木科', '建築科', '消防工程科', '空間測繪科'],
    icon: 'building',
    industries: '營造顧問、建築設計、室內景觀設計、工程估價及消防測量技術等相關行業。',
    aptitudeTraits: ['具空間規劃、數理推理及美感', '做事謹慎、獨立、不怕長時間運作', '熱愛藝術、熱心服務，且對空間敏感度高'],
    academicTraits: '對數學幾何、自然工程材料、力學等學習具有優勢與高度熱忱。',
    experienceTraits: ['幼年喜歡堆積木或立體組裝', '常注意周遭公共建設及建築設施', '關懷生態環境與居住安全'],
    relatedSubjects: '社會、自然與生活科技、數學',
    subDepartments: [
      { name: '土木科', learningGoal: '土木工程設計施工、測量與營建法規。', certs: ['建築製圖應用', '測量', '鋼筋', '混凝土'] },
      { name: '建築科', learningGoal: '建築工程基本技藝，強調電腦繪圖與造型設計表現。', certs: ['建築製圖應用', '建築物室內設計', '建築工程管理'] },
      { name: '空間測繪科', learningGoal: '空間資訊應用觀念及測繪技術，地理資訊應用。', certs: ['建築製圖應用', '測量'] }
    ],
    furtherEducation: '土木工程系、建築系、室內設計系、景觀設計系、營建工程系等。'
  },
  {
    id: 'commercial',
    name: '商業與管理群',
    description: '培育商業、會計、資料處理及電子商務等基層人才。',
    departments: ['商業經營科', '國際貿易科', '會計事務科', '資料處理科', '電子商務科', '流通管理科', '航運管理科', '農產行銷科'],
    icon: 'briefcase',
    industries: '行銷物流、證券貿易、金融程式設計、網路商店經營及一般企業管理等。',
    aptitudeTraits: ['具備強大語文與數學推理能力', '喜歡與他人合作並具備銷售熱情', '樂於互動，擅長溝通與企業事務'],
    academicTraits: '在數學代數、統計機率，以及綜合活動之領導溝通領域表現優良。',
    experienceTraits: ['喜歡聆聽企業演講或關注財經動態', '喜歡玩經營模擬遊戲', '熱愛從生活購物中學習商業行銷知識'],
    relatedSubjects: '數學、綜合活動、自然與科技',
    subDepartments: [
      { name: '商業經營科', learningGoal: '會計基礎帳務、門市服務、商事法規與行銷技能。', certs: ['會計事務', '門市服務', '會計資訊'] },
      { name: '國際貿易科', learningGoal: '國際貿易實務、外語、會計及行銷管理。', certs: ['國貿業務', '會計事務', '門市服務'] },
      { name: '會計事務科', learningGoal: '記帳、出納、稅務處理與會計資訊系統操作。', certs: ['會計事務', '會計資訊'] },
      { name: '資料處理科', learningGoal: '軟體操作、多媒體製作、程式設計及網路原理。', certs: ['電腦軟體應用', '網頁設計'] },
      { name: '電子商務科', learningGoal: '網站架設應用、金融作業與電子商務營運。', certs: ['網頁設計', '電腦軟體應用'] }
    ],
    furtherEducation: '企業管理系、財務金融系、國際企業系、資訊管理系、會計系、行銷與流通管理系等。'
  },
  {
    id: 'foreign',
    name: '外語群',
    description: '培育具備外語能力之跨國溝通與應用基層人才。',
    departments: ['應用外語科(英文組)', '應用外語科(日文組)'],
    icon: 'languages',
    industries: '語言教學、翻譯代理、跨國商務秘書、空服員、導遊領隊、公關行銷等。',
    aptitudeTraits: ['對語文學習有極高熱忱，不怕開口練習', '具備企業事務與對人服務的興趣', '有耐心，願意主動接觸跨國文化資訊'],
    academicTraits: '在語文科目的聽說讀寫與文化習俗認知有優越表現。',
    experienceTraits: ['喜歡看外國影集、聽外文歌', '常瀏覽外語網站及閱讀原文小說', '喜歡參與國際交流或文化展覽'],
    relatedSubjects: '語文、綜合活動',
    subDepartments: [
      { name: '應用外語科(英文組)', learningGoal: '英語聽說讀寫能力、商業知識及文書處理。', certs: ['全民英檢(GEPT)', 'TOEIC', '文書處理證照'] },
      { name: '應用外語科(日文組)', learningGoal: '日文聽說讀寫能力、商業知識及文書處理。', certs: ['日語能力檢定(JLPT)', '文書處理證照'] }
    ],
    furtherEducation: '應用外語/英語/日語系、翻譯學系、國際貿易系、大眾傳播系、休閒產業管理系等。'
  },
  {
    id: 'design',
    name: '設計群',
    description: '多元設計如室內、視覺、工藝、多媒體等，發展美學實作。',
    departments: ['美工科', '廣告設計科', '多媒體設計科', '圖文傳播科', '室內空間設計科', '家具設計科', '金屬工藝科'],
    icon: 'pen-tool',
    industries: '廣告視覺、包裝、產品設計、網頁動畫製作、服裝工藝設計、攝影及影視後製。',
    aptitudeTraits: ['具強烈的空間關係及美感直覺力', '渴望展現獨特創意，富有藝術氣息', '習慣使用圖像思考並關注流行資訊'],
    academicTraits: '對「藝術與人文」的平面立體創作、色彩原理等表現傑出。',
    experienceTraits: ['喜愛繪圖、手作、雕塑', '頻繁參觀設計藝術展覽', '對攝影和影視媒體充滿興趣'],
    relatedSubjects: '藝術與人文、自然與生活科技',
    subDepartments: [
      { name: '美工科', learningGoal: '美術工藝實用技術與設計原理。', certs: ['視覺傳達設計', '印前製程'] },
      { name: '廣告設計科', learningGoal: '商品行銷與視覺傳達、平面廣告與影音設計。', certs: ['視覺傳達設計', '網頁設計'] },
      { name: '多媒體設計科', learningGoal: '數位影音設計、動畫與網頁製作。', certs: ['視覺傳達設計', '攝影'] },
      { name: '室內空間設計科', learningGoal: '專業製圖觀念及整體空間規劃。', certs: ['室內設計'] }
    ],
    furtherEducation: '視覺傳達設計系、工業設計系、數位媒體設計系、室內設計系、美術系等。'
  },
  {
    id: 'agriculture',
    name: '農業群',
    description: '農林植栽、畜產保健、野生動物保育及造園。',
    departments: ['農場經營科', '園藝科', '森林科', '造園科', '畜產保健科', '野生動物保育科'],
    icon: 'leaf',
    industries: '休閒農場經營、生態保育、獸醫、造園景觀設計、生技與食品加工業等。',
    aptitudeTraits: ['熱愛大自然、動物與戶外活動', '對農業科技與環境永續經營有企圖心', '具備高度的觀察力與邏輯推理能力'],
    academicTraits: '對自然與生活科技的生物構造演化、生態系有特殊偏好。',
    experienceTraits: ['喜歡種植花草蔬果並享受收成', '有飼養寵物或照顧動物的豐富經驗', '常參與戶外生態旅遊或農業博覽會'],
    relatedSubjects: '自然與生活科技',
    subDepartments: [
      { name: '農場經營科', learningGoal: '作物生產栽培、農業資源應用經營與行銷。', certs: ['農藝', '園藝'] },
      { name: '畜產保健科', learningGoal: '禽畜飼養經營、獸醫基礎知識、寵物美容。', certs: ['水族養殖', '寵物美容'] },
      { name: '園藝科', learningGoal: '花藝設計、栽培管理與造園景觀施工。', certs: ['園藝', '造園景觀'] }
    ],
    furtherEducation: '農園生產系、獸醫學系、動物科學系、生物科技系、森林暨自然資源學系等。'
  },
  {
    id: 'food',
    name: '食品群',
    description: '培養食品加工、烘焙檢驗等多樣化專業技術。',
    departments: ['食品科', '食品加工科', '水產食品科', '烘焙科'],
    icon: 'pizza',
    industries: '食品製造檢驗、餐飲烘焙、保健食品開發及生技產業。',
    aptitudeTraits: ['對食品研發、營養保健有強烈興趣', '具備高度創意並喜歡動手實踐', '重視食品安全與衛生知識'],
    academicTraits: '在「自然與科技」之食品生物技術，及「健康與體育」之食物營養表現優秀。',
    experienceTraits: ['熱愛下廚與研發新菜色', '關注食安與營養成分報導', '經常參觀美食與烘焙展覽'],
    relatedSubjects: '自然與科技、綜合活動、健康與體育',
    subDepartments: [
      { name: '食品加工科', learningGoal: '各類食品加工、檢驗分析及生物技術應用。', certs: ['烘焙食品', '食品檢驗分析', '中式米麵食加工'] },
      { name: '烘焙科', learningGoal: '烘焙相關知識、食品安全及專業糕點製作技巧。', certs: ['烘培食品', '中式麵食加工'] },
      { name: '食品科', learningGoal: '食品化學、微生物學與營養膳食計畫供應。', certs: ['烘培食品', '食品檢驗分析'] }
    ],
    furtherEducation: '食品科學系、保健營養系、餐旅管理系、生物科技系、烘焙管理系等。'
  },
  {
    id: 'home-economics',
    name: '家政群',
    description: '包含家政、服裝、幼保、美容美髮等生活領域。',
    departments: ['家政科', '幼兒保育科', '服裝科', '美容科', '時尚造型科', '時尚模特兒科'],
    icon: 'scissors',
    industries: '服裝設計、幼兒教育保育、整體造型彩妝藝術、餐飲服務與媒體公關等。',
    aptitudeTraits: ['具備美感、創意與空間關係的鑑賞力', '善體人意，樂於與他人合作服務', '渴望將個人時尚與美學觀念具象化'],
    academicTraits: '於「綜合活動」之社會服務與「藝術與人文」表現傑出。',
    experienceTraits: ['熱愛流行時尚、服裝搭配與彩妝', '喜歡動手製作DIY手工藝品', '對烹飪料理或照顧孩童充滿興趣'],
    relatedSubjects: '綜合活動、藝術與人文',
    subDepartments: [
      { name: '家政科', learningGoal: '家政管理、服裝製作、烹飪與餐旅服務能力。', certs: ['中餐烹調', '飲料調製'] },
      { name: '美容科', learningGoal: '彩妝造型、美體美髮、藝術及流行配飾設計。', certs: ['美容', '女子美髮'] },
      { name: '幼兒保育科', learningGoal: '嬰幼兒保育實務、幼兒活動設計與樂器學習。', certs: ['保母人員', '服務照顧員'] },
      { name: '服裝科', learningGoal: '服裝設計技能並培養服飾行銷經營實力。', certs: ['女裝', '金銀珠寶飾品加工'] }
    ],
    furtherEducation: '家政學系、幼兒保育系、化妝品應用與管理系、服裝設計系、時尚美容造形系等。'
  },
  {
    id: 'hospitality',
    name: '餐旅群',
    description: '培育觀光事業、餐飲管理等服務專業人才。',
    departments: ['餐飲管理科', '觀光事業科'],
    icon: 'utensils',
    industries: '旅館房務接待、航空地勤空服、旅行領隊導遊與餐飲主廚服務等。',
    aptitudeTraits: ['樂於提供個人服務並深具溝通協調力', '富有創意且重視美感與味覺體驗', '熱愛結交朋友、喜歡面對人群'],
    academicTraits: '社會領域中之人際溝通及語文領域表現優異。',
    experienceTraits: ['常動手製作中西式料理與點心', '喜歡參與各地美食與旅遊展覽', '熱愛規劃旅遊行程與家人同樂'],
    relatedSubjects: '社會、綜合活動',
    subDepartments: [
      { name: '餐飲管理科', learningGoal: '餐飲衛生、食物採購、中西餐烹調烘焙與實務企劃。', certs: ['中餐烹調', '西餐烹調', '餐旅服務', '飲料調製'] },
      { name: '觀光事業科', learningGoal: '遊程設計、旅館管理、語文會話及導覽解說。', certs: ['餐旅服務', '飲料調製', '導遊領隊相關'] }
    ],
    furtherEducation: '餐飲管理系、旅館管理系、觀光與休閒事業管理系、航空暨運輸服務管理系等。'
  },
  {
    id: 'marine',
    name: '海事群',
    description: '航海、輪機等海上運輸與作業專業技術。',
    departments: ['航海科', '輪機科'],
    icon: 'ship',
    industries: '商船操作輪機維修、港口裝卸、造船維修及遊艇管理。',
    aptitudeTraits: ['具備領導特質及「人生以服務為目的」的價值觀', '刻苦耐勞、熱愛海洋且充滿好奇心', '具備機械與空間相關之極強直覺'],
    academicTraits: '對自然界的能量轉換及數學幾何代數等科目得心應手。',
    experienceTraits: ['喜歡動手組裝模型船或航空模型', '經常參與水上活動', '不害怕搭船且喜歡鑽研各種船舶構造'],
    relatedSubjects: '自然與科技、數學',
    subDepartments: [
      { name: '航海科', learningGoal: '船舶駕駛技能與航儀操控，培育商船運輸骨幹。', certs: ['航行員', '船員基本訓練證書'] },
      { name: '輪機科', learningGoal: '船舶機械與電機設備操控，確保主輔機穩定運作。', certs: ['艤裝技術', '輪機員'] }
    ],
    furtherEducation: '航運技術系、輪機工程系、航運管理系、造船及海洋工程系等。'
  },
  {
    id: 'fishery',
    name: '水產群',
    description: '水產養殖、漁業實務與海洋資源保育。',
    departments: ['水產養殖科', '漁業科'],
    icon: 'fish',
    industries: '水產食品加工、飼料藥品、休閒海洋生態觀光及遠洋近海漁捕。',
    aptitudeTraits: ['熱愛海洋生態生物與自然考察', '喜歡接觸動物且具備邏輯推理能力', '重視環保生態與永續發展觀念'],
    academicTraits: '對「自然與生活科技」中之生物構造及地球生態極度敏銳。',
    experienceTraits: ['常飼養魚蝦與佈置水族箱', '熱愛潛水或釣魚等海洋休閒活動', '會主動觀察潮間帶生態'],
    relatedSubjects: '自然與科技',
    subDepartments: [
      { name: '水產養殖科', learningGoal: '培養水產養殖、餌料生物與疾病知識及實務管理技術。', certs: ['水族養殖', '水產養殖技師'] },
      { name: '漁業科', learningGoal: '漁具漁法、資源管理、船藝與航海技術整合。', certs: ['漁撈技師', '漁航員'] }
    ],
    furtherEducation: '水產養殖系、漁業生產與管理系、海洋休閒管理系、食品營養系等。'
  },
  {
    id: 'arts',
    name: '藝術群',
    description: '涵蓋影視、音樂、舞蹈與多媒體創作等表演領域。',
    departments: ['戲劇科', '音樂科', '舞蹈科', '美術科', '影劇科', '電影電視科', '表演藝術科', '多媒體動畫科'],
    icon: 'music',
    industries: '劇場表演、影視後製傳播、職業舞團樂團、視覺多媒體創作及數位遊戲娛樂。',
    aptitudeTraits: ['具備極高藝術創意與表現自我的強烈渴望', '感受力豐富，重視美學與創新', '對聲音、肢體、色彩或空間擁有獨特品味'],
    academicTraits: '「藝術與人文」科目中展現驚人天賦及極高學習熱誠。',
    experienceTraits: ['熱愛繪畫、動畫或手作工藝', '喜歡唱歌跳舞、拍攝剪輯影片或展現自我特質', '熱衷參與各類音樂祭、舞台劇演出'],
    relatedSubjects: '藝術與人文',
    subDepartments: [
      { name: '音樂科', learningGoal: '樂器演奏、詞曲創作、音效配樂與樂理基礎。', certs: ['各項器樂檢定'] },
      { name: '表演藝術科', learningGoal: '舞蹈歌唱戲劇訓練、影視企劃與幕後實務操作。', certs: ['街頭藝人認證考試'] },
      { name: '多媒體動畫科', learningGoal: '色彩繪畫基礎、動畫製作與數位影音多媒體結合。', certs: ['視覺傳達設計', '網頁設計'] },
      { name: '影劇科', learningGoal: '幕前表演舞台設計，或大眾傳播中之影音企劃製作。', certs: ['攝影', '剪輯相關'] }
    ],
    furtherEducation: '表演藝術系、音樂學系、戲劇學系、視覺傳達設計系、多媒體與遊戲設計系、電影電視學系等。'
  }
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    text: '面對一個新的知識或問題時，你通常喜歡怎麼解決？',
    options: [
      { text: '尋找書本或網路資料，了解背後的理論與原理。', points: { general: 3, vocational: 0, comprehensive: 1, fiveYear: 0 } },
      { text: '直接動手做做看，從錯誤中學習實際操作。', points: { general: 0, vocational: 3, comprehensive: 1, fiveYear: 2 } },
      { text: '我覺得都可以，看情況決定。', points: { general: 1, vocational: 1, comprehensive: 3, fiveYear: 1 } },
    ]
  },
  {
    id: 'q2',
    text: '你對於未來的職業方向有明確的想法嗎？',
    options: [
      { text: '非常明確！我已經知道我想做什麼（例：我想當護理師、工程師）。', points: { general: 0, vocational: 2, comprehensive: 0, fiveYear: 3 } },
      { text: '有一個大概的領域，但還不確定具體的職業。', points: { general: 1, vocational: 2, comprehensive: 1, fiveYear: 1 } },
      { text: '完全不知道，我希望能有更多時間探索。', points: { general: 2, vocational: 0, comprehensive: 3, fiveYear: 0 } },
    ]
  },
  {
    id: 'q3',
    text: '你對於「考試」的接受度如何？',
    options: [
      { text: '我不排斥考試，且通常能夠透過紙筆測驗展現我的實力。', points: { general: 3, vocational: 0, comprehensive: 1, fiveYear: 0 } },
      { text: '我不太喜歡一直考試，我比較喜歡繳交實作報告或作品。', points: { general: 0, vocational: 2, comprehensive: 1, fiveYear: 2 } },
      { text: '我超級討厭準備大考，希望能免則免。', points: { general: 0, vocational: 1, comprehensive: 0, fiveYear: 3 } },
    ]
  },
  {
    id: 'q4',
    text: '在學校的課程中，你通常對哪類課程比較有興趣？',
    options: [
      { text: '國語、英語、數學、自然、社會等學科。', points: { general: 3, vocational: 0, comprehensive: 1, fiveYear: 0 } },
      { text: '家政、生科、電腦、美術等偏向實作或藝能的科目。', points: { general: 0, vocational: 3, comprehensive: 1, fiveYear: 2 } },
      { text: '都有一些興趣，或者好像都差不多。', points: { general: 2, vocational: 1, comprehensive: 3, fiveYear: 1 } },
    ]
  },
  {
    id: 'q5',
    text: '如果你要學習一個新的技能，你希望環境是？',
    options: [
      { text: '充滿學術氛圍，大家都在專注解題與討論觀念。', points: { general: 3, vocational: 0, comprehensive: 1, fiveYear: 0 } },
      { text: '擁有許多專業的實習設備，大家穿著工作服實際動手操作。', points: { general: 0, vocational: 3, comprehensive: 0, fiveYear: 2 } },
      { text: '希望能先廣泛接觸不同的事物後，再決定要深入鑽研哪一項。', points: { general: 1, vocational: 0, comprehensive: 3, fiveYear: 0 } },
    ]
  }
];
