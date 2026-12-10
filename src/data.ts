export type University = {
  id: string
  name: string
  en: string
  city: string
  tags: string[]
  tier: string
  minScore: number
  emoji: string
  logo?: string
  color: string
  accent: string
  students: number
  answerRate: string
  desc: string
  majors: { name: string; rank: string }[]
  scores: { year: string; min: number; rank: number }[]
}

export const universities: University[] = [
  {
    id: 'tsinghua',
    name: '清华大学',
    en: 'Tsinghua University',
    city: '北京',
    tags: ['985', '211', '双一流'],
    tier: '综合类',
    minScore: 688,
    emoji: '清',
    logo: 'tsinghua.png',
    color: '#5B2333',
    accent: '#8E3B52',
    students: 1240,
    answerRate: '98%',
    desc: '清华大学是中国顶尖高等学府，学科门类齐全，在工程技术、自然科学、人文社科等领域均处于国内领先地位。',
    majors: [
      { name: '计算机科学与技术', rank: 'A+' },
      { name: '电子信息工程', rank: 'A+' },
      { name: '机械工程', rank: 'A+' },
      { name: '建筑学', rank: 'A+' },
    ],
    scores: [
      { year: '2025', min: 688, rank: 120 },
      { year: '2024', min: 685, rank: 135 },
      { year: '2023', min: 682, rank: 142 },
    ],
  },
  {
    id: 'pku',
    name: '北京大学',
    en: 'Peking University',
    city: '北京',
    tags: ['985', '211', '双一流'],
    tier: '综合类',
    minScore: 686,
    emoji: '北',
    logo: 'pku.png',
    color: '#9E2B25',
    accent: '#C74B3F',
    students: 1108,
    answerRate: '97%',
    desc: '北京大学创办于1898年，是中国第一所国立综合性大学，文理学科底蕴深厚，学术研究氛围自由开放。',
    majors: [
      { name: '哲学', rank: 'A+' },
      { name: '经济学', rank: 'A+' },
      { name: '临床医学', rank: 'A+' },
      { name: '中国语言文学', rank: 'A+' },
    ],
    scores: [
      { year: '2025', min: 686, rank: 145 },
      { year: '2024', min: 683, rank: 158 },
      { year: '2023', min: 680, rank: 170 },
    ],
  },
  {
    id: 'fudan',
    name: '复旦大学',
    en: 'Fudan University',
    city: '上海',
    tags: ['985', '211', '双一流'],
    tier: '综合类',
    minScore: 672,
    emoji: '复',
    logo: 'fudan.png',
    color: '#0F4C81',
    accent: '#2E6DA4',
    students: 856,
    answerRate: '96%',
    desc: '复旦大学位于上海，是享誉全国的综合性大学，新闻传播、经济金融、医学等学科实力突出，国际化程度高。',
    majors: [
      { name: '新闻传播学', rank: 'A+' },
      { name: '经济学', rank: 'A+' },
      { name: '基础医学', rank: 'A+' },
      { name: '软件工程', rank: 'A' },
    ],
    scores: [
      { year: '2025', min: 672, rank: 420 },
      { year: '2024', min: 669, rank: 455 },
      { year: '2023', min: 665, rank: 490 },
    ],
  },
  {
    id: 'zju',
    name: '浙江大学',
    en: 'Zhejiang University',
    city: '杭州',
    tags: ['985', '211', '双一流'],
    tier: '综合类',
    minScore: 668,
    emoji: '浙',
    logo: 'zju.svg',
    color: '#003366',
    accent: '#1E5A94',
    students: 932,
    answerRate: '95%',
    desc: '浙江大学坐落于杭州，学科覆盖面极广，工科与信息技术强势，创新创业氛围浓厚，毗邻数字经济高地。',
    majors: [
      { name: '计算机科学与技术', rank: 'A+' },
      { name: '控制科学与工程', rank: 'A+' },
      { name: '光学工程', rank: 'A+' },
      { name: '农学', rank: 'A+' },
    ],
    scores: [
      { year: '2025', min: 668, rank: 610 },
      { year: '2024', min: 664, rank: 660 },
      { year: '2023', min: 661, rank: 700 },
    ],
  },
  {
    id: 'sjtu',
    name: '上海交通大学',
    en: 'Shanghai Jiao Tong University',
    city: '上海',
    tags: ['985', '211', '双一流'],
    tier: '综合类',
    minScore: 670,
    emoji: '交',
    logo: 'sjtu.png',
    color: '#C8102E',
    accent: '#E23A52',
    students: 790,
    answerRate: '94%',
    desc: '上海交通大学以工科见长，船舶与海洋工程、机械、电子信息等学科全国领先，位于上海，就业资源优越。',
    majors: [
      { name: '船舶与海洋工程', rank: 'A+' },
      { name: '机械工程', rank: 'A+' },
      { name: '电子信息工程', rank: 'A+' },
      { name: '临床医学', rank: 'A+' },
    ],
    scores: [
      { year: '2025', min: 670, rank: 520 },
      { year: '2024', min: 667, rank: 560 },
      { year: '2023', min: 663, rank: 600 },
    ],
  },
  {
    id: 'nju',
    name: '南京大学',
    en: 'Nanjing University',
    city: '南京',
    tags: ['985', '211', '双一流'],
    tier: '综合类',
    minScore: 661,
    emoji: '南',
    logo: 'nju_fav.png',
    color: '#7A3E00',
    accent: '#A65A12',
    students: 640,
    answerRate: '93%',
    desc: '南京大学历史悠久，基础学科实力强劲，天文、地质、物理等学科国内顶尖，学术氛围纯粹严谨。',
    majors: [
      { name: '天文学', rank: 'A+' },
      { name: '地质学', rank: 'A+' },
      { name: '物理学', rank: 'A+' },
      { name: '计算机科学与技术', rank: 'A' },
    ],
    scores: [
      { year: '2025', min: 661, rank: 880 },
      { year: '2024', min: 658, rank: 940 },
      { year: '2023', min: 655, rank: 1010 },
    ],
  },
  {
    id: 'whu', name: '武汉大学', en: 'Wuhan University', city: '武汉', tags: ['985', '211', '双一流'], tier: '综合类',
    minScore: 641, emoji: '武', logo: 'whu.png', color: '#0E5C4F', accent: '#16806D', students: 812, answerRate: '94%',
    desc: '武汉大学坐落珞珈山，校园以樱花与老斋舍闻名，测绘、法学、图书馆学等学科实力突出。',
    majors: [{ name: '测绘工程', rank: 'A+' }, { name: '法学', rank: 'A' }, { name: '图书馆学', rank: 'A+' }, { name: '经济学', rank: 'A' }],
    scores: [{ year: '2025', min: 641, rank: 1420 }, { year: '2024', min: 638, rank: 1510 }, { year: '2023', min: 635, rank: 1600 }],
  },
  {
    id: 'ustc', name: '中国科学技术大学', en: 'University of Science and Technology of China', city: '合肥', tags: ['985', '211', '双一流'], tier: '理工类',
    minScore: 648, emoji: '科', logo: 'ustc.png', color: '#1D4E89', accent: '#2E6FAF', students: 596, answerRate: '96%',
    desc: '中国科学技术大学以基础科学和前沿技术见长，物理、数学、计算机等学科口碑极佳，科研氛围浓厚。',
    majors: [{ name: '物理学', rank: 'A+' }, { name: '数学与应用数学', rank: 'A+' }, { name: '计算机科学与技术', rank: 'A+' }, { name: '化学', rank: 'A+' }],
    scores: [{ year: '2025', min: 648, rank: 1180 }, { year: '2024', min: 645, rank: 1260 }, { year: '2023', min: 642, rank: 1340 }],
  },
  {
    id: 'xjtu', name: '西安交通大学', en: "Xi'an Jiaotong University", city: '西安', tags: ['985', '211', '双一流'], tier: '综合类',
    minScore: 637, emoji: '交', logo: 'xjtu.png', color: '#005BAC', accent: '#287BC7', students: 728, answerRate: '93%',
    desc: '西安交通大学传承交大血脉，能源动力、电气工程与机械学科实力强劲，是西部重要的工科重镇。',
    majors: [{ name: '能源与动力工程', rank: 'A+' }, { name: '电气工程', rank: 'A+' }, { name: '机械工程', rank: 'A' }, { name: '管理科学', rank: 'A+' }],
    scores: [{ year: '2025', min: 637, rank: 1520 }, { year: '2024', min: 634, rank: 1610 }, { year: '2023', min: 631, rank: 1700 }],
  },
  {
    id: 'ruc', name: '中国人民大学', en: 'Renmin University of China', city: '北京', tags: ['985', '211', '双一流'], tier: '综合类',
    minScore: 658, emoji: '人', logo: 'ruc.png', color: '#8B1A1A', accent: '#B23A3A', students: 684, answerRate: '96%',
    desc: '中国人民大学在人文社会科学领域底蕴深厚，经济学、法学、新闻传播与马克思主义理论优势突出。',
    majors: [{ name: '经济学', rank: 'A+' }, { name: '法学', rank: 'A+' }, { name: '新闻传播学', rank: 'A+' }, { name: '金融学', rank: 'A+' }],
    scores: [{ year: '2025', min: 658, rank: 850 }, { year: '2024', min: 655, rank: 920 }, { year: '2023', min: 652, rank: 1000 }],
  },
  {
    id: 'tongji', name: '同济大学', en: 'Tongji University', city: '上海', tags: ['985', '211', '双一流'], tier: '理工类',
    minScore: 639, emoji: '同', logo: 'tongji.png', color: '#1D5F9E', accent: '#3C82BA', students: 702, answerRate: '94%',
    desc: '同济大学以建筑、土木、城市规划闻名，德式工程教育传统深厚，设计创意与工程技术并重。',
    majors: [{ name: '建筑学', rank: 'A+' }, { name: '土木工程', rank: 'A+' }, { name: '城乡规划', rank: 'A+' }, { name: '设计学', rank: 'A' }],
    scores: [{ year: '2025', min: 639, rank: 1480 }, { year: '2024', min: 636, rank: 1570 }, { year: '2023', min: 633, rank: 1660 }],
  },
  {
    id: 'sysu', name: '中山大学', en: 'Sun Yat-sen University', city: '广州', tags: ['985', '211', '双一流'], tier: '综合类',
    minScore: 632, emoji: '中', logo: 'sysu.png', color: '#006B54', accent: '#168C70', students: 920, answerRate: '92%',
    desc: '中山大学校园横跨广州、珠海、深圳，医学、管理学与人文社科见长，岭南氛围开放包容。',
    majors: [{ name: '临床医学', rank: 'A' }, { name: '工商管理', rank: 'A+' }, { name: '哲学', rank: 'A' }, { name: '海洋科学', rank: 'A' }],
    scores: [{ year: '2025', min: 632, rank: 1780 }, { year: '2024', min: 629, rank: 1870 }, { year: '2023', min: 626, rank: 1960 }],
  },
  {
    id: 'nankai', name: '南开大学', en: 'Nankai University', city: '天津', tags: ['985', '211', '双一流'], tier: '综合类',
    minScore: 635, emoji: '南', logo: 'nankai.png', color: '#6B1F3A', accent: '#933852', students: 558, answerRate: '93%',
    desc: '南开大学与清华同源，校训“允公允能”深入人心，化学、历史、经济与数学等基础学科底蕴深厚。',
    majors: [{ name: '化学', rank: 'A+' }, { name: '历史学', rank: 'A' }, { name: '经济学', rank: 'A' }, { name: '数学', rank: 'A' }],
    scores: [{ year: '2025', min: 635, rank: 1640 }, { year: '2024', min: 632, rank: 1730 }, { year: '2023', min: 629, rank: 1820 }],
  },
  {
    id: 'seu', name: '东南大学', en: 'Southeast University', city: '南京', tags: ['985', '211', '双一流'], tier: '理工类',
    minScore: 636, emoji: '东', logo: 'seu.png', color: '#1B4D8F', accent: '#3474B4', students: 648, answerRate: '93%',
    desc: '东南大学建筑与电子信息学科声名卓著，位于南京，科研平台密集，工程实践资源丰富。',
    majors: [{ name: '建筑学', rank: 'A+' }, { name: '电子科学与技术', rank: 'A+' }, { name: '信息通信工程', rank: 'A' }, { name: '生物医学工程', rank: 'A+' }],
    scores: [{ year: '2025', min: 636, rank: 1590 }, { year: '2024', min: 633, rank: 1680 }, { year: '2023', min: 630, rank: 1770 }],
  },
  {
    id: 'buaa', name: '北京航空航天大学', en: 'Beihang University', city: '北京', tags: ['985', '211', '双一流'], tier: '理工类',
    minScore: 642, emoji: '航', logo: 'buaa.png', color: '#1B4C8C', accent: '#3776B6', students: 612, answerRate: '95%',
    desc: '北京航空航天大学是中国航空航天领域的重要人才培养基地，计算机、航空宇航与仪器科学优势突出。',
    majors: [{ name: '航空航天工程', rank: 'A+' }, { name: '计算机科学与技术', rank: 'A+' }, { name: '仪器科学', rank: 'A+' }, { name: '控制科学', rank: 'A' }],
    scores: [{ year: '2025', min: 642, rank: 1390 }, { year: '2024', min: 639, rank: 1480 }, { year: '2023', min: 636, rank: 1570 }],
  },
  // —— 扩充院校（无官方校徽图，UI 自动回退为文字校徽）——
  {
    id: 'hit', name: '哈尔滨工业大学', en: 'Harbin Institute of Technology', city: '哈尔滨', tags: ['985', '211', '双一流'], tier: '理工类',
    minScore: 640, emoji: '哈', color: '#1B3A6B', accent: '#2E5A96', students: 705, answerRate: '95%',
    desc: '哈尔滨工业大学是工信部直属的工科强校，航天、机械、计算机与控制学科实力顶尖，被誉为工程师的摇篮。',
    majors: [{ name: '航空航天工程', rank: 'A+' }, { name: '机械工程', rank: 'A+' }, { name: '计算机科学与技术', rank: 'A+' }, { name: '控制科学', rank: 'A+' }],
    scores: [{ year: '2025', min: 640, rank: 1450 }, { year: '2024', min: 637, rank: 1540 }, { year: '2023', min: 634, rank: 1630 }],
  },
  {
    id: 'bupt', name: '北京邮电大学', en: 'Beijing University of Posts and Telecommunications', city: '北京', tags: ['211', '双一流'], tier: '理工类',
    minScore: 638, emoji: '邮', color: '#0B4F8A', accent: '#2574B8', students: 680, answerRate: '96%',
    desc: '北京邮电大学以信息通信为特色，计算机、通信工程与网络空间安全就业口碑极佳，互联网与大厂就业资源丰富。',
    majors: [{ name: '通信工程', rank: 'A+' }, { name: '计算机科学与技术', rank: 'A+' }, { name: '网络空间安全', rank: 'A' }, { name: '电子信息工程', rank: 'A' }],
    scores: [{ year: '2025', min: 638, rank: 1500 }, { year: '2024', min: 635, rank: 1590 }, { year: '2023', min: 632, rank: 1680 }],
  },
  {
    id: 'cuhk', name: '香港中文大学', en: 'The Chinese University of Hong Kong', city: '香港', tags: ['双一流'], tier: '综合类',
    minScore: 655, emoji: '港', color: '#8C1D40', accent: '#B23A5E', students: 520, answerRate: '93%',
    desc: '香港中文大学实行书院制，中西文化交融，信息工程、商科与医学优势突出，国际化程度高。',
    majors: [{ name: '信息工程', rank: 'A+' }, { name: '金融', rank: 'A' }, { name: '医学', rank: 'A' }, { name: '社会学', rank: 'A' }],
    scores: [{ year: '2025', min: 655, rank: 950 }, { year: '2024', min: 652, rank: 1020 }, { year: '2023', min: 649, rank: 1100 }],
  },
  {
    id: 'scu', name: '四川大学', en: 'Sichuan University', city: '成都', tags: ['985', '211', '双一流'], tier: '综合类',
    minScore: 628, emoji: '川', color: '#0B6B4F', accent: '#1E9770', students: 860, answerRate: '92%',
    desc: '四川大学是西南地区综合性名校，口腔医学、医学与文学学科全国领先，校园规模大、学科门类齐全。',
    majors: [{ name: '口腔医学', rank: 'A+' }, { name: '临床医学', rank: 'A' }, { name: '中国语言文学', rank: 'A+' }, { name: '材料科学', rank: 'A' }],
    scores: [{ year: '2025', min: 628, rank: 1900 }, { year: '2024', min: 625, rank: 2000 }, { year: '2023', min: 622, rank: 2100 }],
  },
  {
    id: 'hust', name: '华中科技大学', en: 'Huazhong University of Science and Technology', city: '武汉', tags: ['985', '211', '双一流'], tier: '理工类',
    minScore: 636, emoji: '华', color: '#1B5C9E', accent: '#357FC4', students: 795, answerRate: '95%',
    desc: '华中科技大学工科与医学并重，机械、光电、临床医学实力强劲，创新创业氛围活跃。',
    majors: [{ name: '机械工程', rank: 'A+' }, { name: '光学工程', rank: 'A+' }, { name: '临床医学', rank: 'A+' }, { name: '计算机科学与技术', rank: 'A' }],
    scores: [{ year: '2025', min: 636, rank: 1560 }, { year: '2024', min: 633, rank: 1650 }, { year: '2023', min: 630, rank: 1740 }],
  },
  {
    id: 'xmu', name: '厦门大学', en: 'Xiamen University', city: '厦门', tags: ['985', '211', '双一流'], tier: '综合类',
    minScore: 634, emoji: '厦', color: '#0B6E8C', accent: '#1E97B8', students: 612, answerRate: '94%',
    desc: '厦门大学被誉为最美校园之一，经济学、会计学与海洋科学见长，地处海滨城市，氛围开放。',
    majors: [{ name: '会计学', rank: 'A+' }, { name: '经济学', rank: 'A+' }, { name: '海洋科学', rank: 'A+' }, { name: '化学', rank: 'A' }],
    scores: [{ year: '2025', min: 634, rank: 1680 }, { year: '2024', min: 631, rank: 1770 }, { year: '2023', min: 628, rank: 1860 }],
  },
  {
    id: 'bit', name: '北京理工大学', en: 'Beijing Institute of Technology', city: '北京', tags: ['985', '211', '双一流'], tier: '理工类',
    minScore: 637, emoji: '理', color: '#8C1D1D', accent: '#B23A3A', students: 598, answerRate: '94%',
    desc: '北京理工大学是国防七子之一，兵器、车辆工程与信息技术学科实力突出，科研实力雄厚。',
    majors: [{ name: '兵器科学与技术', rank: 'A+' }, { name: '车辆工程', rank: 'A+' }, { name: '信息与通信工程', rank: 'A' }, { name: '计算机科学与技术', rank: 'A' }],
    scores: [{ year: '2025', min: 637, rank: 1530 }, { year: '2024', min: 634, rank: 1620 }, { year: '2023', min: 631, rank: 1710 }],
  },
  {
    id: 'nuaa', name: '南京航空航天大学', en: 'Nanjing University of Aeronautics and Astronautics', city: '南京', tags: ['211', '双一流'], tier: '理工类',
    minScore: 624, emoji: '航', color: '#1B4C8C', accent: '#3776B6', students: 556, answerRate: '94%',
    desc: '南京航空航天大学以航空航天为特色，飞行器设计、自动化与力学学科实力强，行业认可度高。',
    majors: [{ name: '飞行器设计', rank: 'A+' }, { name: '控制科学', rank: 'A' }, { name: '力学', rank: 'A+' }, { name: '机械工程', rank: 'A' }],
    scores: [{ year: '2025', min: 624, rank: 2050 }, { year: '2024', min: 621, rank: 2140 }, { year: '2023', min: 618, rank: 2230 }],
  },
  {
    id: 'ecupl', name: '华东政法大学', en: 'East China University of Political Science and Law', city: '上海', tags: ['双一流'], tier: '政法类',
    minScore: 620, emoji: '法', color: '#6B1F2E', accent: '#96384A', students: 424, answerRate: '92%',
    desc: '华东政法大学是华东地区法学重镇，法学学科实力顶尖，位于上海，法律实务与就业资源优越。',
    majors: [{ name: '法学', rank: 'A+' }, { name: '知识产权', rank: 'A+' }, { name: '刑法学', rank: 'A' }, { name: '国际法', rank: 'A' }],
    scores: [{ year: '2025', min: 620, rank: 2180 }, { year: '2024', min: 617, rank: 2270 }, { year: '2023', min: 614, rank: 2360 }],
  },
  {
    id: 'cmu', name: '中国医科大学', en: 'China Medical University', city: '沈阳', tags: ['双一流'], tier: '医药类',
    minScore: 610, emoji: '医', color: '#0B6B5C', accent: '#1E9B82', students: 380, answerRate: '91%',
    desc: '中国医科大学历史底蕴深厚，临床医学与口腔医学实力突出，是东北地区重要的医学人才培养基地。',
    majors: [{ name: '临床医学', rank: 'A' }, { name: '口腔医学', rank: 'A' }, { name: '麻醉学', rank: 'A-' }, { name: '护理学', rank: 'B+' }],
    scores: [{ year: '2025', min: 610, rank: 2450 }, { year: '2024', min: 607, rank: 2540 }, { year: '2023', min: 604, rank: 2630 }],
  },
  {
    id: 'sdu', name: '山东大学', en: 'Shandong University', city: '济南', tags: ['985', '211', '双一流'], tier: '综合类',
    minScore: 626, emoji: '鲁', color: '#8C1D3A', accent: '#B23A5E', students: 744, answerRate: '93%',
    desc: '山东大学学科门类齐全，数学、文学与医学见长，在齐鲁文化腹地，学术传统深厚。',
    majors: [{ name: '数学与应用数学', rank: 'A+' }, { name: '中国语言文学', rank: 'A+' }, { name: '临床医学', rank: 'A' }, { name: '材料科学', rank: 'A' }],
    scores: [{ year: '2025', min: 626, rank: 1940 }, { year: '2024', min: 623, rank: 2030 }, { year: '2023', min: 620, rank: 2120 }],
  },
  {
    id: 'jlu', name: '吉林大学', en: 'Jilin University', city: '长春', tags: ['985', '211', '双一流'], tier: '综合类',
    minScore: 622, emoji: '吉', color: '#0B5C8C', accent: '#2E85BC', students: 720, answerRate: '92%',
    desc: '吉林大学规模宏大、学科全面，车辆工程、地质与法学实力突出，东北综合名校。',
    majors: [{ name: '车辆工程', rank: 'A+' }, { name: '地质学', rank: 'A+' }, { name: '法学', rank: 'A' }, { name: '计算机科学与技术', rank: 'A' }],
    scores: [{ year: '2025', min: 622, rank: 2100 }, { year: '2024', min: 619, rank: 2190 }, { year: '2023', min: 616, rank: 2280 }],
  },
  {
    id: 'cdut', name: '电子科技大学', en: 'University of Electronic Science and Technology of China', city: '成都', tags: ['985', '211', '双一流'], tier: '理工类',
    minScore: 633, emoji: '电', color: '#1B4C8C', accent: '#3776B6', students: 640, answerRate: '96%',
    desc: '电子科技大学是电子信息领域顶尖高校，电子科学、通信与计算机学科实力强，互联网就业口碑佳。',
    majors: [{ name: '电子科学与技术', rank: 'A+' }, { name: '信息与通信工程', rank: 'A+' }, { name: '计算机科学与技术', rank: 'A' }, { name: '集成电路', rank: 'A' }],
    scores: [{ year: '2025', min: 633, rank: 1720 }, { year: '2024', min: 630, rank: 1810 }, { year: '2023', min: 627, rank: 1900 }],
  },
  {
    id: 'nwpu', name: '西北工业大学', en: 'Northwestern Polytechnical University', city: '西安', tags: ['985', '211', '双一流'], tier: '理工类',
    minScore: 628, emoji: '西', color: '#1B3A6B', accent: '#2E5A96', students: 588, answerRate: '94%',
    desc: '西北工业大学专注航空航天与航海领域，三航特色鲜明，科研实力强，国防科技人才摇篮。',
    majors: [{ name: '航空航天工程', rank: 'A+' }, { name: '航海工程', rank: 'A+' }, { name: '材料科学', rank: 'A' }, { name: '计算机科学与技术', rank: 'A' }],
    scores: [{ year: '2025', min: 628, rank: 1910 }, { year: '2024', min: 625, rank: 2000 }, { year: '2023', min: 622, rank: 2090 }],
  },
  {
    id: 'szu', name: '深圳大学', en: 'Shenzhen University', city: '深圳', tags: ['双一流'], tier: '综合类',
    minScore: 615, emoji: '深', color: '#0B6B8C', accent: '#1E97B8', students: 528, answerRate: '93%',
    desc: '深圳大学坐拥特区资源，计算机、建筑与商科发展迅速，创新创业氛围浓厚，就业地域优势明显。',
    majors: [{ name: '计算机科学与技术', rank: 'A' }, { name: '建筑学', rank: 'A' }, { name: '电子信息工程', rank: 'A-' }, { name: '工商管理', rank: 'B+' }],
    scores: [{ year: '2025', min: 615, rank: 2320 }, { year: '2024', min: 612, rank: 2410 }, { year: '2023', min: 609, rank: 2500 }],
  },
  {
    id: 'ynu', name: '云南大学', en: 'Yunnan University', city: '昆明', tags: ['211', '双一流'], tier: '综合类',
    minScore: 600, emoji: '云', color: '#0B6B4F', accent: '#1E9770', students: 412, answerRate: '90%',
    desc: '云南大学是西南地区综合性名校，民族学、生态学与历史学特色鲜明，校园环境优美。',
    majors: [{ name: '民族学', rank: 'A+' }, { name: '生态学', rank: 'A+' }, { name: '历史学', rank: 'A-' }, { name: '生物学', rank: 'B+' }],
    scores: [{ year: '2025', min: 600, rank: 2680 }, { year: '2024', min: 597, rank: 2770 }, { year: '2023', min: 594, rank: 2860 }],
  },
]

export type Mentor = {
  name: string
  school: string
  major: string
  grade: string
  avatarHue: string
  online: boolean
  tags: string[]
  answered: number
  quote: string
}

export const mentors: Mentor[] = [
  { name: '林知远', school: '清华大学', major: '计算机科学与技术', grade: '大三', avatarHue: '#FF6B4A', online: true, tags: ['志愿填报', '计算机'], answered: 236, quote: '从县域中学到清华，我懂你信息差里的焦虑。' },
  { name: '苏晚晴', school: '北京大学', major: '经济学', grade: '大二', avatarHue: '#12B886', online: true, tags: ['专业选择', '经管'], answered: 184, quote: '选专业别只看热度，先看你会不会愿意熬夜。' },
  { name: '陈嘉树', school: '复旦大学', major: '新闻传播学', grade: '研一', avatarHue: '#6B8AFF', online: true, tags: ['校园生活', '传媒'], answered: 152, quote: '在上海读书四年，聊聊真实的复旦和中国传媒。' },
  { name: '周予安', school: '浙江大学', major: '软件工程', grade: '大四', avatarHue: '#A855F7', online: false, tags: ['保研', '编程'], answered: 311, quote: '保研路上踩过的坑，我都记下来了。' },
  { name: '沈星眠', school: '南京大学', major: '天文学', grade: '大三', avatarHue: '#F59E0B', online: true, tags: ['基础学科', '天文'], answered: 98, quote: '冷门专业也可以很浪漫，跟你讲讲星空。' },
  { name: '许墨白', school: '上海交通大学', major: '临床医学', grade: '大五', avatarHue: '#EF4444', online: false, tags: ['医学', '学制'], answered: 267, quote: '学医到底值不值？我给你最实在的答案。' },
]

export type Post = {
  id: number
  author: string
  school: string
  identity: string
  avatarHue: string
  time: string
  topic: string
  title: string
  body: string
  likes: number
  comments: number
  hot?: boolean
}

export const posts: Post[] = [
  { id: 1, author: '林知远', school: '清华大学', identity: '在校大学生', avatarHue: '#FF6B4A', time: '12 分钟前', topic: '志愿填报', title: '高考出分后，我用这张表 30 分钟锁定了目标大学', body: '当年我分数卡在中上游，最纠结的是"冲稳保"怎么排。后来我把近三年位次而不是分数做成表格，一下子清晰了。分享我的方法……', likes: 328, comments: 64, hot: true },
  { id: 2, author: '苏晚晴', school: '北京大学', identity: '在校大学生', avatarHue: '#12B886', time: '48 分钟前', topic: '专业选择', title: '经管专业真的那么"卷"吗？说说我身边的真实情况', body: '很多学弟学妹问我经管是不是要卷死。说实话，卷是卷，但路径比你想象的多。关键看你想成为什么样的人……', likes: 256, comments: 91, hot: true },
  { id: 3, author: '一位高三生', school: '山东', identity: '高中生', avatarHue: '#6B8AFF', time: '2 小时前', topic: '高考经验', title: '最后 30 天，理科从 620 冲到 650 有可能吗？', body: '现在总分 620 左右，物理是短板。想问问过来人最后阶段怎么提分最有效，特别是物理……', likes: 142, comments: 78 },
  { id: 4, author: '陈嘉树', school: '复旦大学', identity: '在校大学生', avatarHue: '#A855F7', time: '5 小时前', topic: '校园生活', title: '在复旦读书是什么体验？食堂、宿舍、选修课真实记录', body: '经常被问复旦的生活怎么样。今天从不同角度聊聊，包括大家最关心的宿舍条件和食堂……', likes: 411, comments: 132 },
  { id: 5, author: '沈星眠', school: '南京大学', identity: '在校大学生', avatarHue: '#F59E0B', time: '昨天', topic: '基础学科', title: '我学天文，我想说说"冷门专业"的另一面', body: '很多人觉得天文找不到工作。但对我来说，能每天和星空打交道本身就是一种幸运。当然现实问题也要谈……', likes: 189, comments: 55 },
  { id: 6, author: '周予安', school: '浙江大学', identity: '在校大学生', avatarHue: '#14B8A6', time: '昨天', topic: '保研', title: '保研从大一开始准备，到底要做什么？', body: '成绩、科研、竞赛、英语，哪个更重要？我把自己的时间线和踩过的坑整理出来了……', likes: 302, comments: 87 },
]

export const topics = ['全部', '志愿填报', '专业选择', '高考经验', '校园生活', '保研', '基础学科', '考研']

// 按地区的近两年投档线（浙江示例数据，演示"先选地区→看两年分数线"）
export const regions = ['浙江省', '江苏省', '山东省', '广东省', '河南省', '四川省', '湖北省', '河北省', '湖南省', '安徽省', '福建省', '陕西省', '重庆市', '上海市']

export type RegionScore = { school: string; y2025: number; rank2025: number; y2024: number; rank2024: number }
export const regionScores: Record<string, RegionScore[]> = {
  '浙江省': [
    { school: '浙江大学', y2025: 668, rank2025: 610, y2024: 664, rank2024: 660 },
    { school: '南京大学', y2025: 661, rank2025: 880, y2024: 658, rank2024: 940 },
    { school: '复旦大学', y2025: 672, rank2025: 420, y2024: 669, rank2024: 455 },
    { school: '上海交通大学', y2025: 670, rank2025: 520, y2024: 667, rank2024: 560 },
  ],
  '江苏省': [
    { school: '南京大学', y2025: 659, rank2025: 720, y2024: 655, rank2024: 790 },
    { school: '浙江大学', y2025: 656, rank2025: 810, y2024: 653, rank2024: 860 },
    { school: '清华大学', y2025: 689, rank2025: 110, y2024: 686, rank2024: 128 },
    { school: '复旦大学', y2025: 662, rank2025: 640, y2024: 659, rank2024: 690 },
  ],
  '山东省': [
    { school: '北京大学', y2025: 684, rank2025: 160, y2024: 681, rank2024: 175 },
    { school: '浙江大学', y2025: 654, rank2025: 980, y2024: 650, rank2024: 1050 },
    { school: '南京大学', y2025: 649, rank2025: 1120, y2024: 646, rank2024: 1190 },
    { school: '上海交通大学', y2025: 661, rank2025: 760, y2024: 658, rank2024: 820 },
  ],
  '广东省': [
    { school: '清华大学', y2025: 690, rank2025: 90, y2024: 687, rank2024: 105 },
    { school: '复旦大学', y2025: 673, rank2025: 400, y2024: 670, rank2024: 435 },
    { school: '中山大学', y2025: 645, rank2025: 1250, y2024: 642, rank2024: 1330 },
    { school: '华南理工大学', y2025: 632, rank2025: 1780, y2024: 629, rank2024: 1870 },
  ],
  '河南省': [
    { school: '清华大学', y2025: 688, rank2025: 105, y2024: 685, rank2024: 120 },
    { school: '北京大学', y2025: 686, rank2025: 130, y2024: 683, rank2024: 148 },
    { school: '浙江大学', y2025: 660, rank2025: 720, y2024: 656, rank2024: 790 },
    { school: '武汉大学', y2025: 638, rank2025: 1620, y2024: 635, rank2024: 1710 },
  ],
  '四川省': [
    { school: '清华大学', y2025: 689, rank2025: 95, y2024: 686, rank2024: 110 },
    { school: '电子科技大学', y2025: 655, rank2025: 880, y2024: 651, rank2024: 950 },
    { school: '四川大学', y2025: 630, rank2025: 1860, y2024: 627, rank2024: 1950 },
    { school: '重庆大学', y2025: 620, rank2025: 2180, y2024: 617, rank2024: 2270 },
  ],
  '湖北省': [
    { school: '武汉大学', y2025: 645, rank2025: 1240, y2024: 642, rank2024: 1320 },
    { school: '华中科技大学', y2025: 640, rank2025: 1410, y2024: 637, rank2024: 1500 },
    { school: '中国地质大学', y2025: 608, rank2025: 2720, y2024: 605, rank2024: 2810 },
    { school: '武汉理工大学', y2025: 605, rank2025: 2790, y2024: 602, rank2024: 2880 },
  ],
  '河北省': [
    { school: '北京大学', y2025: 683, rank2025: 165, y2024: 680, rank2024: 180 },
    { school: '浙江大学', y2025: 652, rank2025: 1020, y2024: 649, rank2024: 1090 },
    { school: '南开大学', y2025: 642, rank2025: 1380, y2024: 639, rank2024: 1470 },
    { school: '天津大学', y2025: 636, rank2025: 1580, y2024: 633, rank2024: 1670 },
  ],
  '湖南省': [
    { school: '清华大学', y2025: 687, rank2025: 110, y2024: 684, rank2024: 125 },
    { school: '中南大学', y2025: 632, rank2025: 1760, y2024: 629, rank2024: 1850 },
    { school: '湖南大学', y2025: 618, rank2025: 2240, y2024: 615, rank2024: 2330 },
    { school: '国防科技大学', y2025: 641, rank2025: 1420, y2024: 638, rank2024: 1510 },
  ],
  '安徽省': [
    { school: '中国科学技术大学', y2025: 650, rank2025: 1080, y2024: 647, rank2024: 1150 },
    { school: '浙江大学', y2025: 655, rank2025: 910, y2024: 651, rank2024: 980 },
    { school: '南京大学', y2025: 648, rank2025: 1150, y2024: 645, rank2024: 1220 },
    { school: '合肥工业大学', y2025: 608, rank2025: 2730, y2024: 605, rank2024: 2820 },
  ],
  '福建省': [
    { school: '厦门大学', y2025: 636, rank2025: 1570, y2024: 633, rank2024: 1660 },
    { school: '福州大学', y2025: 600, rank2025: 2690, y2024: 597, rank2024: 2780 },
    { school: '华侨大学', y2025: 580, rank2025: 3100, y2024: 577, rank2024: 3190 },
  ],
  '陕西省': [
    { school: '西安交通大学', y2025: 641, rank2025: 1400, y2024: 638, rank2024: 1490 },
    { school: '西北工业大学', y2025: 630, rank2025: 1840, y2024: 627, rank2024: 1930 },
    { school: '西安电子科技大学', y2025: 622, rank2025: 2120, y2024: 619, rank2024: 2210 },
    { school: '长安大学', y2025: 590, rank2025: 2950, y2024: 587, rank2024: 3040 },
  ],
  '重庆市': [
    { school: '重庆大学', y2025: 622, rank2025: 2110, y2024: 619, rank2024: 2200 },
    { school: '西南大学', y2025: 600, rank2025: 2670, y2024: 597, rank2024: 2760 },
    { school: '重庆邮电大学', y2025: 585, rank2025: 3020, y2024: 582, rank2024: 3110 },
  ],
  '上海市': [
    { school: '复旦大学', y2025: 675, rank2025: 380, y2024: 672, rank2024: 415 },
    { school: '上海交通大学', y2025: 673, rank2025: 410, y2024: 670, rank2024: 445 },
    { school: '同济大学', y2025: 645, rank2025: 1230, y2024: 642, rank2024: 1310 },
    { school: '华东师范大学', y2025: 632, rank2025: 1770, y2024: 629, rank2024: 1860 },
  ],
}
// 未列出的地区用统一基准数据，保证交互始终有内容
export const defaultRegionScores: RegionScore[] = [
  { school: '浙江大学', y2025: 662, rank2025: 700, y2024: 658, rank2024: 760 },
  { school: '南京大学', y2025: 655, rank2025: 950, y2024: 652, rank2024: 1010 },
  { school: '复旦大学', y2025: 668, rank2025: 480, y2024: 665, rank2024: 520 },
  { school: '武汉大学', y2025: 641, rank2025: 1420, y2024: 638, rank2024: 1500 },
]

// 鼓励语分级
export function encouragement(days: number) {
  if (days > 100) {
    return {
      tag: '> 100 天 · 努力上岸',
      quote: '稳住节奏，继续上岸。你熬过的每一个深夜，都会变成录取通知书上的那行字。',
      sub: '围绕「努力 · 坚持 · 上岸」',
    }
  }
  return {
    tag: '≤ 100 天 · 冲刺理想院校',
    quote: '最后一百天，冲向理想院校。把每一道题都当作离梦想更近的一步，你比想象中更强。',
    sub: '围绕「冲刺 · 理想院校 · 梦想」',
  }
}
