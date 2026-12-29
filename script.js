  // 六张作品数据
// 专辑絮语目前是演示文案，提交前请根据官方资料核实并自行改写
/* =========================================================
   专辑资料编辑索引
   封面标题 = title ｜ 封面图片 = cover ｜ 主题色 = color
   封面文字色 = coverText ｜ 封面辅助色 = coverAccent ｜ 对比遮罩 = coverOverlay
   封面裁切焦点 = coverPosition（center / 50% 0% / 50% 100%）
   发行日期 = date（格式：YYYY.MM.DD）｜ 类型 = type / typeText
   简介 = concept ｜ 专辑絮语 = story（数组，每项一页）
   关键词 = tags ｜ 代表曲目 = tracks ｜ 完整曲目 = trackList（评分页使用）
   详情扩展（可选）= albumInfo（label / trackCount / language）
   ========================================================= */
var works = [
  {
    id: "2029",
    slug: "2029",
    listenLinks: {
      netease: "https://music.163.com/#/album?id=73835951",
      apple: "https://geo.music.apple.com/us/album/2029/1439046951?l=en-US"
    },
    albumInfo: {
      label: "Nixie Music",
      trackCount: "10",
      language: "中文/英文"
    },
    chapter: "01",
    // 封面标题：显示在专辑封面上的名称
    title: "2029",
    date: "2018.10.16", 
    type: "album",
    typeText: "专辑",
    // 封面主色：用于封面渐变和卡片强调色
    color: "#ff7a59",
    // 以下字段按封面图片的明暗、颜色与人物位置单独调整
    cover: "assets/covers/2029.jpg",
    coverText: "#fff4e9",
    coverAccent: "#ffd0ac",
    coverOverlay: "rgba(37, 7, 4, 0.46)",
    concept: "十年后的世界长什么样子？\n十年后的流行文化又是一次回潮吗？\n19岁的Lexie想跟十年后的自己诉说的故事。\n现在即是未来,欢迎来到《2029》",
    // 专辑絮语：数组中的每一项是一页
    story: [
      "「2029」哪怕在2029听都是遥遥在前、价值亘恒的亮眼作品。\n\n而此，仅仅是19岁花季的Lexie，于青春期的处女作，就已展现颇具断层辨识度的——国际先锋与国内鲜有的——Rap锐利前沿又Electronic科幻律感的艺术家人格。",
      "「2029」将未来想象、个人身份与电子流行语汇放进同一个叙事空间。\n\n十首歌串起一整条情绪动线：拽着锋芒亮相，一头扎进人性欲壑与周遭嘈杂的迷茫里，也兼具重塑自己的底气。Trap、Urban R&B、氛围感电子来回切换，中英混唱，在男性扎堆的中文说唱圈，拿出独树一帜——独属于Z世代女王自我青春的「独立宣言」。",
      "「Like A Mercedes」\n\n这很AMG！歌词赤裸直白的yellow，有野心，有自信，有态度，邀Femke Weidema共同作词作曲，引擎轰鸣，直指锋芒，惊艳亮相，时有「叮铃」闪烁的听感，在速度感中一往无前，鼓点底面，呻吟低语，缔造此曲。正如她动态缅怀：「我们只有一路飞驰，没有选择，R.I.P🕯️ X」（此曲发行与XXX TENTACION离逝，时线仅隔一日）",
      "「Mulan」\n\n桀骜之后，刀锋狂舞。中英混押我都懒得说了，当之无愧，是国风嘻哈的里程碑。副歌一起，三军应和。木兰这一东方古典人物错置于科幻未来的年份中，焕发「辛」光泽，本身就极具赛博朋克质感，概念颠覆传统，做到了真正的「女子亦有深明大义」！",
      "「Sleep Away」\n\nR&B色彩全专最纯！！！是二战转折点！是情绪大转弯！是朦胧春梦有感觉吗！😚大燥大热之后的小憩一会，你辛灵气尽显，Rap pop不拘一格，融R&B律动一样展示神力！艺术成啥了！如听仙乐耳暂明，收藏了那个用（bushi）",
      "「Watch Me」\n\n如弦紧绷，如吻暧昧，魅嘶了！😍总体暗色调Trap三连音、碎滚音，慢悠悠的速度里带着细碎急促的律动。全专被低估得最严重的一首。人声与人声变音一齐呼告，一呼一应，忽远忽近。欢快外壳，完全包裹住了歌词中的焦虑，听感反而是另一种体验，暗黑裹着明亮。",
      "「Strange Things」\n\nOooh～between right and wrong——在摇摆中，反复追问，踩着碎拍，游历一次华丽的冒险，接续Watch Me留下的迷局，思辨人性恶花，勇闯灰色地带。制作依旧是邀请到Femke Weidema，依旧是Trap pop，依旧*作……😇（该评因涉神已被处理）",
      "「Bygone」\n\n是什么？热热的，酸酸的，并行流淌向下🥲「闭上眼睛我从来 只想往外直冲 有一天黄皮肤也能踏进白宫」陷阱说唱的脉络之间，低频与鼓点撑起Lexie人声。叙事更刀人了。平静回望来路，遣返一个陈旧的自己，所有的追悔都美不胜收，所有的the begones都随性放手begone，真实承受这个down for real。",
      "「Lil Life」\n\n沉溺与抑郁，悲观与野心，一一并排。你辛，超脱年龄对词曲打磨的禀赋，非同小可。不评不知道，一评🦐🐭🔥，来一一细究深扒词曲，小细节不止听起来那点惊艳，像节奏的变型、词作的呼应、曲势的恢宏。前段燥起来、耍起来，中段chill旋律攀升，强劲引爆之后，尾音回声，涟漪渐息。",
      "「Woods」\n\n鬼？诡！忒踏马诡谲，危机四伏，步步紧逼，无论鼓点，还是合成器铺垫，都饶有一阵幽闭恐惧症的亢奋，在这样一座黑暗森林中，你辛宛若塞壬一样的咬字，就这么魅惑众生。",
      "「Good Girls」\n\n好女孩上天堂，坏女孩走四方。乖乖女，我滴乖乖女，我看谁以后再敢刻板一个试试呢！雀跃又危急，刀尖上舞步，音感强弱对比有层次，尤其是爆点的「Good girls gone bad」不知豆系不系在致敬Rihanna口牙～",
      "「Dripping Sauce」\n\n收束又承上，高密度/快flow/808鼓点，是火力全开，是气场拉满，是风格溢出——Dripping Sauce概念本身。干脆利落，高能Rap，跌宕之中，穿插水滴💧亮色就很别具一格。",
      "此女权威，「辛」芒毕露！\n\n（以下陈列，该首专获奖以及提名情况）：\n1. 第3届CMA唱工委音乐奖：年度新人\n2. 第八届阿比鹿音乐奖：年度说唱唱片混录（专辑录音混音技术奖项）",
      "3. 第30届金曲奖提名：最佳新人奖、最佳演唱录音专辑奖两项重磅提名\n\n当然，综上仅仅是19岁的Lexie Liu小荷才露**角（宁貌似说了那个字）\n\n你辛永远值得你to be continued……\n\n—— 立刻唔"
    ],
    // 关键词：显示在卡片标签与专辑絮语弹窗中
    tags: ["未来感", "说唱", "自我认同"],
    tracks: ["《Sleep Away》"," 《Mulan》"],
    trackList: ["Like A Mercedes", "Mulan", "Sleep Away", "Watch Me", "Strange Things", "Bygone", "Lil Life", "Woods", "Good Girls", "Dripping Sauce"]
  },
  {
    id: "2030",
    slug: "2030",
    listenLinks: {
      netease: "https://music.163.com/#/album?id=75348582",
      apple: "https://geo.music.apple.com/us/album/2030-ep/1450797453?l=en-US"
    },
    albumInfo: {
      label: "88rising / 12Tone Music",
      trackCount: "4",
      language: "中文/英文"
    },
    chapter: "02",
    // 封面标题：显示在专辑封面上的名称
    title: "2030",
    date: "2019.02.01",
    type: "ep",
    typeText: "EP",
    // 封面主色：用于封面渐变和卡片强调色
    color: "#8fa7ff",
    // 以下字段按封面图片的明暗、颜色与人物位置单独调整
    cover: "assets/covers/2030.jpg",
    coverText: "#f3f4ff",
    coverAccent: "#cbd4ff",
    coverOverlay: "rgba(8, 14, 38, 0.48)",
    concept: "《2030》跨出的不仅仅是一个数字，而是从年轻创作人到让世界瞩目的“新一代中国音乐人面孔”的沉着蜕变。",
    // 专辑絮语：数组中的每一项是一页
    story: [
      "2030 = 2019 - 1998\n\n是驴象之争，是森林冰火人，是橙蓝姊妹篇，是你辛菀菀类卿的画蛇添足还是另辟蹊径的对仗互文，懂的人自然懂🤫——",
      "接接接……接续橙色星球的紫啧篇「2029」首专发行一阵乐评盛赞的热潮后，仅108日，Lexie Liu，这位98年长沙妹子顺势托出首张个人EP「2030」（besides，恕我小cue一下封面——像饱餐一整盘橙月之后，递了一颗异彩纷呈的浓缩蓝莓🫐，那一定是「查理与巧克力工厂」中的，才有这般冒险、多元，却精辟的口味。）",
      "「Nada」\n\n西语，译作「什么都没有。」\n\n以一句「My pocket hefty actin like its nada」轻描淡写的炫目开场，丰裕说得不值一提🙄，直给语气也随即出鞘——「我总要给你一些别的/爱不爱都拿着」，尤其是「拿着」的腔调，我一度怀疑大舌头的故意与否，竟读为「na zha」，这很辛（含混说唱魅力时刻）！\n\n此外，「我暮然回首/站在了世界最尽头却想要后退」之中「暮然」一处错别字的遣造，🙊初听不知曲中意，再听发觉措辞「暮」饶有一种黄昏、末路感，异常贴合——无论是MV的，还是词曲的——赛博朋克质感欸！\n\n阴沉、冰冷、疏离、失重感，听得我全家老小都爱上了nada。而流俗窠臼的一系列追逐、光环、抵达的叙事，转瞬，即扭转成一种「辛」式未来nada的思辨。",
      "「Love and Run」\n\n致敬最最最最最……（此处省略N+1个「最」）不爱写Trap，最不擅长Urban律动，最没有出圈代表作的消肿笔长沙妹子刘昱妤，（vo：哼哼，才没有呢>ᴗoಣ加罗//.）\n\n整张EP阴沉色调烘托下，出水芙蓉一般的存在，也是你辛突破性地于舞曲电子EDM上当时鲜有的一次尝试，底色Deep House，合成器推开声场，稳定四四拍律动接管空气，而辛女王保持抽离的声线，干净利落，给全球听众的耳朵👂平滑顺入了一波克制的流动感，纵享丝滑（德芙🍫打💰）",
      "「Hat Trick」\n\n请搭配「了不起的盖茨比」食用，连中三元，帽子戏法——Leixe灵感就这么诞生了。\n\n请相信PB R&B也有幽微、复古、浪漫的呈现，旧时代浮华易碎的悲剧感。配乐器做减法，节拍轻柔隐匿，人声主宰在中心却又不像是在中心，Lexie吟唱的气息绵绵悠长，迷离松弛，中英缠绕，边界模糊，欲擒故纵。\n\n「I just want to be want to be loved」一遍遍复沓哀求🥺，「guess we're bound to be bound to be lost」紧随其后，痴缠宿命，好会😳！",
      "「Outta Time (feat. Killy)」\n\n不像前姊妹篇的Dripping Sauce大火收汁儿，收尾曲也是合作曲「Outta Time」融了旋律化演唱，重归 Trap 说唱，Auto‑Tune 修饰也较为贴合当时的潮流语言。\n\n前段Lexie空灵铺展，「沼泽地」、「繁星」、「浪与沙」、「霜与花」等一系列意象，如诗如画，「我不会再独自 泪如雨下/就跟着我去吧」如果是如此选择的话🥹神女系列为我辛再出一打系列好不好（bushi）\n\n中段无缝衔接Killy拽拽的，好像犯法了，给伴奏干炸了两人一齐呼告，哎呀词穷的我雷霆语言系统形容不上了，不管了X on me，我用最直接最直白最不绕弯子最一针见血地告诉你，这首很神圣，要不要我帮你把这句扩成一小段乐评？\n\n脱离地心，奔赴未知。",
      "一如科幻片既视感的先锋气质，你都能找到，就在这「辛」里——既有「2029」的发问、炽热、自我的向内，也有「2030」的试炼、冷冽、求索的向外。\n\n自始至终，1998年12月21日至2019年2月1日，7347个昼夜交织，是Lexie莅临这个庸俗的星球，是2029又或2030的错乱等式，是我们在音乐浩瀚无垠之中的未来里，一次次陈旧又一步步新颖。\n\n—— 立刻唔"
    ],
    // 关键词：显示在卡片标签与专辑絮语弹窗中
    tags: ["未来感", "说唱", "电子"],
    tracks: ["《Love and Run》"],
    trackList: ["Nada", "Love and Run", "Hat Trick", "Outta Time (feat. Killy)"]
  },
  {
    id: "无限意识",
    slug: "infinite-consciousness",
    listenLinks: {
      netease: "https://music.163.com/#/album?id=84302519",
      apple: "https://music.apple.com/cn/search?term=%E5%88%98%E6%9F%8F%E8%BE%9B%20%E6%97%A0%E9%99%90%E6%84%8F%E8%AF%86"
    },
    albumInfo: {
      label: "Nixie Music",
      trackCount: "9",
      language: "中文/英文"
    },
    chapter: "03",
    // 封面标题：显示在专辑封面上的名称
    title: "无限意识",
    date: "2019.12.27", 
    type: "album",
    typeText: "专辑",
    // 封面主色：用于封面渐变和卡片强调色
    color: "#d6d9dc",
    // 以下字段按封面图片的明暗、颜色与人物位置单独调整
    cover: "assets/covers/infinite-consciousness.jpg",
    coverPosition: "50% 0%",
    coverText: "#f6f7f7",
    coverAccent: "#e0e4e6",
    coverOverlay: "rgba(24, 22, 22, 0.44)",
    concept: "九首歌不多，但却花了一年半的时间精心制作。\n在这个具有无限可能性的世界里，自我的潜能也是无限的，你也可以自由地成为你想成为的任何，跨越国界，语言，物种，时间，空间，你的存在根本不需要被定义。\n拒绝了美国厂牌的邀约，不想被商业化摆布，随着这张专辑的发行，刘柏辛宣告着自己独立小工作室的成立。\n这个年仅20岁的女孩，再一次让世界看到了中国新一代独立创作人的无限能量。",
    // 专辑絮语：数组中的每一项是一页
    story: [
      "当我们在讨论《无限意识》对于刘柏辛的意义时，这张作品的杰出性不言而喻。",
      "在那之前，2019年的刘柏辛诞生了《2030》这一大胆的尝试，但不出意料的因为《中国有嘻哈》进入四强她陷入了无限的争议中，”为什么是英文，为什么不是中文“的一系列类似的问题席卷而来，尽管金曲奖给予最佳新人的提名褒奖其2018的努力表现，但刘柏辛是不甘心的，因此《无限意识》应运而生，事后看，她也成为了刘柏辛生涯迄今最好的作品之一",
      "「Manta」\n\n《Manta》一开始就用合成器点燃了所有人的情绪，朗朗上口的旋律，带着autotune无惧任何染色的嗓音，唱着”Not a swimming pool is an ocean\"的歌词宣言。养老曲之所以被称为养老曲就是因为它具有经久不衰的时代价值，显然刘柏辛做到了自己的“简单又浪漫”，MV的成功也是不可或缺的一点，估计很多人也都是因为MV喜欢上这个酷女孩的吧。（因为我就是）",
      "「玫瑰星云」\n\n《玫瑰星云》，“Rose in your trunk you bought 96\",每一次都觉得特别大气啊，每一次刘柏辛写到这种双重唱的和声，那个在左右声道一句一句的都美的不像话（未来《三生万物》会一次次证明我的这句话），但是，但是这个瑜伽球MV谁看一次都要炸绷一次好不好，经费有限但是造梗能力杠杠的。",
      "「潘洛斯阶梯 / 黑洞 / 地球蓝」\n\n《潘洛斯阶梯》的合成器把情绪一下子就提上去了，\n《黑洞》则是又一次坠落了下去，\n《地球蓝》每次听到歌词的时候都会特别特别感动，因为每次高三特别艰难的时候，听到刘柏辛挂着autotune唱着”感到自己孤立无援“的时候我心里总有一种认同感，这是我这张里面最有认同感的歌。",
      "「Whenever」\n\n《Whenever》，说完就起鸡皮疙瘩了，其实就是很简单的背景有一段沙沙声伴着左右耳两把吉他进来了，但是歌为什么能共鸣最重要的点就是在这里，是”leave you here right now”的和声，是预副歌的“woooooo---”，感觉自己淋完雨就可以躺在重要的人怀里，这种感觉让我特别安心。",
      "「健忘」\n\n《健忘》，打电话环节最出名的一首了，电话铃声一样的开头，与最后不断加入音效不断低语好像断了信号的求援一样，好像还有很久，好像就在此刻。",
      "「Mind Reader」\n\n《Mind Reader》，跟《Manta》一样，刘柏辛唱起来就感觉酷酷的，印象最深的一段就是在进入副歌前从右耳滑到左耳的那个回响音效。",
      "「捉迷藏」\n\n《捉迷藏》，全专我觉得最有代表性的一首，《Manta》开了个特别好的头，那《捉迷藏》就是最完美的收尾。MV是攒了很久用特效堆造了一个外太空空间的孤独女孩，母星被毁，只剩下自己作为希望，但自己都没有希望。《无限意识》发行不到一个月，疫情就开始大爆发了，孤独感和空虚无数次涌到一个个在家耐心等待救援的人。刘柏辛也是那个被认为没有希望的人，“在捉什么 在躲什么”，躲不过一个个在《中国有嘻哈》后对她没有实力的质疑和否定，躲不开一个个对她“资源咖”的诋毁，好像捉不到那个可以躲开舆论的救生圈。反正没人会耐心听到最后一首歌，那就把所有的坚强和不服输留给开头惊艳所有人吧，在结尾留下的这些话，爱你的我们会听到的。九首歌很短，但一年半的时间很长，乌云之后，方见天晴。",
      "（以下陈列，该专获奖以及提名情况）：\n\n第四届唱工委音乐盛典（CMA2020，评选2019年度作品）：刘柏辛凭《无限意识》及单曲《Manta》共获8项提名，包括“年度歌曲”“最佳流行专辑”“最佳流行单曲”等（提名，未获奖）。\n\n—— groupies"
    ],
    // 关键词：显示在卡片标签与专辑絮语弹窗中
    tags: ["说唱", "R&B", "电子"],
    tracks: ["《Manta》","《Whenever》"],
    trackList: ["Manta", "玫瑰星云 Holy", "潘洛斯阶梯 Penrose", "黑洞 Metropolis", "地球蓝 Aqua Blue", "Whenever", "健忘 Amnesia", "Mind Reader", "捉迷藏"]
  },
  {
    id: "上线了",
    slug: "gone-gold",
    listenLinks: {
      netease: "https://music.163.com/#/album?id=123236188",
      apple: "https://geo.music.apple.com/us/album/gone-gold/1550561922?l=en-US"
    },
    albumInfo: {
      label: "Nixie Music /Street Voice 街聲",
      trackCount: "7",
      language: "中文/英文"
    },
    chapter: "04",
    // 封面标题：显示在专辑封面上的名称
    title: "上线了",
    date: "2021.01.28", 
    type: "ep",
    typeText: "EP",
    // 封面主色：用于封面渐变和卡片强调色
    color: "#d0aa72",
    // 以下字段按封面图片的明暗、颜色与人物位置单独调整
    cover: "assets/covers/online.jpg",
    coverPosition: "50% 0%",
    coverText: "#fff7e8",
    coverAccent: "#efd2a3",
    coverOverlay: "rgba(14, 10, 7, 0.42)",
    concept: "「上线了 GONE GOLD」\n“这个世界不是只有自我麻痹，还充满着对真实感的渴望, 和重塑未来的勇气。”\n-刘柏辛",
    // 专辑絮语：数组中的每一项是一页
    story: [
      "升级进化，游戏里出现过无数次的象征着你操纵的主角人物得到更厉害的技能和更高的数值，却出现在了一张EP里。在这张以《Gone Gold》为题的EP中，（Gone Gold原为游戏已经完成开发，进厂准备大量生产游戏光盘的行话中），刘柏辛作为主角闪亮登场。在《无限意识》发行的一年里，很多人被其歌曲的完成度惊艳，被她在《歌手》上踢馆的勇气折服，但同时也面临一个问题：如何突破等级限制？刘柏辛的答案不是继续升级自己的武器（Trap Urban R&B），而是跑图拿更多的专属装备(合成器流行、巴洛克流行、神游舞曲、EDM、新浪潮摇滚、Nu Disco、古典、格里高利圣咏)，这就是《上线了》，一款由刘柏辛完全开始大幅掌控制作创意的“游戏”。",
      "「有吗炒面」\n\n游戏上线，《有吗炒面》融合了很多新元素，带有摇滚底色的开场，游戏的开头自然是要吸引新观众的，刘柏辛拾起前几张作品少用的高音域唱起副歌，伴随着合成器的震荡逐渐加速闯关升级，新要素的一个个加入，象征着刘柏辛的上线，游戏味过浓的同时，应听众说以中文取名歌曲的《有吗炒面》，用这句无厘头的以“You macho man”的谐音翻译过来的标题像极了游戏翻译里的本地化，刘柏辛时时刻刻把流行本土化的愿望也正在这里实现。（后面的几首歌同样也是这个例子）重塑未来，是这个玩家的第一选择。",
      "「Shadow」\n\n《Shadow》则完完全全是致敬偶像的一个过程，那个在演唱会现场穿上亮片西装学着MJ踢腿的刘柏辛，唱的主题也像致敬《Smooth Criminal》一样，月光下的犯罪高手却有因直升机逮捕而被照射的影子留下，关掉虚拟机操纵，在游戏世界里只为自己而活，逃离出游戏开场设定的牢笼，最后一段的吉他loop完完全全就是在爆炸那一瞬间跳出大楼的慢镜头后会出现的超燃BGM。",
      "「香芋的错觉 / 猪猪锤 / 了」\n\n《香芋的错觉》的鼓机真的敲进了我心里，\n《猪猪锤》则跟前作一样拥有着多变的flow，关于上个存档的记忆就在这里接入，《无限意识》里的玩家闯入了《上线了》的大世界里。\n而《了》就跟她的谐音翻译《love》一样，是最简单的爱意，献给听到这里的所有人。",
      "「GO PSYCHOTIC！（Outro）」\n\nGO PSYCHOTIC！（Outro）则是游戏结束后长达四分钟的制作组报幕名单，在激昂的BGM陪衬下一帧帧游戏动画闪过，伴随着制作人员的一个个出现，制作人出现了刘柏辛的三个大字，EP正式告一段落。你明显感觉到刘柏辛对于细节的控制力，几乎每一个对准的节拍和出现的恰到好处的乐器，都是她首次作为制作人的自我高要求。专辑完美收尾，游戏收尾。但故事不会，听完一周目二周目乃至几十周目后，我都能在这个专辑中找到每一周目的乐趣，每一次从头到尾的震撼。\n\n—— groupies"
    ],
    // 关键词：显示在卡片标签与专辑絮语弹窗中
    tags: ["突破", "合成器", "流行"],
    tracks: ["《有吗炒面》 ","《Shadow》"],
    trackList: ["有吗炒面", "SHADOW", "香芋的错觉", "猪猪锤", "了", "巴别塔的猫", "GO PSYCHOTIC! (OUTRO)"]
  },
  {
    id: "幸福星",
    slug: "happy-star",
    listenLinks: {
      netease: "https://music.163.com/#/album?id=155291946",
      apple: "https://geo.music.apple.com/us/album/the-happy-star/1654831374?l=en-US"
    },
    albumInfo: {
      label: "Nixie Music",
      trackCount: "12",
      language: "中文/英文/西班牙语//约鲁巴语/光之语/梵语"
    },
    chapter: "05",
    // 封面标题：显示在专辑封面上的名称
    title: "幸福星",
    date: "2022.12.06", 
    type: "album",
    typeText: "专辑",
    // 封面主色：用于封面渐变和卡片强调色
    color: "#d6d6d6",
    // 以下字段按封面图片的明暗、颜色与人物位置单独调整
    cover: "assets/covers/happy-star.jpg",
    coverPosition: "50% 0%",
    listenCoverPosition: "50% 0%",
    coverText: "#ffffff",
    coverAccent: "#d8d8d8",
    coverOverlay: "rgba(5, 7, 10, 0.70)",
    concept: "“只有确定自己真正是谁的时候，我们才不会惧怕外界的不确定。”\n“接下来要去哪里？我还没有头绪。我只知道世界是无限的，而我是自由的。我将永远自由。”\n-刘柏辛",
    // 专辑絮语：数组中的每一项是一页
    story: [
      "“只有确定自己真正是谁时，我们才不会惧怕外界的不确定。”\n—刘柏辛\n\n这就是《幸福星》，时隔三年的LL3（刘柏辛的第三张正式专辑），在此期间，疫情席卷，刘柏辛也从说唱赛道变换到了更另类的电子流行跑道，《上线了》的尝试满足了她把控专辑制作的初步欲望，但同时更大的欲望应运而生，那就是做一张真正属于自己，属于Z世代的一张全长专辑。四年后的现在看，《幸福星》已经做到了这一点。但那个时候，谁都不知道能不能成功，包括刘柏辛自己。",
      "细化到标题：星是地球所以写了《Gaia》，星是每一个编曲里埋的闪光点，从一开始《命运》里的背景里美的不像话的和声，《Dance dance》伴随着情绪上升的合成器和节奏点，《3.14159》不厌其烦的每一个点卡的刚刚好的👽声效，《干嘛》里第二段副歌的“吸气～呼气”，《爱无限》里同样的👽音效和最后一段的怒吼，《DIABLO》里恶魔的低语对应《三生万物》女神的净化，《Bad dream》痛到窒息的鼓机，《RRR》灵动的吉他段和卡在每一次GTR里“R”里的合成器，《夕阳恋歌》里埋着的每一个有节奏的节拍，到最后却又随着即将分别而加快，《香缇颂》里最后的，跟《命运》交相呼应的美的不像话的唱诗班段，“now we‘re here for the light\".",
      "幸福是很多事情，在微观世界观里是等待命运时的忐忑但最终得到结果的释然；恐惧社交因而躲在家独自穿水晶舞鞋的释放；被公式化生活困扰的一个大叫当super villain的《3.14159》，另一个打坐冥想放空的《干嘛》；在宏大世界观里是渴望魔法跟地球碰撞的魔法师；恶魔得到力量与女神净化一切；独自敲钟的安宁；公路飙车时的自在；躺在喜欢的人身边的心跳加速；到最后化作最快的旋风，在所有阳光，灯光下最闪闪发光的inner light.",
      "《幸福星》的魔力就像她美丽的名字一样无限，Drum&Bass，Electroclash，电子朋克，深浩室舞曲，Techno，工业摇滚，新世纪音乐，世界音乐，Trapsoul，非洲节奏，合成器流行，神游舞曲和另类音乐轮番上阵。《幸福星》相比于《上线了》更加进化，这次，她协调了世界各地的优秀音乐家为己所用，但与此同时，专辑并未丢掉属于刘柏辛特色的灵魂，每一个刚刚好的glitch，出现的令人惊喜的Bass，合成器，吉他，以及在声音运用上的一大突破，你终于可以听到刘柏辛用尽各种人声素材做声音效果，不再像《无限意识》一样闷闷的还未尽情释放，《幸福星》是充满爽感的。",
      "在此基础上，专辑埋藏了多条叙事线：\n\n主打歌的明线是《命运》《爱无限》的塔罗牌主题，配合MV讲述了一个运动明星在高中时代与同伴遭受车祸的遭遇，谈论了命运、幸运和幸福；在《爱无限》里不再追求而是追寻魔法师的力量祈祷，张开翅膀望向天空，好像真的有奇迹降临。\n\n生活上的暗线是《Dance dance》的水晶鞋社恐小女孩；《3.14159》里那个厌倦一切无聊生活想要逃脱公式的“super villain”；《干嘛》里结合自己生活中学到的冥想而运用在歌曲中，在吸气与呼气的规律节奏里脑子却疯狂乱撞。",
      "塔罗牌的新线则是《DIABLO》，暗黑破坏神在你耳边的低语和诅咒，是一只贪婪的想要夺走了你的一切的小恶魔；《三生万物》是美丽的女神，用尽一切洗净你身上的污浊，唱着“小我 本我 超我 无我”；《Gaia》则是真正的进行了一次受洗仪式一样，最后敲钟的那一刻，平静且安宁。",
      "然后是心动线，《Bad dream》拾起了一点以前的trap，写下来的时候你能明显感受到刘柏辛的情绪低落；《RRR》则是公路狂飙的潇洒，合成器的上升就是速度加快；《夕阳恋歌》是最甜的告别，最后一段不再克制而加快的心跳鼓点，真正的做到了“躺在你身边 怎么睡得着”的具象化情绪。\n\n《香缇颂》不用过多修饰了，因为“Now we're here for the light”一出现的那一刻，我已经感动的说不出话来，放在最后的浪漫。",
      "《幸福星》的故事好像就这么结束，但是在我的脑海里，那个体育明星，那个水晶鞋女孩，那个唱着“At least we make it fun\"的超级恶棍，打坐冥想的上班族，拥有魔法力量的天使，低声隐语的恶魔，吟诵经典的女神，敲响净化钟声的仪式者，做着噩梦的失恋者，开敞篷车迎接上风的酷女孩，躺在心爱的人身边的心跳少女，到最后，手里捧着光的神明，始终挥之不去。",
      "《幸福星》是有缺陷的，概念过于宏大而并未完全贯穿实现，因为很多原因而做出了妥协，但编曲的天马行空和理念上的异想天开一直是这张专辑可以被反复拿来称赞的原因。正因为我们失去了太多真诚的表达，在如今这个主流乐坛真诚声音式微的年代，保持一颗真诚的，毫无任何修饰过的清澈心灵是如此的不易。我们见过了太多把自己摆在高位的神婆歌手，但不曾想过，在这条道路上前进的《幸福星》里的刘柏辛，是最纯粹的不需要装神弄鬼却让人心服口服的那个人。",
      "《幸福星》的故事在音乐走向尽头，但在生活中不会，我希望一年后五年后十年后看到这段文字，我还能保持我现在的心态，而刘柏辛，依然是那个真诚表达的刘柏辛。\n\n“接下来要去哪里？我还没有头绪。我只知道世界是无限的，而我是自由的。我将永远自由。”\n—刘柏辛\n\n—— groupies",
      "（以下陈列，该专获奖以及提名情况）：\n1. 第1届浪潮音乐大赏：最佳电子专辑《幸福星》（获奖）\n2. 第1届浪潮音乐大赏：最佳电子歌曲《3.14159》（获奖，《幸福星》收录曲）\n3. 第1届浪潮音乐大赏提名：最佳女歌手奖（《幸福星》）\n4. 第1届浪潮音乐大赏提名：最佳专辑制作奖（刘柏辛、火星电台、Sebastien Najand《幸福星》）\n5. 第1届浪潮音乐大赏提名：最佳录音工程专辑奖（《幸福星》）\n6. 第1届浪潮音乐大赏提名：最佳音乐录影带奖（《爱无限》，《幸福星》收录曲）\n7. 第34届金曲奖提名：最佳华语女歌手奖（刘柏辛《幸福星》）"
    ],
    // 关键词：显示在卡片标签与专辑絮语弹窗中
    tags: ["流行", "自我探讨", "多邻国"],
    tracks: [" 《爱无限》"," 《三生万物》"],
    trackList: ["命运", "dance dance", "3.14159", "干嘛", "爱无限", "DIABLO", "三生万物", "Gaia", "Bad Dream", "RRR", "夕阳恋歌", "香缇颂"]
  },
  {
    id: "Teenage Ramble",
    slug: "teenage-ramble",
    listenLinks: {
      netease: "https://music.163.com/#/album?id=288255593",
      apple: "https://geo.music.apple.com/us/album/teenage-ramble-ep/1836371538?l=en-US"
    },
    albumInfo: {
      label: "Nixie Music",
      trackCount: "8",
      language: "英文"
    },
    chapter: "06",
    // 封面标题：显示在专辑封面上的名称
    title: "Teenage Ramble",
    date: "2025.10.16", // ← 把 MM.DD 改成具体月日
    type: "ep",
    typeText: "EP",
    // 封面主色：用于封面渐变和卡片强调色
    color: "#d6a17d",
    // 以下字段按封面图片的明暗、颜色与人物位置单独调整
    cover: "assets/covers/teenage-ramble.jpg",
    coverPosition: "50% 0%",
    coverText: "#fff4ea",
    coverAccent: "#f3c7a4",
    coverOverlay: "rgba(30, 16, 10, 0.42)",
    concept: "“每次有人跟我说，某句歌词或一首歌让他们想起了自己的生活，我都会觉得，一切创作的意义都在那一刻得到了回应。我想这张EP会陪伴那个觉得自己“成长得太匆忙”的你，也由衷期待她走进你的生命瞬间，成为你的“电影”里的一部分。\n这是一场正在进行中的成年礼，我想拥抱那个有时迷路的，却始终在探索的你。”\n-刘柏辛",
    // 专辑絮语：数组中的每一项是一页
    story: [
      "其实我一开始真的不喜欢《Teenage Ramble》（后文简称TR），可以说到现在也是....但这丝毫不影响我认为其中的部分歌曲和刘柏辛想要展现的概念是出色的令我共情的，TR就是这么一张让我矛盾的我很喜欢听但只会选择从《FFFFF》开始再到《X》停止的EP。",
      "不同于上一张EP《上线了》令人眼前一亮的大胆创新，更不同于上一张全长专辑《幸福星》的感官身心震撼，TR是简单的甚至有点不像刘柏辛的，以往我们一直在说的那些对的精准的glitch，习惯性出现的autotune在这张EP里少了很多，集中于流行、另类摇滚与舞曲的设计也使专辑本质上十分统一主题，符合了一贯性的刘柏辛专辑概念的设计。只不过这一次，在找回少女时代的过程中，刘柏辛不再以宏大叙事或者精艳冷酷的赛博朋克主题叙事，只是用一首首歌写下青春期少女的恋爱，处事，学习烦恼。",
      "因此我们看到了很多活跃在00s，10s那个年代的欧美女Diva的影子，因为那个时候的刘柏辛正穿着校服，兜里塞了ipod听着这些欧美金曲。16岁韩国参加选秀节目，美国留学，回国做说唱，青春期最好的那些日子刘柏辛却一次次因为忙碌而错过，长大却没有体验长大的过程，TR正是为了弥补这些遗憾而诞生。",
      "《ADRENALINE》的飞天小女警既视感，《TEENAGE RAMBLE》的带有点teen pop的vocal又有低音域的久违回归，FFFFF就是那个千禧年代我们常会当作非主流网站配乐的合成器感觉，《DEEPER&DEEPER》既克制冷酷又火光四射，X是最Diva的一首，POP GIRL是完美的立意，LIKE U是美味的甜点，CIGARETTE（DEMO）就像是在经历了所有事情后你跟你的伴侣一起长大但他/她却沾染烟瘾假装心智成熟的样子，所以你匆忙离开。",
      "TR不是我最喜欢的EP，但她就是刘柏辛在自己青春时代最想要拥有的礼物，如果这些歌曲刚好经历了你的青春期，你可以幸运的陪伴着刘柏辛走过她认为的长大成人的过程。TR不是最好的作品，但她无疑真诚，像刘柏辛的每一张作品一样，虽然没有惊喜，但依然拥有各种亮点。就像刘柏辛本人所说的，接受一些细节上的不完美不再强迫自己一个一个手动修改对准，TR就是这样的作品，在成长过程中，谁都有彷徨，但如何继续的勇气，不是谁都有。"
    ],
    // 关键词：显示在卡片标签与专辑絮语弹窗中
    tags: ["青春", "回归自我", "漫游"],
    tracks: ["《X》","《Pop Girl》"],
    trackList: ["ADRENALINE", "TEENAGE RAMBLE", "FFFFF", "DEEPER & DEEPER", "X", "POP GIRL", "LIKE U", "CIGARETTE (DEMO)"]
  }
];

var STORAGE_KEY = "six-signals-favorites",
    REVIEW_STORAGE_KEY = "six-signals-reviews",
    REVIEW_AUTHOR_STORAGE_KEY = "six-signals-review-author",
    REVIEW_CLIENT_STORAGE_KEY = "six-signals-review-client-id",
    CLOUD_REVIEW_URL = "https://jsonstorage.com/Fs_q4iXEC3vCDu",
    CLOUD_REVIEW_KEY = "g2siJN9nxwXNTWceZtxHQ-6GxUzPahwr",
    CLOUD_SYNC_INTERVAL = 20000,
    ENCOUNTER_STORY_MAX = 2000,
    RATING_CROWN_SVG = '<svg viewBox="0 0 64 40" aria-hidden="true"><path d="M5 33 2.5 11l15.5 8.5L32 4l14 15.5L61.5 11 59 33H5Zm3.5-6h47l-1.4-13.2-13.6 7.4L32 9.5 23.5 21.2 9.9 13.8 8.5 27Z"/><path d="M8 35h48v4H8z"/></svg>',
    workGrid = document.getElementById("workGrid"),
    searchInput = document.getElementById("searchInput"),
    filters = document.getElementById("filters"),
    filterForm = document.getElementById("filterForm"),
    resultCount = document.getElementById("resultCount"),
    ratingStatus = document.getElementById("ratingStatus"),
    favCount = document.getElementById("favCount"),
    randomPick = document.getElementById("randomPick"),
    randomDialog = document.getElementById("randomDialog"),
    closeRandomDialog = document.getElementById("closeRandomDialog"),
    randomDialogTitle = document.getElementById("randomDialogTitle"),
    randomDialogStatus = document.getElementById("randomDialogStatus"),
    randomProgress = document.getElementById("randomProgress"),
    randomStage = document.getElementById("randomStage"),
    randomResult = document.getElementById("randomResult"),
    randomHistory = document.getElementById("randomHistory"),
    randomResultActions = document.getElementById("randomResultActions"),
    randomAgain = document.getElementById("randomAgain"),
    randomOpenDetail = document.getElementById("randomOpenDetail"),
    clearFavorites = document.getElementById("clearFavorites"),
    storyDialog = document.getElementById("storyDialog"),
    closeDialog = document.getElementById("closeDialog"),
    dialogChapter = document.getElementById("dialogChapter"),
    dialogTitle = document.getElementById("dialogTitle"),
    dialogMeta = document.getElementById("dialogMeta"),
    dialogConcept = document.getElementById("dialogConcept"),
    dialogStory = document.getElementById("dialogStory"),
    dialogTags = document.getElementById("dialogTags"),
    dialogTracks = document.getElementById("dialogTracks"),
    dialogAlbumInfo = document.getElementById("dialogAlbumInfo"),
    dialogPoster = document.getElementById("dialogPoster"),
    prevWork = document.getElementById("prevWork"),
    nextWork = document.getElementById("nextWork"),
    workPosition = document.getElementById("workPosition"),
    dialogListen = document.getElementById("dialogListen"),
    prevStory = document.getElementById("prevStory"),
    nextStory = document.getElementById("nextStory"),
    storyPage = document.getElementById("storyPage"),
    toast = document.getElementById("toast"),
    toastMessage = document.getElementById("toastMessage"),
    toastAction = document.getElementById("toastAction"),
    toastCover = document.getElementById("toastCover"),
    toastCoverImage = document.getElementById("toastCoverImage"),
    listenDialog = document.getElementById("listenDialog"),
    closeListenDialog = document.getElementById("closeListenDialog"),
    listenDialogTitle = document.getElementById("listenDialogTitle"),
    listenDialogMeta = document.getElementById("listenDialogMeta"),
    listenPlatforms = document.getElementById("listenPlatforms"),
    listenCoverImage = document.getElementById("listenCoverImage"),
    posterDialog = document.getElementById("posterDialog"),
    closePosterDialog = document.getElementById("closePosterDialog"),
    posterDialogTitle = document.getElementById("posterDialogTitle"),
    posterStatus = document.getElementById("posterStatus"),
    posterPreview = document.getElementById("posterPreview"),
    downloadPoster = document.getElementById("downloadPoster"),
    posterWorkSelect = document.getElementById("posterWorkSelect"),
    homePosterButton = document.getElementById("homePosterButton"),
    posterStudioHint = document.getElementById("posterStudioHint"),
    statWorks = document.getElementById("statWorks"),
    statAlbums = document.getElementById("statAlbums"),
    statEps = document.getElementById("statEps"),
    statRange = document.getElementById("statRange"),
    viewButtons = document.querySelectorAll(".view-button"),
    timelineView = document.getElementById("timelineView"),
    timeline = document.getElementById("timeline"),
    timelineMinimap = document.getElementById("timelineMinimap"),
    compareView = document.getElementById("compareView"),
    compareStage = document.getElementById("compareStage"),
    compareSummary = document.getElementById("compareSummary"),
    compareRound = document.getElementById("compareRound"),
    compareStatusText = document.getElementById("compareStatusText"),
    pkMyStatus = document.getElementById("pkMyStatus"),
    compareProgress = document.getElementById("compareProgress"),
    pkBracket = document.getElementById("pkBracket"),
    undoCompare = document.getElementById("undoCompare"),
    restartCompare = document.getElementById("restartCompare"),
    ratingsView = document.getElementById("ratingsView"),
    ratingsAverage = document.getElementById("ratingsAverage"),
    ratingsRated = document.getElementById("ratingsRated"),
    ratingsTop = document.getElementById("ratingsTop"),
    ratingsList = document.getElementById("ratingsList"),
    reviewDialog = document.getElementById("reviewDialog"),
    reviewShell = document.getElementById("reviewShell"),
    closeReviewDialog = document.getElementById("closeReviewDialog"),
    reviewTopbarMeta = document.getElementById("reviewTopbarMeta"),
    reviewKicker = document.getElementById("reviewKicker"),
    reviewTitle = document.getElementById("reviewTitle"),
    reviewMeta = document.getElementById("reviewMeta"),
    reviewByline = document.getElementById("reviewByline"),
    reviewCover = document.getElementById("reviewCover"),
    reviewScoreDisplay = document.getElementById("reviewScoreDisplay"),
    reviewAlbumScore = document.getElementById("reviewAlbumScore"),
    reviewScoreLabel = document.getElementById("reviewScoreLabel"),
    reviewAuthorInput = document.getElementById("reviewAuthorInput"),
    reviewBestNewToggle = document.getElementById("reviewBestNewToggle"),
    reviewListenBtn = document.getElementById("reviewListenBtn"),
    reviewSaveBtn = document.getElementById("reviewSaveBtn"),
    reviewSaveStatus = document.getElementById("reviewSaveStatus"),
    reviewProgress = document.getElementById("reviewProgress"),
    reviewTrackList = document.getElementById("reviewTrackList"),
    reviewCommentInput = document.getElementById("reviewCommentInput"),
    reviewCharCount = document.getElementById("reviewCharCount"),
    reviewSharePosterBtn = document.getElementById("reviewSharePosterBtn"),
    reviewCopyBtn = document.getElementById("reviewCopyBtn"),
    reviewResetBtn = document.getElementById("reviewResetBtn"),
    reviewSummaryLine = document.getElementById("reviewSummaryLine"),
    reviewCommunityBox = document.getElementById("reviewCommunityBox"),
    reviewCommunityScore = document.getElementById("reviewCommunityScore"),
    reviewCommunityCount = document.getElementById("reviewCommunityCount"),
    reviewCommunityTracks = document.getElementById("reviewCommunityTracks"),
    reviewCommunityComments = document.getElementById("reviewCommunityComments"),
    reviewCommunityPager = document.getElementById("reviewCommunityPager"),
    dialogReview = document.getElementById("dialogReview");

var PK_STORAGE_KEY = "six-signals-pk-tournament-v2";
function getPkStorageKey() {
  return PK_STORAGE_KEY + "::" + loadReviewClientId();
}
function clearOtherPkStorage() {
  var current = getPkStorageKey(), i, key;
  try {
    localStorage.removeItem(PK_STORAGE_KEY);
    for (i = localStorage.length - 1; i >= 0; i--) {
      key = localStorage.key(i);
      if (key && key !== current && key.indexOf(PK_STORAGE_KEY + "::") === 0) {
        localStorage.removeItem(key);
      }
    }
  } catch (error) {}
}
var PK_ROUND_INFO = {
  qf: { short: "首轮", en: "QUARTERFINAL", prompt: "第一耳直觉：哪张更让你想点开？", weight: 1, action: "选它晋级" },
  sf: { short: "半决赛", en: "SEMIFINAL", prompt: "耐听测试：今晚只能循环一张，你选谁？", weight: 2, action: "送它进决赛" },
  final: { short: "决赛", en: "FINAL", prompt: "终局审判：哪张最像你心里的刘柏辛？", weight: 3, action: "确认本届冠军" }
};
var PK_MATCH_DEFS = [
  { id: "qf1", round: "qf" },
  { id: "qf2", round: "qf" },
  { id: "sf1", round: "sf" },
  { id: "sf2", round: "sf" },
  { id: "final", round: "final" }
];

var currentFilter = "all",
    favorites = loadFavorites(),
    storyPages = [],
    storyPageIndex = 0,
    activeWork = null,
    currentView = "grid",
    pkTournament = loadPkTournament(),
    timelineExpandedWorkId = null,
    timelineScrollTicking = false,
    timelineJumpYear = null,
    randomTimer = null,
    randomWinner = null,
    randomHistoryIds = loadRandomHistory(),
    lastRandomWorkId = randomHistoryIds[0] || null,
    currentPosterBlob = null,
    currentPosterFileName = "",
    currentPosterUrl = "",
    toastHideTimer = null,
    toastCleanupTimer = null,
    reviews = loadReviews(),
    reviewAuthor = loadReviewAuthor(),
    reviewClientId = "",
    cloudSubmissions = {},
    cloudReplies = {},
    cloudNotes = {},
    cloudNoteLikes = {},
    cloudNoteReplies = {},
    cloudPkResults = {},
    cloudPkSpeeches = {},
    cloudPkSpeechLikes = {},
    cloudPkSpeechReplies = {},
    cloudPersonaShares = {},
    cloudPersonaAffirms = {},
    cloudPersonaReplies = {},
    cloudCheckins = {},
    cloudTrackLikes = {},
    CHECKIN_HISTORY_DAYS = 60,
    CHECKIN_MAX_VISITORS = 200,
    PERSONA_RESULT_KEYS = ["2029", "2030", "无限意识", "上线了", "幸福星", "Teenage Ramble"],
    replyUiState = { target: "", author: "", text: "", message: "" },
    communityCommentPage = 1,
    communityCommentWorkId = "",
    COMMUNITY_COMMENTS_PER_PAGE = 3,
    cloudSyncTimer = null,
    cloudSyncBusy = false,
    cloudSyncQueued = false,
    cloudDirty = false,
    importInProgress = false,
    cloudSyncState = "idle",
    cloudSyncMessage = "",
    CLOUD_REPLY_LIMIT = 200,
    TOMBSTONE_TTL = 7 * 24 * 60 * 60 * 1000,
    CLOUD_MAX_BYTES = 96 * 1024,
    cloudLimitWarnAt = 0,
    cloudErrorToastAt = 0,
    cloudCapacityWarnAt = 0,
    reviewWork = null,
    reviewPulseTimer = null,
    reviewSaveTimer = null,
    pendingReviewAction = null;

function loadFavorites() {
  try {
    var saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return saved instanceof Array ? saved : [];
  } catch (error) {
    return [];
  }
}

function notifyPersonalDataChanged() {
  try {
    document.dispatchEvent(new CustomEvent("lexie:personal-data-changed"));
  } catch (error) {
    var event = document.createEvent("CustomEvent");
    event.initCustomEvent("lexie:personal-data-changed", false, false, null);
    document.dispatchEvent(event);
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  } catch (error) {
    console.warn("收藏保存失败", error);
  }
  notifyPersonalDataChanged();
}

function hideToast() {
  toast.classList.remove("show");
  clearTimeout(toastCleanupTimer);
  toastCleanupTimer = setTimeout(function () {
    toast.hidden = true;
  }, 200);
}

function showToast(message, actionLabel, actionHandler, work, duration) {
  var hasCover = Boolean(work && work.cover);

  clearTimeout(toastHideTimer);
  clearTimeout(toastCleanupTimer);
  toast.hidden = false;
  toastMessage.textContent = message;
  toastAction.hidden = !actionLabel;
  toastAction.textContent = actionLabel || "";
  toastAction.onclick = null;
  toastCover.hidden = !hasCover;
  toast.classList.toggle("has-cover", hasCover);

  if (hasCover) {
    toastCoverImage.src = work.cover;
    toast.style.setProperty("--toast-cover", 'url("' + work.cover + '")');
    toast.style.setProperty("--toast-accent", work.color || "var(--accent)");
  } else {
    toastCoverImage.removeAttribute("src");
    toast.style.removeProperty("--toast-cover");
    toast.style.removeProperty("--toast-accent");
  }

  if (actionLabel && actionHandler) {
    toastAction.onclick = function () {
      hideToast();
      actionHandler();
    };
  }

  window.requestAnimationFrame(function () {
    toast.classList.add("show");
  });
  toastHideTimer = setTimeout(hideToast, Number(duration) || 4200);
}

function isFavorite(workId) {
  return favorites.indexOf(workId) !== -1;
}

function buildItemsHtml(items, tagName) {
  var html = "", i;
  for (i = 0; i < items.length; i++) {
    html += "<" + tagName + ">" + items[i] + "</" + tagName + ">";
  }
  return html;
}

function findWork(identifier) {
  var decoded = identifier, i;

  if (!decoded) return null;
  try {
    decoded = decodeURIComponent(decoded);
  } catch (error) {
    decoded = identifier;
  }

  for (i = 0; i < works.length; i++) {
    if (works[i].id === decoded || works[i].slug === decoded) {
      return works[i];
    }
  }
  return null;
}

function getListenPlatforms(work) {
  var qqQuery = encodeURIComponent("刘柏辛 " + work.title),
      spotifyQuery = encodeURIComponent("Lexie Liu " + work.title);

  return [
    {
      key: "qq",
      name: "QQ 音乐",
      badge: "QQ",
      note: "在平台内搜索这张专辑",
      url: "https://y.qq.com/n/ryqq/search?w=" + qqQuery
    },
    {
      key: "netease",
      name: "网易云音乐",
      badge: "云",
      note: "打开专辑页面",
      url: work.listenLinks.netease
    },
    {
      key: "apple",
      name: "Apple Music",
      badge: "♪",
      note: work.listenLinks.apple.indexOf("/search") === -1 ? "打开专辑页面" : "在平台内搜索这张专辑",
      url: work.listenLinks.apple
    },
    {
      key: "spotify",
      name: "Spotify",
      badge: "S",
      note: "在平台内搜索这张专辑",
      url: "https://open.spotify.com/search/" + spotifyQuery
    }
  ];
}

function openListenDialog(workId) {
  var work = findWork(workId);

  if (!work) return;

  var coverPosition = work.listenCoverPosition || work.coverPosition || "50% 20%";
  listenDialog.style.setProperty("--listen-cover", 'url("' + work.cover + '")');
  listenDialog.style.setProperty("--listen-cover-position", coverPosition);
  listenDialog.style.setProperty("--scroll-accent", work.color || "var(--accent)");
  listenCoverImage.src = work.cover;
  listenCoverImage.style.objectPosition = coverPosition;
  listenDialogTitle.textContent = work.title;
  listenDialogMeta.textContent = work.date + " · " + work.typeText;
  listenPlatforms.innerHTML = getListenPlatforms(work).map(function (platform) {
    return '<a class="listen-platform listen-platform--' + platform.key + '" href="' + platform.url + '" target="_blank" rel="noopener noreferrer">' +
      '<span class="platform-badge" aria-hidden="true">' + platform.badge + '</span>' +
      '<span class="platform-copy"><strong>' + platform.name + '</strong><small>' + platform.note + '</small></span>' +
      '<span class="platform-arrow" aria-hidden="true">↗</span>' +
      '</a>';
  }).join("");
  if (!listenDialog.open) listenDialog.showModal();
}

function loadRandomHistory() {
  try {
    var saved = JSON.parse(localStorage.getItem("six-signals-random-history") || "[]");
    return saved instanceof Array ? saved.filter(function (id) { return Boolean(findWork(id)); }).slice(0, 4) : [];
  } catch (error) {
    return [];
  }
}

function saveRandomHistory() {
  try {
    localStorage.setItem("six-signals-random-history", JSON.stringify(randomHistoryIds));
  } catch (error) {
    console.warn("随机推荐记录保存失败", error);
  }
}

function renderRandomHistory() {
  var names = randomHistoryIds.map(function (id) {
    var work = findWork(id);
    return work ? work.title : "";
  }).filter(Boolean);

  randomHistory.textContent = names.length ? "最近抽到：" + names.join(" · ") : "还没有抽选记录";
}

function chooseRandomWinner(candidates) {
  var favoriteCandidates = candidates.filter(function (work) { return isFavorite(work.id); }),
      pool = favoriteCandidates.length && Math.random() < 0.65 ? favoriteCandidates.slice() : candidates.slice(),
      withoutLast;

  if (pool.length > 1) {
    withoutLast = pool.filter(function (work) { return work.id !== lastRandomWorkId; });
    if (withoutLast.length) pool = withoutLast;
  }

  return pool[Math.floor(Math.random() * pool.length)];
}

function rememberRandomWinner(work) {
  randomHistoryIds = [work.id].concat(randomHistoryIds.filter(function (id) { return id !== work.id; })).slice(0, 4);
  lastRandomWorkId = work.id;
  saveRandomHistory();
  renderRandomHistory();
}

function updatePosterStudio() {
  var available = favorites.map(function (id) { return findWork(id); }).filter(Boolean), current = posterWorkSelect.value;
  if (available.length === 0) {
    posterWorkSelect.innerHTML = '<option value="">暂无收藏作品</option>';
    posterWorkSelect.disabled = true; homePosterButton.disabled = true; homePosterButton.textContent = "请先收藏专辑";
    posterStudioHint.textContent = "还没有收藏作品，请先在作品卡片中收藏。"; return;
  }
  posterWorkSelect.innerHTML = available.map(function (work) { return '<option value="' + work.id + '">《' + work.title + '》 · ' + work.date + '</option>'; }).join("");
  if (available.some(function (work) { return work.id === current; })) posterWorkSelect.value = current;
  posterWorkSelect.disabled = false; homePosterButton.disabled = false; homePosterButton.textContent = "生成海报";
  posterStudioHint.textContent = "已收藏 " + available.length + " 张专辑，请选择一张生成海报。";
}

function loadPosterImage(src) {
  return new Promise(function (resolve, reject) {
    var image = new Image();
    image.onload = function () { resolve(image); };
    image.onerror = function () { reject(new Error("封面加载失败")); };
    image.src = window.posterCoverData && window.posterCoverData[src] ? window.posterCoverData[src] : src;
  });
}

function drawRoundedRect(context, x, y, width, height, radius) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.arcTo(x + width, y, x + width, y + height, radius);
  context.arcTo(x + width, y + height, x, y + height, radius);
  context.arcTo(x, y + height, x, y, radius);
  context.arcTo(x, y, x + width, y, radius);
  context.closePath();
}

function wrapCanvasLines(context, value, maxWidth) {
  var closingPunctuation = /[，。！？；：、）》」』”’】…,.!?;:]/,
      keepTogether = ["刘柏辛", "Lexie Liu", "Groupies"],
      source = String(value == null ? "" : value).replace(/\r/g, ""),
      paragraphs = source.split(/\n+/),
      lines = [];

  paragraphs = paragraphs.map(function (paragraph) {
    return paragraph.replace(/\s+/g, " ").trim();
  }).filter(function (paragraph) {
    return paragraph.length > 0;
  });

  paragraphs.forEach(function (paragraph, paragraphIndex) {
    var tokens = [], line = "", offset = 0, rest, phrase, asciiWord, character, token, i;

    while (offset < paragraph.length) {
      rest = paragraph.slice(offset);
      phrase = "";
      for (i = 0; i < keepTogether.length; i++) {
        if (rest.indexOf(keepTogether[i]) === 0) {
          phrase = keepTogether[i];
          break;
        }
      }
      asciiWord = phrase ? null : rest.match(/^[A-Za-z0-9]+(?:[&.'’-][A-Za-z0-9]+)*/);
      character = Array.from(rest)[0];
      token = phrase || (asciiWord ? asciiWord[0] : character);
      tokens.push(token);
      offset += token.length;
    }

    tokens.forEach(function (word) {
      var test = line + word;
      if (line && context.measureText(test).width > maxWidth) {
        if (closingPunctuation.test(word)) {
          line = test;
        } else {
          lines.push({ text: line, paragraphEnd: false });
          line = word;
        }
      } else {
        line = test;
      }
    });

    if (line) lines.push({ text: line, paragraphEnd: false });
    if (lines.length && paragraphIndex < paragraphs.length - 1) {
      lines[lines.length - 1].paragraphEnd = true;
    }
  });

  return lines;
}

function layoutCanvasLines(lines, startY, lineHeight, paragraphGap) {
  var entries = [], cursorY = startY;

  lines.forEach(function (line, index) {
    entries.push({ text: line.text, y: cursorY });
    cursorY += lineHeight;
    if (line.paragraphEnd && index < lines.length - 1) cursorY += paragraphGap;
  });

  return entries;
}

function fitCanvasText(context, value, maxWidth, startSize, minSize, fontFamily, weight) {
  var size = startSize;
  while (size > minSize) {
    context.font = weight + " " + size + "px " + fontFamily;
    if (context.measureText(value).width <= maxWidth) break;
    size -= 2;
  }
  return size;
}

function createPosterBlob(work, coverImage, mode) {
  return new Promise(function (resolve, reject) {
    var canvas = document.createElement("canvas"),
        context = canvas.getContext("2d"),
        width = 1080,
        height = 1440,
        background,
        titleSize,
        conceptFont = '400 27px "Noto Sans SC", "Microsoft YaHei", sans-serif',
        conceptLineHeight = 39,
        paragraphGap = 7,
        conceptLines,
        conceptEntries,
        lastConceptBaseline = 1110,
        metaY,
        ruleY,
        footerY;

    var posterMode = mode === "winner" ? "winner" : "favorite";
    canvas.width = width;
    canvas.height = height;

    context.font = conceptFont;
    conceptLines = wrapCanvasLines(context, work.concept, 880);
    conceptEntries = layoutCanvasLines(conceptLines, 1110, conceptLineHeight, paragraphGap);
    if (conceptEntries.length) lastConceptBaseline = conceptEntries[conceptEntries.length - 1].y;
    metaY = Math.max(1260, lastConceptBaseline + 86);
    ruleY = metaY + 40;
    footerY = ruleY + 50;
    height = Math.max(1440, Math.ceil((footerY + 90) / 20) * 20);
    canvas.height = height;

    background = context.createLinearGradient(0, 0, 0, height);
    background.addColorStop(0, "#181311");
    background.addColorStop(1, "#0d0b0a");
    context.fillStyle = background;
    context.fillRect(0, 0, width, height);

    context.save();
    context.globalAlpha = 0.16;
    context.fillStyle = work.color || "#d9b18a";
    context.beginPath();
    context.arc(930, 120, 250, 0, Math.PI * 2);
    context.fill();
    context.restore();

    context.strokeStyle = "rgba(244, 237, 229, 0.15)";
    context.lineWidth = 2;
    drawRoundedRect(context, 34, 34, width - 68, height - 68, 42);
    context.stroke();

    context.fillStyle = work.color || "#d9b18a";
    context.font = "700 22px ui-monospace, monospace";
    context.textBaseline = "alphabetic";
    context.fillText(posterMode === "winner" ? "LEXIE LIU · PK CHAMPION" : "LEXIE LIU · FAVORITE ALBUM", 92, 105);

    context.save();
    drawRoundedRect(context, 160, 150, 760, 760, 32);
    context.clip();
    context.drawImage(coverImage, 160, 150, 760, 760);
    context.restore();

    context.fillStyle = "#f4ede5";
    titleSize = fitCanvasText(context, work.title, 880, 72, 46, '"Songti SC", "SimSun", serif', "500");
    context.font = "500 " + titleSize + 'px "Songti SC", "SimSun", serif';
    context.fillText(work.title, 92, 1005);

    context.fillStyle = "#b9aea4";
    context.font = '400 25px "Noto Sans SC", "Microsoft YaHei", sans-serif';
    context.fillText(work.date + " · " + work.typeText, 94, 1052);

    context.fillStyle = "#d2c6bc";
    context.font = conceptFont;
    conceptEntries.forEach(function (line) {
      context.fillText(line.text, 94, line.y);
    });

    context.fillStyle = work.color || "#d9b18a";
    context.font = '700 23px ui-monospace, monospace';
    context.fillText(posterMode === "winner" ? getPkChampionPosterMeta() : "已收藏 " + favorites.length + " 张专辑", 94, metaY);

    context.strokeStyle = "rgba(244, 237, 229, 0.16)";
    context.beginPath();
    context.moveTo(94, ruleY);
    context.lineTo(width - 94, ruleY);
    context.stroke();

    context.fillStyle = "#f4ede5";
    context.font = '500 24px "Songti SC", "SimSun", serif';
    context.fillText("刘柏辛专辑介绍", 94, footerY);
    context.fillStyle = "#9f9187";
    context.font = '400 18px "Noto Sans SC", "Microsoft YaHei", sans-serif';
    context.textAlign = "right";
    context.fillText(work.slug === "2029" || work.slug === "2030" ? "立刻唔 Groupies" : "Groupies", width - 94, footerY);
    context.textAlign = "left";

    try {
      canvas.toBlob(function (blob) {
        if (blob) resolve(blob);
        else reject(new Error("海报生成失败"));
      }, "image/png");
    } catch (error) {
      reject(error);
    }
  });
}

function generateFavoritePoster(work, winnerMode) {
  var posterMode = winnerMode ? "winner" : "favorite";
  if (!work || (!winnerMode && !isFavorite(work.id))) return;

  posterDialog.style.setProperty("--scroll-accent", work.color || "var(--accent)");
  posterDialog.showModal();
  posterDialogTitle.textContent = posterMode === "winner" ? "PK 冠军海报" : "收藏海报";
  posterStatus.textContent = posterMode === "winner" ? "正在生成冠军海报…" : "正在生成海报…";
  posterPreview.removeAttribute("src");
  downloadPoster.disabled = true;
  currentPosterBlob = null;

  loadPosterImage(work.cover).then(function (image) {
    return createPosterBlob(work, image, posterMode);
  }).then(function (blob) {
    if (currentPosterUrl) URL.revokeObjectURL(currentPosterUrl);
    currentPosterBlob = blob;
    currentPosterFileName = "刘柏辛-" + work.slug + (posterMode === "winner" ? "-PK冠军海报.png" : "-收藏海报.png");
    currentPosterUrl = URL.createObjectURL(blob);
    posterPreview.src = currentPosterUrl;
    posterStatus.textContent = posterMode === "winner" ? "冠军海报已生成，可以下载保存。" : "海报已生成，可以下载保存。";
    downloadPoster.disabled = false;
  }).catch(function (error) {
    console.error(error);
    posterStatus.textContent = "海报生成失败，请检查封面路径或浏览器限制。";
  });
}

function generatePkWinnerPoster(work) {
  generateFavoritePoster(work, true);
}

function downloadCurrentPoster() {
  if (!currentPosterBlob) return;
  var link = document.createElement("a");
  link.href = currentPosterUrl;
  link.download = currentPosterFileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function renderAlbumExtras(work) {
  var albumInfo = work.albumInfo || {},
      index = works.indexOf(work),
      infoRows = [
        ["发行公司", albumInfo.label],
        ["曲目数量", albumInfo.trackCount],
        ["语言", albumInfo.language],
        ["发行类型", work.typeText]
      ];

  dialogAlbumInfo.innerHTML = infoRows.map(function (row) {
    return '<div><dt>' + row[0] + '</dt><dd>' + (row[1] || "待补充") + '</dd></div>';
  }).join("");

  workPosition.textContent = (index + 1) + " / " + works.length;
  prevWork.disabled = index <= 0;
  nextWork.disabled = index === -1 || index >= works.length - 1;
}

function updatePosterButton(work) {
  var collected = Boolean(work && isFavorite(work.id));
  dialogPoster.disabled = !collected;
  dialogPoster.textContent = collected ? "生成收藏海报" : "收藏后可生成海报";
}

function renderRandomStage(candidates) {
  randomStage.innerHTML = candidates.map(function (work) {
    return '<div class="random-candidate" data-work-id="' + work.id + '" style="--random-cover:url(\'' + work.cover + '\');">' +
      '<span>CHAPTER ' + work.chapter + '</span>' +
      '<strong>' + work.title + '</strong>' +
      '</div>';
  }).join("");
  randomStage.classList.toggle("is-single", candidates.length === 1);
  return randomStage.querySelectorAll(".random-candidate");
}

function finishRandomPick(cards, winnerIndex) {
  var i;

  for (i = 0; i < cards.length; i++) cards[i].classList.remove("is-active");
  cards[winnerIndex].classList.add("is-winner");
  rememberRandomWinner(randomWinner);
  randomDialogTitle.textContent = "抽到了！";
  randomDialogStatus.textContent = "选择继续抽取，或打开《" + randomWinner.title + "》的专辑介绍";
  randomProgress.style.width = "100%";
  randomResult.innerHTML = '<span>本次推荐</span><strong>《' + randomWinner.title + '》</strong>';
  randomResult.hidden = false;
  randomResultActions.hidden = false;
}

function startRandomPick() {
  var candidates = getFilteredWorks(),
      cards,
      winnerIndex,
      reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      totalSteps,
      offset,
      currentIndex,
      step = 0;

  if (candidates.length === 0) {
    showToast("当前筛选下没有可推荐的作品");
    return;
  }

  if (randomTimer) {
    clearTimeout(randomTimer);
    randomTimer = null;
  }

  randomWinner = chooseRandomWinner(candidates);
  randomDialogTitle.textContent = "今晚听哪张？";
  randomDialogStatus.textContent = "正在从 " + candidates.length + " 张作品中抽取…";
  renderRandomHistory();
  randomProgress.style.width = "0%";
  randomResult.hidden = true;
  randomResult.innerHTML = "";
  randomResultActions.hidden = true;
  cards = renderRandomStage(candidates);
  winnerIndex = candidates.indexOf(randomWinner);
  totalSteps = reduceMotion ? 8 : Math.max(18, candidates.length * 4);
  offset = (totalSteps - 1) % candidates.length;
  currentIndex = (winnerIndex - offset + candidates.length) % candidates.length;

  if (!randomDialog.open) randomDialog.showModal();

  function tick() {
    var activeIndex = currentIndex % candidates.length,
        i;

    for (i = 0; i < cards.length; i++) cards[i].classList.remove("is-active");
    cards[activeIndex].classList.add("is-active");
    randomDialogStatus.textContent = "正在翻找：" + candidates[activeIndex].title;
    step++;
    randomProgress.style.width = (step / totalSteps * 100) + "%";
    currentIndex++;

    if (step < totalSteps) {
      var progress = step / totalSteps;
      randomTimer = setTimeout(tick, 90);
    } else {
      randomTimer = null;
      finishRandomPick(cards, winnerIndex);
    }
  }

  tick();
}

function cancelRandomPick() {
  if (randomTimer) {
    clearTimeout(randomTimer);
    randomTimer = null;
  }
  if (randomDialog.open) randomDialog.close();
}

function getWorkFromUrl() {
  var params = new URLSearchParams(window.location.search),
      queryWork = params.get("work"),
      hash = window.location.hash;

  if (queryWork) return findWork(queryWork);
  if (hash.indexOf("#work-") === 0) return findWork(hash.slice(6));
  return null;
}

function syncWorkUrl(work) {
  var url = new URL(window.location.href);
  url.searchParams.set("work", work.slug);
  if (url.hash.indexOf("#work-") === 0) url.hash = "";
  window.history.replaceState(null, "", url.toString());
}

function clearWorkUrl() {
  var url = new URL(window.location.href);
  url.searchParams.delete("work");
  if (url.hash.indexOf("#work-") === 0) url.hash = "";
  window.history.replaceState(null, "", url.toString());
}

function openWorkFromUrl() {
  var work = getWorkFromUrl(), card;
  if (!work) return false;
  if (storyDialog.open && activeWork && activeWork.id === work.id) return true;
  card = document.getElementById("work-" + work.slug);
  if (card) card.scrollIntoView({ block: "center" });
  openStory(work.id, true);
  return true;
}

function getWorkYear(work) {
  return parseInt(work.date.slice(0, 4), 10);
}

function getYearRange() {
  var start = getWorkYear(works[0]),
      end = start,
      i, year;

  for (i = 1; i < works.length; i++) {
    year = getWorkYear(works[i]);
    if (year < start) start = year;
    if (year > end) end = year;
  }
  return { start: start, end: end };
}

function padStat(value) {
  return value < 10 ? "0" + value : String(value);
}

function renderStats() {
  var albumCount = 0,
      epCount = 0,
      range = getYearRange(),
      i;

  for (i = 0; i < works.length; i++) {
    if (works[i].type === "album") albumCount++;
    if (works[i].type === "ep") epCount++;
  }

  statWorks.textContent = padStat(works.length);
  statAlbums.textContent = padStat(albumCount);
  statEps.textContent = padStat(epCount);
  statRange.textContent = range.start + "—" + range.end;
}

function shufflePkSeeds() {
  var seeds = works.map(function (work) { return work.id; }), i, j, temp;
  for (i = seeds.length - 1; i > 0; i--) {
    j = Math.floor(Math.random() * (i + 1));
    temp = seeds[i];
    seeds[i] = seeds[j];
    seeds[j] = temp;
  }
  return seeds;
}

function createPkTournament() {
  return { version: 2, seeds: shufflePkSeeds(), winners: [] };
}

function normalizePkSeeds(raw) {
  var seeds = [], seen = [], i, id;
  if (!Array.isArray(raw) || raw.length !== works.length) return shufflePkSeeds();
  for (i = 0; i < raw.length; i++) {
    id = raw[i];
    if (!findWork(id) || seen.indexOf(id) !== -1) return shufflePkSeeds();
    seen.push(id);
    seeds.push(id);
  }
  return seeds;
}

function getPkMatchParticipants(seeds, winners, index) {
  var left, right, leftNote = "", rightNote = "";
  if (index === 0) {
    left = findWork(seeds[0]); right = findWork(seeds[1]);
  } else if (index === 1) {
    left = findWork(seeds[2]); right = findWork(seeds[3]);
  } else if (index === 2) {
    left = findWork(seeds[4]); leftNote = "签表轮空";
    right = winners[0] ? findWork(winners[0]) : null;
    rightNote = right ? "QF1 胜者" : "等待 QF1 胜者";
  } else if (index === 3) {
    left = findWork(seeds[5]); leftNote = "签表轮空";
    right = winners[1] ? findWork(winners[1]) : null;
    rightNote = right ? "QF2 胜者" : "等待 QF2 胜者";
  } else {
    left = winners[2] ? findWork(winners[2]) : null;
    right = winners[3] ? findWork(winners[3]) : null;
    leftNote = left ? "SF1 胜者" : "等待 SF1 胜者";
    rightNote = right ? "SF2 胜者" : "等待 SF2 胜者";
  }
  return { left: left || null, right: right || null, leftNote: leftNote, rightNote: rightNote };
}

function buildPkMatches(tournament) {
  return PK_MATCH_DEFS.map(function (definition, index) {
    var participants = getPkMatchParticipants(tournament.seeds, tournament.winners, index);
    return {
      id: definition.id,
      index: index,
      round: definition.round,
      left: participants.left,
      right: participants.right,
      leftNote: participants.leftNote,
      rightNote: participants.rightNote,
      winnerId: tournament.winners[index] || null
    };
  });
}

function loadPkTournament() {
  var clientId = loadReviewClientId(), saved = null, seeds, winners = [], i, participants, winnerId;
  clearOtherPkStorage();
  try { saved = JSON.parse(localStorage.getItem(getPkStorageKey()) || "null"); } catch (error) { saved = null; }
  if (!saved || saved.version !== 2 || saved.owner !== clientId) return createPkTournament();
  seeds = normalizePkSeeds(saved.seeds);
  if (!Array.isArray(saved.winners)) saved.winners = [];
  for (i = 0; i < PK_MATCH_DEFS.length; i++) {
    participants = getPkMatchParticipants(seeds, winners, i);
    winnerId = saved.winners[i];
    if (!participants.left || !participants.right || (winnerId !== participants.left.id && winnerId !== participants.right.id)) break;
    winners.push(winnerId);
  }
  return { version: 2, seeds: seeds, winners: winners };
}

function savePkTournament() {
  try {
    clearOtherPkStorage();
    localStorage.setItem(getPkStorageKey(), JSON.stringify({
      version: 2,
      owner: reviewClientId || loadReviewClientId(),
      seeds: pkTournament.seeds,
      winners: pkTournament.winners
    }));
  } catch (error) {
    console.warn("PK 状态保存失败", error);
  }
  notifyPersonalDataChanged();
}

function getPkCurrentMatch() {
  var matches = buildPkMatches(pkTournament), i;
  for (i = 0; i < matches.length; i++) {
    if (!matches[i].winnerId) return matches[i];
  }
  return null;
}

function formatPkGap(left, right) {
  var leftDate = new Date(left.date.replace(/\./g, "-")),
      rightDate = new Date(right.date.replace(/\./g, "-")),
      gapDays = Math.abs(rightDate - leftDate) / 86400000;
  if (gapDays < 31) return Math.round(gapDays) + " 天";
  if (gapDays < 365) return Math.round(gapDays / 30) + " 个月";
  return (gapDays / 365.25).toFixed(1).replace(".0", "") + " 年";
}

function buildPkBracketSlot(work, state, note) {
  var classes = "pk-bracket-slot", isBye = note === "签表轮空", detail = "";
  if (!work) return '<div class="pk-bracket-slot is-pending"><i></i><span>' + (note || "等待上一场胜者") + '</span></div>';
  if (state === "winner") classes += " is-winner";
  if (state === "loser") classes += " is-loser";
  if (isBye) classes += " is-bye";
  if (state === "winner") detail = isBye ? "轮空晋级" : "晋级";
  else if (state === "loser") detail = "止步";
  else detail = note;
  return '<div class="' + classes + '"><i style="background-image:url(\'' + work.cover + '\')"></i><strong>' + work.title + '</strong>' +
    (detail ? '<small>' + detail + '</small>' : '') + '</div>';
}

function buildPkBracket(matches, currentIndex) {
  var rounds = [
        { key: "qf", label: "首轮", index: "01", matches: [0, 1], count: "2 场" },
        { key: "sf", label: "半决赛", index: "02", matches: [2, 3], count: "2 场" },
        { key: "final", label: "决赛", index: "03", matches: [4], count: "1 场" }
      ],
      html = '<div class="pk-bracket-head"><span>TOURNAMENT DRAW</span><strong>六张作品 · 五场对决 · 单败淘汰</strong></div><div class="pk-bracket-grid">',
      r, i, match, stateClass, status, leftState, rightState, leftNote, rightNote;
  for (r = 0; r < rounds.length; r++) {
    html += '<section class="pk-bracket-round pk-bracket-round--' + rounds[r].key + '"><div class="pk-bracket-round-head"><span>' + rounds[r].index + '</span><strong>' + rounds[r].label + '</strong><small>' + rounds[r].count + '</small></div><div class="pk-bracket-matches">';
    for (i = 0; i < rounds[r].matches.length; i++) {
      match = matches[rounds[r].matches[i]];
      stateClass = match.winnerId ? " is-done" : (match.index === currentIndex ? " is-active" : " is-pending");
      status = match.winnerId ? "已结束" : (match.index === currentIndex ? "进行中" : "待开始");
      leftState = match.winnerId ? (match.winnerId === (match.left && match.left.id) ? "winner" : "loser") : "";
      rightState = match.winnerId ? (match.winnerId === (match.right && match.right.id) ? "winner" : "loser") : "";
      leftNote = match.leftNote;
      rightNote = match.rightNote;
      if (leftState === "winner" && match.leftNote === "签表轮空") leftNote = "签表轮空";
      if (rightState === "winner" && match.rightNote === "签表轮空") rightNote = "签表轮空";
      html += '<div class="pk-bracket-match' + stateClass + '"' + (match.index === currentIndex ? ' aria-current="step"' : '') + '>' +
        '<div class="pk-bracket-match-head"><em>' + PK_MATCH_DEFS[match.index].id.toUpperCase() + '</em><small>' + status + '</small></div>' +
        buildPkBracketSlot(match.left, leftState, leftNote) + buildPkBracketSlot(match.right, rightState, rightNote) + '</div>';
    }
    html += '</div></section>';
  }
  return html + '</div>';
}

function getPkSeatLabel(match, side) {
  if (match.round === "final") return side === "left" ? "决赛席位 A" : "决赛席位 B";
  if (match.index === 2) return side === "left" ? "签表轮空" : "QF1 胜者";
  if (match.index === 3) return side === "left" ? "签表轮空" : "QF2 胜者";
  return side === "left" ? "签位 A" : "签位 B";
}

function buildCompareCard(work, roundKey, seatLabel, isBye) {
  var info = PK_ROUND_INFO[roundKey],
      trackCount = work.tracks.length < 10 ? "0" + work.tracks.length : String(work.tracks.length),
      tracksHtml = work.tracks.slice(0, 3).map(function (track) { return '<li>' + track + '</li>'; }).join(""),
      ariaAction = roundKey === "final" ? "确认《" + work.title + "》为冠军" : info.action + "《" + work.title + "》",
      collected = isFavorite(work.id),
      savedReview = peekWorkReview(work),
      score = getReviewScore(savedReview),
      rated = score !== null,
      bestNew = Boolean(rated && savedReview.bestNew),
      favoriteMarkup = '<button class="compare-personal-chip compare-personal-fav' + (collected ? " is-active" : "") + '" type="button" data-pk-favorite="' + work.id + '" aria-pressed="' + collected + '">' + (collected ? "♥ 已收藏" : "♡ 未收藏") + '</button>',
      ratingMarkup = '<button class="compare-personal-chip compare-personal-score' + (rated ? " is-active" : "") + (bestNew ? " is-best-new" : "") + '" type="button" data-pk-rate="' + work.id + '" aria-label="' + (rated ? "查看《" + work.title + "》的评分，当前 " + formatScoreValue(score) + " 分" : "给《" + work.title + "》打分") + '">' + (rated ? "我的评分 " + formatScoreValue(score) : "尚未评分") + '</button>';
  return '<article class="compare-card" style="--compare-color:' + work.color + '; --compare-cover:url(' + work.cover + '); --compare-position:' + (work.coverPosition || "center") + ';">' +
    '<div class="compare-cover"><div class="compare-cover-top"><span>' + seatLabel + '</span><small>' + (isBye ? "签表轮空" : "CHAPTER " + work.chapter) + '</small></div><strong>' + work.title + '</strong></div>' +
    '<div class="compare-body"><div class="compare-meta"><time datetime="' + work.date.replace(/\./g, "-") + '">' + work.date + '</time><span>' + work.typeText + '</span></div>' +
    '<div class="compare-personal-row">' + favoriteMarkup + ratingMarkup + '</div>' +
    '<div class="compare-title-row"><h3>' + work.title + '</h3><button class="compare-detail-button" type="button" data-pk-detail="' + work.id + '">专辑档案 ↗</button></div>' +
    '<p>' + work.concept + '</p><div class="compare-tags">' + buildItemsHtml(work.tags, "span") + '</div>' +
    '<div class="compare-tracks-label"><span>值得先听</span><span>' + trackCount + ' TRACKS</span></div>' +
    '<ul class="compare-tracks">' + tracksHtml + '</ul>' +
    '<div class="compare-card-actions"><button class="pk-win-button" type="button" data-pk-winner="' + work.id + '" aria-label="' + ariaAction + '"><span>' + info.action + '</span><span aria-hidden="true">→</span></button>' +
    '<button class="pk-listen-button" type="button" data-pk-listen="' + work.id + '">试听平台</button></div></div></article>';
}

function buildPkRoundSummary(match) {
  var typeText, items = [];
  if (!match.left || !match.right) return "";
  typeText = match.left.type === match.right.type ? "同为" + match.left.typeText + "对决" : match.left.typeText + " 对 " + match.right.typeText;
  items.push('<span>对局 <strong>' + PK_MATCH_DEFS[match.index].id.toUpperCase() + '</strong></span>');
  items.push('<span>' + typeText + '</span>');
  items.push('<span>发行间隔 <strong>' + formatPkGap(match.left, match.right) + '</strong></span>');
  if (match.leftNote === "签表轮空" || match.rightNote === "签表轮空") {
    items.push('<span><strong>签表轮空</strong>直接进入半决赛</span>');
  }
  return items.join("");
}

function getPkWinnerRecords(matches) {
  var records = [], i, match, winner, loser, info;
  for (i = 0; i < matches.length; i++) {
    match = matches[i];
    if (!match.winnerId || !match.left || !match.right) continue;
    winner = findWork(match.winnerId);
    loser = match.left.id === match.winnerId ? match.right : match.left;
    info = PK_ROUND_INFO[match.round];
    if (!winner || !loser) continue;
    records.push({
      index: match.index,
      code: PK_MATCH_DEFS[match.index].id.toUpperCase(),
      round: match.round,
      roundInfo: info,
      winner: winner,
      loser: loser
    });
  }
  return records;
}

function buildPkListenCard(work) {
  var albumInfo = work.albumInfo || {},
      tracks = work.tracks || [],
      tracksHtml = "",
      i, trackNumber, cleanedTrack;
  for (i = 0; i < tracks.length; i++) {
    cleanedTrack = String(tracks[i] || "").trim();
    if (!cleanedTrack) continue;
    trackNumber = i + 1 < 10 ? "0" + (i + 1) : String(i + 1);
    tracksHtml += '<li><span>' + trackNumber + '</span><strong>' + cleanedTrack + '</strong></li>';
  }
  if (!tracksHtml) tracksHtml = '<li><span>01</span><strong>从整张作品开始</strong></li>';
  return '<section class="pk-listen-card"><div class="pk-panel-head"><span>CHAMPION LISTENING CARD</span><strong>把冠军加入歌单</strong></div>' +
    '<p class="pk-listen-lead">先从《' + work.title + '》的代表曲目开始听，再决定要不要从头循环整张作品。</p>' +
    '<ol class="pk-champion-tracks">' + tracksHtml + '</ol>' +
    '<div class="pk-champion-meta">' +
      '<div><span>发行公司</span><strong>' + (albumInfo.label || "待补充") + '</strong></div>' +
      '<div><span>曲目数量</span><strong>' + (albumInfo.trackCount ? albumInfo.trackCount + " 首" : "—") + '</strong></div>' +
      '<div><span>语言</span><strong>' + (albumInfo.language || "—") + '</strong></div>' +
    '</div>' +
    '<div class="pk-listen-actions"><button class="pk-listen-primary" type="button" data-pk-listen="' + work.id + '">去听冠军专辑 ↗</button><button type="button" data-pk-detail="' + work.id + '">查看完整档案</button></div>' +
  '</section>';
}

function getPkChampionPosterMeta() {
  var matches, records, finalMatch, champion, wins = 0, i;
  if (!pkTournament || pkTournament.winners.length < PK_MATCH_DEFS.length) return "本届 PK 冠军";
  matches = buildPkMatches(pkTournament);
  finalMatch = matches[4];
  champion = finalMatch ? findWork(finalMatch.winnerId) : null;
  if (!champion) return "本届 PK 冠军";
  records = getPkWinnerRecords(matches);
  for (i = 0; i < records.length; i++) {
    if (records[i].winner.id === champion.id) wins++;
  }
  return "本届 PK 冠军 · " + wins + " 胜登顶";
}

function buildPkResult(matches) {
  var records = getPkWinnerRecords(matches), finalRecord = records[records.length - 1], champion, runnerUp, championWins = 0,
      historyHtml = "", listenHtml = "", personalFactsHtml = "", favoriteLabel, ratingLabel,
      championCollected, championReview, championScore, championRated,
      i, record, onPath;
  if (!finalRecord) return "";
  champion = finalRecord.winner;
  runnerUp = finalRecord.loser;
  championCollected = isFavorite(champion.id);
  championReview = peekWorkReview(champion);
  championScore = getReviewScore(championReview);
  championRated = championScore !== null;
  favoriteLabel = championCollected ? "♥ 已收藏冠军" : "♡ 收藏冠军";
  ratingLabel = championRated ? "冠军评分 " + formatScoreValue(championScore) : "给冠军打分";
  if (championCollected) personalFactsHtml += '<span class="is-personal">♥ 已收藏</span>';
  if (championRated) personalFactsHtml += '<span class="is-personal">我的评分 ' + formatScoreValue(championScore) + '</span>';
  for (i = 0; i < records.length; i++) {
    if (records[i].winner.id === champion.id) championWins++;
  }
  listenHtml = buildPkListenCard(champion);
  for (i = 0; i < records.length; i++) {
    record = records[i];
    onPath = record.winner.id === champion.id;
    historyHtml += '<li class="pk-history-item' + (onPath ? " is-champion-path" : "") + '"><span class="pk-history-code">' + record.code + '</span><div><strong>《' + record.winner.title + '》</strong><small>' + record.roundInfo.short + ' · 击败《' + record.loser.title + '》</small></div></li>';
  }
  return '<div class="pk-result">' +
    '<section class="pk-result-hero" style="--champion-color:' + champion.color + '; --champion-cover:url(' + champion.cover + ');">' +
      '<div class="pk-result-copy"><p class="eyebrow">YOUR ALBUM CHAMPION</p><p class="pk-result-kicker">五场取舍之后，你的答案出现</p>' +
      '<h3>《' + champion.title + '》</h3><p>' + champion.concept + '</p>' +
      '<div class="pk-result-facts"><span>本届 PK 冠军</span><span>' + championWins + ' 胜登顶</span><span>' + champion.date + '</span><span>' + champion.typeText + '</span>' + personalFactsHtml + '<span>决赛击败《' + runnerUp.title + '》</span></div>' +
      '<div class="pk-result-actions"><button class="pk-result-primary" type="button" data-pk-poster="' + champion.id + '">生成冠军海报</button>' +
      '<button class="' + (championCollected ? "is-active" : "") + '" type="button" data-pk-favorite="' + champion.id + '" aria-pressed="' + championCollected + '">' + favoriteLabel + '</button>' +
      '<button class="' + (championRated ? "is-active" : "") + '" type="button" data-pk-rate="' + champion.id + '">' + ratingLabel + '</button>' +
      '<button type="button" data-pk-again>换签表再来</button></div></div>' +
      '<div class="pk-result-cover" role="img" aria-label="本届冠军《' + champion.title + '》"><span>FINAL WINNER</span><strong>' + champion.title + '</strong></div>' +
    '</section>' +
    '<div class="pk-result-grid">' + listenHtml +
      '<section class="pk-history-card"><div class="pk-panel-head"><span>MATCH LOG</span><strong>五场对决回顾</strong></div><ol class="pk-history-list">' + historyHtml + '</ol></section>' +
    '</div></div>';
}

function syncPkPersonalState() {
  if (currentView === "compare" && !compareView.hidden) renderCompare();
}

var lastSyncedPkSignature = null;
function syncPkResultIfChanged() {
  var sig = pkTournament.winners.join(",") + "|" + (pkTournament.seeds || []).join(",");
  if (lastSyncedPkSignature === null) { lastSyncedPkSignature = sig; return; }
  if (sig === lastSyncedPkSignature) return;
  lastSyncedPkSignature = sig;
  scheduleCloudSync(false);
}

function renderCompare() {
  var matches = buildPkMatches(pkTournament), currentIndex = -1, total = PK_MATCH_DEFS.length,
      completed = pkTournament.winners.length, i, match, info, leftBye, rightBye;
  for (i = 0; i < matches.length; i++) {
    if (!matches[i].winnerId) { currentIndex = i; break; }
  }
  savePkTournament();
  syncPkResultIfChanged();
  if (typeof window.renderPkCommunity === "function") window.renderPkCommunity();
  pkBracket.innerHTML = buildPkBracket(matches, currentIndex);
  undoCompare.hidden = completed === 0;
  restartCompare.textContent = completed === total ? "再抽一届" : "重新抽签";
  if (pkMyStatus) {
    if (completed === 0) {
      pkMyStatus.textContent = "你还没选过 PK · 这是为你抽好的本届签表";
      pkMyStatus.classList.add("is-empty");
    } else if (completed < total) {
      pkMyStatus.textContent = "你的 PK 进度：" + completed + " / " + total + " 场 · 只保留你自己的选择";
      pkMyStatus.classList.remove("is-empty");
    } else {
      var myChampion = findWork(matches[4] && matches[4].winnerId);
      pkMyStatus.textContent = "你的 PK 已完成 · 冠军《" + (myChampion ? myChampion.title : "—") + "》";
      pkMyStatus.classList.remove("is-empty");
    }
  }
  if (currentIndex === -1) {
    compareRound.textContent = "FINAL · " + total + " / " + total;
    compareStatusText.textContent = "五场取舍完成，点击「生成冠军海报」即可保存结果";
    compareProgress.style.width = "100%";
    compareStage.innerHTML = buildPkResult(matches);
    compareSummary.innerHTML = "";
    return;
  }
  match = matches[currentIndex];
  info = PK_ROUND_INFO[match.round];
  leftBye = match.leftNote === "签表轮空";
  rightBye = match.rightNote === "签表轮空";
  compareRound.textContent = PK_MATCH_DEFS[currentIndex].id.toUpperCase() + " · " + info.en + " · " + (currentIndex + 1) + " / " + total;
  compareStatusText.textContent = info.prompt;
  compareProgress.style.width = (currentIndex / total * 100) + "%";
  compareStage.innerHTML = buildCompareCard(match.left, match.round, getPkSeatLabel(match, "left"), leftBye) +
    '<div class="compare-vs"><span>VS</span><small>二选一</small></div>' +
    buildCompareCard(match.right, match.round, getPkSeatLabel(match, "right"), rightBye);
  compareSummary.innerHTML = buildPkRoundSummary(match);
}

function choosePkWinner(workId) {
  var match = getPkCurrentMatch();
  if (!match || !match.left || !match.right) return;
  if (match.left.id !== workId && match.right.id !== workId) return;
  pkTournament.winners.push(workId);
  renderCompare();
}

function undoPkWinner() {
  if (!pkTournament.winners.length) return;
  pkTournament.winners.pop();
  renderCompare();
}

function restartCompareTournament() {
  var completed = pkTournament.winners.length;
  if (completed >= PK_MATCH_DEFS.length) {
    if (!window.confirm("换签表再来会把本届战绩从「大家选出的冠亚军」榜单撤下，确定重新开始吗？")) return;
  } else if (completed > 0 && !window.confirm("重新抽签会清空当前 PK 进度，确定重新开始吗？")) return;
  pkTournament = createPkTournament();
  renderCompare();
}

function renderTimeline(list) {
  var range = getYearRange(), grouped = {}, visibleYears = [], html = '', i, year, events, work, expanded, collected, savedReview, score, rated;

  for (i = 0; i < list.length; i++) {
    work = list[i]; year = getWorkYear(work); if (!grouped[year]) grouped[year] = []; grouped[year].push(work);
    if (!visibleYears.includes(year)) visibleYears.push(year);
  }
  visibleYears.sort(function (a, b) { return a - b; });

  if (timelineExpandedWorkId && !list.some(function (item) { return item.id === timelineExpandedWorkId; })) timelineExpandedWorkId = null;

  if (list.length === 0) {
    timeline.innerHTML = '<li class="timeline-empty">当前搜索或筛选条件下没有可展示的作品。</li>';
    timelineMinimap.innerHTML = ''; timeline.style.setProperty('--timeline-fill', '0%'); return;
  }

  for (year = range.start; year <= range.end; year++) {
    events = grouped[year] || []; if (events.length === 0) continue;
    events.sort(function (a, b) { return a.date.localeCompare(b.date); });
    html += '<li class="timeline-year" data-year="' + year + '">';
    html += '<div class="timeline-year-label"><strong>' + year + '</strong><small>' + events.length + ' 项发行记录</small></div><div class="timeline-events">';
    for (i = 0; i < events.length; i++) {
      work = events[i]; expanded = timelineExpandedWorkId === work.id; collected = isFavorite(work.id);
      savedReview = peekWorkReview(work); score = getReviewScore(savedReview); rated = score !== null;
      html += '<article class="timeline-item ' + (expanded ? 'is-open' : '') + '" data-work-id="' + work.id + '" tabindex="0" aria-expanded="' + expanded + '" style="--item-color:' + work.color + '; --timeline-cover:url(\'' + work.cover + '\');">';
      html += '<div class="timeline-thumb" aria-hidden="true"></div><div class="timeline-item-body">';
      html += '<div class="timeline-item-meta"><time datetime="' + work.date.replace(/\./g, '-') + '">' + work.date.slice(5) + '</time><span>' + work.typeText + '</span></div>';
      html += '<div class="timeline-item-heading"><div><h3>' + work.title + '</h3><p>' + work.concept + '</p></div><span class="timeline-expand-icon" aria-hidden="true">+</span></div>';
      html += '<div class="timeline-expanded" id="timeline-details-' + work.slug + '"' + (expanded ? '' : ' hidden') + '>';
      html += '<div class="timeline-expanded-tags">' + buildItemsHtml(work.tags, 'span') + '</div>';
      html += '<div class="timeline-expanded-actions"><button type="button" data-action="story" data-id="' + work.id + '">专辑絮语</button><button type="button" data-action="listen" data-id="' + work.id + '">去听</button><button type="button" data-action="rate" data-id="' + work.id + '">' + (rated ? '评分 ' + formatScoreValue(score) : '打分') + '</button>';
      html += '<button class="fav ' + (collected ? 'active' : '') + '" type="button" data-action="favorite" data-id="' + work.id + '" aria-pressed="' + collected + '">' + (collected ? '♥ 已收藏' : '♡ 收藏') + '</button></div></div></div></article>';
    }
    html += '</div></li>';
  }

  timeline.innerHTML = html;
  timelineMinimap.innerHTML = visibleYears.map(function (navYear) { return '<button type="button" data-timeline-year="' + navYear + '">' + navYear + '</button>'; }).join('');
  setTimelineActiveYear(visibleYears[0]);
  window.requestAnimationFrame(updateTimelineScrollState);
}

function setTimelineActiveYear(year) {
  timelineView.querySelectorAll("[data-timeline-year]").forEach(function (button) {
    button.classList.toggle("active", button.getAttribute("data-timeline-year") === String(year));
  });
}

function scrollToTimelineYear(year) {
  var target = timeline.querySelector('.timeline-year[data-year="' + year + '"]');
  timelineJumpYear = String(year); setTimelineActiveYear(year);
  if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  window.clearTimeout(scrollToTimelineYear.timer);
  scrollToTimelineYear.timer = window.setTimeout(function () { timelineJumpYear = null; updateTimelineScrollState(); }, 1200);
}

function updateTimelineScrollState() {
  if (currentView !== "timeline" || timelineView.hidden) return;
  var rect = timeline.getBoundingClientRect(), anchor = window.innerHeight * 0.38;
  var progress = Math.max(0, Math.min(1, (anchor - rect.top) / Math.max(1, rect.height)));
  var years = timeline.querySelectorAll(".timeline-year"), activeYear = years.length ? years[0].getAttribute("data-year") : null, i;
  timeline.style.setProperty("--timeline-fill", (progress * 100) + "%");
  if (timelineJumpYear) { activeYear = timelineJumpYear; } else {
    for (i = 0; i < years.length; i++) {
      if (years[i].getBoundingClientRect().top <= anchor) activeYear = years[i].getAttribute("data-year");
    }
  }
  setTimelineActiveYear(activeYear);
}

function toggleTimelineCard(workId) {
  var open = timelineExpandedWorkId !== workId;
  timeline.querySelectorAll(".timeline-item").forEach(function (card) {
    var selected = card.getAttribute("data-work-id") === workId, expanded = selected && open;
    card.classList.toggle("is-open", expanded);
    card.setAttribute("aria-expanded", String(expanded));
    var panel = card.querySelector(".timeline-expanded");
    if (panel) panel.hidden = !expanded;
  });
  timelineExpandedWorkId = open ? workId : null;
}

function getFilteredWorks() {
  var keyword = searchInput.value.trim().toLowerCase(),
      list = [],
      i, j, work, text, matchFilter;

  for (i = 0; i < works.length; i++) {
    work = works[i];
    matchFilter = currentFilter === "all" ||
      (currentFilter === "favorites" ? isFavorite(work.id) : work.type === currentFilter);
    text = work.title + " " + work.date + " " + work.concept + " " + work.typeText;
    for (j = 0; j < work.tags.length; j++) {
      text += " " + work.tags[j];
    }
    if (work.trackList) text += " " + work.trackList.join(" ");
    if (matchFilter && text.toLowerCase().indexOf(keyword) !== -1) {
      list.push(work);
    }
  }

  return list;
}

function getMyRatedWorkCount() {
  var i, count = 0;
  for (i = 0; i < works.length; i++) {
    if (getReviewScore(peekWorkReview(works[i])) !== null) count++;
  }
  return count;
}

function renderRatingStatus() {
  var mine = getMyRatedWorkCount();
  if (!ratingStatus) return;
  ratingStatus.classList.toggle("is-rated", mine > 0);
  ratingStatus.textContent = mine === 0
    ? "你还没有打分 · 卡片与榜单上的分数是大家的平均分，点「打分」开始评"
    : "你已给 " + mine + " / " + works.length + " 张作品打分 · 卡片角标是大家的平均分，按钮里显示你的分数";
}

function renderWorks() {
  var keyword = searchInput.value.trim().toLowerCase(),
      list = getFilteredWorks(),
      html = "",
      i, work, collected, coverPosition, savedReview, score, rated, bestNew, stats, communityScore, displayScore;

  renderRatingStatus();
  resultCount.textContent = "显示 " + list.length + " / " + works.length + " 张作品";
  favCount.textContent = favorites.length;
  updatePosterStudio();
  clearFavorites.hidden = currentFilter !== "favorites" || favorites.length === 0;
  renderTimeline(list);
  renderRatings(list);

  if (list.length === 0) {
    if (currentFilter === "favorites" && favorites.length === 0 && !keyword) {
      workGrid.innerHTML = '<div class="empty"><strong>还没有收藏作品</strong><p>点击作品卡片中的“收藏”，喜欢的内容会集中显示在这里。</p><button type="button" data-action="show-all">浏览全部作品</button></div>';
    } else if (currentFilter === "favorites" && favorites.length > 0) {
      workGrid.innerHTML = '<div class="empty"><strong>没有匹配的收藏</strong><p>当前关键词没有匹配到你收藏的作品。</p><button type="button" data-action="clear-search">查看全部收藏</button></div>';
    } else {
      workGrid.innerHTML = '<div class="empty"><strong>没有找到作品</strong><p>换个关键词或筛选条件再试试。</p><button type="button" data-action="reset">清除筛选条件</button></div>';
    }
    bindCardButtons();
    return;
  }

  for (i = 0; i < list.length; i++) {
    work = list[i];
    collected = isFavorite(work.id);
    coverPosition = work.coverPosition || "center";
    savedReview = peekWorkReview(work);
    score = getReviewScore(savedReview);
    rated = score !== null;
    stats = getCommunityStats(work);
    communityScore = stats.average;
    displayScore = communityScore !== null ? communityScore : score;
    bestNew = Boolean(stats.bestNewCount > 0 || (rated && savedReview.bestNew));

    html += '<article class="card" id="work-' + work.slug + '" data-work-id="' + work.id + '" style="--color:' + work.color +
      '; --cover-image:url(\'' + work.cover + '\'); --cover-text:' + work.coverText +
      '; --cover-accent:' + work.coverAccent + '; --cover-overlay:' + work.coverOverlay +
      '; --cover-position:' + coverPosition + ';">';
    html += '<div class="cover"><small>CHAPTER ' + work.chapter + '</small><strong>' + work.title + '</strong>';
    if (displayScore !== null) {
      html += '<span class="card-score ' + (communityScore !== null ? 'is-community' : 'is-mine') + (bestNew ? ' is-best-new' : '') + '" aria-label="' +
        (communityScore !== null ? '大家平均分 ' : '我的评分 ') + formatScoreValue(displayScore) + ' 分' +
        (stats.count ? '，' + stats.count + ' 人评分' : '') + (rated ? '，我的评分 ' + formatScoreValue(score) + ' 分' : '') +
        (bestNew ? '，Best New Music' : '') + '">' +
        (bestNew ? RATING_CROWN_SVG : '') + '<span>' + formatScoreValue(displayScore) + '</span></span>';
    }
    html += '</div>';
    html += '<div class="body"><div class="meta"><time datetime="' + work.date.replace(/\./g, "-") + '">' + work.date + '</time><span>' + work.typeText + '</span></div>';
    html += '<h3>' + work.title + '</h3><p>' + work.concept + '</p>';
    html += '<div class="tags">' + buildItemsHtml(work.tags, "span") + '</div>';
    html += '<div class="actions"><button type="button" data-action="story" data-id="' + work.id + '">专辑絮语</button>';
    html += '<button class="listen-button" type="button" data-action="listen" data-id="' + work.id + '">去听 ↗</button>';
    html += '<button class="rate-button' + (rated ? " has-score" : "") + '" type="button" data-action="rate" data-id="' + work.id + '" aria-label="' + (rated ? "打开《" + work.title + "》的评分，当前 " + formatScoreValue(score) + " 分" : "给《" + work.title + "》打分") + '">' + (rated ? "评分 " + formatScoreValue(score) : "打分") + '</button>';
    html += '<button class="fav ' + (collected ? "active" : "") + '" type="button" data-action="favorite" data-id="' + work.id + '" aria-pressed="' + collected + '">';
    html += (collected ? "♥ 已收藏" : "♡ 收藏") + '</button>';
    html += '</div></div></article>';
  }

  workGrid.innerHTML = html;
  bindCardButtons();
}

function bindCardButtons() {
  var buttons = workGrid.getElementsByTagName("button"), i;
  for (i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", handleCardButtonClick);
  }
}

function handleCardButtonClick() {
  var action = this.getAttribute("data-action"),
      id = this.getAttribute("data-id");
  if (action === "story") openStory(id);
  if (action === "listen") openListenDialog(id);
  if (action === "rate") openReview(id);
  if (action === "favorite") toggleFavorite(id);
  if (action === "show-all") setFilter("all");
  if (action === "clear-search") {
    searchInput.value = "";
    renderWorks();
    searchInput.focus();
  }
  if (action === "reset") {
    searchInput.value = "";
    setFilter("all");
    searchInput.focus();
  }
}

function renderStoryPage() {
  dialogStory.textContent = storyPages[storyPageIndex];
  storyPage.textContent = (storyPageIndex + 1) + " / " + storyPages.length;
  prevStory.disabled = storyPageIndex === 0;
  nextStory.disabled = storyPageIndex === storyPages.length - 1;
  storyDialog.scrollTop = 0;
}

function openStory(workId, preserveUrl) {
  var work = findWork(workId);

  if (!work) return;

  storyDialog.style.setProperty("--dialog-cover", 'url("' + work.cover + '")');
  storyDialog.style.setProperty("--dialog-cover-position", work.coverPosition || "50% 0%");
  storyDialog.style.setProperty("--scroll-accent", work.color || "var(--accent)");

  activeWork = work;
  dialogChapter.textContent = "CHAPTER " + work.chapter;
  dialogTitle.textContent = work.title;
  dialogMeta.textContent = work.date + " · " + work.typeText;
  dialogConcept.textContent = work.concept;
  renderAlbumExtras(work);
  updatePosterButton(work);
  dialogListen.setAttribute("aria-label", "选择《" + work.title + "》的收听平台");
  storyPages = work.story;
  storyPageIndex = 0;
  renderStoryPage();
  dialogTags.innerHTML = buildItemsHtml(work.tags, "span");
  dialogTracks.innerHTML = buildItemsHtml(work.tracks, "li");
  if (!preserveUrl) syncWorkUrl(work);
  if (!storyDialog.open) storyDialog.showModal();
  storyDialog.scrollTop = 0;
}

function toggleFavorite(workId) {
  var index = favorites.indexOf(workId),
      wasFavorite = index !== -1,
      work = null,
      i;

  for (i = 0; i < works.length; i++) {
    if (works[i].id === workId) {
      work = works[i];
      break;
    }
  }
  if (!work) return;

  if (wasFavorite) {
    favorites.splice(index, 1);
  } else {
    favorites.push(workId);
  }
  saveFavorites();
  renderWorks();
  syncPkPersonalState();

  showToast(wasFavorite ? "已取消收藏《" + work.title + "》" : "已收藏《" + work.title + "》", "撤销", function () {
    var undoIndex = favorites.indexOf(workId);
    if (wasFavorite && undoIndex === -1) {
      favorites.push(workId);
    } else if (!wasFavorite && undoIndex !== -1) {
      favorites.splice(undoIndex, 1);
    }
    saveFavorites();
    renderWorks();
    syncPkPersonalState();
    showToast("已撤销收藏操作", null, null, work);
  }, work);
}

/* =========================================================
   Pitchfork 式评分：数据存取 / 评分页 / Lexie’s Pitchfork 评分榜 / 评分海报
   ========================================================= */
/* ---------- 云端共享评分：每人独立提交，汇总为社区平均分 ---------- */
function loadReviewClientId() {
  var id = "";
  try { id = localStorage.getItem(REVIEW_CLIENT_STORAGE_KEY) || ""; } catch (error) {}
  if (!id) {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      id = window.crypto.randomUUID();
    } else {
      id = "c-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
    }
    try { localStorage.setItem(REVIEW_CLIENT_STORAGE_KEY, id); } catch (error) {}
  }
  return id;
}

function getCloudLikeInfo(bucket, clientId) {
  var id, count = 0, liked = false, latest = 0;
  if (!bucket || typeof bucket !== "object") return { count: 0, liked: false, t: 0 };
  for (id in bucket) {
    if (!Object.prototype.hasOwnProperty.call(bucket, id)) continue;
    if (bucket[id] && bucket[id].v) {
      count++;
      if (id === clientId) liked = true;
    }
    if (id === clientId && bucket[id] && typeof bucket[id] === "object") {
      latest = Number(bucket[id].t) || 0;
    }
  }
  return { count: count, liked: liked, t: latest };
}

function toggleCloudLike(bucket, clientId) {
  var info = getCloudLikeInfo(bucket, clientId);
  bucket[clientId] = { v: info.liked ? 0 : 1, t: Math.max(Date.now(), info.t + 1) };
  return !info.liked;
}

function warnCloudReplyLimit() {
  var now = Date.now();
  if (now - cloudLimitWarnAt < 60000) return;
  cloudLimitWarnAt = now;
  showToast("回复数量已达上限（200 条），新回复暂未能同步，请稍后再试", null, null, null, 6000);
}

function compactReplyList(list) {
  var i, item, kept = [], cutoff = Date.now() - TOMBSTONE_TTL;
  if (!(list instanceof Array)) return list;
  for (i = 0; i < list.length; i++) {
    item = list[i];
    if (item && item.deleted && (Number(item.deletedAt) || 0) < cutoff) continue;
    kept.push(item);
  }
  return kept;
}

function appendCloudReply(bucket, key, item, limit) {
  var list = bucket[key], max = limit || CLOUD_REPLY_LIMIT;
  if (!list) { bucket[key] = []; list = bucket[key]; }
  bucket[key] = compactReplyList(list);
  list = bucket[key];
  if (list.length >= max) {
    warnCloudReplyLimit();
    return false;
  }
  list.push(item);
  return true;
}

function makeCloudItemId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") return window.crypto.randomUUID();
  return "n-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
}

function normalizeCloudReplies(data) {
  var result = {}, workId, list, i, item, clean;
  if (!data || typeof data !== "object") return result;
  for (workId in data) {
    if (!Object.prototype.hasOwnProperty.call(data, workId)) continue;
    if (!findWork(workId) || !(data[workId] instanceof Array)) continue;
    list = compactReplyList(data[workId]).slice(0, CLOUD_REPLY_LIMIT);
    for (i = 0; i < list.length; i++) {
      item = list[i];
      if (!item || typeof item !== "object") continue;
      if (typeof item.id !== "string" || !item.id || typeof item.target !== "string" || !item.target) continue;
      if (item.deleted) {
        clean = {
          id: item.id.slice(0, 60),
          target: item.target.slice(0, 80),
          owner: typeof item.owner === "string" ? item.owner.slice(0, 80) : "",
          deleted: true,
          deletedAt: Number(item.deletedAt) || 0
        };
      } else {
        if (typeof item.text !== "string" || !item.text.trim()) continue;
        clean = {
          id: item.id.slice(0, 60),
          target: item.target.slice(0, 80),
          owner: typeof item.owner === "string" ? item.owner.slice(0, 80) : "",
          author: typeof item.author === "string" ? item.author.slice(0, 40) : "",
          text: item.text.trim().slice(0, 200),
          createdAt: Number(item.createdAt) || 0
        };
      }
      if (!result[workId]) result[workId] = [];
      result[workId].push(clean);
    }
  }
  return result;
}

function normalizeNoteReplies(data) {
  var result = {}, noteId, list, i, item, clean;
  if (!data || typeof data !== "object") return result;
  for (noteId in data) {
    if (!Object.prototype.hasOwnProperty.call(data, noteId) || !(data[noteId] instanceof Array)) continue;
    list = compactReplyList(data[noteId]).slice(0, CLOUD_REPLY_LIMIT);
    for (i = 0; i < list.length; i++) {
      item = list[i];
      if (!item || typeof item !== "object") continue;
      if (typeof item.id !== "string" || !item.id || typeof item.target !== "string" || !item.target) continue;
      if (item.deleted) {
        clean = {
          id: item.id.slice(0, 60),
          target: item.target.slice(0, 80),
          owner: typeof item.owner === "string" ? item.owner.slice(0, 80) : "",
          deleted: true,
          deletedAt: Number(item.deletedAt) || 0
        };
      } else {
        if (typeof item.text !== "string" || !item.text.trim()) continue;
        clean = {
          id: item.id.slice(0, 60),
          target: item.target.slice(0, 80),
          owner: typeof item.owner === "string" ? item.owner.slice(0, 80) : "",
          author: typeof item.author === "string" ? item.author.slice(0, 20) : "",
          text: item.text.trim().slice(0, 200),
          createdAt: Number(item.createdAt) || 0
        };
      }
      if (!result[noteId]) result[noteId] = [];
      result[noteId].push(clean);
    }
  }
  return result;
}

function mergeCloudReplies(target, source) {
  var workId, list, i, j, item, found, changed = false, incomingAt, existingAt, compacted;
  if (!source || typeof source !== "object") return false;
  for (workId in source) {
    if (!Object.prototype.hasOwnProperty.call(source, workId)) continue;
    if (!(source[workId] instanceof Array)) continue;
    if (!target[workId]) { target[workId] = []; changed = true; }
    compacted = compactReplyList(target[workId]);
    if (compacted.length !== target[workId].length) { target[workId] = compacted; changed = true; }
    list = target[workId];
    for (i = 0; i < source[workId].length; i++) {
      item = source[workId][i];
      if (!item || !item.id) continue;
      if (item.deleted && (Number(item.deletedAt) || 0) < Date.now() - TOMBSTONE_TTL) continue;
      incomingAt = Number(item.deletedAt) || Number(item.createdAt) || 0;
      found = false;
      for (j = 0; j < list.length; j++) {
        if (list[j].id === item.id) {
          found = true;
          existingAt = Number(list[j].deletedAt) || Number(list[j].createdAt) || 0;
          if (incomingAt > existingAt || (item.deleted && !list[j].deleted && incomingAt >= existingAt)) {
            list[j] = item;
            changed = true;
          }
          break;
        }
      }
      if (!found) {
        if (list.length < CLOUD_REPLY_LIMIT) { list.push(item); changed = true; }
        else warnCloudReplyLimit();
      }
    }
  }
  return changed;
}

function getCloudReplyOwner() {
  if (!reviewClientId) reviewClientId = loadReviewClientId();
  return reviewClientId;
}

function markCloudReplyDeleted(bucket, key, replyId) {
  var list = bucket[key], i, item, now = Date.now();
  if (!list || !list.length) return false;
  for (i = 0; i < list.length; i++) {
    item = list[i];
    if (item && item.id === replyId && item.owner === getCloudReplyOwner() && !item.deleted) {
      bucket[key][i] = {
        id: item.id,
        target: item.target,
        owner: item.owner,
        deleted: true,
        deletedAt: Math.max(now, (Number(item.createdAt) || 0) + 1)
      };
      return true;
    }
  }
  return false;
}

function deleteMyReviewComment(workId) {
  var review = reviews[workId], now = Date.now(), owner = getCloudReplyOwner();
  var mine = cloudSubmissions[workId] && cloudSubmissions[workId][owner];
  var list = cloudReplies[workId], i, item, stamp;
  if (!review) return false;
  stamp = Math.max(now, (Number(mine && mine.updatedAt) || 0) + 1);
  review.comment = "";
  review.updatedAt = stamp;
  if (mine && !mine.deleted) {
    mine.comment = "";
    mine.updatedAt = stamp;
  }
  if (list && list.length) {
    for (i = 0; i < list.length; i++) {
      item = list[i];
      if (item && !item.deleted && item.target === owner) {
        list[i] = {
          id: item.id,
          target: item.target,
          owner: item.owner || "",
          deleted: true,
          deletedAt: Math.max(now, (Number(item.createdAt) || 0) + 1)
        };
      }
    }
  }
  if (reviewWork && reviewWork.id === workId) {
    reviewCommentInput.value = "";
    updateReviewCommentUI();
  }
  saveReviews();
  return true;
}

function deleteCloudSpeechOrShare(bucket, id) {
  var item = bucket[id];
  if (!item || item.deleted || item.owner !== getCloudReplyOwner()) return false;
  bucket[id] = {
    deleted: true,
    owner: item.owner,
    updatedAt: Math.max(Date.now(), (Number(item.updatedAt) || Number(item.createdAt) || 0) + 1)
  };
  return true;
}

function deleteCloudReplyFromUI(bucket, group, replyId, afterRender) {
  if (!markCloudReplyDeleted(bucket, group, replyId)) return;
  if (typeof afterRender === "function") afterRender();
  scheduleCloudSync(true);
  showToast("回复已删除，正在同步给所有人");
}

function normalizeCloudNotes(data) {
  var result = {}, id, item, workId;
  if (!data || typeof data !== "object") return result;
  for (id in data) {
    if (!Object.prototype.hasOwnProperty.call(data, id)) continue;
    item = data[id];
    if (!item || typeof item !== "object") continue;
    if (item.deleted) {
      result[id] = { id: id.slice(0, 60), owner: typeof item.owner === "string" ? item.owner.slice(0, 80) : "", deleted: true, updatedAt: Number(item.updatedAt) || 0 };
      continue;
    }
    if (typeof item.story !== "string" || !item.story.trim()) continue;
    workId = typeof item.workId === "string" ? item.workId : "";
    if (workId && !findWork(workId)) workId = "";
    result[id] = {
      id: id.slice(0, 60),
      owner: typeof item.owner === "string" ? item.owner.slice(0, 80) : "",
      title: typeof item.title === "string" ? item.title.trim().slice(0, 30) : "",
      author: typeof item.author === "string" ? item.author.trim().slice(0, 20) : "",
      when: typeof item.when === "string" ? item.when.trim().slice(0, 24) : "",
      workId: workId,
      quote: typeof item.quote === "string" ? item.quote.trim().slice(0, 80) : "",
      moods: item.moods instanceof Array ? item.moods.slice(0, 3).map(function (m) { return String(m).slice(0, 12); }) : [],
      story: item.story.trim().slice(0, ENCOUNTER_STORY_MAX),
      createdAt: Number(item.createdAt) || 0,
      updatedAt: Number(item.updatedAt) || 0
    };
  }
  return result;
}

function normalizeCloudNoteLikes(data) {
  var result = {}, id, bucket, clientId, value, time;
  if (!data || typeof data !== "object") return result;
  for (id in data) {
    if (!Object.prototype.hasOwnProperty.call(data, id)) continue;
    bucket = data[id];
    if (!bucket || typeof bucket !== "object") continue;
    result[id] = {};
    for (clientId in bucket) {
      if (!Object.prototype.hasOwnProperty.call(bucket, clientId) || !clientId) continue;
      value = bucket[clientId];
      if (value && typeof value === "object") {
        time = Number(value.t) || 0;
        result[id][clientId.slice(0, 80)] = { v: value.v ? 1 : 0, t: time };
      } else {
        result[id][clientId.slice(0, 80)] = { v: 1, t: Number(value) || 0 };
      }
    }
  }
  return result;
}

function mergeCloudNotes(target, source) {
  var id, incoming, existing, changed = false;
  if (!source || typeof source !== "object") return false;
  for (id in source) {
    if (!Object.prototype.hasOwnProperty.call(source, id)) continue;
    incoming = source[id];
    existing = target[id];
    if (!existing || (Number(incoming.updatedAt) || 0) > (Number(existing.updatedAt) || 0)) {
      target[id] = incoming;
      changed = true;
    }
  }
  return changed;
}

function mergeCloudNoteLikes(target, source) {
  var id, clientId, incoming, existing, changed = false;
  if (!source || typeof source !== "object") return false;
  for (id in source) {
    if (!Object.prototype.hasOwnProperty.call(source, id) || !source[id] || typeof source[id] !== "object") continue;
    if (!target[id]) { target[id] = {}; changed = true; }
    for (clientId in source[id]) {
      if (!Object.prototype.hasOwnProperty.call(source[id], clientId)) continue;
      incoming = source[id][clientId];
      existing = target[id][clientId];
      if (!existing || (Number(incoming.t) || 0) > (Number(existing.t) || 0)) {
        target[id][clientId] = incoming;
        changed = true;
      }
    }
  }
  return changed;
}

function normalizeCloudPkResults(data) {
  var result = {}, clientId, item, winners, i, id, champion, runnerUp;
  if (!data || typeof data !== "object") return result;
  for (clientId in data) {
    if (!Object.prototype.hasOwnProperty.call(data, clientId) || !clientId) continue;
    item = data[clientId];
    if (!item || typeof item !== "object") continue;
    if (item.deleted) {
      result[clientId.slice(0, 80)] = { deleted: true, updatedAt: Number(item.updatedAt) || 0 };
      continue;
    }
    if (!(item.winners instanceof Array) || item.winners.length < PK_MATCH_DEFS.length) continue;
    winners = [];
    for (i = 0; i < PK_MATCH_DEFS.length; i++) {
      id = item.winners[i];
      if (typeof id !== "string" || !findWork(id)) { winners = []; break; }
      winners.push(id);
    }
    if (!winners.length) continue;
    champion = typeof item.champion === "string" ? item.champion : winners[winners.length - 1];
    runnerUp = typeof item.runnerUp === "string" ? item.runnerUp : "";
    if (!findWork(champion) || !findWork(runnerUp) || champion === runnerUp) continue;
    result[clientId.slice(0, 80)] = {
      winners: winners,
      champion: champion,
      runnerUp: runnerUp,
      updatedAt: Number(item.updatedAt) || 0
    };
  }
  return result;
}

function normalizeCloudPkSpeeches(data) {
  var result = {}, id, item, workId;
  if (!data || typeof data !== "object") return result;
  for (id in data) {
    if (!Object.prototype.hasOwnProperty.call(data, id)) continue;
    item = data[id];
    if (!item || typeof item !== "object") continue;
    if (item.deleted) {
      result[id.slice(0, 60)] = { id: id.slice(0, 60), owner: typeof item.owner === "string" ? item.owner.slice(0, 80) : "", deleted: true, updatedAt: Number(item.updatedAt) || 0 };
      continue;
    }
    if (typeof item.text !== "string" || !item.text.trim()) continue;
    workId = typeof item.workId === "string" ? item.workId : "";
    if (workId && !findWork(workId)) workId = "";
    result[id.slice(0, 60)] = {
      id: id.slice(0, 60),
      owner: typeof item.owner === "string" ? item.owner.slice(0, 80) : "",
      author: typeof item.author === "string" ? item.author.trim().slice(0, 20) : "",
      workId: workId,
      text: item.text.trim().slice(0, 200),
      createdAt: Number(item.createdAt) || 0,
      updatedAt: Number(item.updatedAt) || 0
    };
  }
  return result;
}

function normalizeCloudPersonaShares(data) {
  var result = {}, id, item, personaKey;
  if (!data || typeof data !== "object") return result;
  for (id in data) {
    if (!Object.prototype.hasOwnProperty.call(data, id)) continue;
    item = data[id];
    if (!item || typeof item !== "object") continue;
    if (item.deleted) {
      result[id.slice(0, 60)] = { id: id.slice(0, 60), owner: typeof item.owner === "string" ? item.owner.slice(0, 80) : "", deleted: true, updatedAt: Number(item.updatedAt) || 0 };
      continue;
    }
    personaKey = typeof item.personaKey === "string" ? item.personaKey : "";
    if (PERSONA_RESULT_KEYS.indexOf(personaKey) === -1) continue;
    result[id.slice(0, 60)] = {
      id: id.slice(0, 60),
      owner: typeof item.owner === "string" ? item.owner.slice(0, 80) : "",
      author: typeof item.author === "string" ? item.author.trim().slice(0, 20) : "",
      personaKey: personaKey,
      quote: typeof item.quote === "string" ? item.quote.trim().slice(0, 120) : "",
      createdAt: Number(item.createdAt) || 0,
      updatedAt: Number(item.updatedAt) || 0
    };
  }
  return result;
}

function normalizeCloudCheckins(data) {
  var result = {}, ids = [], i, j, clientId, item, dates, day, workId, cleanDates, sorted;
  if (!data || typeof data !== "object") return result;
  for (clientId in data) {
    if (Object.prototype.hasOwnProperty.call(data, clientId) && clientId) ids.push(clientId);
  }
  ids.sort(function (a, b) {
    return (Number(data[b] && data[b].updatedAt) || 0) - (Number(data[a] && data[a].updatedAt) || 0);
  });
  ids = ids.slice(0, CHECKIN_MAX_VISITORS);
  for (i = 0; i < ids.length; i++) {
    clientId = ids[i].slice(0, 80);
    item = data[ids[i]];
    if (!item || typeof item !== "object" || !item.dates || typeof item.dates !== "object") continue;
    sorted = Object.keys(item.dates).filter(function (key) { return /^\d{4}-\d{2}-\d{2}$/.test(key); }).sort();
    sorted = sorted.slice(-CHECKIN_HISTORY_DAYS);
    cleanDates = {};
    for (j = 0; j < sorted.length; j++) {
      day = sorted[j];
      workId = typeof item.dates[day] === "string" ? item.dates[day] : "";
      if (workId && !findWork(workId)) workId = "";
      cleanDates[day] = workId;
    }
    dates = result[clientId] = { dates: cleanDates, updatedAt: Number(item.updatedAt) || 0 };
  }
  return result;
}

function normalizeCloudTrackLikes(data) {
  var result = {}, key, parts, work, index, bucket, clean = {}, clientId, value;
  if (!data || typeof data !== "object") return result;
  for (key in data) {
    if (!Object.prototype.hasOwnProperty.call(data, key)) continue;
    parts = String(key).split("::");
    if (parts.length !== 2) continue;
    work = findWork(parts[0]);
    index = Number(parts[1]);
    if (!work || !isFinite(index) || Math.floor(index) !== index || index < 0 || index >= getTrackList(work).length) continue;
    bucket = data[key];
    if (!bucket || typeof bucket !== "object") continue;
    clean = {};
    for (clientId in bucket) {
      if (!Object.prototype.hasOwnProperty.call(bucket, clientId) || !clientId) continue;
      value = bucket[clientId];
      if (!value || typeof value !== "object") continue;
      clean[clientId.slice(0, 80)] = { v: value.v ? 1 : 0, t: Number(value.t) || 0 };
    }
    if (Object.keys(clean).length) result[key] = clean;
  }
  return result;
}

function mergeCloudCheckins(target, source) {
  var clientId, day, incoming, existing, changed = false, ids, i;
  if (!source || typeof source !== "object") return false;
  for (clientId in source) {
    if (!Object.prototype.hasOwnProperty.call(source, clientId)) continue;
    incoming = source[clientId];
    if (!incoming || typeof incoming !== "object" || !incoming.dates || typeof incoming.dates !== "object") continue;
    existing = target[clientId];
    if (!existing || !existing.dates) {
      target[clientId] = { dates: Object.assign({}, incoming.dates), updatedAt: Number(incoming.updatedAt) || 0 };
      changed = true;
      continue;
    }
    if ((Number(incoming.updatedAt) || 0) > (Number(existing.updatedAt) || 0)) {
      for (day in incoming.dates) {
        if (!Object.prototype.hasOwnProperty.call(incoming.dates, day)) continue;
        if (existing.dates[day] !== incoming.dates[day]) { existing.dates[day] = incoming.dates[day]; changed = true; }
      }
      existing.updatedAt = Number(incoming.updatedAt) || 0;
      changed = true;
    }
  }
  ids = Object.keys(target);
  if (ids.length > CHECKIN_MAX_VISITORS) {
    ids.sort(function (a, b) { return (Number(target[b].updatedAt) || 0) - (Number(target[a].updatedAt) || 0); });
    for (i = CHECKIN_MAX_VISITORS; i < ids.length; i++) { delete target[ids[i]]; changed = true; }
  }
  return changed;
}

function pruneCheckinHistory() {
  var clientId, dates, sorted, i;
  for (clientId in cloudCheckins) {
    if (!Object.prototype.hasOwnProperty.call(cloudCheckins, clientId)) continue;
    dates = cloudCheckins[clientId] && cloudCheckins[clientId].dates;
    if (!dates || typeof dates !== "object") continue;
    sorted = Object.keys(dates).sort();
    for (i = 0; i < sorted.length - CHECKIN_HISTORY_DAYS; i++) delete dates[sorted[i]];
  }
}

function mergeCloudKeyedMap(target, source, maxItems) {
  var id, incoming, existing, changed = false, count;
  if (!source || typeof source !== "object") return false;
  for (id in source) {
    if (!Object.prototype.hasOwnProperty.call(source, id)) continue;
    incoming = source[id];
    existing = target[id];
    if (!existing || (Number(incoming.updatedAt) || 0) > (Number(existing.updatedAt) || 0)) {
      target[id] = incoming;
      changed = true;
    }
  }
  count = 0;
  for (id in target) {
    if (!Object.prototype.hasOwnProperty.call(target, id)) continue;
    count++;
    if (maxItems && count > maxItems) { delete target[id]; changed = true; }
  }
  return changed;
}

function normalizeCloudData(data) {
  var result = {
        version: 1, updatedAt: 0, submissions: {}, replies: {},
        notes: {}, noteLikes: {}, noteReplies: {},
        pkResults: {}, pkSpeeches: {}, pkSpeechLikes: {}, pkSpeechReplies: {},
        personaShares: {}, personaAffirms: {}, personaReplies: {},
        checkins: {}, trackLikes: {}
      }, workId, clientId, entry, work, tracks, i, value;
  if (!data || typeof data !== "object") return result;
  if (data.submissions && typeof data.submissions === "object") {
  for (workId in data.submissions) {
    if (!Object.prototype.hasOwnProperty.call(data.submissions, workId)) continue;
    work = findWork(workId);
    if (!work || !data.submissions[workId] || typeof data.submissions[workId] !== "object") continue;
    result.submissions[workId] = {};
    for (clientId in data.submissions[workId]) {
      if (!Object.prototype.hasOwnProperty.call(data.submissions[workId], clientId)) continue;
      entry = data.submissions[workId][clientId];
      if (!entry || typeof entry !== "object") continue;
      if (entry.deleted) {
        result.submissions[workId][clientId] = { deleted: true, updatedAt: Number(entry.updatedAt) || 0 };
        continue;
      }
      tracks = entry.tracks instanceof Array ? entry.tracks.slice(0, getTrackList(work).length) : [];
      for (i = 0; i < tracks.length; i++) {
        value = Number(tracks[i]);
        tracks[i] = isFinite(value) && value > 0 ? Math.min(10, Math.round(value * 10) / 10) : 0;
      }
      result.submissions[workId][clientId] = {
        author: typeof entry.author === "string" ? entry.author.slice(0, 40) : "",
        tracks: tracks,
        comment: typeof entry.comment === "string" ? entry.comment.slice(0, 500) : "",
        bestNew: Boolean(entry.bestNew),
        updatedAt: Number(entry.updatedAt) || 0
      };
    }
  }
  }
  result.updatedAt = Number(data.updatedAt) || 0;
  result.replies = normalizeCloudReplies(data.replies);
  result.notes = normalizeCloudNotes(data.notes);
  result.noteLikes = normalizeCloudNoteLikes(data.noteLikes);
  result.noteReplies = normalizeNoteReplies(data.noteReplies);
  result.pkResults = normalizeCloudPkResults(data.pkResults);
  result.pkSpeeches = normalizeCloudPkSpeeches(data.pkSpeeches);
  result.pkSpeechLikes = normalizeCloudNoteLikes(data.pkSpeechLikes);
  result.pkSpeechReplies = normalizeNoteReplies(data.pkSpeechReplies);
  result.personaShares = normalizeCloudPersonaShares(data.personaShares);
  result.personaAffirms = normalizeCloudNoteLikes(data.personaAffirms);
  result.personaReplies = normalizeNoteReplies(data.personaReplies);
  result.checkins = normalizeCloudCheckins(data.checkins);
  result.trackLikes = normalizeCloudTrackLikes(data.trackLikes);
  return result;
}

function mergeCloudSubmissions(target, source) {
  var workId, clientId, incoming, existing, changed = false, incomingAt, existingAt;
  if (!source || typeof source !== "object") return false;
  for (workId in source) {
    if (!Object.prototype.hasOwnProperty.call(source, workId) || !source[workId] || typeof source[workId] !== "object") continue;
    if (!target[workId]) { target[workId] = {}; changed = true; }
    for (clientId in source[workId]) {
      if (!Object.prototype.hasOwnProperty.call(source[workId], clientId)) continue;
      incoming = source[workId][clientId];
      existing = target[workId][clientId];
      incomingAt = Number(incoming && incoming.updatedAt) || 0;
      existingAt = Number(existing && existing.updatedAt) || 0;
      if (!existing || incomingAt > existingAt ||
          (incoming && incoming.deleted && existing && !existing.deleted && incomingAt >= existingAt)) {
        target[workId][clientId] = incoming;
        changed = true;
      }
    }
  }
  return changed;
}

function cloudRequestWithTimeout(url, options, timeoutMs) {
  var controller = typeof AbortController === "function" ? new AbortController() : null;
  var timer = null, opts = Object.assign({}, options || {});
  if (controller) {
    opts.signal = controller.signal;
    timer = window.setTimeout(function () { controller.abort(); }, timeoutMs || 12000);
  }
  return fetch(url, opts).then(function (response) {
    if (timer) window.clearTimeout(timer);
    if (!response.ok) throw new Error("HTTP " + response.status);
    return response.json();
  }, function (error) {
    if (timer) window.clearTimeout(timer);
    throw error;
  });
}

function cloudFetchReviews() {
  return cloudRequestWithTimeout(CLOUD_REVIEW_URL + "?t=" + Date.now(),
    { method: "GET", cache: "no-store" }, 15000).then(function (data) {
    return normalizeCloudData(data);
  }).catch(function (error) {
    console.warn("云端读取超时，正在重试", error);
    return cloudRequestWithTimeout(CLOUD_REVIEW_URL + "?t=" + Date.now(),
      { method: "GET", cache: "no-store" }, 20000).then(function (data) {
      return normalizeCloudData(data);
    });
  });
}

function cloudWriteReviews(payload) {
  var body = JSON.stringify(payload);
  var bytes = typeof TextEncoder === "function" ? new TextEncoder().encode(body).length : body.length;
  if (bytes > CLOUD_MAX_BYTES) {
    var now = Date.now();
    if (now - cloudCapacityWarnAt > 120000) {
      cloudCapacityWarnAt = now;
      showToast("云端空间接近上限（96 KB），本次内容未同步，已保留在本地", null, null, null, 7000);
    }
    return Promise.reject(new Error("云端容量超限"));
  }
  return cloudRequestWithTimeout(CLOUD_REVIEW_URL, {
    method: "PUT",
    cache: "no-store",
    headers: { "Content-Type": "application/json", "X-Bin-Key": CLOUD_REVIEW_KEY },
    body: body
  }, 25000);
}

function syncLocalReviewsToCloud() {
  var i, work, review, mine, old, same, stamp;
  if (!reviewClientId) reviewClientId = loadReviewClientId();
  for (i = 0; i < works.length; i++) {
    work = works[i];
    review = reviews[work.id];
    if (!cloudSubmissions[work.id]) cloudSubmissions[work.id] = {};
    old = cloudSubmissions[work.id][reviewClientId];
    if (review && getRatedTrackCount(review) > 0) {
      mine = {
        author: reviewAuthor,
        tracks: review.tracks.slice(0, getTrackList(work).length),
        comment: review.comment || "",
        bestNew: Boolean(review.bestNew)
      };
      same = old && !old.deleted && old.author === mine.author && old.comment === mine.comment &&
        old.bestNew === mine.bestNew && (old.tracks || []).join(",") === mine.tracks.join(",");
      if (!same) {
        stamp = Math.max(Number(review.updatedAt) || 0, (Number(old && old.updatedAt) || 0) + 1);
        mine.updatedAt = stamp;
        review.updatedAt = stamp;
        cloudSubmissions[work.id][reviewClientId] = mine;
      }
    } else if (old && !old.deleted) {
      stamp = Math.max(Date.now(), (Number(old.updatedAt) || 0) + 1);
      cloudSubmissions[work.id][reviewClientId] = { deleted: true, updatedAt: stamp };
    }
  }
}

function syncLocalPkToCloud() {
  if (!reviewClientId) reviewClientId = loadReviewClientId();
  var matches = buildPkMatches(pkTournament), existing = cloudPkResults[reviewClientId], completed, champion, runnerUp, finalMatch, stamp;
  completed = pkTournament.winners.length >= PK_MATCH_DEFS.length && matches[4] && matches[4].winnerId && matches[4].left && matches[4].right;
  if (completed) {
    champion = matches[4].winnerId;
    finalMatch = matches[4];
    runnerUp = finalMatch.left.id === champion ? finalMatch.right.id : finalMatch.left.id;
    if (!existing || existing.deleted || existing.champion !== champion || existing.runnerUp !== runnerUp ||
        (existing.winners || []).join(",") !== pkTournament.winners.join(",")) {
      stamp = Math.max(Date.now(), (Number(existing && existing.updatedAt) || 0) + 1);
      cloudPkResults[reviewClientId] = {
        winners: pkTournament.winners.slice(),
        champion: champion,
        runnerUp: runnerUp,
        updatedAt: stamp
      };
    }
    return;
  }
  if (existing && !existing.deleted) {
    cloudPkResults[reviewClientId] = {
      deleted: true,
      updatedAt: Math.max(Date.now(), (Number(existing.updatedAt) || 0) + 1)
    };
  }
}

function setCloudSyncStatus(state, message) {
  var previous = cloudSyncState;
  cloudSyncState = state;
  if (message) cloudSyncMessage = message;
  if (reviewDialog && reviewDialog.open && cloudSyncMessage) {
    setReviewStatus(cloudSyncMessage, state === "saved");
  }
  if (state === "error" && previous !== "error") {
    var now = Date.now();
    if (now - cloudErrorToastAt > 60000) {
      cloudErrorToastAt = now;
      showToast("云端同步失败，内容已暂存当前浏览器，稍后自动重试", null, null, null, 7000);
    }
  } else if (state === "saved" && previous === "error") {
    showToast("已重新同步到云端", null, null, null);
  }
}

function pruneDeletedCommunityAttachments() {
  var key, id;
  for (key in cloudNotes) {
    if (Object.prototype.hasOwnProperty.call(cloudNotes, key) && cloudNotes[key] && cloudNotes[key].deleted) {
      delete cloudNoteLikes[key];
      delete cloudNoteReplies[key];
    }
  }
  for (key in cloudPkSpeeches) {
    if (Object.prototype.hasOwnProperty.call(cloudPkSpeeches, key) && cloudPkSpeeches[key] && cloudPkSpeeches[key].deleted) {
      delete cloudPkSpeechLikes[key];
      delete cloudPkSpeechReplies[key];
    }
  }
  for (key in cloudPersonaShares) {
    if (Object.prototype.hasOwnProperty.call(cloudPersonaShares, key) && cloudPersonaShares[key] && cloudPersonaShares[key].deleted) {
      delete cloudPersonaAffirms[key];
      delete cloudPersonaReplies[key];
    }
  }
}

function pruneOldTombstones() {
  var cutoff = Date.now() - TOMBSTONE_TTL, key, id, item, list, i, workId, clientId;
  for (key in cloudNotes) {
    if (Object.prototype.hasOwnProperty.call(cloudNotes, key) && cloudNotes[key].deleted && (Number(cloudNotes[key].updatedAt) || 0) < cutoff) {
      delete cloudNotes[key];
      delete cloudNoteLikes[key];
      delete cloudNoteReplies[key];
    }
  }
  for (key in cloudPkSpeeches) {
    if (Object.prototype.hasOwnProperty.call(cloudPkSpeeches, key) && cloudPkSpeeches[key].deleted && (Number(cloudPkSpeeches[key].updatedAt) || 0) < cutoff) {
      delete cloudPkSpeeches[key];
      delete cloudPkSpeechLikes[key];
      delete cloudPkSpeechReplies[key];
    }
  }
  for (key in cloudPersonaShares) {
    if (Object.prototype.hasOwnProperty.call(cloudPersonaShares, key) && cloudPersonaShares[key].deleted && (Number(cloudPersonaShares[key].updatedAt) || 0) < cutoff) {
      delete cloudPersonaShares[key];
      delete cloudPersonaAffirms[key];
      delete cloudPersonaReplies[key];
    }
  }
  for (clientId in cloudPkResults) {
    if (Object.prototype.hasOwnProperty.call(cloudPkResults, clientId) && cloudPkResults[clientId].deleted &&
        (Number(cloudPkResults[clientId].updatedAt) || 0) < cutoff) {
      delete cloudPkResults[clientId];
    }
  }
  for (workId in cloudSubmissions) {
    if (!Object.prototype.hasOwnProperty.call(cloudSubmissions, workId)) continue;
    for (clientId in cloudSubmissions[workId]) {
      item = cloudSubmissions[workId][clientId];
      if (item && item.deleted && (Number(item.updatedAt) || 0) < cutoff) delete cloudSubmissions[workId][clientId];
    }
  }
  for (key in cloudReplies) {
    if (Object.prototype.hasOwnProperty.call(cloudReplies, key)) {
      list = compactReplyList(cloudReplies[key]);
      cloudReplies[key] = list;
    }
  }
  var replyBuckets = [cloudNoteReplies, cloudPkSpeechReplies, cloudPersonaReplies];
  for (i = 0; i < replyBuckets.length; i++) {
    for (key in replyBuckets[i]) {
      if (Object.prototype.hasOwnProperty.call(replyBuckets[i], key)) {
        replyBuckets[i][key] = compactReplyList(replyBuckets[i][key]);
      }
    }
  }
  pruneCheckinHistory();
}

function applyRemoteCloudData(remote) {
  var changed = false;
  if (!remote || typeof remote !== "object") return changed;
  if (mergeCloudSubmissions(cloudSubmissions, remote.submissions)) changed = true;
  if (mergeCloudReplies(cloudReplies, remote.replies)) changed = true;
  if (mergeCloudNotes(cloudNotes, remote.notes)) changed = true;
  if (mergeCloudNoteLikes(cloudNoteLikes, remote.noteLikes)) changed = true;
  if (mergeCloudReplies(cloudNoteReplies, remote.noteReplies)) changed = true;
  if (mergeCloudKeyedMap(cloudPkResults, remote.pkResults, 400)) changed = true;
  if (mergeCloudKeyedMap(cloudPkSpeeches, remote.pkSpeeches, 200)) changed = true;
  if (mergeCloudNoteLikes(cloudPkSpeechLikes, remote.pkSpeechLikes)) changed = true;
  if (mergeCloudReplies(cloudPkSpeechReplies, remote.pkSpeechReplies)) changed = true;
  if (mergeCloudKeyedMap(cloudPersonaShares, remote.personaShares, 200)) changed = true;
  if (mergeCloudNoteLikes(cloudPersonaAffirms, remote.personaAffirms)) changed = true;
  if (mergeCloudReplies(cloudPersonaReplies, remote.personaReplies)) changed = true;
  if (mergeCloudCheckins(cloudCheckins, remote.checkins)) changed = true;
  if (mergeCloudNoteLikes(cloudTrackLikes, remote.trackLikes)) changed = true;
  pruneDeletedCommunityAttachments();
  return changed;
}

function buildCloudPayload() {
  return {
    version: 1,
    updatedAt: Date.now(),
    submissions: cloudSubmissions,
    replies: cloudReplies,
    notes: cloudNotes,
    noteLikes: cloudNoteLikes,
    noteReplies: cloudNoteReplies,
    pkResults: cloudPkResults,
    pkSpeeches: cloudPkSpeeches,
    pkSpeechLikes: cloudPkSpeechLikes,
    pkSpeechReplies: cloudPkSpeechReplies,
    personaShares: cloudPersonaShares,
    personaAffirms: cloudPersonaAffirms,
    personaReplies: cloudPersonaReplies,
    checkins: cloudCheckins,
    trackLikes: cloudTrackLikes
  };
}

function cloudDataHasContent(data) {
  var key;
  if (!data || typeof data !== "object") return false;
  for (key in data) {
    if (Object.prototype.hasOwnProperty.call(data, key) && data[key] && typeof data[key] === "object" && Object.keys(data[key]).length) return true;
  }
  return false;
}

function cloudSync(options) {
  options = options || {};
  if (options.verify) cloudDirty = true;
  if (cloudSyncBusy) { cloudSyncQueued = true; return Promise.resolve(); }
  cloudSyncBusy = true;
  setCloudSyncStatus("syncing", options.readOnly || !cloudDirty ? "正在读取云端内容…" : "正在同步到云端，所有人可见…");

  var chain = cloudFetchReviews().then(function (remote) {
    if (options.readOnly || !cloudDirty) {
      applyRemoteCloudData(remote);
      pruneOldTombstones();
      return;
    }
    var remoteHadContent = cloudDataHasContent(remote);
    var beforeStamp = Number(remote.updatedAt) || 0;
    applyRemoteCloudData(remote);
    syncLocalReviewsToCloud();
    syncLocalPkToCloud();
    pruneOldTombstones();
    var verify = options.verify
      ? cloudFetchReviews().then(function (latest) {
          if ((Number(latest.updatedAt) || 0) > beforeStamp) {
            applyRemoteCloudData(latest);
            syncLocalReviewsToCloud();
            syncLocalPkToCloud();
            pruneOldTombstones();
          }
        }).catch(function (error) {
          console.warn("云端写入前复查失败，继续按已合并快照写入", error);
        })
      : Promise.resolve();
    return verify.then(function () {
      var payload = buildCloudPayload();
      if (remoteHadContent && !cloudDataHasContent(payload)) {
        throw new Error("云端数据保护：拒绝用空快照覆盖非空云端");
      }
      return cloudWriteReviews(payload);
    });
  }).then(function () {
    cloudDirty = false;
    var time = new Date(), pad = function (n) { return n < 10 ? "0" + n : String(n); };
    setCloudSyncStatus("saved", "已同步到云端 · " + pad(time.getHours()) + ":" + pad(time.getMinutes()) + " · 所有人可见");
    renderAllRatingViews();
  }).catch(function (error) {
    console.warn("云端评分同步失败", error);
    setCloudSyncStatus("error", "云端同步失败，评分已暂存当前浏览器，稍后自动重试。");
    if (!options.silent) showToast("云端同步失败，评分已暂存本地", null, null, null, 7000);
  }).then(function () {
    cloudSyncBusy = false;
    if (cloudSyncQueued) {
      cloudSyncQueued = false;
      cloudSync({ silent: true });
    }
  });
  return chain;
}

function scheduleCloudSync(immediate) {
  cloudDirty = true;
  window.clearTimeout(cloudSyncTimer);
  if (immediate) {
    cloudSync({ silent: false, verify: true });
  } else {
    cloudSyncTimer = window.setTimeout(function () { cloudSync({ silent: true, verify: false }); }, 900);
  }
}

function pollCloudReviews() {
  if (document.hidden || cloudSyncBusy || importInProgress) return;
  cloudFetchReviews().then(function (remote) {
    var changed = applyRemoteCloudData(remote);
    pruneOldTombstones();
    if (changed) renderAllRatingViews();
  }).catch(function (error) {
    console.warn("云端评分拉取失败", error);
  });
}

function initCloudReviews() {
  reviewClientId = loadReviewClientId();
  cloudSync({ silent: true, readOnly: true });
  window.setInterval(pollCloudReviews, CLOUD_SYNC_INTERVAL);
  window.addEventListener("focus", pollCloudReviews);
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) pollCloudReviews();
  });
}

function getCommunityStats(work) {
  var bucket = cloudSubmissions[work.id], clientId, entry, count = 0, total = 0,
      trackTotals = [], trackCounts = [], bestNewCount = 0, comments = [],
      trackList = getTrackList(work), i, j, score;
  for (i = 0; i < trackList.length; i++) { trackTotals.push(0); trackCounts.push(0); }
  if (bucket) {
    for (clientId in bucket) {
      if (!Object.prototype.hasOwnProperty.call(bucket, clientId)) continue;
      entry = bucket[clientId];
      if (!entry || entry.deleted) continue;
      score = getReviewScore(entry);
      if (score === null) continue;
      count++;
      total += score;
      if (entry.bestNew) bestNewCount++;
      for (j = 0; j < trackList.length; j++) {
        if (entry.tracks[j] > 0) { trackTotals[j] += entry.tracks[j]; trackCounts[j]++; }
      }
      if (entry.comment && entry.comment.trim()) {
        comments.push({
          clientId: clientId,
          author: entry.author || "未署名",
          comment: entry.comment.trim(),
          score: score,
          updatedAt: Number(entry.updatedAt) || 0,
          mine: clientId === reviewClientId
        });
      }
    }
  }
  comments.sort(function (a, b) { return b.updatedAt - a.updatedAt; });
  return {
    count: count,
    average: count ? Math.round((total / count) * 100) / 100 : null,
    trackAverages: trackTotals.map(function (sum, idx) {
      return trackCounts[idx] ? Math.round((sum / trackCounts[idx]) * 10) / 10 : 0;
    }),
    trackCounts: trackCounts,
    bestNewCount: bestNewCount,
    comments: comments
  };
}

function getWorkReplies(workId, targetClientId) {
  var list = cloudReplies[workId] || [], out = [], i;
  for (i = 0; i < list.length; i++) {
    if (!list[i].deleted && list[i].target === targetClientId) out.push(list[i]);
  }
  out.sort(function (a, b) { return (Number(a.createdAt) || 0) - (Number(b.createdAt) || 0); });
  return out;
}

function renderAllRatingViews() {
  renderWorks();
  if (currentView === "ratings") renderRatings(getFilteredWorks());
  if (currentView === "compare") renderCompare();
  if (reviewDialog && reviewDialog.open && reviewWork) updateReviewUI(false);
  if (typeof window.renderPkCommunity === "function") window.renderPkCommunity();
  if (typeof window.renderEncounterCommunity === "function") window.renderEncounterCommunity();
  if (typeof window.renderPersonaCommunity === "function") window.renderPersonaCommunity();
  if (typeof window.renderCheckinCommunity === "function") window.renderCheckinCommunity();
  if (typeof window.renderTrackHeartCommunity === "function") window.renderTrackHeartCommunity();
  if (typeof window.renderBlindQuiz === "function") window.renderBlindQuiz();
}

function loadReviews() {
  try {
    var saved = JSON.parse(localStorage.getItem(REVIEW_STORAGE_KEY) || "{}"),
        teenageReview, temp;

    if (!saved || typeof saved !== "object" || saved instanceof Array) return {};

    // 曲目顺序校正：旧版曾把 POP GIRL（06）与 LIKE U（07）颠倒。
    // 旧存档的分数按位置存储，这里交换一次并写入版本号，避免老用户已打的分数跟着错位。
    teenageReview = saved["Teenage Ramble"];
    if (teenageReview && typeof teenageReview === "object" && teenageReview.tracks instanceof Array && teenageReview.trackOrderVersion !== 2) {
      temp = teenageReview.tracks[5];
      teenageReview.tracks[5] = teenageReview.tracks[6];
      teenageReview.tracks[6] = temp;
      teenageReview.trackOrderVersion = 2;
      try {
        localStorage.setItem(REVIEW_STORAGE_KEY, JSON.stringify(saved));
      } catch (error) {
        console.warn("评分顺序迁移保存失败", error);
      }
    }
    return saved;
  } catch (error) {
    return {};
  }
}

function saveReviews() {
  try {
    localStorage.setItem(REVIEW_STORAGE_KEY, JSON.stringify(reviews));
  } catch (error) {
    console.warn("评分保存失败", error);
  }
  notifyPersonalDataChanged();
  scheduleCloudSync(false);
}

function loadReviewAuthor() {
  try {
    return localStorage.getItem(REVIEW_AUTHOR_STORAGE_KEY) || "";
  } catch (error) {
    return "";
  }
}

function saveReviewAuthor(value) {
  try {
    localStorage.setItem(REVIEW_AUTHOR_STORAGE_KEY, value);
  } catch (error) {
    console.warn("署名保存失败", error);
  }
}

function escapeReviewHtml(value) {
  return String(value).replace(/[&<>"']/g, function (char) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
  });
}

function hasCjk(value) {
  return /[\u3400-\u9fff]/.test(String(value));
}

function getTrackList(work) {
  if (work && work.trackList && work.trackList.length) return work.trackList;
  return work && work.tracks ? work.tracks : [];
}

function createEmptyReview(work) {
  return {
    tracks: getTrackList(work).map(function () { return 0; }),
    comment: "",
    bestNew: false,
    updatedAt: 0,
    trackOrderVersion: 2
  };
}

function normalizeReview(work, stored) {
  var review = createEmptyReview(work), i, value;
  if (stored && typeof stored === "object") {
    if (stored.tracks instanceof Array) {
      for (i = 0; i < review.tracks.length; i++) {
        value = Number(stored.tracks[i]);
        review.tracks[i] = isFinite(value) && value > 0 ? Math.min(10, Math.round(value * 10) / 10) : 0;
      }
    }
    review.comment = typeof stored.comment === "string" ? stored.comment : "";
    review.bestNew = Boolean(stored.bestNew);
    review.updatedAt = Number(stored.updatedAt) || 0;
    review.trackOrderVersion = 2;
  }
  return review;
}

function ensureWorkReview(work) {
  var review = normalizeReview(work, reviews[work.id]);
  reviews[work.id] = review;
  return review;
}

function peekWorkReview(work) {
  if (!work || !reviews[work.id]) return null;
  return normalizeReview(work, reviews[work.id]);
}

function getRatedTrackCount(review) {
  var count = 0, i;
  if (!review) return 0;
  for (i = 0; i < review.tracks.length; i++) {
    if (review.tracks[i] > 0) count++;
  }
  return count;
}

function getReviewScore(review) {
  var total = 0, count = 0, i;
  if (!review) return null;
  for (i = 0; i < review.tracks.length; i++) {
    if (review.tracks[i] > 0) {
      total += review.tracks[i];
      count++;
    }
  }
  return count ? Math.round((total / count) * 10) / 10 : null;
}

function formatScoreValue(score) {
  if (score === null || typeof score === "undefined") return "0.0";
  return score === 10 ? "10" : score.toFixed(1);
}

function formatReviewTime(timestamp) {
  var date = new Date(timestamp), pad;
  if (!timestamp) return "";
  pad = function (value) { return value < 10 ? "0" + value : String(value); };
  return date.getFullYear() + "." + pad(date.getMonth() + 1) + "." + pad(date.getDate()) + " " + pad(date.getHours()) + ":" + pad(date.getMinutes());
}

function setReviewStatus(message, saved) {
  reviewSaveStatus.textContent = message;
  reviewSaveStatus.classList.toggle("is-saved", Boolean(saved));
}

function updateReviewByline() {
  var name = reviewAuthor.trim();
  reviewByline.textContent = "By " + (name || "未署名");
  reviewByline.title = name ? "当前署名：" + name : "可在上方填写署名";
}

function updateReviewCommentUI() {
  var length = reviewCommentInput.value.length;
  reviewCharCount.textContent = length + " / 500";
  reviewCharCount.classList.toggle("is-warning", length > 500);
}

function renderReviewTrackList() {
  var work = reviewWork, review = work ? reviews[work.id] : null, trackList, html = "", i, value, high, name;

  if (!work || !review) return;
  trackList = getTrackList(work);
  for (i = 0; i < trackList.length; i++) {
    value = review.tracks[i] || 0;
    high = value >= 8;
    name = escapeReviewHtml(trackList[i]);
    html += '<div class="review-track' + (value > 0 ? " has-score" : "") + (high ? " is-high" : "") + '" data-track-index="' + i + '">';
    html += '<span class="review-track-number">' + ("0" + (i + 1)).slice(-2) + '</span>';
    html += '<div class="review-track-info"><p class="review-track-name">' + name + '</p><p class="review-track-artist">刘柏辛Lexie</p></div>';
    html += '<div class="review-slider-wrap"><input class="review-range" type="range" min="0" max="10" step="0.1" value="' + value.toFixed(1) + '" style="--fill:' + (value * 10) + '%" aria-label="' + name + ' 的曲目评分"></div>';
    html += '<input class="review-score-input" type="number" min="0" max="10" step="0.1" inputmode="decimal" value="' + value.toFixed(1) + '" aria-label="' + name + ' 的曲目评分（0 到 10）">';
    html += '</div>';
  }
  reviewTrackList.innerHTML = html;
}

function pulseReviewScore() {
  reviewScoreDisplay.classList.remove("is-pulse");
  void reviewScoreDisplay.offsetWidth;
  reviewScoreDisplay.classList.add("is-pulse");
  window.clearTimeout(reviewPulseTimer);
  reviewPulseTimer = window.setTimeout(function () {
    reviewScoreDisplay.classList.remove("is-pulse");
  }, 420);
}

function captureReplyDraft() {
  if (!reviewCommunityComments) return;
  var form = reviewCommunityComments.querySelector(".review-reply-form"),
      authorField = form ? form.querySelector(".review-reply-author") : null,
      textField = form ? form.querySelector(".review-reply-text") : null;
  if (authorField) replyUiState.author = authorField.value;
  if (textField) replyUiState.text = textField.value;
}

function handleReplySubmit(form) {
  var target = form.getAttribute("data-reply-target"),
      authorField = form.querySelector(".review-reply-author"),
      textField = form.querySelector(".review-reply-text"),
      work = reviewWork,
      author = authorField ? authorField.value.trim().slice(0, 40) : "",
      text = textField ? textField.value.trim() : "",
      id;
  if (!work || !target) return;
  if (!text) {
    replyUiState.message = "先写点内容再发送。";
    renderReviewCommunity(work);
    return;
  }
  id = window.crypto && typeof window.crypto.randomUUID === "function"
    ? window.crypto.randomUUID()
    : "r-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
  if (!appendCloudReply(cloudReplies, work.id, {
    id: id,
    target: target,
    owner: getCloudReplyOwner(),
    author: author || "未署名",
    text: text.slice(0, 200),
    createdAt: Date.now()
  })) {
    replyUiState.message = "回复已达上限，暂未能发送。";
    renderReviewCommunity(work);
    return;
  }
  replyUiState = { target: "", author: author, text: "", message: "" };
  renderReviewCommunity(work);
  scheduleCloudSync(true);
  setReviewStatus("回复已发送，正在同步给所有人…", false);
}

function renderReviewCommunity(work) {
  var stats, trackList, i, j, html = "", remarks = "", pager = "", replies, reply, comment, target, open, replyAuthor, countLabel,
      totalPages, start, end, pageComments, page, lastSkipped;
  if (!reviewCommunityBox || !work) return;
  if (communityCommentWorkId !== work.id) {
    communityCommentWorkId = work.id;
    communityCommentPage = 1;
  }
  stats = getCommunityStats(work);
  if (!stats.count) {
    reviewCommunityBox.hidden = true;
    replyUiState.target = "";
    if (reviewCommunityPager) {
      reviewCommunityPager.innerHTML = "";
      reviewCommunityPager.hidden = true;
    }
    return;
  }
  captureReplyDraft();
  reviewCommunityBox.hidden = false;
  reviewCommunityScore.textContent = stats.average.toFixed(2) + " / 10";
  reviewCommunityCount.textContent = stats.count + " 人已评分" + (stats.bestNewCount ? " · " + stats.bestNewCount + " 人标为 BEST NEW" : "");
  trackList = getTrackList(work);
  for (i = 0; i < trackList.length; i++) {
    if (!stats.trackCounts[i]) continue;
    html += '<div class="review-community-track"><span>' + escapeReviewHtml(trackList[i]) + '</span>' +
      '<div class="review-community-bar"><i style="width:' + (stats.trackAverages[i] * 10) + '%"></i></div>' +
      '<strong>' + formatScoreValue(stats.trackAverages[i]) + '</strong></div>';
  }
  reviewCommunityTracks.innerHTML = html;

  totalPages = Math.max(1, Math.ceil(stats.comments.length / COMMUNITY_COMMENTS_PER_PAGE));
  communityCommentPage = Math.min(Math.max(1, communityCommentPage), totalPages);
  page = communityCommentPage;
  start = (page - 1) * COMMUNITY_COMMENTS_PER_PAGE;
  end = Math.min(start + COMMUNITY_COMMENTS_PER_PAGE, stats.comments.length);
  pageComments = stats.comments.slice(start, end);

  for (i = 0; i < pageComments.length; i++) {
    comment = pageComments[i];
    target = escapeReviewHtml(comment.clientId);
    replies = getWorkReplies(work.id, comment.clientId);
    open = replyUiState.target === comment.clientId;
    remarks += '<div class="review-community-comment" data-comment-client="' + target + '">';
    remarks += '<p class="review-community-quote"><strong>' + escapeReviewHtml(comment.author) +
      (comment.mine ? "（我）" : "") + '</strong> · ' + formatScoreValue(comment.score) +
      '：<span>' + escapeReviewHtml(comment.comment) + '</span>' +
      (comment.mine ? '<button class="cloud-delete-btn" type="button" data-delete-review-comment="' + target + '">删除短评</button>' : '') + '</p>';
    if (replies.length) {
      remarks += '<div class="review-reply-list">';
      for (j = 0; j < replies.length; j++) {
        reply = replies[j];
        replyAuthor = escapeReviewHtml(reply.author || "未署名");
        remarks += '<p class="review-reply-item"><strong>' + replyAuthor + '</strong>' +
          (reply.author === comment.author ? "" : ' <em>回复 ' + escapeReviewHtml(comment.author) + '</em>') +
          '：<span>' + escapeReviewHtml(reply.text) + '</span>' +
          (reply.owner === reviewClientId ? '<button class="cloud-delete-btn" type="button" data-delete-reply="' + escapeReviewHtml(reply.id) +
            '" data-delete-reply-group="' + escapeReviewHtml(work.id) + '">删除</button>' : '') + '</p>';
      }
      remarks += '</div>';
    }
    countLabel = replies.length ? " · " + replies.length + " 条回复" : "";
    remarks += '<button class="review-reply-toggle" type="button" data-reply-toggle="' + target +
      '" aria-expanded="' + open + '">' + (open ? "收起" : "回复 " + escapeReviewHtml(comment.author)) + countLabel + '</button>';
    if (open) {
      remarks += '<form class="review-reply-form" data-reply-target="' + target + '">';
      remarks += '<input class="review-reply-author" type="text" maxlength="40" placeholder="你的署名" value="' +
        escapeReviewHtml(replyUiState.author || reviewAuthor || "") + '" autocomplete="off">';
      remarks += '<textarea class="review-reply-text" rows="2" maxlength="200" placeholder="回复 ' +
        escapeReviewHtml(comment.author) + '…">' + escapeReviewHtml(replyUiState.text) + '</textarea>';
      remarks += '<div class="review-reply-form-foot"><span class="review-reply-status">' +
        escapeReviewHtml(replyUiState.message || "回复会同步给所有人") +
        '</span><button class="review-reply-submit" type="submit">发送回复</button></div>';
      remarks += '</form>';
    }
    remarks += '</div>';
  }
  reviewCommunityComments.innerHTML = remarks;

  if (!reviewCommunityPager) return;
  if (totalPages <= 1) {
    reviewCommunityPager.innerHTML = "";
    reviewCommunityPager.hidden = true;
    return;
  }
  reviewCommunityPager.hidden = false;
  pager += '<span class="review-community-pager-info">共 ' + stats.comments.length + ' 条短评 · 第 ' + page + ' / ' + totalPages + ' 页</span>';
  pager += '<div class="review-community-pager-btns">';
  pager += '<button class="review-community-page-btn" type="button" data-community-page="' + (page - 1) + '"' +
    (page === 1 ? ' disabled aria-disabled="true"' : '') + '>上一页</button>';
  lastSkipped = 0;
  for (i = 1; i <= totalPages; i++) {
    if (totalPages > 7 && i > 2 && i < totalPages - 1 && Math.abs(i - page) > 1) {
      if (lastSkipped !== i - 1) pager += '<span class="review-community-pager-dots">…</span>';
      lastSkipped = i;
      continue;
    }
    pager += '<button class="review-community-page-btn' + (i === page ? ' is-active' : '') +
      '" type="button" data-community-page="' + i + '"' + (i === page ? ' aria-current="page"' : '') + '>' + i + '</button>';
  }
  pager += '<button class="review-community-page-btn" type="button" data-community-page="' + (page + 1) + '"' +
    (page === totalPages ? ' disabled aria-disabled="true"' : '') + '>下一页</button>';
  pager += '</div>';
  reviewCommunityPager.innerHTML = pager;
}

function updateReviewUI(animate) {
  var work = reviewWork, review = work ? reviews[work.id] : null, score, display, rated, total, rows, i, row, index, value, range, input, highest = 0, bestTrack = "", trackList;

  if (!work || !review) return;
  trackList = getTrackList(work);
  score = getReviewScore(review);
  display = formatScoreValue(score);
  rated = getRatedTrackCount(review);
  total = trackList.length;

  reviewAlbumScore.textContent = score === null ? "—" : display;
  reviewScoreLabel.textContent = score === null ? "尚未评分" : "我的评分";
  reviewScoreDisplay.classList.toggle("is-best-new", Boolean(review.bestNew && score !== null));
  reviewBestNewToggle.setAttribute("aria-pressed", String(Boolean(review.bestNew)));
  reviewProgress.textContent = "已评 " + rated + " / " + total + " 首";
  reviewSaveBtn.disabled = rated === 0;
  reviewSaveBtn.title = rated === 0 ? "先给至少一首曲目打分" : "保存评分";

  if (rated === 0) {
    reviewSummaryLine.textContent = "你还没有给这张作品打分，先从一首曲目开始吧。下面显示的是大家的评分。";
  } else {
    for (i = 0; i < review.tracks.length; i++) {
      if (review.tracks[i] > highest) {
        highest = review.tracks[i];
        bestTrack = trackList[i];
      }
    }
    reviewSummaryLine.innerHTML = "专辑平均分 <strong>" + display + "</strong> / 10 · 已评 " + rated + " 首 · 单曲最高 <strong>" + highest.toFixed(1) + "</strong>（" + escapeReviewHtml(bestTrack) + "）";
  }

  reviewTopbarMeta.textContent = score === null ? "未评分 · 可查看大家的分" : "我的评分 " + display;

  renderReviewCommunity(work);

  rows = reviewTrackList.querySelectorAll(".review-track");
  for (i = 0; i < rows.length; i++) {
    row = rows[i];
    index = parseInt(row.getAttribute("data-track-index"), 10);
    value = review.tracks[index] || 0;
    row.classList.toggle("has-score", value > 0);
    row.classList.toggle("is-high", value >= 8);
    range = row.querySelector(".review-range");
    if (range && document.activeElement !== range) {
      range.value = value.toFixed(1);
      range.style.setProperty("--fill", (value * 10) + "%");
    }
    input = row.querySelector(".review-score-input");
    if (input && document.activeElement !== input) input.value = value.toFixed(1);
  }

  if (animate) pulseReviewScore();
}

function openReview(workId, preserveUrl) {
  var work = findWork(workId), review;

  if (!work) return;
  if (storyDialog.open) storyDialog.close();

  reviewWork = work;
  review = ensureWorkReview(work);
  reviewDialog.style.setProperty("--rv-cover", 'url("' + work.cover + '")');
  reviewKicker.textContent = "ALBUMS · CHAPTER " + work.chapter;
  reviewTitle.textContent = work.title;
  reviewTitle.classList.toggle("is-cjk", hasCjk(work.title));
  reviewMeta.textContent = work.date + " · " + work.typeText + (work.albumInfo && work.albumInfo.label ? " · " + work.albumInfo.label : "");
  reviewCover.src = work.cover;
  reviewCover.alt = "《" + work.title + "》专辑封面";
  reviewAuthorInput.value = reviewAuthor;
  reviewCommentInput.value = review.comment;
  reviewCopyBtn.textContent = "复制分享文案";
  renderReviewTrackList();
  updateReviewByline();
  updateReviewCommentUI();
  updateReviewUI(false);
  reviewSaveBtn.classList.remove("is-saved");
  reviewSaveBtn.textContent = "保存评分";
  setReviewStatus(review.updatedAt ? "上次保存于 " + formatReviewTime(review.updatedAt) + " · 评分同步到云端，所有人可见。" : (cloudSyncMessage || "评分同步到云端，所有人可见。"), cloudSyncState === "saved");

  if (!preserveUrl) syncReviewUrl(work);
  if (!reviewDialog.open) reviewDialog.showModal();
  reviewShell.scrollTop = 0;
}

function setTrackScore(index, value, animate) {
  var review = reviewWork ? reviews[reviewWork.id] : null, numeric;
  if (!review || typeof review.tracks[index] === "undefined") return;
  numeric = Math.round(Number(value) * 10) / 10;
  if (!isFinite(numeric)) numeric = 0;
  review.tracks[index] = Math.max(0, Math.min(10, numeric));
  review.updatedAt = Date.now();
  saveReviews();
  updateReviewUI(Boolean(animate));
}

function markReviewEdited(message) {
  var review = reviewWork ? reviews[reviewWork.id] : null;
  if (!review) return;
  review.updatedAt = Date.now();
  saveReviews();
  setReviewStatus(message || "评分会自动同步到云端，所有人可见。", false);
  reviewSaveBtn.classList.remove("is-saved");
  reviewSaveBtn.textContent = "保存评分";
}

function saveCurrentReview(showFeedback) {
  var review = reviewWork ? reviews[reviewWork.id] : null, score = getReviewScore(review);
  if (!review) return;
  review.updatedAt = Date.now();
  saveReviews();
  if (showFeedback) {
    if (score === null) {
      setReviewStatus("先给至少一首曲目打分，再保存评分。", false);
      return;
    }
    setReviewStatus("已保存 ✓ 专辑分 " + formatScoreValue(score) + " / 10 · 正在同步到云端…", true);
    scheduleCloudSync(true);
    reviewSaveBtn.classList.add("is-saved");
    reviewSaveBtn.textContent = "已保存 ✓";
    window.clearTimeout(reviewSaveTimer);
    reviewSaveTimer = window.setTimeout(function () {
      reviewSaveBtn.classList.remove("is-saved");
      reviewSaveBtn.textContent = "保存评分";
    }, 1800);
    renderWorks();
  }
}

function resetCurrentReview() {
  var work = reviewWork;
  if (!work) return;
  if (!window.confirm("确定清空《" + work.title + "》的全部分数、短评与 Best New 标记吗？")) return;
  reviews[work.id] = createEmptyReview(work);
  saveReviews();
  reviewCommentInput.value = "";
  renderReviewTrackList();
  updateReviewCommentUI();
  updateReviewUI(true);
  reviewSaveBtn.classList.remove("is-saved");
  reviewSaveBtn.textContent = "保存评分";
  setReviewStatus("已清空这张作品的评分，云端同步中。", false);
  renderWorks();
}

function buildReviewShareText() {
  var review = reviewWork ? reviews[reviewWork.id] : null, score, trackList, bestIndex = -1, bestScore = 0, i, lines = [], url;
  if (!review) return "";
  score = getReviewScore(review);
  trackList = getTrackList(reviewWork);
  for (i = 0; i < review.tracks.length; i++) {
    if (review.tracks[i] > bestScore) {
      bestScore = review.tracks[i];
      bestIndex = i;
    }
  }
  lines.push("我给刘柏辛《" + reviewWork.title + "》打了 " + formatScoreValue(score) + " / 10" + (review.bestNew ? " ♛ BEST NEW MUSIC" : ""));
  if (bestIndex >= 0) lines.push("最高单曲：" + trackList[bestIndex] + " " + bestScore.toFixed(1));
  if (review.comment.trim()) lines.push("短评：" + review.comment.trim().replace(/\s+/g, " ").slice(0, 180));
  if (window.location.protocol !== "file:") {
    url = new URL(window.location.href);
    url.searchParams.set("review", reviewWork.slug);
    url.searchParams.delete("work");
    url.hash = "";
    lines.push("来给这张专辑打分：" + url.toString());
  } else {
    lines.push("在「刘柏辛专辑介绍」中打开《" + reviewWork.title + "》即可给它打分。");
  }
  return lines.join("\n");
}

function legacyCopyText(text, container) {
  var area = document.createElement("textarea"), ok = false;
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.left = "-9999px";
  area.style.opacity = "0";
  (container || document.body).appendChild(area);
  area.select();
  try {
    ok = document.execCommand("copy");
  } catch (error) {
    ok = false;
  }
  (container || document.body).removeChild(area);
  return ok;
}

function copyReviewShareText() {
  var text, done;

  if (!reviewWork) return;
  if (getReviewScore(reviews[reviewWork.id]) === null) {
    setReviewStatus("先给至少一首曲目打分，再复制分享文案。", false);
    return;
  }
  text = buildReviewShareText();
  done = function (success) {
    if (success) {
      setReviewStatus("分享文案已复制到剪贴板。", false);
      reviewCopyBtn.textContent = "已复制 ✓";
      window.setTimeout(function () {
        if (reviewCopyBtn) reviewCopyBtn.textContent = "复制分享文案";
      }, 1600);
    } else {
      setReviewStatus("复制失败，请检查浏览器的剪贴板权限。", false);
    }
  };

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(function () {
      done(true);
    }).catch(function () {
      done(legacyCopyText(text, reviewDialog));
    });
  } else {
    done(legacyCopyText(text, reviewDialog));
  }
}

function drawPosterCrown(context, centerX, centerY, size, color) {
  var half = size / 2;
  context.save();
  context.translate(centerX, centerY);
  context.fillStyle = color;
  context.beginPath();
  context.moveTo(-half, half * 0.34);
  context.lineTo(-half * 1.12, -half * 0.46);
  context.lineTo(-half * 0.48, -half * 0.04);
  context.lineTo(0, -half * 0.9);
  context.lineTo(half * 0.48, -half * 0.04);
  context.lineTo(half * 1.12, -half * 0.46);
  context.lineTo(half, half * 0.34);
  context.closePath();
  context.fill();
  context.fillRect(-half, half * 0.5, size, size * 0.16);
  context.restore();
}

function createReviewPosterBlob(work, coverImage, review) {
  return new Promise(function (resolve, reject) {
    var canvas = document.createElement("canvas"),
        context = canvas.getContext("2d"),
        width = 1080, height = 1350,
        score = getReviewScore(review),
        trackList = getTrackList(work),
        reviewText = (review.comment || "").replace(/\r/g, "").trim(),
        quoteFont = '400 31px "Noto Serif SC", "Songti SC", "SimSun", serif',
        quoteLines = [],
        quoteEntries = [],
        quoteLastBaseline = 956,
        statsY = 1128,
        ruleY = 1190,
        footerY = 1240,
        writer = reviewAuthor && reviewAuthor.trim() ? reviewAuthor.trim() : "未署名",
        titleCjk = hasCjk(work.title),
        titleFont = titleCjk ? '"Noto Serif SC", "Songti SC", "SimSun", serif' : '"Bodoni Moda", "Bodoni MT", Georgia, serif',
        titleWeight = titleCjk ? "600" : "italic 400",
        titleSize, rated = getRatedTrackCount(review),
        bestIndex = -1, bestScore = 0, bestTrack = "", statsText, statsSize,
        artistWidth, i, ringX = 786, ringY = 600, ringRadius = 88;

    canvas.width = width;
    canvas.height = height;

    if (reviewText) {
      context.font = quoteFont;
      quoteLines = wrapCanvasLines(context, "“" + reviewText + "”", 950);
      quoteEntries = layoutCanvasLines(quoteLines, 956, 46, 10);
      if (quoteEntries.length) quoteLastBaseline = quoteEntries[quoteEntries.length - 1].y;
    }
    statsY = Math.max(1128, quoteLastBaseline + 76);
    ruleY = statsY + 62;
    footerY = ruleY + 50;
    height = Math.max(1350, Math.ceil((footerY + 110) / 20) * 20);
    canvas.height = height;

    context.fillStyle = "#f4efe7";
    context.fillRect(0, 0, width, height);

    context.save();
    context.globalAlpha = 0.08;
    context.fillStyle = work.color || "#d9b18a";
    context.beginPath();
    context.arc(1034, 36, 268, 0, Math.PI * 2);
    context.fill();
    context.restore();

    context.fillStyle = "#181413";
    context.fillRect(0, 0, width, 98);
    context.fillStyle = "#e23a2e";
    context.fillRect(0, 98, width, 6);
    context.textBaseline = "alphabetic";
    context.textAlign = "left";
    context.fillStyle = "#f4ede5";
    context.font = '700 22px "Helvetica Neue", Arial, sans-serif';
    context.fillText("LEXIE LIU  ·  ALBUM REVIEW", 64, 60);
    context.fillStyle = "#d9b18a";
    context.textAlign = "right";
    context.fillText("MY PITCHFORK", width - 64, 60);
    context.textAlign = "left";

    context.save();
    context.shadowColor = "rgba(23, 20, 18, 0.26)";
    context.shadowBlur = 36;
    context.shadowOffsetY = 18;
    context.fillStyle = "#1b1715";
    context.fillRect(64, 154, 440, 440);
    context.restore();
    context.drawImage(coverImage, 64, 154, 440, 440);

    context.fillStyle = "#e23a2e";
    context.font = '800 20px "Helvetica Neue", Arial, sans-serif';
    context.fillText("ALBUMS  ·  CHAPTER " + work.chapter, 550, 195);

    context.fillStyle = "#171412";
    titleSize = fitCanvasText(context, work.title, 466, 74, 38, titleFont, titleWeight);
    context.font = titleWeight + " " + titleSize + "px " + titleFont;
    context.fillText(work.title, 548, 286);

    context.font = '600 30px "Noto Serif SC", "Songti SC", "SimSun", serif';
    context.fillStyle = "#171412";
    context.fillText("刘柏辛", 550, 342);
    artistWidth = context.measureText("刘柏辛").width;
    context.font = 'italic 400 26px "Bodoni Moda", Georgia, serif';
    context.fillStyle = "#6a6159";
    context.fillText("Lexie Liu", 550 + artistWidth + 12, 342);

    context.font = '400 20px "Helvetica Neue", "PingFang SC", "Microsoft YaHei", Arial, sans-serif';
    context.fillStyle = "#6a6159";
    context.fillText(work.date + "  ·  " + work.typeText + (work.albumInfo && work.albumInfo.label ? "  ·  " + work.albumInfo.label : ""), 550, 384);

    if (review.bestNew) drawPosterCrown(context, ringX, 448, 96, "#e23a2e");

    context.save();
    context.beginPath();
    context.arc(ringX, ringY, ringRadius, 0, Math.PI * 2);
    context.lineWidth = 9;
    context.strokeStyle = review.bestNew ? "#e23a2e" : "#2b2b2b";
    context.stroke();
    context.fillStyle = review.bestNew ? "#e23a2e" : "#2b2b2b";
    context.font = '800 62px "Helvetica Neue", Arial, sans-serif';
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(formatScoreValue(score), ringX, ringY + 4);
    context.restore();
    context.textAlign = "left";
    context.textBaseline = "alphabetic";

    if (review.bestNew) {
      context.fillStyle = "#e23a2e";
      context.font = '800 18px "Helvetica Neue", Arial, sans-serif';
      context.textAlign = "center";
      context.fillText("BEST NEW MUSIC", ringX, 724);
      context.textAlign = "left";
    }

    context.strokeStyle = "rgba(23, 20, 18, 0.18)";
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(64, 826);
    context.lineTo(width - 64, 826);
    context.stroke();

    context.fillStyle = "#6a6159";
    context.font = 'italic 400 28px "Bodoni Moda", "Noto Serif SC", Georgia, serif';
    context.fillText("By " + writer, 64, 888);

    if (reviewText) {
      context.fillStyle = "#171412";
      context.font = quoteFont;
      quoteEntries.forEach(function (line) {
        context.fillText(line.text, 64, line.y);
      });
    } else {
      context.fillStyle = "#6a6159";
      context.font = '400 28px "Noto Serif SC", "Songti SC", "SimSun", serif';
      context.fillText(rated ? "这张专辑还没有写短评。" : "还没有为这张专辑打分。", 64, 956);
    }

    for (i = 0; i < review.tracks.length; i++) {
      if (review.tracks[i] > bestScore) {
        bestScore = review.tracks[i];
        bestIndex = i;
      }
    }
    if (bestIndex >= 0) bestTrack = trackList[bestIndex];

    statsText = rated
      ? "已评 " + rated + " / " + review.tracks.length + " 首  ·  专辑平均分 " + formatScoreValue(score) + " / 10" + (bestIndex >= 0 ? "  ·  最高单曲 " + bestTrack + " " + bestScore.toFixed(1) : "")
      : "打开网页，为每一首曲目打分，自动生成专辑评分。";
    context.fillStyle = "#6a6159";
    statsSize = fitCanvasText(context, statsText, 952, 22, 15, '"Helvetica Neue", "PingFang SC", "Microsoft YaHei", Arial, sans-serif', "400");
    context.font = '400 ' + statsSize + 'px "Helvetica Neue", "PingFang SC", "Microsoft YaHei", Arial, sans-serif';
    context.fillText(statsText, 64, statsY);

    context.strokeStyle = "rgba(23, 20, 18, 0.18)";
    context.beginPath();
    context.moveTo(64, ruleY);
    context.lineTo(width - 64, ruleY);
    context.stroke();

    context.fillStyle = "#9a9086";
    context.font = '400 18px "Helvetica Neue", "PingFang SC", "Microsoft YaHei", Arial, sans-serif';
    context.fillText("个人评分 · 仅供交流", 64, footerY);
    context.textAlign = "right";
    context.fillText("刘柏辛专辑介绍 · LEXIE LIU ARCHIVE", width - 64, footerY);
    context.textAlign = "left";

    try {
      canvas.toBlob(function (blob) {
        if (blob) resolve(blob);
        else reject(new Error("评分海报生成失败"));
      }, "image/png");
    } catch (error) {
      reject(error);
    }
  });
}

function generateReviewPoster(work, review) {
  if (!work || !review) return;
  posterDialog.style.setProperty("--scroll-accent", work.color || "var(--accent)");
  posterDialogTitle.textContent = "评分海报";
  posterStatus.textContent = "正在生成评分海报…";
  posterPreview.removeAttribute("src");
  downloadPoster.disabled = true;
  currentPosterBlob = null;
  if (!posterDialog.open) posterDialog.showModal();

  loadPosterImage(work.cover).then(function (image) {
    return createReviewPosterBlob(work, image, review);
  }).then(function (blob) {
    if (currentPosterUrl) URL.revokeObjectURL(currentPosterUrl);
    currentPosterBlob = blob;
    currentPosterFileName = "刘柏辛-" + work.slug + "-评分海报.png";
    currentPosterUrl = URL.createObjectURL(blob);
    posterPreview.src = currentPosterUrl;
    posterStatus.textContent = "评分海报已生成，可以下载保存。";
    downloadPoster.disabled = false;
  }).catch(function (error) {
    console.error(error);
    posterStatus.textContent = "评分海报生成失败，请检查封面路径或浏览器限制。";
  });
}

function getRatingsSummary(list) {
  var total = 0, rated = 0, topWork = null, topScore = null, i, score, stats;
  for (i = 0; i < list.length; i++) {
    stats = getCommunityStats(list[i]);
    score = stats.average !== null ? stats.average : getReviewScore(peekWorkReview(list[i]));
    if (score !== null) {
      total += score;
      rated++;
      if (topScore === null || score > topScore) {
        topScore = score;
        topWork = list[i];
      }
    }
  }
  return {
    rated: rated,
    total: list.length,
    average: rated ? total / rated : null,
    topScore: topScore,
    topWork: topWork
  };
}

function renderRatings(list) {
  var summary = getRatingsSummary(list), entries = [], html = "", i, work, review, stats, score, mine, rated, bestNew, scoreMarkup, commentText, openLabel, barLabel, replyCount, mineTag, chipKind;

  if (!ratingsList) return;
  ratingsAverage.textContent = summary.average === null ? "—" : summary.average.toFixed(2);
  ratingsRated.textContent = summary.rated + " / " + list.length;
  ratingsTop.textContent = summary.topScore === null ? "—" : summary.topScore.toFixed(2);
  ratingsTop.title = summary.topWork ? "《" + summary.topWork.title + "》" : "";

  for (i = 0; i < list.length; i++) {
    review = peekWorkReview(list[i]);
    stats = getCommunityStats(list[i]);
    mine = getReviewScore(review);
    entries.push({
      work: list[i],
      review: review,
      stats: stats,
      mine: mine,
      score: stats.average !== null ? stats.average : mine,
      order: i
    });
  }
  entries.sort(function (a, b) {
    if (a.score === null && b.score === null) return a.order - b.order;
    if (a.score === null) return 1;
    if (b.score === null) return -1;
    if (b.score !== a.score) return b.score - a.score;
    return a.order - b.order;
  });

  if (!entries.length) {
    ratingsList.innerHTML = '<div class="ratings-empty"><strong>当前条件下没有作品</strong><p>调整搜索或筛选后再来看看。</p></div>';
    return;
  }

  for (i = 0; i < entries.length; i++) {
    work = entries[i].work;
    review = entries[i].review;
    stats = entries[i].stats;
    score = entries[i].score;
    mine = entries[i].mine;
    rated = score !== null;
    bestNew = Boolean(stats.bestNewCount > 0 || (mine !== null && review && review.bestNew));
    scoreMarkup = rated
      ? (bestNew ? RATING_CROWN_SVG : "") + '<span>' + score.toFixed(2) + '</span>'
      : '<span>未评</span>';
    if (mine !== null && review && review.comment && review.comment.trim()) {
      replyCount = getWorkReplies(work.id, reviewClientId).length;
      commentText = "我的短评：" + review.comment.trim().replace(/\s+/g, " ").slice(0, 80) +
        (replyCount ? " · " + replyCount + " 条回复" : "");
    } else {
      commentText = mine !== null ? "还没有写短评，点击补充。" : "还没有评分，点击开始打分。";
    }
    openLabel = mine !== null ? "查看" : "打分";
    barLabel = stats.count > 0
      ? stats.count + " 人评分" + (mine !== null ? " · 含我" : "")
      : "尚未评分";
    mineTag = mine !== null
      ? '<span class="rating-mine-tag is-rated">我评 ' + formatScoreValue(mine) + '</span>'
      : '<span class="rating-mine-tag">我还没评</span>';
    chipKind = stats.count > 0 ? "is-community" : "is-mine";

    html += '<article class="rating-row' + (bestNew ? ' is-best-new' : '') + '" data-rating-id="' + escapeReviewHtml(work.id) + '">';
    html += '<span class="rating-rank">' + ("0" + (i + 1)).slice(-2) + '</span>';
    html += '<img class="rating-cover" src="' + work.cover + '" alt="" decoding="async">';
    html += '<div class="rating-copy"><p class="rating-meta">' + work.date + ' · ' + work.typeText + ' ' + mineTag + '</p><h4>' + escapeReviewHtml(work.title) + '</h4>';
    html += '<p class="rating-comment">' + escapeReviewHtml(commentText) + '</p></div>';
    html += '<div class="rating-bar-wrap"><div class="rating-bar"><i style="width:' + (rated ? (score * 10) : 0) + '%"></i></div><small>' + (bestNew ? "BEST NEW MUSIC · " : "") + escapeReviewHtml(barLabel) + '</small></div>';
    html += '<span class="rating-score-chip ' + chipKind + (bestNew ? ' is-best-new' : '') + (rated ? '' : ' is-empty') + '" aria-label="' + (chipKind === 'is-community' ? '大家平均分 ' : '我的评分 ') + (rated ? score.toFixed(2) : '未评') + '">' + scoreMarkup + '</span>';
    html += '<button class="rating-open-btn" type="button" data-action="open-rating" data-id="' + escapeReviewHtml(work.id) + '" aria-label="' + (mine !== null ? "查看《" + escapeReviewHtml(work.title) + "》的评分与我的评分" : "给《" + escapeReviewHtml(work.title) + "》打分") + '">' + openLabel + '</button>';
    html += '</article>';
  }
  ratingsList.innerHTML = html;
}

function getReviewFromUrl() {
  var params = new URLSearchParams(window.location.search),
      queryReview = params.get("review"),
      hash = window.location.hash;

  if (queryReview) return findWork(queryReview);
  if (hash.indexOf("#review-") === 0) return findWork(hash.slice(8));
  return null;
}

function syncReviewUrl(work) {
  var url = new URL(window.location.href);
  url.searchParams.set("review", work.slug);
  if (url.hash.indexOf("#review-") === 0) url.hash = "";
  window.history.replaceState(null, "", url.toString());
}

function clearReviewUrl() {
  var url = new URL(window.location.href);
  url.searchParams.delete("review");
  if (url.hash.indexOf("#review-") === 0) url.hash = "";
  window.history.replaceState(null, "", url.toString());
}

function openReviewFromUrl() {
  var work = getReviewFromUrl();
  if (!work) return false;
  openReview(work.id, true);
  return true;
}

/* 评分页交互 */
reviewTrackList.addEventListener("input", function (event) {
  var target = event.target, row, index, raw, value;
  if (!reviewWork || !target) return;
  row = target.closest ? target.closest(".review-track") : null;
  if (!row) return;
  index = parseInt(row.getAttribute("data-track-index"), 10);

  if (target.classList.contains("review-range")) {
    setTrackScore(index, target.value, false);
    return;
  }
  if (target.classList.contains("review-score-input")) {
    raw = target.value;
    if (raw === "" || raw === "." || !/^\d{0,2}(\.\d?)?$/.test(raw)) return;
    value = parseFloat(raw);
    if (!isFinite(value) || value < 0 || value > 10) return;
    setTrackScore(index, value, false);
  }
});

reviewTrackList.addEventListener("change", function (event) {
  var target = event.target, row, index, value;
  if (!reviewWork || !target) return;
  if (!target.classList.contains("review-score-input") && !target.classList.contains("review-range")) return;
  row = target.closest(".review-track");
  if (!row) return;
  index = parseInt(row.getAttribute("data-track-index"), 10);
  value = parseFloat(target.value);
  if (!isFinite(value)) value = reviews[reviewWork.id].tracks[index] || 0;
  value = Math.max(0, Math.min(10, Math.round(value * 10) / 10));
  target.value = value.toFixed(1);
  setTrackScore(index, value, true);
  renderWorks();
});

reviewTrackList.addEventListener("keydown", function (event) {
  if (event.key === "Enter" && event.target && event.target.classList.contains("review-score-input")) {
    event.preventDefault();
    event.target.blur();
  }
});

reviewCommentInput.addEventListener("input", function () {
  if (!reviewWork) return;
  reviews[reviewWork.id].comment = reviewCommentInput.value;
  updateReviewCommentUI();
  markReviewEdited("短评已自动同步到云端，所有人可见。");
});

reviewAuthorInput.addEventListener("input", function () {
  reviewAuthor = reviewAuthorInput.value;
  saveReviewAuthor(reviewAuthor);
  updateReviewByline();
  if (reviewWork && reviews[reviewWork.id]) {
    reviews[reviewWork.id].updatedAt = Date.now();
    saveReviews();
  }
  setReviewStatus("署名已同步，所有人可见。", false);
});

reviewBestNewToggle.addEventListener("click", function () {
  var review = reviewWork ? reviews[reviewWork.id] : null, score = getReviewScore(review);
  if (!review) return;
  if (score === null && !review.bestNew) {
    setReviewStatus("先给至少一首曲目打分，再标记 Best New Music。", false);
    return;
  }
  review.bestNew = !review.bestNew;
  markReviewEdited(review.bestNew ? "已标记为 Best New Music。" : "已取消 Best New Music 标记。");
  updateReviewUI(true);
});

reviewSaveBtn.addEventListener("click", function () {
  saveCurrentReview(true);
});

reviewResetBtn.addEventListener("click", resetCurrentReview);

reviewListenBtn.addEventListener("click", function () {
  if (!reviewWork) return;
  pendingReviewAction = "listen";
  reviewDialog.close();
});

reviewSharePosterBtn.addEventListener("click", function () {
  var review = reviewWork ? reviews[reviewWork.id] : null;
  if (!review) return;
  if (getReviewScore(review) === null) {
    setReviewStatus("先给至少一首曲目打分，再生成评分海报。", false);
    return;
  }
  pendingReviewAction = "poster";
  reviewDialog.close();
});

reviewCopyBtn.addEventListener("click", copyReviewShareText);

closeReviewDialog.addEventListener("click", function () {
  reviewDialog.close();
});

reviewDialog.addEventListener("click", function (event) {
  if (event.target === reviewDialog) reviewDialog.close();
});

reviewCommunityComments.addEventListener("click", function (event) {
  var deleteCommentBtn = event.target.closest ? event.target.closest("[data-delete-review-comment]") : null,
      deleteReplyBtn = event.target.closest ? event.target.closest("[data-delete-reply]") : null,
      toggle = event.target.closest ? event.target.closest("[data-reply-toggle]") : null,
      target, form, textField;
  if (!reviewWork) return;
  if (deleteCommentBtn) {
    if (deleteMyReviewComment(reviewWork.id)) {
      renderReviewCommunity(reviewWork);
      if (typeof window.renderRatings === "function" && currentView === "ratings") renderRatings(getFilteredWorks());
      scheduleCloudSync(true);
      setReviewStatus("短评已删除，评分仍保留。", true);
    }
    return;
  }
  if (deleteReplyBtn) {
    deleteCloudReplyFromUI(cloudReplies, deleteReplyBtn.getAttribute("data-delete-reply-group"),
      deleteReplyBtn.getAttribute("data-delete-reply"), function () { renderReviewCommunity(reviewWork); });
    return;
  }
  if (!toggle) return;
  captureReplyDraft();
  target = toggle.getAttribute("data-reply-toggle");
  if (replyUiState.target === target) {
    replyUiState.target = "";
    replyUiState.text = "";
    replyUiState.message = "";
  } else {
    replyUiState.target = target;
    replyUiState.message = "";
  }
  renderReviewCommunity(reviewWork);
  if (replyUiState.target) {
    form = reviewCommunityComments.querySelector(".review-reply-form");
    textField = form ? form.querySelector(".review-reply-text") : null;
    if (textField && typeof textField.focus === "function") textField.focus({ preventScroll: true });
  }
});

reviewCommunityComments.addEventListener("input", function (event) {
  var form = event.target.closest ? event.target.closest(".review-reply-form") : null;
  if (!form) return;
  if (event.target.classList.contains("review-reply-author")) replyUiState.author = event.target.value;
  if (event.target.classList.contains("review-reply-text")) replyUiState.text = event.target.value;
});

reviewCommunityComments.addEventListener("submit", function (event) {
  var form = event.target.closest ? event.target.closest(".review-reply-form") : null;
  if (!form) return;
  event.preventDefault();
  handleReplySubmit(form);
});

if (reviewCommunityPager) {
  reviewCommunityPager.addEventListener("click", function (event) {
    var btn = event.target.closest ? event.target.closest("[data-community-page]") : null;
    if (!btn || btn.disabled || !reviewWork) return;
    captureReplyDraft();
    communityCommentPage = Number(btn.getAttribute("data-community-page")) || 1;
    renderReviewCommunity(reviewWork);
  });
}

reviewDialog.addEventListener("close", function () {
  var finishedWork = reviewWork, action = pendingReviewAction;
  pendingReviewAction = null;
  communityCommentPage = 1;
  communityCommentWorkId = "";
  replyUiState.target = "";
  replyUiState.text = "";
  replyUiState.message = "";
  window.clearTimeout(reviewPulseTimer);
  window.clearTimeout(reviewSaveTimer);
  reviewSaveBtn.classList.remove("is-saved");
  reviewSaveBtn.textContent = "保存评分";
  reviewWork = null;
  clearReviewUrl();
  renderWorks();
  syncPkPersonalState();
  if (action === "listen" && finishedWork) {
    openListenDialog(finishedWork.id);
  } else if (action === "poster" && finishedWork) {
    generateReviewPoster(finishedWork, normalizeReview(finishedWork, reviews[finishedWork.id]));
  }
});

ratingsList.addEventListener("click", function (event) {
  var row = event.target.closest ? event.target.closest(".rating-row") : null;
  if (!row) return;
  openReview(row.getAttribute("data-rating-id"));
});

dialogReview.addEventListener("click", function () {
  var workId = activeWork ? activeWork.id : null;
  if (!workId) return;
  storyDialog.close();
  openReview(workId);
});

filterForm.addEventListener("submit", function (event) {
  event.preventDefault();
});
searchInput.addEventListener("input", renderWorks);

var filterButtons = filters.getElementsByTagName("button"), filterIndex;

function setFilter(filter) {
  var i;
  currentFilter = filter;
  for (i = 0; i < filterButtons.length; i++) {
    var active = filterButtons[i].getAttribute("data-filter") === filter;
    filterButtons[i].classList.toggle("active", active);
    filterButtons[i].setAttribute("aria-pressed", String(active));
  }
  renderWorks();
}

function handleFilterClick() {
  setFilter(this.getAttribute("data-filter"));
}

function setView(view) {
  var nextView = ["grid", "timeline", "compare", "ratings"].indexOf(view) !== -1 ? view : "grid",
      i;

  currentView = nextView;
  workGrid.hidden = currentView !== "grid";
  timelineView.hidden = currentView !== "timeline";
  compareView.hidden = currentView !== "compare";
  ratingsView.hidden = currentView !== "ratings";

  for (i = 0; i < viewButtons.length; i++) {
    var active = viewButtons[i].getAttribute("data-view") === currentView;
    viewButtons[i].classList.toggle("active", active);
    viewButtons[i].setAttribute("aria-pressed", String(active));
  }
  if (currentView === "timeline") window.requestAnimationFrame(updateTimelineScrollState);
  if (currentView === "compare") renderCompare();
  if (currentView === "ratings") renderRatings(getFilteredWorks());
}

for (var viewIndex = 0; viewIndex < viewButtons.length; viewIndex++) {
  viewButtons[viewIndex].addEventListener("click", function () {
    setView(this.getAttribute("data-view"));
  });
}

compareStage.addEventListener("click", function (event) {
  var winnerButton = event.target.closest("[data-pk-winner]"),
      favoriteButton, rateButton, detailButton, listenButton, posterButton;
  if (winnerButton) { choosePkWinner(winnerButton.getAttribute("data-pk-winner")); return; }
  favoriteButton = event.target.closest("[data-pk-favorite]");
  if (favoriteButton) { toggleFavorite(favoriteButton.getAttribute("data-pk-favorite")); return; }
  rateButton = event.target.closest("[data-pk-rate]");
  if (rateButton) { openReview(rateButton.getAttribute("data-pk-rate"), true); return; }
  detailButton = event.target.closest("[data-pk-detail]");
  if (detailButton) { openStory(detailButton.getAttribute("data-pk-detail"), true); return; }
  listenButton = event.target.closest("[data-pk-listen]");
  if (listenButton) { openListenDialog(listenButton.getAttribute("data-pk-listen")); return; }
  posterButton = event.target.closest("[data-pk-poster]");
  if (posterButton) {
    var champion = findWork(posterButton.getAttribute("data-pk-poster"));
    if (champion) generatePkWinnerPoster(champion);
    return;
  }
  if (event.target.closest("[data-pk-again]")) restartCompareTournament();
});

undoCompare.addEventListener("click", undoPkWinner);
restartCompare.addEventListener("click", restartCompareTournament);
timelineView.addEventListener("click", function (event) {
  var yearButton = event.target.closest("[data-timeline-year]");
  if (yearButton) { scrollToTimelineYear(yearButton.getAttribute("data-timeline-year")); return; }
  var button = event.target.closest("button[data-action]");
  if (button) { handleCardButtonClick.call(button); return; }
  if (event.target.closest("a, button, input, select")) return;
  var item = event.target.closest(".timeline-item");
  if (item) toggleTimelineCard(item.getAttribute("data-work-id"));
});

timelineView.addEventListener("keydown", function (event) {
  var item = event.target.closest(".timeline-item");
  if (!item || event.target !== item) return;
  var items = Array.prototype.slice.call(timeline.querySelectorAll(".timeline-item"));
  var index = items.indexOf(item);
  if (["ArrowDown", "ArrowRight"].indexOf(event.key) !== -1) {
    event.preventDefault(); if (items[index + 1]) items[index + 1].focus();
  } else if (["ArrowUp", "ArrowLeft"].indexOf(event.key) !== -1) {
    event.preventDefault(); if (items[index - 1]) items[index - 1].focus();
  } else if (event.key === " ") {
    event.preventDefault(); toggleTimelineCard(item.getAttribute("data-work-id"));
  } else if (event.key === "Enter") {
    event.preventDefault(); openStory(item.getAttribute("data-work-id"));
  }
});

window.addEventListener("scroll", function () {
  if (timelineScrollTicking) return;
  timelineScrollTicking = true;
  window.requestAnimationFrame(function () {
    timelineScrollTicking = false;
    updateTimelineScrollState();
  });
}, { passive: true });

window.addEventListener("resize", updateTimelineScrollState);

for (filterIndex = 0; filterIndex < filterButtons.length; filterIndex++) {
  filterButtons[filterIndex].addEventListener("click", handleFilterClick);
}

randomPick.addEventListener("click", startRandomPick);

randomAgain.addEventListener("click", startRandomPick);

randomOpenDetail.addEventListener("click", function () {
  if (!randomWinner) return;
  randomDialog.close();
  openStory(randomWinner.id);
});

closeRandomDialog.addEventListener("click", cancelRandomPick);

randomDialog.addEventListener("cancel", function (event) {
  event.preventDefault();
  cancelRandomPick();
});

randomDialog.addEventListener("click", function (event) {
  if (event.target === randomDialog) cancelRandomPick();
});

clearFavorites.addEventListener("click", function () {
  if (favorites.length === 0) return;

  var previousFavorites = favorites.slice();
  favorites = [];
  saveFavorites();
  renderWorks();

  showToast("已清空收藏", "撤销", function () {
    favorites = previousFavorites;
    saveFavorites();
    renderWorks();
    showToast("收藏已恢复");
  });
});

prevStory.addEventListener("click", function () {
  if (storyPageIndex > 0) {
    storyPageIndex--;
    renderStoryPage();
  }
});

nextStory.addEventListener("click", function () {
  if (storyPageIndex < storyPages.length - 1) {
    storyPageIndex++;
    renderStoryPage();
  }
});

closeDialog.addEventListener("click", function () {
  storyDialog.close();
});

storyDialog.addEventListener("click", function (event) {
  if (event.target === storyDialog) storyDialog.close();
});

storyDialog.addEventListener("close", function () {
  activeWork = null;
  clearWorkUrl();
});

dialogPoster.addEventListener("click", function () {
  if (activeWork) generateFavoritePoster(activeWork);
});

homePosterButton.addEventListener("click", function () {
  var work = findWork(posterWorkSelect.value);
  if (work && isFavorite(work.id)) generateFavoritePoster(work);
});

posterWorkSelect.addEventListener("change", function () {
  var work = findWork(posterWorkSelect.value);
  if (work) posterStudioHint.textContent = "当前选择：《" + work.title + "》";
});

prevWork.addEventListener("click", function () {
  var index = works.indexOf(activeWork);
  if (index > 0) openStory(works[index - 1].id);
});

nextWork.addEventListener("click", function () {
  var index = works.indexOf(activeWork);
  if (index !== -1 && index < works.length - 1) openStory(works[index + 1].id);
});

closePosterDialog.addEventListener("click", function () {
  posterDialog.close();
});

downloadPoster.addEventListener("click", downloadCurrentPoster);


dialogListen.addEventListener("click", function () {
  if (activeWork) openListenDialog(activeWork.id);
});

closeListenDialog.addEventListener("click", function () {
  listenDialog.close();
});

listenDialog.addEventListener("click", function (event) {
  if (event.target === listenDialog) listenDialog.close();
});

window.addEventListener("hashchange", function () {
  if (window.location.hash.indexOf("#work-") === 0) openWorkFromUrl();
  if (window.location.hash.indexOf("#review-") === 0) openReviewFromUrl();
});

renderCompare();
renderStats();
renderWorks();
setView("grid");
if (!openReviewFromUrl()) openWorkFromUrl();
initCloudReviews();


/* =========================================================
   我与刘柏辛的相遇 · 手记交互 2.0
   ========================================================= */
(function initEncounterNote() {
  var STORAGE_KEY = "six-signals-encounter-note",
      MODE_STORAGE_KEY = "six-signals-encounter-preview-mode",
      MOOD_OPTIONS = ["治愈", "共鸣", "自由", "勇敢", "梦幻", "期待"],
      section = document.getElementById("encounter"),
      form = document.getElementById("encounterForm"),
      titleInput = document.getElementById("encounterTitleInput"),
      authorInput = document.getElementById("encounterAuthorInput"),
      whenInput = document.getElementById("encounterWhenInput"),
      workInput = document.getElementById("encounterWorkInput"),
      workPicker = document.getElementById("encounterWorkPicker"),
      workDetailBtn = document.getElementById("encounterWorkDetailBtn"),
      storyInput = document.getElementById("encounterStoryInput"),
      quoteInput = document.getElementById("encounterQuoteInput"),
      charCount = document.getElementById("encounterCharCount"),
      saveBtn = document.getElementById("encounterSaveBtn"),
      publishBtn = document.getElementById("encounterPublishBtn"),
      unpublishBtn = document.getElementById("encounterUnpublishBtn"),
      communityBox = document.getElementById("encounterCommunity"),
      communityList = document.getElementById("encounterCommunityList"),
      communityCount = document.getElementById("encounterCommunityCount"),
      sortButtons = document.querySelectorAll("[data-encounter-sort]"),
      cardBtn = document.getElementById("encounterCardBtn"),
      copyBtn = document.getElementById("encounterCopyBtn"),
      clearBtn = document.getElementById("encounterClearBtn"),
      status = document.getElementById("encounterStatus"),
      preview = document.querySelector(".encounter-preview"),
      previewState = document.getElementById("encounterPreviewState"),
      previewWork = document.getElementById("encounterPreviewWork"),
      previewTitle = document.getElementById("encounterPreviewTitle"),
      previewBody = document.getElementById("encounterPreviewBody"),
      previewQuote = document.getElementById("encounterPreviewQuote"),
      previewMoods = document.getElementById("encounterPreviewMoods"),
      previewMusic = document.getElementById("encounterPreviewMusic"),
      previewMusicMeta = document.getElementById("encounterPreviewMusicMeta"),
      previewMusicConcept = document.getElementById("encounterPreviewMusicConcept"),
      previewMusicTracks = document.getElementById("encounterPreviewMusicTracks"),
      previewDetailBtn = document.getElementById("encounterPreviewDetailBtn"),
      previewListenBtn = document.getElementById("encounterPreviewListenBtn"),
      previewAuthor = document.getElementById("encounterPreviewAuthor"),
      previewWhen = document.getElementById("encounterPreviewWhen"),
      modeButtons = document.querySelectorAll("[data-encounter-mode]"),
      promptButtons = document.querySelectorAll(".encounter-prompt"),
      moodButtons = document.querySelectorAll(".encounter-mood"),
      encounterCardDialog = document.getElementById("encounterCardDialog"),
      closeEncounterCardDialog = document.getElementById("closeEncounterCardDialog"),
      encounterCardDialogTitle = document.getElementById("encounterCardDialogTitle"),
      encounterCardStatus = document.getElementById("encounterCardStatus"),
      encounterCardPreview = document.getElementById("encounterCardPreview"),
      downloadEncounterCard = document.getElementById("downloadEncounterCard"),
      detailDialog = document.getElementById("encounterNoteDialog"),
      closeDetailDialog = document.getElementById("closeEncounterNoteDialog"),
      detailDialogTitle = document.getElementById("encNoteDialogTitle"),
      detailCard = document.getElementById("encNoteDetailCard"),
      detailKicker = document.getElementById("encDetailKicker"),
      detailState = document.getElementById("encDetailState"),
      detailWork = document.getElementById("encDetailWork"),
      detailTitle = document.getElementById("encDetailTitle"),
      detailMoods = document.getElementById("encDetailMoods"),
      detailQuote = document.getElementById("encDetailQuote"),
      detailBody = document.getElementById("encDetailBody"),
      detailMusic = document.getElementById("encDetailMusic"),
      detailMusicMeta = document.getElementById("encDetailMusicMeta"),
      detailMusicConcept = document.getElementById("encDetailMusicConcept"),
      detailMusicTracks = document.getElementById("encDetailMusicTracks"),
      detailDetailBtn = document.getElementById("encDetailDetailBtn"),
      detailListenBtn = document.getElementById("encDetailListenBtn"),
      detailAuthor = document.getElementById("encDetailAuthor"),
      detailWhen = document.getElementById("encDetailWhen"),
      detailLikeBtn = document.getElementById("encDetailLikeBtn"),
      detailReplyCount = document.getElementById("encDetailReplyCount"),
      detailReplyList = document.getElementById("encDetailReplyList"),
      detailReplyForm = document.getElementById("encDetailReplyForm"),
      detailReplyAuthor = document.getElementById("encDetailReplyAuthor"),
      detailReplyText = document.getElementById("encDetailReplyText"),
      detailReplyStatus = document.getElementById("encDetailReplyStatus"),
      detailModeButtons = document.querySelectorAll("[data-detail-mode]");

  if (!section || !form || !titleInput || !authorInput || !whenInput || !workInput || !storyInput || !quoteInput || !saveBtn || !preview || !previewBody) return;

  var defaultStatus = "保存后可选择发布到云端，让所有人看到、点赞与回复。",
      savedNote = loadNote(),
      myPublishedNoteId = "",
      encounterSort = "latest",
      encounterReplyUi = { noteId: "", author: "", text: "", message: "" },
      previewMode = loadPreviewMode(),
      workButtons = [],
      saveButtonTimer = null,
      copyButtonTimer = null,
      previewPulseTimer = null,
      currentEncounterCardBlob = null,
      currentEncounterCardUrl = "",
      currentEncounterCardFileName = "",
      cardGenerationToken = 0,
      activeDetailNoteId = "",
      detailMode = "cover",
      detailReplyUi = { author: "", text: "", message: "" };

  function asText(value) {
    return typeof value === "string" ? value : "";
  }

  function hasWorkOption(value) {
    var index;
    for (index = 0; index < workInput.options.length; index++) {
      if (workInput.options[index].value === value) return true;
    }
    return false;
  }

  function getWorkLabel(value) {
    var index;
    if (!value) return "";
    for (index = 0; index < workInput.options.length; index++) {
      if (workInput.options[index].value === value) return workInput.options[index].textContent.trim();
    }
    return "";
  }

  function getSelectedWork() {
    return workInput.value && typeof findWork === "function" ? findWork(workInput.value) : null;
  }

  function loadPreviewMode() {
    try {
      return localStorage.getItem(MODE_STORAGE_KEY) === "reading" ? "reading" : "cover";
    } catch (error) {
      return "cover";
    }
  }

  function savePreviewMode() {
    try {
      localStorage.setItem(MODE_STORAGE_KEY, previewMode);
    } catch (error) {
      console.warn("预览模式保存失败", error);
    }
  }

  function cleanMoods(value) {
    var result = [];
    if (!(value instanceof Array)) return result;
    value.forEach(function (mood) {
      mood = asText(mood);
      if (MOOD_OPTIONS.indexOf(mood) !== -1 && result.indexOf(mood) === -1 && result.length < 3) result.push(mood);
    });
    return result;
  }

  function renderWorkPicker() {
    var html;
    if (!workPicker) return;
    html = '<button class="encounter-work-option encounter-work-option--none is-selected" type="button" data-encounter-work="" aria-pressed="true" style="--option-accent:#d9b18a;"><span>暂不选择作品</span></button>';
    works.forEach(function (work) {
      html += '<button class="encounter-work-option" type="button" data-encounter-work="' + escapeReviewHtml(work.id) + '" aria-pressed="false" aria-label="选择《' + escapeReviewHtml(work.title) + '》" style="--option-accent:' + (work.coverAccent || work.color || "#d9b18a") + ';">' +
        '<img src="' + escapeReviewHtml(work.cover) + '" alt="" decoding="async">' +
        '<span>《' + escapeReviewHtml(work.title) + '》</span>' +
        '</button>';
    });
    workPicker.innerHTML = html;
    workButtons = workPicker.querySelectorAll(".encounter-work-option");
  }

  function syncWorkPicker() {
    var index, button, isSelected, selected = workInput.value, work = getSelectedWork();
    for (index = 0; index < workButtons.length; index++) {
      button = workButtons[index];
      isSelected = button.getAttribute("data-encounter-work") === selected;
      button.classList.toggle("is-selected", isSelected);
      button.setAttribute("aria-pressed", isSelected ? "true" : "false");
    }
    if (workDetailBtn) {
      workDetailBtn.disabled = !work;
      workDetailBtn.textContent = work ? "查看《" + work.title + "》详情 ↗" : "查看专辑详情 ↗";
    }
  }

  function getSelectedMoods() {
    var moods = [];
    Array.prototype.forEach.call(moodButtons, function (button) {
      if (button.getAttribute("aria-pressed") === "true") moods.push(button.getAttribute("data-mood") || "");
    });
    return cleanMoods(moods);
  }

  function syncMoodButtons(moods) {
    Array.prototype.forEach.call(moodButtons, function (button) {
      var active = moods.indexOf(button.getAttribute("data-mood") || "") !== -1;
      button.setAttribute("aria-pressed", active ? "true" : "false");
      button.classList.toggle("is-active", active);
    });
  }

  function syncPreviewCover(work) {
    if (!work || !work.cover) {
      preview.classList.remove("has-cover");
      preview.style.removeProperty("--encounter-cover");
      preview.style.removeProperty("--encounter-cover-position");
      preview.style.removeProperty("--encounter-cover-accent");
      return;
    }
    preview.style.setProperty("--encounter-cover", 'url("' + work.cover.replace(/"/g, '\\"') + '")');
    preview.style.setProperty("--encounter-cover-position", work.coverPosition || "50% 35%");
    preview.style.setProperty("--encounter-cover-accent", work.coverAccent || work.color || "var(--accent)");
    preview.classList.add("has-cover");
  }

  function syncPreviewMode() {
    var hasCover = preview.classList.contains("has-cover");
    preview.classList.toggle("is-reading-mode", hasCover && previewMode === "reading");
    Array.prototype.forEach.call(modeButtons, function (button) {
      var active = button.getAttribute("data-encounter-mode") === previewMode;
      button.disabled = !hasCover;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function getConceptSnippet(work) {
    var concept = asText(work && work.concept).replace(/\s+/g, " ").trim();
    if (concept.length > 108) concept = concept.slice(0, 108).replace(/[，。；：、,.!?！？\s]+$/, "") + "…";
    return concept || "这张作品还没有补充简介。";
  }

  function syncMusicPanel(work) {
    var tracks;
    if (!previewMusic) return;
    if (!work) {
      previewMusic.hidden = true;
      preview.classList.remove("has-music");
      return;
    }
    previewMusic.hidden = false;
    preview.classList.add("has-music");
    if (previewMusicMeta) previewMusicMeta.textContent = work.typeText + " · " + work.date;
    if (previewMusicConcept) previewMusicConcept.textContent = getConceptSnippet(work);
    tracks = work.tracks && work.tracks.length ? work.tracks.map(function (track) { return asText(track).trim(); }).join(" / ") : "代表曲目待补充";
    if (previewMusicTracks) previewMusicTracks.textContent = tracks;
  }

  function cleanNote(note) {
    var story, workId;
    if (!note || typeof note !== "object") return null;
    story = asText(note.story).replace(/\r/g, "").trim();
    if (!story) return null;
    workId = asText(note.workId);
    return {
      title: asText(note.title).trim().slice(0, 30),
      author: asText(note.author).trim().slice(0, 20),
      when: asText(note.when).trim().slice(0, 24),
      workId: hasWorkOption(workId) ? workId : "",
      quote: asText(note.quote).trim().slice(0, 80),
      moods: cleanMoods(note.moods),
      story: story.slice(0, ENCOUNTER_STORY_MAX),
      updatedAt: asText(note.updatedAt)
    };
  }

  function loadNote() {
    try {
      return cleanNote(JSON.parse(localStorage.getItem(STORAGE_KEY) || "null"));
    } catch (error) {
      return null;
    }
  }

  function persistNote(note) {
    try {
      if (note) localStorage.setItem(STORAGE_KEY, JSON.stringify(note));
      else localStorage.removeItem(STORAGE_KEY);
      notifyPersonalDataChanged();
      return true;
    } catch (error) {
      console.warn("相遇手记保存失败", error);
      return false;
    }
  }

  function readDraft() {
    return {
      title: titleInput.value.trim(),
      author: authorInput.value.trim(),
      when: whenInput.value.trim(),
      workId: workInput.value,
      quote: quoteInput.value.trim(),
      moods: getSelectedMoods(),
      story: storyInput.value.replace(/\r/g, "").trim().slice(0, ENCOUNTER_STORY_MAX)
    };
  }

  function sameDraft(draft, note) {
    return Boolean(note) &&
      draft.title === note.title &&
      draft.author === note.author &&
      draft.when === note.when &&
      draft.workId === note.workId &&
      draft.quote === note.quote &&
      draft.moods.join("|") === note.moods.join("|") &&
      draft.story === note.story;
  }

  function hasAnyContent(draft) {
    return Boolean(draft.title || draft.author || draft.when || draft.workId || draft.quote || draft.moods.length || draft.story);
  }

  function formatTime(value) {
    var date = new Date(value), month, day, hours, minutes;
    if (!value || isNaN(date.getTime())) return "";
    function pad(number) { return number < 10 ? "0" + number : String(number); }
    month = pad(date.getMonth() + 1);
    day = pad(date.getDate());
    hours = pad(date.getHours());
    minutes = pad(date.getMinutes());
    return date.getFullYear() + "." + month + "." + day + " " + hours + ":" + minutes;
  }

  function setStatus(message, tone) {
    if (!status) return;
    status.textContent = message;
    if (tone) status.setAttribute("data-tone", tone);
    else status.removeAttribute("data-tone");
  }

  function applyNote(note) {
    titleInput.value = note ? note.title : "";
    authorInput.value = note ? note.author : "";
    whenInput.value = note ? note.when : "";
    workInput.value = note && hasWorkOption(note.workId) ? note.workId : "";
    quoteInput.value = note ? note.quote : "";
    syncMoodButtons(note ? note.moods : []);
    storyInput.value = note ? note.story : "";
    storyInput.removeAttribute("aria-invalid");
  }

  function renderPreviewMoods(moods) {
    if (!previewMoods) return;
    previewMoods.textContent = "";
    previewMoods.hidden = moods.length === 0;
    moods.forEach(function (mood) {
      var chip = document.createElement("span");
      chip.className = "encounter-preview-mood";
      chip.textContent = mood;
      previewMoods.appendChild(chip);
    });
  }

  function syncUI() {
    var draft = readDraft(),
        isSaved = sameDraft(draft, savedNote),
        anyContent = hasAnyContent(draft),
        workLabel = getWorkLabel(draft.workId),
        selectedWork = getSelectedWork(),
        stateText = "等待落笔",
        stateClass = "",
        storyLength = storyInput.value.length,
        maxLength = storyInput.maxLength > 0 ? storyInput.maxLength : ENCOUNTER_STORY_MAX,
        savedTime;

    syncPreviewCover(selectedWork);
    syncPreviewMode();
    syncWorkPicker();
    syncMusicPanel(selectedWork);
    syncMoodButtons(draft.moods);

    if (charCount) {
      charCount.textContent = storyLength + " / " + maxLength;
      charCount.classList.toggle("is-near-limit", storyLength >= maxLength * 0.9);
    }

    if (isSaved) {
      stateText = "已保存";
      stateClass = " is-saved";
    } else if (anyContent) {
      stateText = savedNote ? "有未保存修改" : "草稿预览";
      stateClass = " is-dirty";
    }
    if (previewState) {
      previewState.textContent = stateText;
      previewState.className = "encounter-preview-state" + stateClass;
    }

    previewWork.textContent = workLabel ? "因" + workLabel + "而相遇" : "尚未选定作品";
    previewTitle.textContent = draft.title || "我与刘柏辛的相遇";
    renderPreviewMoods(draft.moods);
    if (previewQuote) {
      previewQuote.hidden = !draft.quote;
      previewQuote.textContent = draft.quote ? "“" + draft.quote + "”" : "";
    }
    previewBody.textContent = draft.story || "第一次听见她的那一刻，世界好像悄悄换了一种频率。";
    previewBody.classList.toggle("is-placeholder", !draft.story);
    previewAuthor.textContent = draft.author ? "—— " + draft.author : "—— 一位听歌的人";
    savedTime = savedNote ? formatTime(savedNote.updatedAt) : "";
    if (draft.when && isSaved && savedTime) previewWhen.textContent = "相遇于 " + draft.when + " · 写于 " + savedTime;
    else if (draft.when) previewWhen.textContent = "相遇于 " + draft.when;
    else if (isSaved && savedTime) previewWhen.textContent = "写于 " + savedTime;
    else previewWhen.textContent = "写于此刻";
    syncPublishUI();
  }

  function resetSaveButton() {
    clearTimeout(saveButtonTimer);
    saveBtn.textContent = "保存这段相遇";
  }

  function resetCopyButton() {
    clearTimeout(copyButtonTimer);
    copyBtn.textContent = "复制文字";
  }

  function pulsePreview() {
    clearTimeout(previewPulseTimer);
    preview.classList.remove("is-fresh");
    void preview.offsetWidth;
    preview.classList.add("is-fresh");
    previewPulseTimer = setTimeout(function () { preview.classList.remove("is-fresh"); }, 760);
  }

  function handleDraftEdited() {
    var draft, clipped;
    if (storyInput.value.length > ENCOUNTER_STORY_MAX) {
      clipped = storyInput.value.replace(/\r/g, "").slice(0, ENCOUNTER_STORY_MAX);
      storyInput.value = clipped;
      storyInput.setSelectionRange(clipped.length, clipped.length);
    }
    draft = readDraft();
    resetSaveButton();
    resetCopyButton();
    syncUI();
    if (draft.story) storyInput.removeAttribute("aria-invalid");

    if (sameDraft(draft, savedNote)) {
      setStatus("当前内容与已保存手记一致。", "success");
    } else if (savedNote) {
      setStatus("有尚未保存的修改，点击“保存这段相遇”更新。", "dirty");
    } else if (hasAnyContent(draft)) {
      setStatus("正在书写中，保存后会写入当前浏览器。", "dirty");
    } else {
      setStatus(defaultStatus, "");
    }
  }

  function handleSave(event) {
    var draft, nextNote, savedAt;
    event.preventDefault();
    draft = readDraft();
    if (!draft.story) {
      storyInput.setAttribute("aria-invalid", "true");
      setStatus("先写下一点属于你的相遇，再保存。", "error");
      storyInput.focus();
      return;
    }

    savedAt = new Date().toISOString();
    nextNote = {
      title: draft.title,
      author: draft.author,
      when: draft.when,
      workId: draft.workId,
      quote: draft.quote,
      moods: draft.moods.slice(),
      story: draft.story,
      updatedAt: savedAt
    };
    if (!persistNote(nextNote)) {
      setStatus("当前浏览器无法写入本地存储，请检查隐私或存储设置。", "error");
      return;
    }

    savedNote = nextNote;
    applyNote(savedNote);
    syncUI();
    setStatus("已保存于 " + formatTime(savedAt) + " · 可点「发布到大家的手记」让所有人看到。", "success");
    saveBtn.textContent = "已保存 ✓";
    clearTimeout(saveButtonTimer);
    saveButtonTimer = setTimeout(resetSaveButton, 1800);
    pulsePreview();
    showToast("相遇手记已保存，可选择发布");
  }

  function makeNoteId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") return window.crypto.randomUUID();
    return "n-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 9);
  }

  function getMyPublishedNote() {
    var id, note, best = null;
    if (!reviewClientId) return null;
    for (id in cloudNotes) {
      if (!Object.prototype.hasOwnProperty.call(cloudNotes, id)) continue;
      note = cloudNotes[id];
      if (!note || note.deleted || note.owner !== reviewClientId) continue;
      if (!best || (Number(note.updatedAt) || 0) > (Number(best.updatedAt) || 0)) best = note;
    }
    return best;
  }

  function syncPublishUI() {
    var mine = getMyPublishedNote();
    myPublishedNoteId = mine ? mine.id : "";
    if (publishBtn) {
      publishBtn.textContent = mine ? "更新已发布的手记" : "发布到大家的手记";
      publishBtn.disabled = !savedNote;
      publishBtn.title = savedNote ? "" : "先保存这段相遇";
    }
    if (unpublishBtn) unpublishBtn.hidden = !mine;
  }

  function handlePublish() {
    var draft, mine, id, now;
    if (!savedNote) {
      setStatus("先点「保存这段相遇」，再发布到大家的手记。", "error");
      return;
    }
    draft = readDraft();
    if (!sameDraft(draft, savedNote)) {
      setStatus("当前有未保存修改，先保存后再发布。", "error");
      return;
    }
    mine = getMyPublishedNote();
    id = mine ? mine.id : makeNoteId();
    now = Date.now();
    cloudNotes[id] = {
      id: id,
      owner: reviewClientId,
      title: savedNote.title,
      author: savedNote.author,
      when: savedNote.when,
      workId: savedNote.workId,
      quote: savedNote.quote,
      moods: savedNote.moods.slice(),
      story: savedNote.story,
      createdAt: mine ? (Number(mine.createdAt) || now) : now,
      updatedAt: now
    };
    syncPublishUI();
    renderEncounterCommunity();
    scheduleCloudSync(true);
    setStatus(mine ? "已更新云端手记，正在同步给所有人…" : "已发布到大家的手记，正在同步给所有人…", "success");
    showToast(mine ? "手记已更新" : "手记已发布，所有人可见");
  }

  function handleUnpublish() {
    var mine = getMyPublishedNote();
    if (!mine) return;
    cloudNotes[mine.id] = { id: mine.id, owner: reviewClientId, deleted: true, updatedAt: Date.now() };
    delete cloudNoteLikes[mine.id];
    delete cloudNoteReplies[mine.id];
    if (encounterReplyUi.noteId === mine.id) encounterReplyUi = { noteId: "", author: "", text: "", message: "" };
    syncPublishUI();
    renderEncounterCommunity();
    scheduleCloudSync(true);
    setStatus("已从大家的手记撤回，本地手记仍保留。", "");
    showToast("已撤回发布的手记");
  }

  function getNoteLikeInfo(noteId) {
    var bucket = cloudNoteLikes[noteId] || {}, clientId, count = 0, liked = false;
    for (clientId in bucket) {
      if (!Object.prototype.hasOwnProperty.call(bucket, clientId)) continue;
      if (bucket[clientId] && bucket[clientId].v) {
        count++;
        if (clientId === reviewClientId) liked = true;
      }
    }
    return { count: count, liked: liked };
  }

  function handleNoteLike(noteId) {
    var bucket, now, info;
    if (!cloudNotes[noteId] || cloudNotes[noteId].deleted) return;
    if (!reviewClientId) reviewClientId = loadReviewClientId();
    bucket = cloudNoteLikes[noteId] || (cloudNoteLikes[noteId] = {});
    now = Date.now();
    info = getNoteLikeInfo(noteId);
    bucket[reviewClientId] = { v: info.liked ? 0 : 1, t: now };
    renderEncounterCommunity();
    scheduleCloudSync(true);
  }

  function captureEncounterReplyDraft() {
    if (!communityList) return;
    var form = communityList.querySelector(".enc-note-reply-form"),
        authorField = form ? form.querySelector(".enc-note-reply-author") : null,
        textField = form ? form.querySelector(".enc-note-reply-text") : null;
    if (authorField) encounterReplyUi.author = authorField.value;
    if (textField) encounterReplyUi.text = textField.value;
  }

  function handleNoteReplySubmit(form) {
    var noteId = form.getAttribute("data-note-reply-target"),
        inDetail = form === detailReplyForm,
        authorField = form.querySelector(".enc-note-reply-author"),
        textField = form.querySelector(".enc-note-reply-text"),
        author = authorField ? authorField.value.trim().slice(0, 20) : "",
        text = textField ? textField.value.trim() : "";
    if (!noteId || !cloudNotes[noteId] || cloudNotes[noteId].deleted) return;
    if (!text) {
      if (inDetail) detailReplyUi.message = "先写点内容再发送。";
      else encounterReplyUi.message = "先写点内容再发送。";
      renderEncounterCommunity();
      return;
    }
    if (!appendCloudReply(cloudNoteReplies, noteId, {
      id: makeNoteId(),
      target: noteId,
      owner: getCloudReplyOwner(),
      author: author || "一位听歌的人",
      text: text.slice(0, 200),
      createdAt: Date.now()
    })) {
      if (inDetail) detailReplyUi.message = "回复已达上限，暂未能发送。";
      else encounterReplyUi.message = "回复已达上限，暂未能发送。";
      renderEncounterCommunity();
      return;
    }
    if (inDetail) detailReplyUi = { author: author, text: "", message: "" };
    else encounterReplyUi = { noteId: "", author: author, text: "", message: "" };
    renderEncounterCommunity();
    scheduleCloudSync(true);
    showToast("回复已发送，正在同步给所有人");
  }

  function getActiveNoteList() {
    var keys = Object.keys(cloudNotes), notes = [], i, note;
    for (i = 0; i < keys.length; i++) {
      note = cloudNotes[keys[i]];
      if (note && !note.deleted && note.story) notes.push(note);
    }
    notes.sort(function (a, b) {
      if (encounterSort === "likes") {
        var ca = getNoteLikeInfo(a.id).count, cb = getNoteLikeInfo(b.id).count;
        if (ca !== cb) return cb - ca;
      }
      return (Number(b.updatedAt) || 0) - (Number(a.updatedAt) || 0);
    });
    return notes;
  }

  function renderEncounterCommunity() {
    var notes = [], note, id, likeInfo, replies, reply, open, html = "", i, j, workLabel, moodHtml, replyHtml, mine, likeCount, coverWork, coverStyle;
    if (!communityBox || !communityList) return;
    notes = getActiveNoteList();
    if (!notes.length) {
      communityBox.hidden = true;
      encounterReplyUi.noteId = "";
      if (detailDialog && detailDialog.open) detailDialog.close();
      syncPublishUI();
      return;
    }
    captureEncounterReplyDraft();
    communityBox.hidden = false;
    communityCount.textContent = notes.length + " 篇手记 · 所有人可见、可点赞和回复，点「查看详情」阅读完整卡片";
    for (i = 0; i < notes.length; i++) {
      note = notes[i];
      id = escapeReviewHtml(note.id);
      mine = note.owner === reviewClientId;
      workLabel = note.workId ? getWorkLabel(note.workId) : "";
      coverWork = note.workId && typeof findWork === "function" ? findWork(note.workId) : null;
      coverStyle = "";
      if (coverWork && coverWork.cover) {
        coverStyle = ' style="--note-cover: url(' + escapeReviewHtml(coverWork.cover) +
          '); --note-accent: ' + escapeReviewHtml(coverWork.coverAccent || coverWork.color || "var(--accent)") +
          '; --note-position: ' + escapeReviewHtml(coverWork.coverPosition || "50% 35%") + ';"';
      }
      likeInfo = getNoteLikeInfo(note.id);
      likeCount = likeInfo.count;
      replies = (cloudNoteReplies[note.id] || []).filter(function (item) { return !item.deleted; });
      open = encounterReplyUi.noteId === note.id;
      html += '<article class="enc-note-card' + (mine ? ' is-mine' : '') + (coverStyle ? ' has-cover' : '') +
        '" data-note-id="' + id + '"' + coverStyle + '>';
      html += '<div class="enc-note-head"><div><p class="enc-note-kicker">' +
        (workLabel ? '因《' + escapeReviewHtml(workLabel) + '》相遇' : 'ENCOUNTER NOTE') +
        '</p><h4 class="enc-note-title" data-note-detail="' + id + '">' + escapeReviewHtml(note.title || "我与刘柏辛的相遇") + '</h4></div>' +
        (mine ? '<span class="enc-note-mine-tag">我的手记</span>' : '') + '</div>';
      html += '<p class="enc-note-meta">' + escapeReviewHtml(note.author || "一位听歌的人") +
        (note.when ? ' · 相遇于 ' + escapeReviewHtml(note.when) : '') +
        (note.updatedAt ? ' · 写于 ' + escapeReviewHtml(formatReviewTime(note.updatedAt)) : '') + '</p>';
      if (note.quote) html += '<blockquote class="enc-note-quote">' + escapeReviewHtml(note.quote) + '</blockquote>';
      html += '<p class="enc-note-story">' + escapeReviewHtml(note.story) + '</p>';
      if (note.moods && note.moods.length) {
        moodHtml = '';
        for (j = 0; j < note.moods.length; j++) moodHtml += '<span class="enc-note-mood">' + escapeReviewHtml(note.moods[j]) + '</span>';
        html += '<div class="enc-note-moods">' + moodHtml + '</div>';
      }
      html += '<div class="enc-note-actions">';
      html += '<button class="enc-note-action enc-note-detail-open" type="button" data-note-detail="' + id + '">查看详情 ↗</button>';
      html += '<button class="enc-note-action enc-note-like' + (likeInfo.liked ? ' is-liked' : '') +
        '" type="button" data-note-like="' + id + '" aria-pressed="' + likeInfo.liked + '" aria-label="' +
        (likeInfo.liked ? '取消点赞' : '点赞') + '">' + (likeInfo.liked ? '♥' : '♡') + ' ' + likeCount + '</button>';
      html += '<button class="enc-note-action" type="button" data-note-reply-toggle="' + id +
        '" aria-expanded="' + open + '">' + (open ? '收起回复' : '回复') + (replies.length ? ' · ' + replies.length : '') + '</button>';
      html += '</div>';
      if (replies.length) {
        replyHtml = '';
        for (j = 0; j < replies.length; j++) {
          reply = replies[j];
          replyHtml += '<p class="enc-note-reply-item"><strong>' + escapeReviewHtml(reply.author || "一位听歌的人") +
            '</strong>：<span>' + escapeReviewHtml(reply.text) + '</span>' +
            (reply.owner === reviewClientId ? '<button class="cloud-delete-btn" type="button" data-delete-note-reply="' + escapeReviewHtml(reply.id) +
              '" data-delete-note-reply-group="' + id + '">删除</button>' : '') + '</p>';
        }
        html += '<div class="enc-note-reply-list">' + replyHtml + '</div>';
      }
      if (open) {
        html += '<form class="enc-note-reply-form" data-note-reply-target="' + id + '">';
        html += '<input class="enc-note-reply-author" type="text" maxlength="20" placeholder="你的称呼" value="' +
          escapeReviewHtml(encounterReplyUi.author || (savedNote && savedNote.author) || authorInput.value || "") + '" autocomplete="off">';
        html += '<textarea class="enc-note-reply-text" rows="2" maxlength="200" placeholder="写下你想对 TA 说的话…">' +
          escapeReviewHtml(encounterReplyUi.text) + '</textarea>';
        html += '<div class="enc-note-reply-foot"><span class="enc-note-reply-status">' +
          escapeReviewHtml(encounterReplyUi.message || "回复会同步给所有人") +
          '</span><button class="enc-note-reply-submit" type="submit">发送回复</button></div>';
        html += '</form>';
      }
      html += '</article>';
    }
    communityList.innerHTML = html;
    syncPublishUI();
    renderEncounterNoteDetail();
  }
  window.renderEncounterCommunity = renderEncounterCommunity;

  function captureDetailReplyDraft() {
    if (!detailReplyForm) return;
    if (detailReplyAuthor) detailReplyUi.author = detailReplyAuthor.value;
    if (detailReplyText) detailReplyUi.text = detailReplyText.value;
  }

  function openEncounterNoteDetail(noteId) {
    var note = cloudNotes[noteId], work;
    if (!detailDialog || !note || note.deleted) return;
    activeDetailNoteId = noteId;
    detailMode = previewMode;
    detailReplyUi = { author: "", text: "", message: "" };
    work = note.workId && typeof findWork === "function" ? findWork(note.workId) : null;
    detailDialog.style.setProperty("--scroll-accent", work ? (work.color || "var(--accent)") : "var(--accent)");
    if (!detailDialog.open) detailDialog.showModal();
    renderEncounterNoteDetail();
  }

  function renderEncounterNoteDetail() {
    var note, work, workLabel, likeInfo, replies, reply, html = "", j, notes, index = -1, tracks;
    if (!detailDialog || !detailDialog.open || !activeDetailNoteId) return;
    note = cloudNotes[activeDetailNoteId];
    if (!note || note.deleted) {
      detailDialog.close();
      return;
    }
    captureDetailReplyDraft();
    work = note.workId && typeof findWork === "function" ? findWork(note.workId) : null;
    workLabel = getWorkLabel(note.workId);
    notes = getActiveNoteList();
    for (j = 0; j < notes.length; j++) {
      if (notes[j].id === note.id) { index = j; break; }
    }
    if (detailDialogTitle) detailDialogTitle.textContent = note.title || "我与刘柏辛的相遇";
    if (detailKicker) detailKicker.textContent = "ENCOUNTER NOTE · " + ("00" + Math.max(1, index + 1)).slice(-3);

    if (work && work.cover) {
      detailCard.style.setProperty("--encounter-cover", 'url("' + work.cover.replace(/"/g, '\\"') + '")');
      detailCard.style.setProperty("--encounter-cover-position", work.coverPosition || "50% 35%");
      detailCard.style.setProperty("--encounter-cover-accent", work.coverAccent || work.color || "var(--accent)");
      detailCard.classList.add("has-cover");
    } else {
      detailCard.classList.remove("has-cover");
      detailCard.style.removeProperty("--encounter-cover");
      detailCard.style.removeProperty("--encounter-cover-position");
      detailCard.style.removeProperty("--encounter-cover-accent");
    }
    detailCard.classList.toggle("is-reading-mode", detailCard.classList.contains("has-cover") && detailMode === "reading");
    Array.prototype.forEach.call(detailModeButtons, function (button) {
      var active = button.getAttribute("data-detail-mode") === detailMode;
      button.disabled = !detailCard.classList.contains("has-cover");
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    if (detailState) {
      var mine = note.owner === reviewClientId;
      detailState.textContent = mine ? "我的手记" : "已保存";
      detailState.className = "encounter-preview-state is-saved" + (mine ? " is-mine" : "");
    }
    if (detailWork) detailWork.textContent = workLabel ? "因" + workLabel + "而相遇" : "尚未选定作品";
    if (detailTitle) detailTitle.textContent = note.title || "我与刘柏辛的相遇";
    if (detailMoods) {
      detailMoods.textContent = "";
      detailMoods.hidden = !(note.moods && note.moods.length);
      for (j = 0; j < (note.moods || []).length; j++) {
        var chip = document.createElement("span");
        chip.className = "encounter-preview-mood";
        chip.textContent = note.moods[j];
        detailMoods.appendChild(chip);
      }
    }
    if (detailQuote) {
      detailQuote.hidden = !note.quote;
      detailQuote.textContent = note.quote ? "“" + note.quote + "”" : "";
    }
    if (detailBody) detailBody.textContent = note.story;
    if (detailAuthor) detailAuthor.textContent = "—— " + (note.author || "一位听歌的人");
    if (detailWhen) {
      detailWhen.textContent = note.when && note.updatedAt
        ? "相遇于 " + note.when + " · 写于 " + formatReviewTime(note.updatedAt)
        : (note.when ? "相遇于 " + note.when :
          (note.updatedAt ? "写于 " + formatReviewTime(note.updatedAt) : "写于此刻"));
    }
    if (detailMusic) {
      if (work) {
        detailMusic.hidden = false;
        detailCard.classList.add("has-music");
        if (detailMusicMeta) detailMusicMeta.textContent = work.typeText + " · " + work.date;
        if (detailMusicConcept) detailMusicConcept.textContent = getConceptSnippet(work);
        tracks = work.tracks && work.tracks.length ? work.tracks.map(function (track) { return asText(track).trim(); }).join(" / ") : "代表曲目待补充";
        if (detailMusicTracks) detailMusicTracks.textContent = tracks;
      } else {
        detailMusic.hidden = true;
        detailCard.classList.remove("has-music");
      }
    }

    likeInfo = getNoteLikeInfo(note.id);
    if (detailLikeBtn) {
      detailLikeBtn.className = "enc-note-action enc-note-like" + (likeInfo.liked ? " is-liked" : "");
      detailLikeBtn.setAttribute("aria-pressed", String(likeInfo.liked));
      detailLikeBtn.setAttribute("aria-label", likeInfo.liked ? "取消点赞" : "点赞");
      detailLikeBtn.textContent = (likeInfo.liked ? "♥" : "♡") + " " + likeInfo.count;
    }
    replies = (cloudNoteReplies[note.id] || []).filter(function (item) { return !item.deleted; });
    if (detailReplyCount) detailReplyCount.textContent = replies.length + " 条回复";
    if (detailReplyList) {
      html = "";
      for (j = 0; j < replies.length; j++) {
        reply = replies[j];
        html += '<p class="enc-note-reply-item"><strong>' + escapeReviewHtml(reply.author || "一位听歌的人") +
          '</strong>：<span>' + escapeReviewHtml(reply.text) + '</span>' +
          (reply.owner === reviewClientId ? '<button class="cloud-delete-btn" type="button" data-delete-note-reply="' + escapeReviewHtml(reply.id) +
            '" data-delete-note-reply-group="' + escapeReviewHtml(note.id) + '">删除</button>' : '') + '</p>';
      }
      detailReplyList.innerHTML = html;
    }
    if (detailReplyForm) {
      detailReplyForm.setAttribute("data-note-reply-target", escapeReviewHtml(note.id));
      if (detailReplyStatus) detailReplyStatus.textContent = detailReplyUi.message || "回复会同步给所有人";
      if (detailReplyAuthor && document.activeElement !== detailReplyAuthor) {
        detailReplyAuthor.value = detailReplyUi.author || (savedNote && savedNote.author) || authorInput.value || "";
      }
      if (detailReplyText && document.activeElement !== detailReplyText) {
        detailReplyText.value = detailReplyUi.text;
      }
    }
  }

  function buildShareText(draft) {
    var lines = [draft.title || "我与刘柏辛的相遇"],
        meta = [],
        workLabel = getWorkLabel(draft.workId);
    if (draft.author) meta.push("—— " + draft.author);
    if (draft.when) meta.push("相遇于 " + draft.when);
    if (workLabel) meta.push("因" + workLabel + "而相遇");
    if (meta.length) lines.push(meta.join(" · "));
    if (draft.quote) lines.push("", "“" + draft.quote + "”");
    lines.push("", draft.story);
    if (draft.moods.length) lines.push("", "#" + draft.moods.join(" #"));
    lines.push("", "—— 写于「刘柏辛专辑介绍」相遇手记");
    return lines.join("\n");
  }

  function copyEncounterText() {
    var draft = readDraft(), shareText, finish;
    if (!draft.story) {
      storyInput.setAttribute("aria-invalid", "true");
      setStatus("先写下正文，再复制成文字。", "error");
      storyInput.focus();
      return;
    }

    shareText = buildShareText(draft);
    finish = function (success) {
      if (success) {
        setStatus("文字已复制，可以粘贴到你想分享的地方了。", "success");
        copyBtn.textContent = "已复制 ✓";
        clearTimeout(copyButtonTimer);
        copyButtonTimer = setTimeout(resetCopyButton, 1700);
      } else {
        setStatus("复制失败，请检查剪贴板权限后重试。", "error");
      }
    };

    if (legacyCopyText(shareText, section)) {
      finish(true);
    } else if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(shareText).then(function () {
        finish(true);
      }).catch(function () {
        finish(false);
      });
    } else {
      finish(false);
    }
  }

  function handleClear() {
    var beforeDraft = readDraft(),
        beforeSaved = savedNote;
    if (!hasAnyContent(beforeDraft) && !savedNote) {
      setStatus("现在还是空白手记，直接开始写吧。", "");
      titleInput.focus();
      return;
    }

    savedNote = null;
    persistNote(null);
    applyNote(null);
    syncUI();
    resetSaveButton();
    resetCopyButton();
    setStatus("已清空手记，可以重新写下一段相遇。", "");
    showToast("已清空相遇手记", "撤销", function () {
      savedNote = beforeSaved;
      persistNote(beforeSaved);
      applyNote(beforeDraft);
      syncUI();
      resetSaveButton();
      resetCopyButton();
      setStatus(beforeSaved ? "已撤销清空，手记已恢复。" : "已撤销清空，草稿已恢复。", beforeSaved ? "success" : "");
      titleInput.focus();
    });
  }

  function insertPrompt(prompt) {
    var current = storyInput.value;
    if (current.trim() === "") {
      storyInput.value = prompt;
    } else if (current.indexOf(prompt) === -1) {
      storyInput.value = current.replace(/\s+$/, "") + "\n\n" + prompt;
    } else {
      setStatus("这个开头已经在手记里了，接着往下写吧。", "");
      storyInput.focus();
      return;
    }
    storyInput.focus();
    storyInput.setSelectionRange(storyInput.value.length, storyInput.value.length);
    handleDraftEdited();
  }

  function sanitizeEncounterFileName(value) {
    var name = asText(value).replace(/[\\/:*?"<>|]/g, "-").replace(/\s+/g, " ").trim().slice(0, 32);
    return name || "我的相遇";
  }

  function parseCanvasPosition(value) {
    var parts = asText(value).trim().split(/\s+/), x = 50, y = 35;
    if (parts.length && parts[0].indexOf("%") !== -1) x = parseFloat(parts[0]);
    if (parts.length > 1 && parts[1].indexOf("%") !== -1) y = parseFloat(parts[1]);
    if (!isFinite(x)) x = 50;
    if (!isFinite(y)) y = 35;
    return { x: Math.max(0, Math.min(100, x)) / 100, y: Math.max(0, Math.min(100, y)) / 100 };
  }

  function drawCanvasCover(context, image, x, y, width, height, position) {
    var pos = parseCanvasPosition(position),
        imageWidth = image.naturalWidth || image.width,
        imageHeight = image.naturalHeight || image.height,
        imageRatio = imageWidth / imageHeight,
        boxRatio = width / height,
        sourceWidth = imageWidth,
        sourceHeight = imageHeight,
        sourceX = 0,
        sourceY = 0;
    if (imageRatio > boxRatio) {
      sourceWidth = sourceHeight * boxRatio;
      sourceX = (imageWidth - sourceWidth) * pos.x;
    } else {
      sourceHeight = sourceWidth / boxRatio;
      sourceY = (imageHeight - sourceHeight) * pos.y;
    }
    context.drawImage(image, sourceX, sourceY, sourceWidth, sourceHeight, x, y, width, height);
  }

  function softenCanvasLongWords(value) {
    return asText(value).replace(/\r/g, "").replace(/([A-Za-z0-9]{18})/g, "$1\u200B");
  }

  function flattenCanvasLines(context, value, maxWidth) {
    return wrapCanvasLines(context, value, maxWidth).map(function (line) { return line.text; });
  }

  function trimCanvasLines(lines, maxLines) {
    var trimmed;
    if (lines.length <= maxLines) return lines;
    trimmed = lines.slice(0, maxLines);
    trimmed[maxLines - 1] = trimmed[maxLines - 1].replace(/[，。；：、,.!?！？\s]+$/, "") + "……";
    return trimmed;
  }

  function fitEncounterStoryLines(context, value, maxWidth, maxLines) {
    var source = softenCanvasLongWords(value).replace(/\s+/g, " ").trim(),
        limit = source.length,
        lines = [],
        candidate;
    if (!source) return [];
    while (limit > 14) {
      candidate = limit < source.length ? source.slice(0, limit).replace(/[，。；：、,.!?！？\s]+$/, "") + "……" : source;
      lines = flattenCanvasLines(context, candidate, maxWidth);
      if (lines.length <= maxLines) return lines;
      limit -= 18;
    }
    return trimCanvasLines(flattenCanvasLines(context, source.slice(0, 14) + "……", maxWidth), maxLines);
  }

  function createEncounterNoteCardBlob(note, work, coverImage) {
    return new Promise(function (resolve, reject) {
      var canvas = document.createElement("canvas"),
          context = canvas.getContext("2d"),
          width = 1080,
          height = 1350,
          accent = work ? (work.coverAccent || work.color || "#d9b18a") : "#d9b18a",
          accentStrong = work ? (work.color || "#d9b18a") : "#d9b18a",
          serifFont = '"Noto Serif SC", "Source Han Serif SC", "STSong", "SimSun", serif',
          sansFont = '"Noto Sans SC", "Microsoft YaHei", sans-serif',
          monoFont = 'ui-monospace, "SFMono-Regular", Consolas, monospace',
          contentX = 88,
          contentWidth = 904,
          cursorY = 236,
          titleText, titleSize, titleLines, shade, horizontalShade,
          moodX, moodY, chipWidth, moodHeight = 48,
          quoteSource, quoteLines, quoteTop, quoteHeight,
          storyFontSize = 31, storyLineHeight = 50, availableStoryLines, storyLines,
          footerRuleY = 1188;

      canvas.width = width;
      canvas.height = height;
      context.textBaseline = "alphabetic";
      context.textAlign = "left";

      shade = context.createLinearGradient(0, 0, 0, height);
      shade.addColorStop(0, "#1a1412");
      shade.addColorStop(1, "#0d0b0a");
      context.fillStyle = shade;
      context.fillRect(0, 0, width, height);

      if (coverImage) {
        context.save();
        drawCanvasCover(context, coverImage, 0, 0, width, height, work.coverPosition || "50% 35%");
        context.restore();

        shade = context.createLinearGradient(0, 0, 0, height);
        shade.addColorStop(0, "rgba(7, 6, 5, 0.28)");
        shade.addColorStop(0.4, "rgba(7, 6, 5, 0.56)");
        shade.addColorStop(0.76, "rgba(7, 6, 5, 0.87)");
        shade.addColorStop(1, "rgba(7, 6, 5, 0.97)");
        context.fillStyle = shade;
        context.fillRect(0, 0, width, height);

        horizontalShade = context.createLinearGradient(0, 0, width, 0);
        horizontalShade.addColorStop(0, "rgba(7, 6, 5, 0.5)");
        horizontalShade.addColorStop(0.58, "rgba(7, 6, 5, 0.13)");
        horizontalShade.addColorStop(1, "rgba(7, 6, 5, 0.3)");
        context.fillStyle = horizontalShade;
        context.fillRect(0, 0, width, height);
      } else {
        context.save();
        context.globalAlpha = 0.14;
        context.fillStyle = accentStrong;
        context.beginPath();
        context.arc(930, 150, 280, 0, Math.PI * 2);
        context.fill();
        context.globalAlpha = 0.05;
        context.fillStyle = "#f4ede5";
        context.font = '400 320px Georgia, "Times New Roman", serif';
        context.fillText("LEXIE", 28, 970);
        context.restore();
      }

      context.save();
      context.strokeStyle = "rgba(255, 250, 245, 0.28)";
      context.lineWidth = 2;
      drawRoundedRect(context, 34, 34, width - 68, height - 68, 40);
      context.stroke();
      context.restore();

      context.fillStyle = accent;
      context.font = "700 22px " + monoFont;
      context.fillText("LEXIE LIU · ENCOUNTER CARD", contentX, 102);
      context.textAlign = "right";
      context.fillStyle = "rgba(255, 250, 245, 0.8)";
      context.fillText("PRIVATE NOTE · 001", width - contentX, 102);
      context.textAlign = "left";

      context.fillStyle = accent;
      context.font = "600 25px " + sansFont;
      context.fillText(work ? "因《" + work.title + "》而相遇" : "写给一场与音乐有关的相遇", contentX, 196);

      titleText = softenCanvasLongWords(note.title || "我与刘柏辛的相遇");
      titleSize = 68;
      context.font = "500 " + titleSize + "px " + serifFont;
      titleLines = flattenCanvasLines(context, titleText, contentWidth);
      if (titleLines.some(function (line) { return context.measureText(line).width > contentWidth; })) {
        titleSize = fitCanvasText(context, titleText, contentWidth, 68, 42, serifFont, "500");
        context.font = "500 " + titleSize + "px " + serifFont;
        titleLines = flattenCanvasLines(context, titleText, contentWidth);
      }
      titleLines = trimCanvasLines(titleLines, 2);
      context.fillStyle = "#fffdf9";
      context.font = "500 " + titleSize + "px " + serifFont;
      titleLines.forEach(function (line, lineIndex) {
        context.fillText(line, contentX, cursorY + titleSize + lineIndex * 88);
      });
      cursorY += Math.max(1, titleLines.length) * 88 + 26;

      if (note.moods.length) {
        context.font = "600 27px " + sansFont;
        moodX = contentX;
        moodY = cursorY;
        note.moods.forEach(function (mood) {
          chipWidth = context.measureText(mood).width + 44;
          if (moodX + chipWidth > width - contentX) {
            moodX = contentX;
            moodY += moodHeight + 10;
          }
          context.save();
          context.fillStyle = "rgba(8, 7, 6, 0.54)";
          drawRoundedRect(context, moodX, moodY, chipWidth, moodHeight, 24);
          context.fill();
          context.strokeStyle = accent;
          context.globalAlpha = 1;
          context.lineWidth = 2;
          drawRoundedRect(context, moodX, moodY, chipWidth, moodHeight, 24);
          context.stroke();
          context.restore();
          context.fillStyle = "#fffdf9";
          context.fillText(mood, moodX + 22, moodY + 34);
          moodX += chipWidth + 11;
        });
        cursorY = moodY + moodHeight + 28;
      }

      if (note.quote) {
        quoteTop = cursorY;
        quoteSource = softenCanvasLongWords("“" + note.quote + "”");
        context.font = "500 38px " + serifFont;
        quoteLines = trimCanvasLines(flattenCanvasLines(context, quoteSource, contentWidth - 30), 3);
        quoteHeight = Math.max(1, quoteLines.length) * 58;
        context.fillStyle = accent;
        drawRoundedRect(context, contentX, quoteTop + 4, 4, Math.max(44, quoteHeight - 12), 2);
        context.fill();
        context.fillStyle = "#fffaf5";
        context.font = "500 38px " + serifFont;
        quoteLines.forEach(function (line, lineIndex) {
          context.fillText(line, contentX + 28, quoteTop + 36 + lineIndex * 58);
        });
        cursorY = quoteTop + quoteHeight + 22;
      }

      context.save();
      context.strokeStyle = "rgba(255, 250, 245, 0.32)";
      context.lineWidth = 1.5;
      context.beginPath();
      context.moveTo(contentX, cursorY);
      context.lineTo(width - contentX, cursorY);
      context.stroke();
      context.restore();
      cursorY += 35;

      availableStoryLines = Math.floor((1132 - cursorY - storyFontSize) / storyLineHeight) + 1;
      availableStoryLines = Math.max(3, Math.min(10, availableStoryLines));
      context.font = "400 " + storyFontSize + "px " + serifFont;
      storyLines = fitEncounterStoryLines(context, note.story, contentWidth, availableStoryLines);
      context.fillStyle = "#fffaf5";
      storyLines.forEach(function (line, lineIndex) {
        context.fillText(line, contentX, cursorY + storyFontSize + lineIndex * storyLineHeight);
      });

      context.save();
      context.strokeStyle = "rgba(255, 250, 245, 0.32)";
      context.lineWidth = 1.5;
      context.beginPath();
      context.moveTo(contentX, footerRuleY);
      context.lineTo(width - contentX, footerRuleY);
      context.stroke();
      context.restore();

      context.fillStyle = "#fffdf9";
      context.font = "500 30px " + serifFont;
      context.fillText("—— " + (note.author || "一位听歌的人"), contentX, 1248);
      context.textAlign = "right";
      context.fillStyle = "rgba(255, 250, 245, 0.84)";
      context.font = "400 22px " + sansFont;
      context.fillText(note.when ? "相遇于 " + note.when : "写于此刻", width - contentX, 1248);
      context.textAlign = "left";
      context.fillStyle = "rgba(255, 250, 245, 0.64)";
      context.font = "600 19px " + sansFont;
      context.fillText("刘柏辛专辑介绍 · 相遇手记", contentX, 1295);
      context.textAlign = "right";
      context.font = "600 18px " + monoFont;
      context.fillText("LEXIE LIU · GROUPIES", width - contentX, 1295);
      context.textAlign = "left";

      try {
        canvas.toBlob(function (blob) {
          if (blob) resolve(blob);
          else reject(new Error("相遇卡片生成失败"));
        }, "image/png");
      } catch (error) {
        reject(error);
      }
    });
  }

  function setCardBusy(busy) {
    if (!cardBtn) return;
    cardBtn.disabled = Boolean(busy);
    cardBtn.textContent = busy ? "正在生成卡片…" : "生成相遇卡片";
  }

  function resetEncounterCardDialog() {
    cardGenerationToken++;
    if (currentEncounterCardUrl) URL.revokeObjectURL(currentEncounterCardUrl);
    currentEncounterCardUrl = "";
    currentEncounterCardBlob = null;
    currentEncounterCardFileName = "";
    if (encounterCardPreview) encounterCardPreview.removeAttribute("src");
    if (downloadEncounterCard) downloadEncounterCard.disabled = true;
    setCardBusy(false);
  }

  function handleGenerateCard() {
    var draft = readDraft(), work, token, imagePromise;
    if (!draft.story) {
      storyInput.setAttribute("aria-invalid", "true");
      setStatus("先写下相遇正文，再生成专属卡片。", "error");
      storyInput.focus();
      return;
    }
    if (!encounterCardDialog || !encounterCardPreview || !encounterCardStatus || !downloadEncounterCard) return;

    work = draft.workId ? findWork(draft.workId) : null;
    token = ++cardGenerationToken;
    encounterCardDialog.style.setProperty("--scroll-accent", work ? (work.color || "var(--accent)") : "var(--accent)");
    if (encounterCardDialogTitle) encounterCardDialogTitle.textContent = draft.title || "相遇卡片";
    encounterCardStatus.textContent = "正在生成 1080 × 1350 相遇卡片…";
    encounterCardPreview.removeAttribute("src");
    downloadEncounterCard.disabled = true;
    if (!encounterCardDialog.open) encounterCardDialog.showModal();
    setCardBusy(true);

    imagePromise = work && work.cover
      ? loadPosterImage(work.cover).catch(function () { return null; })
      : Promise.resolve(null);

    imagePromise.then(function (image) {
      return createEncounterNoteCardBlob(draft, work, image).then(function (blob) {
        return { blob: blob, image: image };
      });
    }).then(function (result) {
      if (token !== cardGenerationToken) return;
      if (currentEncounterCardUrl) URL.revokeObjectURL(currentEncounterCardUrl);
      currentEncounterCardBlob = result.blob;
      currentEncounterCardUrl = URL.createObjectURL(result.blob);
      currentEncounterCardFileName = "刘柏辛-相遇卡片-" + sanitizeEncounterFileName(draft.title || (work ? work.title : "我的相遇")) + ".png";
      encounterCardPreview.src = currentEncounterCardUrl;
      encounterCardStatus.textContent = work && result.image
        ? "相遇卡片已生成（1080 × 1350），可以下载保存。"
        : "未载入封面，已使用默认设计生成卡片，可以下载保存。";
      downloadEncounterCard.disabled = false;
      setCardBusy(false);
    }).catch(function (error) {
      if (token !== cardGenerationToken) return;
      console.error(error);
      encounterCardStatus.textContent = "相遇卡片生成失败，请稍后重试。";
      downloadEncounterCard.disabled = true;
      setCardBusy(false);
    });
  }

  function downloadEncounterCardFile() {
    var link;
    if (!currentEncounterCardBlob || !currentEncounterCardUrl) return;
    link = document.createElement("a");
    link.href = currentEncounterCardUrl;
    link.download = currentEncounterCardFileName || "刘柏辛-相遇卡片.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    if (encounterCardStatus) encounterCardStatus.textContent = "已开始下载，可在浏览器下载列表中查看。";
    showToast("相遇卡片已开始下载");
  }

  function openSelectedWorkStory() {
    var work = getSelectedWork();
    if (work) openStory(work.id);
  }

  function openSelectedWorkListen() {
    var work = getSelectedWork();
    if (work) openListenDialog(work.id);
  }

  form.addEventListener("submit", handleSave);
  form.addEventListener("input", handleDraftEdited);
  workInput.addEventListener("change", handleDraftEdited);
  if (publishBtn) publishBtn.addEventListener("click", handlePublish);
  if (unpublishBtn) unpublishBtn.addEventListener("click", handleUnpublish);
  if (communityList) {
    communityList.addEventListener("click", function (event) {
      var likeBtn = event.target.closest ? event.target.closest("[data-note-like]") : null,
          toggleBtn = event.target.closest ? event.target.closest("[data-note-reply-toggle]") : null,
          detailBtn = event.target.closest ? event.target.closest("[data-note-detail]") : null,
          deleteReplyBtn = event.target.closest ? event.target.closest("[data-delete-note-reply]") : null,
          noteId, form;
      if (detailBtn) { openEncounterNoteDetail(detailBtn.getAttribute("data-note-detail")); return; }
      if (likeBtn) { handleNoteLike(likeBtn.getAttribute("data-note-like")); return; }
      if (deleteReplyBtn) {
        deleteCloudReplyFromUI(cloudNoteReplies, deleteReplyBtn.getAttribute("data-delete-note-reply-group"),
          deleteReplyBtn.getAttribute("data-delete-note-reply"), renderEncounterCommunity);
        return;
      }
      if (!toggleBtn) return;
      captureEncounterReplyDraft();
      noteId = toggleBtn.getAttribute("data-note-reply-toggle");
      if (encounterReplyUi.noteId === noteId) {
        encounterReplyUi.noteId = "";
        encounterReplyUi.text = "";
        encounterReplyUi.message = "";
      } else {
        encounterReplyUi.noteId = noteId;
        encounterReplyUi.message = "";
      }
      renderEncounterCommunity();
      if (encounterReplyUi.noteId) {
        form = communityList.querySelector(".enc-note-reply-form");
        if (form) {
          var textField = form.querySelector(".enc-note-reply-text");
          if (textField && typeof textField.focus === "function") textField.focus({ preventScroll: true });
        }
      }
    });
    communityList.addEventListener("input", function (event) {
      var form = event.target.closest ? event.target.closest(".enc-note-reply-form") : null;
      if (!form) return;
      if (event.target.classList.contains("enc-note-reply-author")) encounterReplyUi.author = event.target.value;
      if (event.target.classList.contains("enc-note-reply-text")) encounterReplyUi.text = event.target.value;
    });
    communityList.addEventListener("submit", function (event) {
      var form = event.target.closest ? event.target.closest(".enc-note-reply-form") : null;
      if (!form) return;
      event.preventDefault();
      handleNoteReplySubmit(form);
    });
  }
  Array.prototype.forEach.call(sortButtons, function (button) {
    button.addEventListener("click", function () {
      encounterSort = button.getAttribute("data-encounter-sort") === "likes" ? "likes" : "latest";
      Array.prototype.forEach.call(sortButtons, function (item) {
        var active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      renderEncounterCommunity();
    });
  });
  copyBtn.addEventListener("click", copyEncounterText);
  clearBtn.addEventListener("click", handleClear);
  if (cardBtn) cardBtn.addEventListener("click", handleGenerateCard);
  if (workPicker) {
    workPicker.addEventListener("click", function (event) {
      var button = event.target.closest ? event.target.closest("[data-encounter-work]") : null,
          previous = workInput.value;
      if (!button) return;
      workInput.value = button.getAttribute("data-encounter-work") || "";
      handleDraftEdited();
      if (previous !== workInput.value) pulsePreview();
    });
  }
  if (workDetailBtn) workDetailBtn.addEventListener("click", openSelectedWorkStory);
  if (previewDetailBtn) previewDetailBtn.addEventListener("click", openSelectedWorkStory);
  if (previewListenBtn) previewListenBtn.addEventListener("click", openSelectedWorkListen);

  Array.prototype.forEach.call(modeButtons, function (button) {
    button.addEventListener("click", function () {
      var nextMode = button.getAttribute("data-encounter-mode") === "reading" ? "reading" : "cover";
      if (button.disabled || previewMode === nextMode) return;
      previewMode = nextMode;
      savePreviewMode();
      syncPreviewMode();
      setStatus(nextMode === "reading" ? "已切换到阅读模式：局部遮罩会提升文字可读性。" : "已切换到原图模式：封面不被遮罩覆盖。", "");
    });
  });

  Array.prototype.forEach.call(moodButtons, function (button) {
    button.addEventListener("click", function () {
      var pressed = button.getAttribute("aria-pressed") === "true",
          selected = getSelectedMoods();
      if (!pressed && selected.length >= 3) {
        setStatus("心情标签最多选择 3 个。", "error");
        return;
      }
      button.setAttribute("aria-pressed", pressed ? "false" : "true");
      handleDraftEdited();
    });
  });

  storyInput.addEventListener("keydown", function (event) {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      if (form.requestSubmit) form.requestSubmit();
      else saveBtn.click();
    }
  });

  Array.prototype.forEach.call(promptButtons, function (button) {
    button.addEventListener("click", function () {
      insertPrompt(button.getAttribute("data-prompt") || "");
    });
  });

  if (downloadEncounterCard) downloadEncounterCard.addEventListener("click", downloadEncounterCardFile);
  if (closeEncounterCardDialog) closeEncounterCardDialog.addEventListener("click", function () { encounterCardDialog.close(); });
  if (encounterCardDialog) {
    encounterCardDialog.addEventListener("click", function (event) {
      if (event.target === encounterCardDialog) encounterCardDialog.close();
    });
    encounterCardDialog.addEventListener("close", resetEncounterCardDialog);
  }

  if (detailDialog) {
    if (closeDetailDialog) closeDetailDialog.addEventListener("click", function () { detailDialog.close(); });
    detailDialog.addEventListener("click", function (event) {
      if (event.target === detailDialog) detailDialog.close();
    });
    detailDialog.addEventListener("close", function () {
      activeDetailNoteId = "";
      detailReplyUi = { author: "", text: "", message: "" };
    });
  }
  Array.prototype.forEach.call(detailModeButtons, function (button) {
    button.addEventListener("click", function () {
      var nextMode = button.getAttribute("data-detail-mode") === "reading" ? "reading" : "cover";
      if (button.disabled || detailMode === nextMode) return;
      detailMode = nextMode;
      renderEncounterNoteDetail();
    });
  });
  if (detailLikeBtn) {
    detailLikeBtn.addEventListener("click", function () {
      if (activeDetailNoteId) handleNoteLike(activeDetailNoteId);
    });
  }
  if (detailReplyList) {
    detailReplyList.addEventListener("click", function (event) {
      var deleteBtn = event.target.closest ? event.target.closest("[data-delete-note-reply]") : null;
      if (!deleteBtn) return;
      captureDetailReplyDraft();
      deleteCloudReplyFromUI(cloudNoteReplies, deleteBtn.getAttribute("data-delete-note-reply-group"),
        deleteBtn.getAttribute("data-delete-note-reply"), renderEncounterCommunity);
    });
  }
  if (detailReplyForm) {
    detailReplyForm.addEventListener("input", function (event) {
      if (event.target === detailReplyAuthor) detailReplyUi.author = event.target.value;
      if (event.target === detailReplyText) detailReplyUi.text = event.target.value;
    });
    detailReplyForm.addEventListener("submit", function (event) {
      event.preventDefault();
      handleNoteReplySubmit(detailReplyForm);
    });
  }
  if (detailDetailBtn) {
    detailDetailBtn.addEventListener("click", function () {
      var note = cloudNotes[activeDetailNoteId], work = note && note.workId ? findWork(note.workId) : null;
      if (!work) return;
      if (detailDialog) detailDialog.close();
      openStory(work.id);
    });
  }
  if (detailListenBtn) {
    detailListenBtn.addEventListener("click", function () {
      var note = cloudNotes[activeDetailNoteId], work = note && note.workId ? findWork(note.workId) : null;
      if (!work) return;
      if (detailDialog) detailDialog.close();
      openListenDialog(work.id);
    });
  }

  renderWorkPicker();
  applyNote(savedNote);
  syncUI();
  syncPublishUI();
  renderEncounterCommunity();
  if (savedNote) setStatus("已载入保存在当前浏览器的手记。", "success");
  else setStatus(defaultStatus, "");
})();

/* =========================================================
   PK 荣誉榜：冠亚军次数统计 + 获奖感言（点赞、回复）
   ========================================================= */
(function initPkCommunity() {
  "use strict";
  var honorGrid = document.getElementById("pkHonorGrid"),
      communityMeta = document.getElementById("pkCommunityMeta"),
      speechForm = document.getElementById("pkSpeechForm"),
      speechAuthor = document.getElementById("pkSpeechAuthor"),
      speechWork = document.getElementById("pkSpeechWork"),
      speechText = document.getElementById("pkSpeechText"),
      speechStatus = document.getElementById("pkSpeechStatus"),
      speechCount = document.getElementById("pkSpeechCount"),
      speechList = document.getElementById("pkSpeechList");
  if (!honorGrid || !speechForm || !speechList) return;

  var speechUi = { openId: "", author: "", text: "", message: "" };
  var workSelectReady = false;
  var speechWorkTouched = false;
  var lastPkSignature = null;
  if (speechWork) speechWork.addEventListener("change", function () { speechWorkTouched = true; });

  function buildWorkSelect() {
    var html = "", i, work, current, matches, myChampion;
    if (!speechWork) return;
    if (!workSelectReady) {
      html = '<option value="">还没选过 PK · 手动选一张作品</option>';
      for (i = 0; i < works.length; i++) {
        work = works[i];
        html += '<option value="' + escapeReviewHtml(work.id) + '">《' + escapeReviewHtml(work.title) + '》</option>';
      }
      speechWork.innerHTML = html;
      workSelectReady = true;
    }
    current = speechWork.value;
    matches = buildPkMatches(pkTournament);
    myChampion = matches[4] && matches[4].winnerId;
    if (myChampion && !current && !speechWorkTouched) speechWork.value = myChampion;
  }

  function getHonorStats() {
    var champ = {}, runner = {}, clientId, entry, i, work, rows = [], total = 0;
    for (clientId in cloudPkResults) {
      if (!Object.prototype.hasOwnProperty.call(cloudPkResults, clientId)) continue;
      entry = cloudPkResults[clientId];
      if (!entry || entry.deleted) continue;
      champ[entry.champion] = (champ[entry.champion] || 0) + 1;
      runner[entry.runnerUp] = (runner[entry.runnerUp] || 0) + 1;
      total++;
    }
    for (i = 0; i < works.length; i++) {
      work = works[i];
      rows.push({
        work: work,
        champion: champ[work.id] || 0,
        runnerUp: runner[work.id] || 0,
        finals: (champ[work.id] || 0) + (runner[work.id] || 0)
      });
    }
    function rankBy(field) {
      return rows.slice().sort(function (a, b) {
        if (b[field] !== a[field]) return b[field] - a[field];
        return a.work.chapter.localeCompare(b.work.chapter);
      });
    }
    return {
      total: total,
      champions: rankBy("champion"),
      runners: rankBy("runnerUp"),
      finals: rankBy("finals")
    };
  }

  function buildHonorBoard(title, kicker, rows, field) {
    var max = Math.max.apply(null, rows.map(function (row) { return row[field]; }).concat([1]));
    var html = '<div class="pk-honor-card"><div class="pk-honor-card-head"><span>' + kicker + '</span><strong>' + title + '</strong></div><ol class="pk-honor-list">';
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i], count = row[field], percent = count ? Math.max(8, Math.round((count / max) * 100)) : 0;
      html += '<li class="pk-honor-row' + (count ? ' is-ranked' : '') + '">' +
        '<span class="pk-honor-rank">' + ("0" + (i + 1)).slice(-2) + '</span>' +
        '<img class="pk-honor-cover" src="' + row.work.cover + '" alt="" decoding="async">' +
        '<div class="pk-honor-main"><strong>《' + escapeReviewHtml(row.work.title) + '》</strong>' +
        '<div class="pk-honor-bar"><i style="width:' + percent + '%"></i></div></div>' +
        '<b>' + count + ' 次</b></li>';
    }
    return html + '</ol></div>';
  }

  function captureSpeechDraft() {
    var form = speechList.querySelector(".pk-speech-reply-form"),
        authorField, textField;
    if (!form) return;
    authorField = form.querySelector(".pk-speech-reply-author");
    textField = form.querySelector(".pk-speech-reply-text");
    if (authorField) speechUi.author = authorField.value;
    if (textField) speechUi.text = textField.value;
  }

  function getSpeechReplies(speechId) {
    var list = cloudPkSpeechReplies[speechId] || [], out = [], i;
    for (i = 0; i < list.length; i++) {
      if (!list[i].deleted && list[i].target === speechId) out.push(list[i]);
    }
    out.sort(function (a, b) { return (Number(a.createdAt) || 0) - (Number(b.createdAt) || 0); });
    return out;
  }

  function renderPkCommunity() {
    var stats = getHonorStats(), topChamp = stats.champions[0], topRunner = stats.runners[0], topFinal = stats.finals[0];
    var speeches = [], id, item, html = "", i, j, reply, replies, likeInfo, open, work, author, target;
    if (!stats.total) {
      communityMeta.textContent = "还没有人完成 PK。完成五场对决后，你的冠军与亚军会自动汇入榜单。";
    } else {
      communityMeta.textContent = "共 " + stats.total + " 人完成 PK · 冠军最多：《" + topChamp.work.title + "》" + topChamp.champion +
        " 次 · 亚军最多：《" + topRunner.work.title + "》" + topRunner.runnerUp +
        " 次 · 进入决赛最多：《" + topFinal.work.title + "》" + topFinal.finals + " 次";
    }
    honorGrid.innerHTML = buildHonorBoard("冠军次数榜", "CHAMPION", stats.champions, "champion") +
      buildHonorBoard("亚军次数榜", "RUNNER-UP", stats.runners, "runnerUp");

    buildWorkSelect();
    captureSpeechDraft();
    for (id in cloudPkSpeeches) {
      if (!Object.prototype.hasOwnProperty.call(cloudPkSpeeches, id)) continue;
      item = cloudPkSpeeches[id];
      if (item && !item.deleted && item.text) speeches.push(item);
    }
    speeches.sort(function (a, b) { return (Number(b.createdAt) || 0) - (Number(a.createdAt) || 0); });
    speechCount.textContent = speeches.length + " 条感言";
    if (!speeches.length) {
      speechList.innerHTML = '<div class="pk-speech-empty">还没有获奖感言，为你的冠军写下第一句吧。</div>';
      return;
    }
    for (i = 0; i < speeches.length; i++) {
      item = speeches[i];
      target = escapeReviewHtml(item.id);
      work = findWork(item.workId);
      author = escapeReviewHtml(item.author || "未署名");
      likeInfo = getCloudLikeInfo(cloudPkSpeechLikes[item.id], reviewClientId);
      replies = getSpeechReplies(item.id);
      open = speechUi.openId === item.id;
      html += '<article class="pk-speech-card' + (item.owner === reviewClientId ? ' is-mine' : '') + '" data-speech-id="' + target + '">';
      html += '<div class="pk-speech-card-head"><div><span class="pk-speech-work">' +
        (work ? '《' + escapeReviewHtml(work.title) + '》 · 获奖感言' : '获奖感言') +
        '</span><strong>' + author + (item.owner === reviewClientId ? "（我）" : "") + '</strong></div>' +
        '<time>' + formatReviewTime(item.createdAt) + '</time></div>';
      html += '<p class="pk-speech-text">' + escapeReviewHtml(item.text) + '</p>';
      html += '<div class="pk-speech-actions">';
      html += '<button class="pk-speech-like' + (likeInfo.liked ? ' is-liked' : '') + '" type="button" data-pk-speech-like="' + target +
        '" aria-pressed="' + likeInfo.liked + '">' + (likeInfo.liked ? "♥" : "♡") + ' 点赞 ' + likeInfo.count + '</button>';
      html += '<button class="pk-speech-reply-toggle" type="button" data-pk-speech-reply-toggle="' + target +
        '" aria-expanded="' + open + '">' + (open ? "收起" : "回复") + (replies.length ? " · " + replies.length + " 条回复" : "") + '</button>';
      html += (item.owner === reviewClientId ? '<button class="cloud-delete-btn" type="button" data-delete-speech="' + target + '">删除感言</button>' : '');
      html += '</div>';
      if (replies.length) {
        html += '<div class="pk-speech-reply-list">';
        for (j = 0; j < replies.length; j++) {
          reply = replies[j];
          html += '<p class="pk-speech-reply-item"><strong>' + escapeReviewHtml(reply.author || "未署名") + '</strong>' +
            (reply.author === item.author ? "" : ' <em>回复 ' + author + '</em>') +
            '：<span>' + escapeReviewHtml(reply.text) + '</span>' +
            (reply.owner === reviewClientId ? '<button class="cloud-delete-btn" type="button" data-delete-speech-reply="' + escapeReviewHtml(reply.id) +
              '" data-delete-speech-reply-group="' + target + '">删除</button>' : '') + '</p>';
        }
        html += '</div>';
      }
      if (open) {
        html += '<form class="pk-speech-reply-form" data-pk-speech-reply-target="' + target + '">';
        html += '<input class="pk-speech-reply-author" type="text" maxlength="20" placeholder="你的署名" value="' +
          escapeReviewHtml(speechUi.author || reviewAuthor || "") + '" autocomplete="off">';
        html += '<textarea class="pk-speech-reply-text" rows="2" maxlength="200" placeholder="回复 ' + author + '…">' +
          escapeReviewHtml(speechUi.text) + '</textarea>';
        html += '<div class="pk-speech-reply-foot"><span class="pk-speech-reply-status">' +
          escapeReviewHtml(speechUi.message || "回复会同步给所有人") + '</span>' +
          '<button class="pk-speech-reply-submit" type="submit">发送回复</button></div></form>';
      }
      html += '</article>';
    }
    speechList.innerHTML = html;
  }

  function handleSpeechSubmit(event) {
    event.preventDefault();
    var text = speechText.value.trim(), author = speechAuthor.value.trim().slice(0, 20) || reviewAuthor || "一位听歌的人", id;
    if (!text) {
      speechStatus.textContent = "先写一句获奖感言再发表。";
      return;
    }
    if (!reviewClientId) reviewClientId = loadReviewClientId();
    id = makeCloudItemId();
    cloudPkSpeeches[id] = {
      id: id,
      owner: reviewClientId,
      author: author,
      workId: speechWork && findWork(speechWork.value) ? speechWork.value : "",
      text: text.slice(0, 200),
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
    speechAuthor.value = author;
    speechText.value = "";
    speechStatus.textContent = "获奖感言已发表，正在同步给所有人";
    speechUi.message = "";
    renderPkCommunity();
    scheduleCloudSync(true);
    showToast("获奖感言已同步给所有人");
  }

  function handleSpeechLike(speechId) {
    var item = cloudPkSpeeches[speechId];
    if (!item || item.deleted) return;
    if (!reviewClientId) reviewClientId = loadReviewClientId();
    var bucket = cloudPkSpeechLikes[speechId] || (cloudPkSpeechLikes[speechId] = {});
    toggleCloudLike(bucket, reviewClientId);
    renderPkCommunity();
    scheduleCloudSync(true);
  }

  function handleSpeechReplySubmit(form) {
    var speechId = form.getAttribute("data-pk-speech-reply-target"),
        authorField = form.querySelector(".pk-speech-reply-author"),
        textField = form.querySelector(".pk-speech-reply-text"),
        author = authorField ? authorField.value.trim().slice(0, 20) : "",
        text = textField ? textField.value.trim() : "";
    var item = cloudPkSpeeches[speechId];
    if (!item || item.deleted) return;
    if (!text) {
      speechUi.author = author;
      speechUi.text = "";
      speechUi.message = "先写点内容再发送。";
      renderPkCommunity();
      return;
    }
    if (!appendCloudReply(cloudPkSpeechReplies, speechId, {
      id: makeCloudItemId(),
      target: speechId,
      owner: getCloudReplyOwner(),
      author: author || "一位听歌的人",
      text: text.slice(0, 200),
      createdAt: Date.now()
    })) {
      speechUi.message = "回复已达上限，暂未能发送。";
      renderPkCommunity();
      return;
    }
    speechUi = { openId: speechId, author: author, text: "", message: "" };
    renderPkCommunity();
    scheduleCloudSync(true);
    showToast("回复已发送，正在同步给所有人");
  }

  speechForm.addEventListener("submit", handleSpeechSubmit);
  speechList.addEventListener("click", function (event) {
    var likeBtn = event.target.closest ? event.target.closest("[data-pk-speech-like]") : null,
        toggleBtn = event.target.closest ? event.target.closest("[data-pk-speech-reply-toggle]") : null,
        deleteSpeechBtn = event.target.closest ? event.target.closest("[data-delete-speech]") : null,
        deleteReplyBtn = event.target.closest ? event.target.closest("[data-delete-speech-reply]") : null;
    if (likeBtn) { handleSpeechLike(likeBtn.getAttribute("data-pk-speech-like")); return; }
    if (deleteSpeechBtn) {
      if (deleteCloudSpeechOrShare(cloudPkSpeeches, deleteSpeechBtn.getAttribute("data-delete-speech"))) {
        renderPkCommunity();
        scheduleCloudSync(true);
        showToast("获奖感言已删除，正在同步给所有人");
      }
      return;
    }
    if (deleteReplyBtn) {
      deleteCloudReplyFromUI(cloudPkSpeechReplies, deleteReplyBtn.getAttribute("data-delete-speech-reply-group"),
        deleteReplyBtn.getAttribute("data-delete-speech-reply"), renderPkCommunity);
      return;
    }
    if (!toggleBtn) return;
    captureSpeechDraft();
    var id = toggleBtn.getAttribute("data-pk-speech-reply-toggle");
    speechUi.openId = speechUi.openId === id ? "" : id;
    speechUi.message = "";
    renderPkCommunity();
  });
  speechList.addEventListener("submit", function (event) {
    var form = event.target.closest ? event.target.closest(".pk-speech-reply-form") : null;
    if (!form) return;
    event.preventDefault();
    handleSpeechReplySubmit(form);
  });

  window.renderPkCommunity = renderPkCommunity;
  renderPkCommunity();
})();

/* =========================================================
   聆听实验室：我的听歌档案 + 专辑人格测试
   ========================================================= */
(function initListeningLab() {
  "use strict";

  var section = document.getElementById("listeningLab");
  if (!section) return;

  var QUIZ_STORAGE_KEY = "six-signals-persona-quiz-v1";
  var ENCOUNTER_STORAGE_KEY = "six-signals-encounter-note";
  function getQuizStorageKey() {
    return QUIZ_STORAGE_KEY + "::" + loadReviewClientId();
  }
  function clearOtherQuizStorage() {
    var current = getQuizStorageKey(), i, key;
    try {
      localStorage.removeItem(QUIZ_STORAGE_KEY);
      for (i = localStorage.length - 1; i >= 0; i--) {
        key = localStorage.key(i);
        if (key && key !== current && key.indexOf(QUIZ_STORAGE_KEY + "::") === 0) {
          localStorage.removeItem(key);
        }
      }
    } catch (error) {}
  }
  var PERSONA_ORDER = ["future", "experimental", "melodic", "intimate"];
  var AXIS_LABELS = { future: "未来坐标", experimental: "实验坐标", melodic: "旋律坐标", intimate: "叙事坐标" };
  var PERSONAS = {
    future: {
      key: "future", glyph: "F", name: "未来感探索者", en: "FUTURE SEEKER", color: "#ff9276",
      desc: "你对声音里的未来指向很敏感：锋利的电子质感、自信的表达与带一点赛博气息的世界观，最容易让你按下收藏。你享受听见“明天会是什么样”的瞬间。",
      dnaLine: "你的真实记录更偏向锋利、明亮、带未来指向的作品。你容易被大胆的表达和新鲜的声场吸引，也愿意为一次漂亮的突破停留。",
      shortLine: "未来坐标正在升高：你更靠近明亮、锋利的电子表达。",
      works: ["上线了", "2029"], workReason: "合成器、流行感与大胆突破，最贴近你的直觉。",
      altText: "你也很可能会被《2029》里青涩而锐利的未来想象吸引。"
    },
    experimental: {
      key: "experimental", glyph: "E", name: "实验声音漫游者", en: "SONIC EXPERIMENTER", color: "#9cafff",
      desc: "你很难被单一标签说服。相比安全、顺耳的答案，你更在意制作里的巧思、结构的意外和风格的混搭。越是“这也能成立？”的声音，越能让你停下来研究。",
      dnaLine: "你的真实记录更偏向制作巧妙、风格混合、结构不按常理出牌的作品。你听的不只是歌，也在听一个声音世界怎样被搭建出来。",
      shortLine: "实验坐标正在升高：你在寻找更不按常理出牌的声音。",
      works: ["无限意识", "2030"], workReason: "电子、R&B 与说唱的交汇，最能回应你的探索欲。",
      altText: "《2030》里横冲直撞的电子说唱，也可能正对你的胃口。"
    },
    melodic: {
      key: "melodic", glyph: "M", name: "旋律收藏家", en: "MELODY COLLECTOR", color: "#ead0a0",
      desc: "你相信一段好旋律不需要解释。明亮的 hook、舒服的律动和恰到好处的氛围，会让你愿意把一首歌反复循环；即使主题再先锋，打动你的仍是那一耳的心动。",
      dnaLine: "你的真实记录更偏向旋律鲜明、氛围明亮、能够反复循环的作品。好听的 hook 与舒服的律动，是你建立偏好的重要线索。",
      shortLine: "旋律坐标正在升高：你在寻找一耳就会记住的 hook。",
      works: ["幸福星", "上线了"], workReason: "明亮旋律、流行感与完整氛围，最容易让你单曲循环。",
      altText: "《上线了》里跳跃的流行色彩与合成器旋律，也会让你愿意循环。"
    },
    intimate: {
      key: "intimate", glyph: "I", name: "青春叙事聆听者", en: "MEMORY LISTENER", color: "#e1a58e",
      desc: "你把歌当作一段可以反复打开的记忆。真诚的歌词、成长里的细碎情绪，以及“这说的不就是我吗”的瞬间，比任何技巧都更重要。你收藏的往往不是歌，而是某个时期的自己。",
      dnaLine: "你的真实记录更偏向真诚、私人、关于成长与自我确认的作品。你会在歌声里寻找共鸣，也愿意把一段相遇认真写下来。",
      shortLine: "叙事坐标正在升高：你更在意歌词里真实而细碎的心事。",
      works: ["Teenage Ramble", "幸福星"], workReason: "青春、成长与真诚表达，最接近你的聆听方式。",
      altText: "《幸福星》里关于自我确认的追问，同样会与你产生共鸣。"
    }
  };
  var QUIZ_OUTCOME_ORDER = PERSONA_RESULT_KEYS;
  var QUIZ_OUTCOMES = {
    "2029": {
      key: "2029", glyph: "29", name: "未来宣言者", en: "FUTURE MANIFESTO", color: "#ff7a59",
      desc: "你被锋利、直接、带一点野心的表达吸引。未来对你不是遥远概念，而是此刻就要宣告的态度；你愿意为鲜明立场和大胆想象按下播放。",
      shortLine: "锋芒坐标正在升高：你正在靠近最初那份锐利的未来宣言。",
      workId: "2029", altWorkId: "2030", workReason: "未来想象、说唱锋芒与青春野心，都在这里第一次成形。",
      altText: "《2030》延续了这份未来感，并把电子说唱推向更沉着、更锋利的方向。"
    },
    "2030": {
      key: "2030", glyph: "30", name: "电子跃迁者", en: "ELECTRONIC LEAP", color: "#8fa7ff",
      desc: "你偏爱速度感、冷色电子质感和不断向前的能量。你不满足于停在原地，更享受作品在说唱、电子与未来叙事之间快速切换时带来的推进力。",
      shortLine: "跃迁坐标正在升高：你在寻找速度、冷色电子与横冲直撞的能量。",
      workId: "2030", altWorkId: "2029", workReason: "电子说唱的速度感与沉着蜕变，最接近你的跃迁频率。",
      altText: "《2029》里更原始、更锋芒毕露的未来想象，也会与你产生呼应。"
    },
    "无限意识": {
      key: "无限意识", glyph: "∞", name: "意识漫游者", en: "CONSCIOUSNESS DRIFTER", color: "#d6d9dc",
      desc: "你会被流动的 R&B、电子氛围和意识流般的结构吸引。比起一句直给的口号，你更享受声音在空间里游走、层层展开，让你暂时离开现实。",
      shortLine: "意识坐标正在升高：你在靠近流动、漂浮而多层次的声音空间。",
      workId: "无限意识", altWorkId: "2030", workReason: "R&B、电子与说唱的交汇，像一场向内展开的意识漫游。",
      altText: "《2030》里更锐利的电子推进力，也会成为你的另一条入口。"
    },
    "上线了": {
      key: "上线了", glyph: "ON", name: "先锋流行玩家", en: "AVANT-POP PLAYER", color: "#d0aa72",
      desc: "你喜欢聪明、跳跃、带游戏感的流行表达。你不怕风格突然转弯，也愿意拥抱合成器、拼贴感与“下一秒会怎样”的惊喜——好听和好玩同样重要。",
      shortLine: "玩家坐标正在升高：你在寻找好听、好玩又敢于突然转弯的流行。",
      workId: "上线了", altWorkId: "幸福星", workReason: "合成器、流行感与大胆突破，像一座随时准备开机的未来游乐场。",
      altText: "《幸福星》里更完整、更明亮的流行旋律，也可能让你继续停留。"
    },
    "幸福星": {
      key: "幸福星", glyph: "★", name: "幸福旋律收藏家", en: "MELODY COLLECTOR", color: "#ead0a0",
      desc: "你相信一段好旋律不需要解释。明亮的 hook、舒展的氛围和能跟着哼唱的副歌，会让你愿意把一首歌反复循环；打动你的往往就是那一耳的心动。",
      shortLine: "旋律坐标正在升高：你在寻找明亮、舒展、会让人反复循环的 hook。",
      workId: "幸福星", altWorkId: "上线了", workReason: "明亮旋律、完整氛围与关于幸福的追问，最容易让你单曲循环。",
      altText: "《上线了》里跳跃的流行色彩与合成器旋律，也会让你愿意循环。"
    },
    "Teenage Ramble": {
      key: "Teenage Ramble", glyph: "TR", name: "青春叙事聆听者", en: "MEMORY LISTENER", color: "#e1a58e",
      desc: "你把歌当作一段可以反复打开的记忆。真诚的歌词、成长里的细碎情绪，以及“这说的不就是我吗”的瞬间，比任何技巧都更重要。你收藏的往往不是歌，而是某个时期的自己。",
      shortLine: "叙事坐标正在升高：你更在意歌词里真实而细碎的心事。",
      workId: "Teenage Ramble", altWorkId: "幸福星", workReason: "青春、成长与真诚表达，最接近你的聆听方式。",
      altText: "《幸福星》里关于自我确认的追问，同样会与你产生共鸣。"
    }
  };
  var WORK_TRAITS = {
    "2029": { future: 0.65, experimental: 0.25, melodic: 0.10, intimate: 0 },
    "2030": { future: 0.40, experimental: 0.45, melodic: 0.15, intimate: 0 },
    "无限意识": { future: 0.30, experimental: 0.45, melodic: 0.15, intimate: 0.10 },
    "上线了": { future: 0.55, experimental: 0.30, melodic: 0.15, intimate: 0 },
    "幸福星": { future: 0.15, experimental: 0.15, melodic: 0.55, intimate: 0.15 },
    "Teenage Ramble": { future: 0.05, experimental: 0.10, melodic: 0.35, intimate: 0.50 }
  };
  var MOOD_TRAITS = {
    "治愈": { melodic: 0.60, intimate: 0.40 },
    "共鸣": { intimate: 0.60, melodic: 0.40 },
    "自由": { future: 0.60, experimental: 0.40 },
    "勇敢": { future: 0.50, experimental: 0.30, melodic: 0.20 },
    "梦幻": { experimental: 0.60, future: 0.20, melodic: 0.20 },
    "期待": { melodic: 0.50, future: 0.30, intimate: 0.20 }
  };
  var QUESTIONS = [
    {
      hint: "Q1 · 场景直觉",
      text: "周五晚上，你终于有一段完全属于自己的时间。此刻最想打开哪一种声音？",
      options: [
        { text: "戴上耳机，在低频与电子噪点里冲进未来。", weights: { future: 2, experimental: 1 }, outcomes: { "2029": 4, "2030": 2 } },
        { text: "找一张概念完整、结构出人意料的实验作品。", weights: { experimental: 2, future: 1 }, outcomes: { "2030": 4, "无限意识": 2 } },
        { text: "想要明亮旋律和能跟着哼唱的副歌。", weights: { melodic: 2, intimate: 1 }, outcomes: { "幸福星": 4, "上线了": 2 } },
        { text: "想听诚实、细碎、关于成长与心事的歌。", weights: { intimate: 2, melodic: 1 }, outcomes: { "Teenage Ramble": 4, "无限意识": 1 } }
      ]
    },
    {
      hint: "Q2 · 第一耳线索",
      text: "看到一张新专辑，你最先被什么吸引？",
      options: [
        { text: "它描绘了一个怎样的未来世界。", weights: { future: 2, experimental: 1 }, outcomes: { "2029": 4, "上线了": 2 } },
        { text: "它用了哪些不按常理出牌的声音。", weights: { experimental: 2, future: 1 }, outcomes: { "2030": 4, "无限意识": 3 } },
        { text: "旋律、hook 和第一耳的舒服程度。", weights: { melodic: 2, intimate: 1 }, outcomes: { "幸福星": 4, "上线了": 2 } },
        { text: "歌词是否说出了我正在经历的事。", weights: { intimate: 2, melodic: 1 }, outcomes: { "Teenage Ramble": 4, "幸福星": 1 } }
      ]
    },
    {
      hint: "Q3 · 旅途画面",
      text: "旅行途中只能循环一张作品，你希望它像什么？",
      options: [
        { text: "夜间霓虹城市，速度感不断升高。", weights: { future: 2, experimental: 1 }, outcomes: { "2029": 3, "2030": 3, "上线了": 2 } },
        { text: "未知星系里传来的奇异信号。", weights: { experimental: 2, future: 1 }, outcomes: { "无限意识": 4, "2030": 2 } },
        { text: "未来感数字游乐场，下一秒就切换场景。", weights: { future: 2, experimental: 1, melodic: 1 }, outcomes: { "上线了": 5, "2029": 1, "幸福星": 1 } },
        { text: "一本写满心事的随身日记。", weights: { intimate: 2, melodic: 1 }, outcomes: { "Teenage Ramble": 4, "幸福星": 2 } }
      ]
    },
    {
      hint: "Q4 · 口味自白",
      text: "哪一句描述最像你的音乐口味？",
      options: [
        { text: "我喜欢自信、锋利、带一点攻击性的表达。", weights: { future: 2, experimental: 1 }, outcomes: { "2029": 4, "上线了": 2 } },
        { text: "我喜欢“这也能做成一作品？”的惊喜。", weights: { experimental: 2, future: 1 }, outcomes: { "2030": 4, "无限意识": 2 } },
        { text: "我会为一段旋律或音色反复循环。", weights: { melodic: 2, intimate: 1 }, outcomes: { "幸福星": 4, "上线了": 3 } },
        { text: "我会因为一句真诚的歌词记住整张作品。", weights: { intimate: 2, melodic: 1 }, outcomes: { "Teenage Ramble": 4, "无限意识": 1 } }
      ]
    },
    {
      hint: "Q5 · 给直觉命名",
      text: "如果给你的聆听方式起个名字，你更愿意是？",
      options: [
        { text: "未来雷达", weights: { future: 2, experimental: 1 }, outcomes: { "2029": 4, "2030": 1 } },
        { text: "声音实验室", weights: { experimental: 2, future: 1 }, outcomes: { "2030": 4, "无限意识": 2, "上线了": 1 } },
        { text: "意识星云", weights: { experimental: 2, future: 1, intimate: 1 }, outcomes: { "无限意识": 4, "上线了": 2 } },
        { text: "情绪留声机", weights: { melodic: 2, intimate: 2 }, outcomes: { "幸福星": 3, "Teenage Ramble": 3, "上线了": 3 } }
      ]
    }
  ];

  var labTabs = section.querySelectorAll("[data-lab-tab]");
  var dnaPanel = document.getElementById("dnaPanel");
  var personaPanel = document.getElementById("personaPanel");
  var checkinPanel = document.getElementById("checkinPanel");
  var heartPanel = document.getElementById("heartPanel");
  var dnaIdentity = document.getElementById("dnaIdentity");
  var dnaGlyph = document.getElementById("dnaGlyph");
  var dnaKicker = document.getElementById("dnaKicker");
  var dnaPersona = document.getElementById("dnaPersona");
  var dnaPersonaEn = document.getElementById("dnaPersonaEn");
  var dnaDescription = document.getElementById("dnaDescription");
  var dnaPosterBtn = document.getElementById("dnaPosterBtn");
  var dnaExploreBtn = document.getElementById("dnaExploreBtn");
  var dnaPosterHint = document.getElementById("dnaPosterHint");
  var dnaFavoriteStat = document.getElementById("dnaFavoriteStat");
  var dnaRatedStat = document.getElementById("dnaRatedStat");
  var dnaAverageStat = document.getElementById("dnaAverageStat");
  var dnaChampionStat = document.getElementById("dnaChampionStat");
  var dnaSpectrum = document.getElementById("dnaSpectrum");
  var dnaHighlights = document.getElementById("dnaHighlights");
  var dnaSteps = document.getElementById("dnaSteps");
  var dnaCompletionCopy = document.getElementById("dnaCompletionCopy");
  var personaIntro = document.getElementById("personaIntro");
  var personaMyStatus = document.getElementById("personaMyStatus");
  var personaQuiz = document.getElementById("personaQuiz");
  var personaResult = document.getElementById("personaResult");
  var personaStartBtn = document.getElementById("personaStartBtn");
  var personaQuestionCount = document.getElementById("personaQuestionCount");
  var personaQuestionPercent = document.getElementById("personaQuestionPercent");
  var personaProgressBar = document.getElementById("personaProgressBar");
  var personaQuestionHint = document.getElementById("personaQuestionHint");
  var personaQuestionText = document.getElementById("personaQuestionText");
  var personaOptions = document.getElementById("personaOptions");
  var personaPrevBtn = document.getElementById("personaPrevBtn");
  var personaNextBtn = document.getElementById("personaNextBtn");
  var personaSelectionNote = document.getElementById("personaSelectionNote");
  var personaResultGlyph = document.getElementById("personaResultGlyph");
  var personaResultEn = document.getElementById("personaResultEn");
  var personaResultName = document.getElementById("personaResultName");
  var personaResultDesc = document.getElementById("personaResultDesc");
  var personaAxisList = document.getElementById("personaAxisList");
  var personaMainWork = document.getElementById("personaMainWork");
  var personaMainWorkMeta = document.getElementById("personaMainWorkMeta");
  var personaOpenWork = document.getElementById("personaOpenWork");
  var personaAltWork = document.getElementById("personaAltWork");
  var personaDnaBtn = document.getElementById("personaDnaBtn");
  var personaCopyBtn = document.getElementById("personaCopyBtn");
  var personaRetakeBtn = document.getElementById("personaRetakeBtn");
  var personaVisual = document.getElementById("personaVisual");
  var personaCoverCloud = document.getElementById("personaCoverCloud");
  var personaVisualKicker = document.getElementById("personaVisualKicker");
  var personaVisualTitle = document.getElementById("personaVisualTitle");
  var personaVisualText = document.getElementById("personaVisualText");
  var personaShareBtn = document.getElementById("personaShareBtn");
  var personaCommunity = document.getElementById("personaCommunity");
  var personaCommunityMeta = document.getElementById("personaCommunityMeta");
  var personaStats = document.getElementById("personaStats");
  var personaShareBox = document.getElementById("personaShareBox");
  var personaSharePrompt = document.getElementById("personaSharePrompt");
  var personaShareForm = document.getElementById("personaShareForm");
  var personaShareAuthor = document.getElementById("personaShareAuthor");
  var personaShareQuote = document.getElementById("personaShareQuote");
  var personaShareStatus = document.getElementById("personaShareStatus");
  var personaShareSubmit = document.getElementById("personaShareSubmit");
  var personaShareUnshareBtn = document.getElementById("personaShareUnshareBtn");
  var personaShareList = document.getElementById("personaShareList");
  var personaShareUi = { openId: "", author: "", text: "", message: "" };

  if (!dnaPanel || !personaPanel || !dnaSpectrum || !personaOptions || !personaVisual || !personaCommunity) return;

  var currentTab = "dna";
  var dnaDirty = true;
  var dnaReady = false;
  var dnaRenderTimer = null;
  var savedQuiz = loadQuizState();
  var quiz = {
    screen: savedQuiz ? "result" : "intro",
    current: 0,
    answers: savedQuiz ? savedQuiz.answers.slice() : [-1, -1, -1, -1, -1]
  };
  var personaMainId = "";

  function loadQuizState() {
    var clientId = loadReviewClientId(), saved, i;
    clearOtherQuizStorage();
    try {
      saved = JSON.parse(localStorage.getItem(getQuizStorageKey()) || "null");
    } catch (error) {
      return null;
    }
    if (!saved || typeof saved !== "object" || saved.owner !== clientId ||
        !Array.isArray(saved.answers) || saved.answers.length !== QUESTIONS.length) return null;
    for (i = 0; i < saved.answers.length; i++) {
      if (typeof saved.answers[i] !== "number" || saved.answers[i] < 0 || saved.answers[i] >= QUESTIONS[i].options.length || Math.floor(saved.answers[i]) !== saved.answers[i]) return null;
    }
    return { answers: saved.answers.slice(), completedAt: Number(saved.completedAt) || Date.now() };
  }

  function saveQuizState() {
    try {
      clearOtherQuizStorage();
      localStorage.setItem(getQuizStorageKey(), JSON.stringify({
        owner: loadReviewClientId(),
        answers: quiz.answers.slice(),
        completedAt: Date.now()
      }));
    } catch (error) {
      console.warn("人格测试结果保存失败", error);
    }
  }

  function loadEncounterNote() {
    var note, moods = [], i, mood;
    try {
      note = JSON.parse(localStorage.getItem(ENCOUNTER_STORAGE_KEY) || "null");
    } catch (error) {
      return null;
    }
    if (!note || typeof note !== "object" || typeof note.story !== "string" || !note.story.trim()) return null;
    if (Array.isArray(note.moods)) {
      for (i = 0; i < note.moods.length && moods.length < 3; i++) {
        mood = String(note.moods[i] || "");
        if (MOOD_TRAITS[mood] && moods.indexOf(mood) === -1) moods.push(mood);
      }
    }
    return { workId: typeof note.workId === "string" ? note.workId : "", moods: moods };
  }

  function createEmptyTraitScores() {
    return { future: 0, experimental: 0, melodic: 0, intimate: 0 };
  }

  function addTraitWeights(target, source, multiplier) {
    var i, key, value;
    if (!source) return;
    for (i = 0; i < PERSONA_ORDER.length; i++) {
      key = PERSONA_ORDER[i];
      value = Number(source[key]) || 0;
      if (value) target[key] += value * multiplier;
    }
  }

  function getLeadingPersona(scores) {
    var key = PERSONA_ORDER[0], max = -1, i;
    for (i = 0; i < PERSONA_ORDER.length; i++) {
      if ((scores[PERSONA_ORDER[i]] || 0) > max) {
        max = scores[PERSONA_ORDER[i]] || 0;
        key = PERSONA_ORDER[i];
      }
    }
    return { key: key, max: Math.max(0, max) };
  }

  function createEmptyOutcomeScores() {
    var scores = {}, i;
    for (i = 0; i < QUIZ_OUTCOME_ORDER.length; i++) scores[QUIZ_OUTCOME_ORDER[i]] = 0;
    return scores;
  }

  function addOutcomeWeights(target, source, multiplier) {
    var i, key, value;
    if (!source) return;
    for (i = 0; i < QUIZ_OUTCOME_ORDER.length; i++) {
      key = QUIZ_OUTCOME_ORDER[i];
      value = Number(source[key]) || 0;
      if (value) target[key] += value * multiplier;
    }
  }

  function getLeadingQuizOutcome(scores) {
    var key = QUIZ_OUTCOME_ORDER[0], max = -1, i;
    for (i = 0; i < QUIZ_OUTCOME_ORDER.length; i++) {
      if ((scores[QUIZ_OUTCOME_ORDER[i]] || 0) > max) {
        max = scores[QUIZ_OUTCOME_ORDER[i]] || 0;
        key = QUIZ_OUTCOME_ORDER[i];
      }
    }
    return { key: key, max: Math.max(0, max) };
  }

  function scoreQuizAnswers(answers) {
    var axisScores = createEmptyTraitScores(), outcomeScores = createEmptyOutcomeScores(), i, option, leading, axisLeading;
    for (i = 0; i < QUESTIONS.length; i++) {
      option = answers[i] >= 0 && answers[i] < QUESTIONS[i].options.length ? QUESTIONS[i].options[answers[i]] : null;
      if (option) {
        addTraitWeights(axisScores, option.weights, 1);
        addOutcomeWeights(outcomeScores, option.outcomes, 1);
      }
    }
    leading = getLeadingQuizOutcome(outcomeScores);
    axisLeading = getLeadingPersona(axisScores);
    return { key: leading.key, scores: outcomeScores, max: leading.max, axisScores: axisScores, axisMax: axisLeading.max };
  }

  function buildDnaSnapshot() {
    var favoriteIds = [], favoriteWorks = [], scoreByWork = {}, pkWinsByWork = {}, affinity = {};
    var ratedAlbums = 0, ratedTracks = 0, scoreSum = 0, bestNewCount = 0;
    var topWork = null, topScore = null, topTrack = null, topTrackScore = 0;
    var matches, pkRecords = [], champion = null, pkCompleted = false;
    var note = loadEncounterNote(), noteWork = null, traitScores = createEmptyTraitScores();
    var i, j, work, review, score, trackList, trackName, value, weight, distribution, record, leading, personaKey = null;
    var steps, completedSteps = 0, totalActions = 0;

    for (i = 0; i < favorites.length; i++) {
      if (findWork(favorites[i]) && favoriteIds.indexOf(favorites[i]) === -1) favoriteIds.push(favorites[i]);
    }
    favoriteWorks = favoriteIds.map(function (id) { return findWork(id); }).filter(Boolean);

    for (i = 0; i < works.length; i++) {
      work = works[i];
      review = peekWorkReview(work);
      score = getReviewScore(review);
      scoreByWork[work.id] = score;
      if (score !== null) {
        ratedAlbums++;
        scoreSum += score;
        if (topScore === null || score > topScore) { topScore = score; topWork = work; }
        if (review.bestNew) bestNewCount++;
        trackList = getTrackList(work);
        for (j = 0; j < review.tracks.length; j++) {
          value = Number(review.tracks[j]) || 0;
          if (value > 0) {
            ratedTracks++;
            if (value > topTrackScore) {
              topTrackScore = value;
              trackName = trackList[j] || ("Track " + (j + 1));
              topTrack = { work: work, name: String(trackName).trim(), score: value };
            }
          }
        }
      }
    }

    matches = typeof buildPkMatches === "function" ? buildPkMatches(pkTournament) : [];
    pkRecords = typeof getPkWinnerRecords === "function" ? getPkWinnerRecords(matches) : [];
    for (i = 0; i < pkRecords.length; i++) {
      record = pkRecords[i];
      pkWinsByWork[record.winner.id] = (pkWinsByWork[record.winner.id] || 0) + 1;
    }
    pkCompleted = Boolean(pkTournament && pkTournament.winners && pkTournament.winners.length >= PK_MATCH_DEFS.length && matches[4] && matches[4].winnerId);
    champion = pkCompleted ? findWork(matches[4].winnerId) : null;
    noteWork = note && note.workId ? findWork(note.workId) : null;

    for (i = 0; i < works.length; i++) {
      work = works[i];
      weight = 0;
      value = 0;
      if (favoriteIds.indexOf(work.id) !== -1) { weight += 2.2; value += 0.38; }
      score = scoreByWork[work.id];
      if (score !== null) { weight += (score / 10) * 2.4; value += (score / 10) * 0.42; }
      if (pkWinsByWork[work.id]) { weight += Math.min(3, pkWinsByWork[work.id]) * 0.5; value += Math.min(3, pkWinsByWork[work.id]) * 0.09; }
      if (champion && champion.id === work.id) { weight += 1.8; value += 0.25; }
      if (noteWork && noteWork.id === work.id) { weight += 1.6; value += 0.25; }
      affinity[work.id] = Math.max(0, Math.min(1, value));
      distribution = WORK_TRAITS[work.id];
      if (weight > 0 && distribution) addTraitWeights(traitScores, distribution, weight);
    }

    if (note) {
      traitScores.intimate += 0.8;
      for (i = 0; i < note.moods.length; i++) addTraitWeights(traitScores, MOOD_TRAITS[note.moods[i]], 0.85);
    }

    totalActions = favoriteIds.length + ratedAlbums + pkRecords.length + (note ? 1 : 0);
    if (totalActions > 0) {
      leading = getLeadingPersona(traitScores);
      if (leading.max > 0) personaKey = leading.key;
    }

    steps = [
      { action: "favorite", title: "收藏一张作品", meta: favoriteIds.length ? "已收藏 " + favoriteIds.length + " 张" : "建立你的收藏夹", done: favoriteIds.length > 0 },
      { action: "rating", title: "为一张作品打分", meta: ratedAlbums ? "已完成 " + ratedAlbums + " 张评分" : "写下你的第一份评分", done: ratedAlbums > 0 },
      { action: "pk", title: "完成一轮专辑 PK", meta: pkCompleted ? "冠军已决出" : (pkRecords.length ? "已进行 " + pkRecords.length + " / 5 场" : "五场取舍选出冠军"), done: pkCompleted },
      { action: "note", title: "写下相遇手记", meta: note ? "手记已保存" : "记录一个记得的瞬间", done: Boolean(note) }
    ];
    for (i = 0; i < steps.length; i++) if (steps[i].done) completedSteps++;

    return {
      personaKey: personaKey, persona: personaKey ? PERSONAS[personaKey] : null, traitScores: traitScores,
      favoriteIds: favoriteIds, favoriteWorks: favoriteWorks, favoriteCount: favoriteIds.length,
      ratedAlbums: ratedAlbums, ratedTracks: ratedTracks, average: ratedAlbums ? scoreSum / ratedAlbums : null,
      bestNewCount: bestNewCount, topWork: topWork, topScore: topScore, topTrack: topTrack,
      pkRecords: pkRecords, pkCompleted: pkCompleted, champion: champion, note: note, noteWork: noteWork,
      affinity: affinity, steps: steps, completedSteps: completedSteps, totalActions: totalActions
    };
  }

  function buildHighlight(label, value, detail, actionLabel, actionAttribute) {
    return '<div class="dna-highlight"><div class="dna-highlight-copy"><span>' + label + '</span><strong>' + value + '</strong>' +
      (detail ? '<small>' + detail + '</small>' : '') + '</div>' +
      (actionLabel ? '<button class="dna-highlight-action" type="button" ' + actionAttribute + '>' + actionLabel + '</button>' : '') +
      '</div>';
  }

  function renderDna() {
    var snapshot = buildDnaSnapshot(), persona = snapshot.persona, spectrumHtml = "", highlightsHtml = "", stepsHtml = "", i, work, percent, moodHtml;

    dnaDirty = false;
    dnaReady = true;
    if (persona) {
      dnaIdentity.style.setProperty("--dna-accent", persona.color);
      dnaGlyph.textContent = persona.glyph;
      dnaKicker.textContent = "基于 " + snapshot.totalActions + " 项真实互动生成 · 当前最接近";
      dnaPersona.textContent = persona.name;
      dnaPersonaEn.textContent = persona.en;
      dnaDescription.textContent = persona.dnaLine;
      dnaPosterBtn.disabled = false;
      dnaPosterHint.textContent = snapshot.completedSteps === 4 ? "四项记录已集齐，你的听歌档案已经完整。" : "海报会根据当前浏览器里的记录实时生成。";
      dnaExploreBtn.textContent = snapshot.completedSteps === 4 ? "回到作品区继续探索" : "继续完善档案";
    } else {
      dnaIdentity.style.setProperty("--dna-accent", "#d9b18a");
      dnaGlyph.textContent = "?";
      dnaKicker.textContent = "等待你的第一条聆听线索";
      dnaPersona.textContent = "尚未解锁";
      dnaPersonaEn.textContent = "YOUR LISTENING PROFILE";
      dnaDescription.textContent = "收藏一张作品、为它打分，或者完成一轮专辑 PK，这里就会根据你的真实选择生成专属听歌档案。";
      dnaPosterBtn.disabled = true;
      dnaPosterHint.textContent = "至少完成一项互动后即可生成海报。";
      dnaExploreBtn.textContent = "去留下第一条记录";
    }

    dnaFavoriteStat.textContent = snapshot.favoriteCount + " / " + works.length;
    dnaRatedStat.textContent = snapshot.ratedAlbums + " / " + works.length;
    dnaAverageStat.textContent = snapshot.average === null ? "—" : snapshot.average.toFixed(2);
    dnaChampionStat.textContent = snapshot.champion ? "《" + snapshot.champion.title + "》" : (snapshot.pkRecords.length ? "进行中" : "未决出");
    dnaChampionStat.title = snapshot.champion ? "本届 PK 冠军：《" + snapshot.champion.title + "》" : "";

    for (i = 0; i < works.length; i++) {
      work = works[i];
      percent = Math.round((snapshot.affinity[work.id] || 0) * 100);
      spectrumHtml += '<div class="dna-spectrum-row" style="--work-color:' + (work.color || "#d9b18a") + '; --work-position:' + (work.coverPosition || "50% 50%") + ';" aria-label="《' + escapeReviewHtml(work.title) + '》互动热度 ' + percent + '%">' +
        '<img src="' + work.cover + '" alt="" decoding="async">' +
        '<div class="dna-spectrum-main"><div class="dna-spectrum-meta"><strong>' + escapeReviewHtml(work.title) + '</strong><span>' + work.typeText + ' · ' + work.date + '</span></div>' +
        '<div class="dna-bar"><i style="width:' + percent + '%"></i></div></div><b>' + percent + '%</b></div>';
    }
    dnaSpectrum.innerHTML = spectrumHtml;

    if (snapshot.topWork) {
      highlightsHtml += buildHighlight("最高分作品", "《" + escapeReviewHtml(snapshot.topWork.title) + "》", formatScoreValue(snapshot.topScore) + " / 10 · 已评 " + snapshot.ratedTracks + " 首", "查看评分", 'data-dna-open-rating="' + escapeReviewHtml(snapshot.topWork.id) + '"');
    } else {
      highlightsHtml += buildHighlight("最高分作品", "尚未评分", "进入 Lexie’s Pitchfork 写下第一份评分。", "去评分", 'data-dna-step="rating"');
    }
    if (snapshot.topTrack) {
      highlightsHtml += buildHighlight("单曲最高", "《" + escapeReviewHtml(snapshot.topTrack.name) + "》", "《" + escapeReviewHtml(snapshot.topTrack.work.title) + "》 · " + formatScoreValue(snapshot.topTrack.score) + " / 10", "", "");
    } else {
      highlightsHtml += buildHighlight("单曲最高", "尚未产生", "给任意一首曲目打分后会自动出现。", "", "");
    }
    if (snapshot.note && snapshot.note.moods.length) {
      moodHtml = snapshot.note.moods.map(function (mood) { return '<span>#' + escapeReviewHtml(mood) + '</span>'; }).join("");
      highlightsHtml += '<div class="dna-highlight"><div class="dna-highlight-copy"><span>手记关键词</span><strong>来自你的相遇手记</strong>' +
        (snapshot.noteWork ? '<small>手记主角：《' + escapeReviewHtml(snapshot.noteWork.title) + '》</small>' : '<small>还没有指定相遇作品</small>') +
        '</div><div class="dna-mood-tags">' + moodHtml + '</div></div>';
    } else {
      highlightsHtml += buildHighlight("手记关键词", "尚未填写", "写下手记并选择心情后会显示在这里。", "去写手记", 'data-dna-step="note"');
    }
    dnaHighlights.innerHTML = highlightsHtml;

    for (i = 0; i < snapshot.steps.length; i++) {
      stepsHtml += '<button class="dna-step' + (snapshot.steps[i].done ? " is-done" : "") + '" type="button" data-dna-step="' + snapshot.steps[i].action + '" aria-label="' + snapshot.steps[i].title + '，' + snapshot.steps[i].meta + '">' +
        '<span class="dna-step-icon" aria-hidden="true">✓</span><span><strong>' + snapshot.steps[i].title + '</strong><small>' + snapshot.steps[i].meta + '</small></span></button>';
    }
    dnaSteps.innerHTML = stepsHtml;
    dnaCompletionCopy.textContent = "已完成 " + snapshot.completedSteps + " / 4 项" + (snapshot.completedSteps === 4 ? " · 档案已完整" : " · 每一项都会让画像更准确");
  }

  function scheduleDnaRender() {
    window.clearTimeout(dnaRenderTimer);
    dnaRenderTimer = window.setTimeout(function () {
      if (currentTab === "dna") renderDna();
    }, 80);
  }

  function handleDnaAction(action) {
    var snapshot, i, nextAction, sectionToScroll = null;
    if (action === "next") {
      snapshot = buildDnaSnapshot();
      nextAction = "";
      for (i = 0; i < snapshot.steps.length; i++) {
        if (!snapshot.steps[i].done) { nextAction = snapshot.steps[i].action; break; }
      }
      action = nextAction || "favorite";
    }
    if (action === "favorite") {
      searchInput.value = "";
      setView("grid");
      setFilter("all");
      sectionToScroll = document.getElementById("works");
    } else if (action === "rating") {
      searchInput.value = "";
      setFilter("all");
      setView("ratings");
      sectionToScroll = document.getElementById("works");
    } else if (action === "pk") {
      searchInput.value = "";
      setFilter("all");
      setView("compare");
      sectionToScroll = document.getElementById("works");
    } else if (action === "note") {
      sectionToScroll = document.getElementById("encounter");
    }
    if (sectionToScroll) sectionToScroll.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function buildPersonaCoverCloud() {
    if (!personaCoverCloud) return;
    personaCoverCloud.innerHTML = works.map(function (work) {
      return '<img src="' + work.cover + '" alt="" decoding="async">';
    }).join("");
  }

  function resetPersonaVisual() {
    personaVisual.classList.remove("has-lead");
    personaVisual.style.setProperty("--persona-accent", "#d9b18a");
    personaVisual.style.removeProperty("--persona-cover");
    personaVisual.style.removeProperty("--persona-cover-position");
    personaVisualKicker.textContent = "FIVE INTUITIONS";
    personaVisualTitle.textContent = "六张作品，一次直觉";
    personaVisualText.textContent = "每选一个答案，你的坐标就会靠近其中一张作品。";
  }

  function renderPersonaVisual(result, isResult) {
    var outcome, work;
    if (!result || !result.max || !result.key) { resetPersonaVisual(); return; }
    outcome = QUIZ_OUTCOMES[result.key];
    work = outcome ? findWork(outcome.workId) : null;
    if (!outcome || !work) { resetPersonaVisual(); return; }
    personaVisual.classList.add("has-lead");
    personaVisual.style.setProperty("--persona-accent", outcome.color);
    personaVisual.style.setProperty("--persona-cover", 'url("' + work.cover + '")');
    personaVisual.style.setProperty("--persona-cover-position", work.coverPosition || "50% 42%");
    personaVisualKicker.textContent = isResult ? "YOUR RESULT · " + outcome.en : "CURRENT SIGNAL";
    personaVisualTitle.textContent = isResult ? outcome.name : "倾向正在靠近《" + work.title + "》";
    personaVisualText.textContent = isResult ? work.date + " · " + work.typeText + " · " + outcome.workReason : outcome.shortLine;
  }

  function updatePersonaMyStatus() {
    if (!personaMyStatus) return;
    var mine = loadQuizState();
    if (mine && quiz.answers.every(function (answer) { return answer >= 0; })) {
      var outcome = QUIZ_OUTCOMES[scoreQuizAnswers(quiz.answers).key];
      personaMyStatus.textContent = "你已测过：" + (outcome ? outcome.name : "专辑人格") + " · 重新测试会覆盖你自己的结果";
      personaMyStatus.classList.remove("is-empty");
    } else {
      personaMyStatus.textContent = "你还没测过专辑人格 · 只保留你自己的测试结果";
      personaMyStatus.classList.add("is-empty");
    }
  }

  function showPersonaScreen(screen) {
    quiz.screen = screen;
    personaIntro.hidden = screen !== "intro";
    personaQuiz.hidden = screen !== "quiz";
    personaResult.hidden = screen !== "result";
    if (screen === "intro") updatePersonaMyStatus();
  }

  function renderPersonaQuestion() {
    var question = QUESTIONS[quiz.current], selected = quiz.answers[quiz.current], letters = ["A", "B", "C", "D"], html = "", i;
    personaQuestionCount.textContent = "QUESTION " + ("0" + (quiz.current + 1)).slice(-2) + " / " + ("0" + QUESTIONS.length).slice(-2);
    personaQuestionPercent.textContent = Math.round(((quiz.current + 1) / QUESTIONS.length) * 100) + "%";
    personaProgressBar.style.width = (((quiz.current + 1) / QUESTIONS.length) * 100) + "%";
    personaQuestionHint.textContent = question.hint;
    personaQuestionText.textContent = question.text;
    for (i = 0; i < question.options.length; i++) {
      html += '<button class="persona-option' + (selected === i ? " is-selected" : "") + '" type="button" role="radio" aria-checked="' + (selected === i ? "true" : "false") + '" data-persona-option="' + i + '">' +
        '<span class="persona-option-index" aria-hidden="true">' + letters[i] + '</span><span>' + question.options[i].text + '</span><span class="persona-option-mark" aria-hidden="true"></span></button>';
    }
    personaOptions.innerHTML = html;
    personaPrevBtn.disabled = quiz.current === 0;
    personaNextBtn.disabled = selected < 0;
    personaNextBtn.textContent = quiz.current === QUESTIONS.length - 1 ? "查看结果 →" : "下一题 →";
    personaSelectionNote.textContent = selected >= 0 ? "已记录你的选择，可以继续或修改。" : "选择最像你的答案";
  }

  function selectPersonaOption(index) {
    var options = personaOptions.querySelectorAll(".persona-option"), i, checked;
    if (index < 0 || index >= QUESTIONS[quiz.current].options.length) return;
    quiz.answers[quiz.current] = index;
    for (i = 0; i < options.length; i++) {
      checked = i === index;
      options[i].classList.toggle("is-selected", checked);
      options[i].setAttribute("aria-checked", checked ? "true" : "false");
    }
    personaNextBtn.disabled = false;
    personaSelectionNote.textContent = "已记录你的选择，可以继续或修改。";
    renderPersonaVisual(scoreQuizAnswers(quiz.answers), false);
  }

  function startPersonaQuiz() {
    quiz.current = 0;
    quiz.answers = [-1, -1, -1, -1, -1];
    personaMainId = "";
    showPersonaScreen("quiz");
    renderPersonaQuestion();
    renderPersonaVisual(null, false);
    window.requestAnimationFrame(function () { personaQuestionText.focus({ preventScroll: true }); });
  }

  function finishPersonaQuiz() {
    if (quiz.answers.some(function (answer) { return answer < 0; })) return;
    saveQuizState();
    showPersonaScreen("result");
    renderPersona();
  }

  function renderPersonaResult() {
    var result = scoreQuizAnswers(quiz.answers), outcome = QUIZ_OUTCOMES[result.key];
    var mainWork = findWork(outcome.workId), altWork = findWork(outcome.altWorkId);
    var axisHtml = "", axisMax = Math.max(result.axisMax, 1), i, key, score, percent;

    personaPanel.style.setProperty("--persona-accent", outcome.color);
    personaResultGlyph.textContent = outcome.glyph;
    personaResultEn.textContent = outcome.en;
    personaResultName.textContent = outcome.name;
    personaResultDesc.textContent = outcome.desc;
    for (i = 0; i < PERSONA_ORDER.length; i++) {
      key = PERSONA_ORDER[i];
      score = result.axisScores[key] || 0;
      percent = score > 0 ? Math.max(8, Math.round((score / axisMax) * 100)) : 0;
      axisHtml += '<div class="persona-axis-row"><span>' + AXIS_LABELS[key] + '</span><div class="persona-axis-track"><i style="width:' + percent + '%"></i></div><b>' + (score > 0 ? percent + "%" : "—") + '</b></div>';
    }
    personaAxisList.innerHTML = axisHtml;
    personaMainId = mainWork ? mainWork.id : "";
    personaMainWork.textContent = mainWork ? "《" + mainWork.title + "》" : "—";
    personaMainWorkMeta.textContent = mainWork ? mainWork.date + " · " + mainWork.typeText + " · " + outcome.workReason : "";
    personaOpenWork.disabled = !mainWork;
    personaAltWork.textContent = altWork ? outcome.altText : "";
    renderPersonaVisual(result, true);
  }

  function renderPersona() {
    var result;
    if (quiz.screen === "intro") { showPersonaScreen("intro"); resetPersonaVisual(); renderPersonaCommunity(); return; }
    if (quiz.screen === "quiz") { showPersonaScreen("quiz"); renderPersonaQuestion(); renderPersonaVisual(scoreQuizAnswers(quiz.answers), false); renderPersonaCommunity(); return; }
    showPersonaScreen("result");
    result = scoreQuizAnswers(quiz.answers);
    renderPersonaResult(result);
    renderPersonaCommunity();
  }

  function buildPersonaShareText() {
    var result = scoreQuizAnswers(quiz.answers), outcome = QUIZ_OUTCOMES[result.key];
    var mainWork = findWork(outcome.workId), altWork = findWork(outcome.altWorkId);
    var lines = [
      "我的刘柏辛专辑人格是「" + outcome.name + " " + outcome.en + "」",
      outcome.desc,
      mainWork ? "首选作品：《" + mainWork.title + "》——" + outcome.workReason : "",
      altWork ? outcome.altText : "",
      "—— 来自「刘柏辛专辑介绍」专辑人格测试"
    ];
    return lines.filter(function (line) { return Boolean(line); }).join("\n");
  }

  function copyText(text, successMessage) {
    var area, ok;
    function fallbackCopy() {
      area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try { ok = document.execCommand("copy"); } catch (error) { ok = false; }
      document.body.removeChild(area);
      showToast(ok ? successMessage : "复制失败，请手动选择文字复制。");
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(function () { showToast(successMessage); }).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  }

  function getOwnPersonaShare() {
    if (!reviewClientId) return null;
    var id, item;
    for (id in cloudPersonaShares) {
      if (!Object.prototype.hasOwnProperty.call(cloudPersonaShares, id)) continue;
      item = cloudPersonaShares[id];
      if (item && !item.deleted && item.owner === reviewClientId) return item;
    }
    return null;
  }

  function capturePersonaReplyDraft() {
    var form = personaShareList.querySelector(".persona-reply-form"),
        authorField, textField;
    if (!form) return;
    authorField = form.querySelector(".persona-reply-author");
    textField = form.querySelector(".persona-reply-text");
    if (authorField) personaShareUi.author = authorField.value;
    if (textField) personaShareUi.text = textField.value;
  }

  function getPersonaShareReplies(shareId) {
    var list = cloudPersonaReplies[shareId] || [], out = [], i;
    for (i = 0; i < list.length; i++) {
      if (!list[i].deleted && list[i].target === shareId) out.push(list[i]);
    }
    out.sort(function (a, b) { return (Number(a.createdAt) || 0) - (Number(b.createdAt) || 0); });
    return out;
  }

  function renderPersonaCommunity() {
    var counts = {}, id, item, shares = [], total = 0, statsHtml = "", listHtml = "";
    var i, key, outcome, count, maxCount = 0, topKey = "", topCount = 0, percent;
    var own, author, likeInfo, replies, open, target, reply, j;
    for (id in cloudPersonaShares) {
      if (!Object.prototype.hasOwnProperty.call(cloudPersonaShares, id)) continue;
      item = cloudPersonaShares[id];
      if (!item || item.deleted) continue;
      counts[item.personaKey] = (counts[item.personaKey] || 0) + 1;
      shares.push(item);
      total++;
    }
    for (i = 0; i < QUIZ_OUTCOME_ORDER.length; i++) {
      key = QUIZ_OUTCOME_ORDER[i];
      count = counts[key] || 0;
      if (count > topCount) { topCount = count; topKey = key; }
      if (count > maxCount) maxCount = count;
    }
    if (!total) {
      personaCommunityMeta.textContent = "还没有人晒出人格。完成测试后晒出结果，一起看看大家都是哪一种。";
    } else {
      personaCommunityMeta.textContent = "共 " + total + " 人晒出 · 最多人是「" + QUIZ_OUTCOMES[topKey].name + "」" + topCount + " 人 · 认同与回复对所有人可见";
    }
    for (i = 0; i < QUIZ_OUTCOME_ORDER.length; i++) {
      key = QUIZ_OUTCOME_ORDER[i];
      outcome = QUIZ_OUTCOMES[key];
      count = counts[key] || 0;
      percent = total ? Math.round((count / total) * 100) : 0;
      statsHtml += '<div class="persona-stat-row' + (count ? ' is-active' : '') + '" style="--stat-accent:' + outcome.color + '">' +
        '<span class="persona-stat-glyph">' + escapeReviewHtml(outcome.glyph) + '</span>' +
        '<div class="persona-stat-main"><div class="persona-stat-meta"><strong>' + escapeReviewHtml(outcome.name) + '</strong>' +
        '<small>' + count + ' 人 · ' + percent + '%</small></div>' +
        '<div class="persona-stat-track"><i style="width:' + (count ? Math.max(6, Math.round((count / Math.max(1, maxCount)) * 100)) : 0) + '%"></i></div></div></div>';
    }
    personaStats.innerHTML = statsHtml;

    own = getOwnPersonaShare();
    personaShareForm.hidden = quiz.screen !== "result";
    personaSharePrompt.hidden = quiz.screen === "result";
    personaShareUnshareBtn.hidden = !own;
    if (quiz.screen === "result") {
      personaSharePrompt.textContent = own ? "你已经晒出过结果，可以更新署名/留言或撤回。" : "完成五道直觉题了，把你的专辑人格晒给所有人吧。";
      if (!personaShareAuthor.value) personaShareAuthor.value = reviewAuthor || "一位听歌的人";
      if (own && !personaShareQuote.dataset.loaded) {
        personaShareAuthor.value = own.author || personaShareAuthor.value;
        personaShareQuote.value = own.quote || "";
        personaShareQuote.dataset.loaded = "1";
      }
      var outcomeNow = QUIZ_OUTCOMES[scoreQuizAnswers(quiz.answers).key];
      personaShareSubmit.textContent = own ? "更新我的晒出" : "晒出「" + outcomeNow.name + "」";
      personaShareBtn.textContent = own ? "更新我的晒出 →" : "晒出我的专辑人格 →";
    }

    capturePersonaReplyDraft();
    shares.sort(function (a, b) { return (Number(b.createdAt) || 0) - (Number(a.createdAt) || 0); });
    if (!shares.length) {
      personaShareList.innerHTML = '<div class="persona-share-empty">还没有人晒出专辑人格，来做第一个。</div>';
      return;
    }
    for (i = 0; i < shares.length; i++) {
      item = shares[i];
      outcome = QUIZ_OUTCOMES[item.personaKey];
      target = escapeReviewHtml(item.id);
      author = escapeReviewHtml(item.author || "未署名");
      likeInfo = getCloudLikeInfo(cloudPersonaAffirms[item.id], reviewClientId);
      replies = getPersonaShareReplies(item.id);
      open = personaShareUi.openId === item.id;
      listHtml += '<article class="persona-share-card' + (item.owner === reviewClientId ? ' is-mine' : '') +
        '" style="--share-accent:' + outcome.color + '" data-share-id="' + target + '">';
      listHtml += '<div class="persona-share-head"><span class="persona-share-glyph" aria-hidden="true">' + escapeReviewHtml(outcome.glyph) + '</span>' +
        '<div class="persona-share-identity"><span class="persona-share-en">' + escapeReviewHtml(outcome.en) + '</span>' +
        '<h5>' + escapeReviewHtml(outcome.name) + '</h5></div>' +
        '<span class="persona-share-author">' + author + (item.owner === reviewClientId ? "（我）" : "") +
        '<small>' + formatReviewTime(item.createdAt) + '</small></span></div>';
      if (item.quote) listHtml += '<p class="persona-share-quote">' + escapeReviewHtml(item.quote) + '</p>';
      listHtml += '<div class="persona-share-actions">';
      listHtml += '<button class="persona-affirm' + (likeInfo.liked ? ' is-liked' : '') + '" type="button" data-persona-affirm="' + target +
        '" aria-pressed="' + likeInfo.liked + '">' + (likeInfo.liked ? "✓ 已认同" : "✓ 认同") + ' ' + likeInfo.count + '</button>';
      listHtml += '<button class="persona-reply-toggle" type="button" data-persona-reply-toggle="' + target +
        '" aria-expanded="' + open + '">' + (open ? "收起" : "回复") + (replies.length ? " · " + replies.length + " 条回复" : "") + '</button>';
      listHtml += (item.owner === reviewClientId ? '<button class="cloud-delete-btn" type="button" data-delete-persona-share="' + target + '">删除晒出</button>' : '');
      listHtml += '</div>';
      if (replies.length) {
        listHtml += '<div class="persona-reply-list">';
        for (j = 0; j < replies.length; j++) {
          reply = replies[j];
          listHtml += '<p class="persona-reply-item"><strong>' + escapeReviewHtml(reply.author || "未署名") + '</strong>' +
            (reply.author === item.author ? "" : ' <em>回复 ' + author + '</em>') +
            '：<span>' + escapeReviewHtml(reply.text) + '</span>' +
            (reply.owner === reviewClientId ? '<button class="cloud-delete-btn" type="button" data-delete-persona-reply="' + escapeReviewHtml(reply.id) +
              '" data-delete-persona-reply-group="' + target + '">删除</button>' : '') + '</p>';
        }
        listHtml += '</div>';
      }
      if (open) {
        listHtml += '<form class="persona-reply-form" data-persona-reply-target="' + target + '">' +
          '<input class="persona-reply-author" type="text" maxlength="20" placeholder="你的署名" value="' +
          escapeReviewHtml(personaShareUi.author || reviewAuthor || "") + '" autocomplete="off">' +
          '<textarea class="persona-reply-text" rows="2" maxlength="200" placeholder="回复 ' + author + '…">' +
          escapeReviewHtml(personaShareUi.text) + '</textarea>' +
          '<div class="persona-reply-foot"><span class="persona-reply-status">' +
          escapeReviewHtml(personaShareUi.message || "回复会同步给所有人") + '</span>' +
          '<button class="persona-reply-submit" type="submit">发送回复</button></div></form>';
      }
      listHtml += '</article>';
    }
    personaShareList.innerHTML = listHtml;
  }

  function handlePersonaShareSubmit(event) {
    event.preventDefault();
    var result, outcome, own, id, now;
    if (quiz.screen !== "result") return;
    result = scoreQuizAnswers(quiz.answers);
    outcome = QUIZ_OUTCOMES[result.key];
    if (!outcome) return;
    if (!reviewClientId) reviewClientId = loadReviewClientId();
    own = getOwnPersonaShare();
    now = Date.now();
    id = own ? own.id : makeCloudItemId();
    cloudPersonaShares[id] = {
      id: id,
      owner: reviewClientId,
      author: personaShareAuthor.value.trim().slice(0, 20) || reviewAuthor || "一位听歌的人",
      personaKey: result.key,
      quote: personaShareQuote.value.trim().slice(0, 120),
      createdAt: own ? (Number(own.createdAt) || now) : now,
      updatedAt: now
    };
    personaShareStatus.textContent = own ? "已更新你的晒出，正在同步给所有人" : "已晒出，正在同步给所有人";
    personaShareQuote.dataset.loaded = "1";
    renderPersonaCommunity();
    scheduleCloudSync(true);
    showToast(own ? "晒出已更新并同步给所有人" : "专辑人格已晒出，大家都能看到");
  }

  function handlePersonaUnshare() {
    var own = getOwnPersonaShare();
    if (!own) return;
    cloudPersonaShares[own.id] = { id: own.id, owner: own.owner, deleted: true, updatedAt: Date.now() };
    delete personaShareQuote.dataset.loaded;
    personaShareQuote.value = "";
    personaShareStatus.textContent = "已撤回晒出，正在同步给所有人";
    renderPersonaCommunity();
    scheduleCloudSync(true);
    showToast("已撤回晒出的专辑人格");
  }

  function handlePersonaAffirm(shareId) {
    var item = cloudPersonaShares[shareId];
    if (!item || item.deleted) return;
    if (!reviewClientId) reviewClientId = loadReviewClientId();
    var bucket = cloudPersonaAffirms[shareId] || (cloudPersonaAffirms[shareId] = {});
    toggleCloudLike(bucket, reviewClientId);
    renderPersonaCommunity();
    scheduleCloudSync(true);
  }

  function handlePersonaReplySubmit(form) {
    var shareId = form.getAttribute("data-persona-reply-target"),
        authorField = form.querySelector(".persona-reply-author"),
        textField = form.querySelector(".persona-reply-text"),
        author = authorField ? authorField.value.trim().slice(0, 20) : "",
        text = textField ? textField.value.trim() : "", item;
    if (!shareId || !cloudPersonaShares[shareId] || cloudPersonaShares[shareId].deleted) return;
    item = cloudPersonaShares[shareId];
    if (!text) {
      personaShareUi.author = author;
      personaShareUi.text = "";
      personaShareUi.message = "先写点内容再发送。";
      renderPersonaCommunity();
      return;
    }
    if (!appendCloudReply(cloudPersonaReplies, shareId, {
      id: makeCloudItemId(),
      target: shareId,
      owner: getCloudReplyOwner(),
      author: author || "一位听歌的人",
      text: text.slice(0, 200),
      createdAt: Date.now()
    })) {
      personaShareUi.message = "回复已达上限，暂未能发送。";
      renderPersonaCommunity();
      return;
    }
    personaShareUi = { openId: shareId, author: author, text: "", message: "" };
    renderPersonaCommunity();
    scheduleCloudSync(true);
    showToast("回复已发送，正在同步给所有人");
  }

  personaShareForm.addEventListener("submit", handlePersonaShareSubmit);
  personaShareUnshareBtn.addEventListener("click", handlePersonaUnshare);
  personaShareBtn.addEventListener("click", function () {
    if (quiz.screen !== "result") return;
    renderPersonaCommunity();
    personaShareBox.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(function () { personaShareQuote.focus({ preventScroll: true }); }, 320);
  });
  personaShareList.addEventListener("click", function (event) {
    var affirmBtn = event.target.closest ? event.target.closest("[data-persona-affirm]") : null,
        toggleBtn = event.target.closest ? event.target.closest("[data-persona-reply-toggle]") : null,
        deleteShareBtn = event.target.closest ? event.target.closest("[data-delete-persona-share]") : null,
        deleteReplyBtn = event.target.closest ? event.target.closest("[data-delete-persona-reply]") : null;
    if (affirmBtn) { handlePersonaAffirm(affirmBtn.getAttribute("data-persona-affirm")); return; }
    if (deleteShareBtn) {
      if (deleteCloudSpeechOrShare(cloudPersonaShares, deleteShareBtn.getAttribute("data-delete-persona-share"))) {
        renderPersonaCommunity();
        scheduleCloudSync(true);
        showToast("晒出已删除，正在同步给所有人");
      }
      return;
    }
    if (deleteReplyBtn) {
      deleteCloudReplyFromUI(cloudPersonaReplies, deleteReplyBtn.getAttribute("data-delete-persona-reply-group"),
        deleteReplyBtn.getAttribute("data-delete-persona-reply"), renderPersonaCommunity);
      return;
    }
    if (!toggleBtn) return;
    capturePersonaReplyDraft();
    var id = toggleBtn.getAttribute("data-persona-reply-toggle");
    personaShareUi.openId = personaShareUi.openId === id ? "" : id;
    personaShareUi.message = "";
    renderPersonaCommunity();
  });
  personaShareList.addEventListener("submit", function (event) {
    var form = event.target.closest ? event.target.closest(".persona-reply-form") : null;
    if (!form) return;
    event.preventDefault();
    handlePersonaReplySubmit(form);
  });
  window.renderPersonaCommunity = renderPersonaCommunity;

  function setLabTab(tab, shouldScroll) {
    var validTabs = ["dna", "persona", "checkin", "heart", "blind"], i, active;
    currentTab = validTabs.indexOf(tab) !== -1 ? tab : "dna";
    for (i = 0; i < labTabs.length; i++) {
      active = labTabs[i].getAttribute("data-lab-tab") === currentTab;
      labTabs[i].classList.toggle("is-active", active);
      labTabs[i].setAttribute("aria-selected", active ? "true" : "false");
      labTabs[i].tabIndex = active ? 0 : -1;
    }
    dnaPanel.hidden = currentTab !== "dna";
    personaPanel.hidden = currentTab !== "persona";
    if (checkinPanel) checkinPanel.hidden = currentTab !== "checkin";
    if (heartPanel) heartPanel.hidden = currentTab !== "heart";
    var blindPanel = document.getElementById("blindPanel");
    if (blindPanel) blindPanel.hidden = currentTab !== "blind";
    if (currentTab === "dna") { if (dnaDirty || !dnaReady) renderDna(); }
    else if (currentTab === "persona") renderPersona();
    else if (currentTab === "checkin" && typeof window.renderCheckinCommunity === "function") window.renderCheckinCommunity();
    else if (currentTab === "heart" && typeof window.renderTrackHeartCommunity === "function") window.renderTrackHeartCommunity();
    else if (currentTab === "blind" && typeof window.renderBlindQuiz === "function") window.renderBlindQuiz();
    if (shouldScroll) section.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  window.getMyPersonaSummary = function () {
    var state = loadQuizState(), outcome, data;
    if (!state) return null;
    outcome = scoreQuizAnswers(state.answers);
    data = QUIZ_OUTCOMES[outcome.key];
    return data ? { key: data.key, name: data.name, en: data.en, glyph: data.glyph, color: data.color } : null;
  };

  function drawCanvasRoundRect(context, x, y, width, height, radius) {
    if (typeof drawRoundedRect === "function") drawRoundedRect(context, x, y, width, height, radius);
    else { context.beginPath(); context.rect(x, y, width, height); }
  }

  function drawDnaPosterCover(context, image, x, y, width, height) {
    var imageRatio = image.width / image.height,
        boxRatio = width / height,
        sx = 0, sy = 0, sw = image.width, sh = image.height;
    if (imageRatio > boxRatio) {
      sw = sh * boxRatio;
      sx = (image.width - sw) / 2;
    } else {
      sh = sw / boxRatio;
      sy = (image.height - sh) * 0.35;
    }
    context.drawImage(image, sx, sy, sw, sh, x, y, width, height);
  }

  function createDnaPosterBlob(snapshot) {
    return Promise.all(works.map(function (work) {
      return loadPosterImage(work.cover);
    })).then(function (coverImages) {
      return new Promise(function (resolve, reject) {
        var canvas = document.createElement("canvas"), context = canvas.getContext("2d"), width = 1080, height = 1680;
        var persona = snapshot.persona, background, glow, heroX = 56, heroY = 110, heroW = 968, heroH = 760, leftW = 374, rightX = heroX + leftW, rightW = heroW - leftW;
        var statItems, highlights, i, x, y, percent, barWidth, value, titleSize, descLines, color, leftGradient, rightTextX = rightX + 28, rightTextW = rightW - 56;
        var gap = 8, pad = 5, cols = 2, rows = 3, cellW = (leftW - pad * 2 - gap) / cols, cellH = (heroH - pad * 2 - gap * (rows - 1)) / rows;
        var offsets = [[-6, -4], [6, 5], [-4, 4], [6, -5], [-5, 7], [6, -4]];
        var angles = [-0.036, 0.031, 0.020, -0.026, -0.022, 0.033];

        if (!context) { reject(new Error("当前浏览器不支持 Canvas")); return; }
        canvas.width = width;
        canvas.height = height;

        background = context.createLinearGradient(0, 0, width, height);
        background.addColorStop(0, "#211a17");
        background.addColorStop(0.45, "#151110");
        background.addColorStop(1, "#0d0b0a");
        context.fillStyle = background;
        context.fillRect(0, 0, width, height);

        glow = context.createRadialGradient(885, 62, 20, 885, 62, 660);
        glow.addColorStop(0, persona.color + "3d");
        glow.addColorStop(0.52, persona.color + "10");
        glow.addColorStop(1, "rgba(0,0,0,0)");
        context.fillStyle = glow;
        context.fillRect(0, 0, width, 820);

        context.fillStyle = persona.color;
        context.font = '700 22px "Helvetica Neue", "PingFang SC", "Microsoft YaHei", Arial, sans-serif';
        context.fillText("LEXIE LIU · LISTENING DNA", 56, 70);
        context.fillStyle = "#8f8379";
        context.font = '400 15px ui-monospace, "SFMono-Regular", Consolas, monospace';
        context.textAlign = "right";
        context.fillText("PERSONAL LISTENING REPORT · " + snapshot.totalActions + " SIGNALS", 1024, 70);
        context.textAlign = "left";

        context.save();
        context.shadowColor = "rgba(0,0,0,0.38)";
        context.shadowBlur = 38;
        context.shadowOffsetY = 18;
        context.fillStyle = "#181311";
        drawCanvasRoundRect(context, heroX, heroY, heroW, heroH, 28);
        context.fill();
        context.restore();

        context.save();
        drawCanvasRoundRect(context, heroX, heroY, heroW, heroH, 28);
        context.clip();
        context.beginPath();
        context.rect(heroX, heroY, leftW, heroH);
        context.clip();
        context.translate(heroX + leftW / 2, heroY + heroH / 2);
        context.rotate(-0.028);
        context.scale(1.06, 1.06);
        context.translate(-(heroX + leftW / 2), -(heroY + heroH / 2));
        for (i = 0; i < works.length && i < 6; i++) {
          var col = i % cols, row = Math.floor(i / cols);
          var cx = heroX + pad + col * (cellW + gap) + cellW / 2 + offsets[i][0];
          var cy = heroY + pad + row * (cellH + gap) + cellH / 2 + offsets[i][1];
          context.save();
          context.translate(cx, cy);
          context.rotate(angles[i]);
          drawCanvasRoundRect(context, -cellW / 2 - 6, -cellH / 2 - 8, cellW + 12, cellH + 16, 14);
          context.clip();
          drawDnaPosterCover(context, coverImages[i], -cellW / 2 - 6, -cellH / 2 - 8, cellW + 12, cellH + 16);
          context.restore();
        }
        context.restore();

        context.save();
        drawCanvasRoundRect(context, heroX, heroY, heroW, heroH, 28);
        context.clip();
        leftGradient = context.createLinearGradient(0, heroY, 0, heroY + heroH);
        leftGradient.addColorStop(0, "rgba(10,8,7,0.46)");
        leftGradient.addColorStop(0.28, "rgba(11,9,8,0.43)");
        leftGradient.addColorStop(0.58, "rgba(11,9,8,0.70)");
        leftGradient.addColorStop(1, "rgba(10,8,7,0.90)");
        context.fillStyle = leftGradient;
        context.fillRect(heroX, heroY, leftW, heroH);
        var sideGradient = context.createLinearGradient(heroX, 0, heroX + leftW, 0);
        sideGradient.addColorStop(0, "rgba(12,10,9,0.34)");
        sideGradient.addColorStop(1, "rgba(12,10,9,0.20)");
        context.fillStyle = sideGradient;
        context.fillRect(heroX, heroY, leftW, heroH);
        var leftGlow = context.createRadialGradient(heroX + 54, heroY + 34, 12, heroX + 54, heroY + 34, 310);
        leftGlow.addColorStop(0, persona.color + "42");
        leftGlow.addColorStop(1, persona.color + "00");
        context.fillStyle = leftGlow;
        context.fillRect(heroX, heroY, leftW, heroH);
        context.fillStyle = "rgba(26,21,19,0.985)";
        context.fillRect(rightX, heroY, rightW, heroH);
        context.restore();

        context.fillStyle = persona.color;
        context.font = '700 14px "Helvetica Neue", "PingFang SC", "Microsoft YaHei", Arial, sans-serif';
        context.fillText("LISTENING DNA", 84, 158);
        context.beginPath();
        context.arc(118, 218, 34, 0, Math.PI * 2);
        context.fillStyle = "rgba(10,8,7,0.62)";
        context.fill();
        context.strokeStyle = persona.color;
        context.lineWidth = 2.5;
        context.stroke();
        context.fillStyle = persona.color;
        context.font = '400 32px "Bodoni Moda", "Bodoni MT", Georgia, serif';
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.fillText(persona.glyph, 118, 220);
        context.textAlign = "left";
        context.textBaseline = "alphabetic";

        context.fillStyle = "#d4c7bd";
        context.font = '400 15px "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif';
        context.fillText("基于 " + snapshot.totalActions + " 项真实互动生成 · 当前最接近", 84, 280);
        context.fillStyle = "#fff7ef";
        titleSize = fitCanvasText(context, persona.name, 310, 46, 30, '"Noto Serif SC", "Songti SC", "SimSun", serif', "500");
        context.font = '500 ' + titleSize + 'px "Noto Serif SC", "Songti SC", "SimSun", serif';
        context.fillText(persona.name, 84, 338);
        context.fillStyle = persona.color;
        context.font = '400 12px "Bodoni Moda", "Bodoni MT", Georgia, serif';
        context.fillText(persona.en, 84, 368);

        context.fillStyle = "#e1d5cb";
        context.font = '400 19px "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif';
        descLines = wrapCanvasLines(context, persona.desc, 310);
        if (descLines.length > 7) {
          descLines = descLines.slice(0, 7);
          descLines[6].text = descLines[6].text.replace(/[，。；：、,.!?！？\s]+$/, "") + "…";
        }
        for (i = 0; i < descLines.length; i++) context.fillText(descLines[i].text, 84, 414 + i * 29);

        context.strokeStyle = persona.color;
        context.lineWidth = 2;
        context.beginPath();
        context.moveTo(84, 652);
        context.lineTo(132, 652);
        context.stroke();
        context.fillStyle = "#f1e7df";
        context.font = '500 19px "Noto Serif SC", "Songti SC", "SimSun", serif';
        descLines = wrapCanvasLines(context, persona.shortLine, 310);
        if (descLines.length > 3) descLines = descLines.slice(0, 3);
        for (i = 0; i < descLines.length; i++) context.fillText(descLines[i].text, 84, 690 + i * 29);
        context.fillStyle = "rgba(235,225,215,0.66)";
        context.font = '400 12px "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif';
        context.fillText("拼贴来自六张作品封面 · 本地互动生成", 84, 836);

        context.fillStyle = "#f4ede5";
        context.font = '500 52px "Noto Serif SC", "Songti SC", "SimSun", serif';
        context.fillText("我的听歌档案", rightTextX, 178);
        context.fillStyle = "#9f9187";
        context.font = '400 16px "Helvetica Neue", "PingFang SC", "Microsoft YaHei", Arial, sans-serif';
        context.fillText("PERSONAL LISTENING REPORT", rightTextX, 212);

        statItems = [
          { label: "收藏作品", value: snapshot.favoriteCount + " / " + works.length, sub: "FAVORITES" },
          { label: "完成评分", value: snapshot.ratedAlbums + " / " + works.length, sub: "RATED ALBUMS" },
          { label: "平均分", value: snapshot.average === null ? "—" : snapshot.average.toFixed(2), sub: "YOUR AVERAGE" },
          { label: "PK 冠军", value: snapshot.champion ? snapshot.champion.title : "未决出", sub: "YOUR CHAMPION" }
        ];
        var statW = (rightTextW - 12) / 2, statH = 96;
        for (i = 0; i < statItems.length; i++) {
          x = rightTextX + (i % 2) * (statW + 12);
          y = 244 + Math.floor(i / 2) * (statH + 12);
          context.fillStyle = "rgba(255,248,240,0.05)";
          drawCanvasRoundRect(context, x, y, statW, statH, 18);
          context.fill();
          context.strokeStyle = "rgba(244,237,229,0.15)";
          context.lineWidth = 1.6;
          drawCanvasRoundRect(context, x, y, statW, statH, 18);
          context.stroke();
          context.fillStyle = "#a99c91";
          context.font = '400 16px "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif';
          context.fillText(statItems[i].label, x + 18, y + 29);
          value = statItems[i].value;
          titleSize = fitCanvasText(context, value, statW - 36, 29, 17, '"Noto Serif SC", "Songti SC", "SimSun", serif', "500");
          context.fillStyle = i === 3 && snapshot.champion ? persona.color : "#f4ede5";
          context.font = '500 ' + titleSize + 'px "Noto Serif SC", "Songti SC", "SimSun", serif';
          context.fillText(value, x + 18, y + 67);
          context.fillStyle = "#81756c";
          context.font = '700 10px ui-monospace, "SFMono-Regular", Consolas, monospace';
          context.fillText(statItems[i].sub, x + 18, y + 86);
        }

        context.fillStyle = "#f4ede5";
        context.font = '500 24px "Noto Serif SC", "Songti SC", "SimSun", serif';
        context.fillText("六张作品的互动热度", rightTextX, 500);
        context.fillStyle = "#9f9187";
        context.font = '400 13px "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif';
        context.textAlign = "right";
        context.fillText("由本地互动记录综合计算", rightTextX + rightTextW, 499);
        context.textAlign = "left";
        context.strokeStyle = "rgba(244,237,229,0.10)";
        context.lineWidth = 1.5;
        context.beginPath();
        context.moveTo(rightTextX, 516);
        context.lineTo(rightTextX + rightTextW, 516);
        context.stroke();

        for (i = 0; i < works.length; i++) {
          y = 526 + i * 44;
          color = works[i].color || "#d9b18a";
          context.beginPath();
          context.arc(rightTextX + 6, y + 11, 5, 0, Math.PI * 2);
          context.fillStyle = color;
          context.fill();
          titleSize = fitCanvasText(context, works[i].title, 150, 18, 13, '"Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif', "700");
          context.fillStyle = "#e7ddd4";
          context.font = '700 ' + titleSize + 'px "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif';
          context.fillText(works[i].title, rightTextX + 24, y + 17);
          context.fillStyle = "rgba(244,237,229,0.10)";
          drawCanvasRoundRect(context, rightTextX + 188, y + 5, 266, 9, 5);
          context.fill();
          percent = Math.round((snapshot.affinity[works[i].id] || 0) * 100);
          if (percent > 0) {
            barWidth = Math.max(12, 266 * percent / 100);
            context.fillStyle = color;
            drawCanvasRoundRect(context, rightTextX + 188, y + 5, barWidth, 9, 5);
            context.fill();
          }
          context.fillStyle = color;
          context.font = '400 19px "Bodoni Moda", "Bodoni MT", Georgia, serif';
          context.textAlign = "right";
          context.fillText(percent + "%", rightTextX + rightTextW, y + 18);
          context.textAlign = "left";
        }

        context.strokeStyle = "rgba(244,237,229,0.10)";
        context.lineWidth = 1.5;
        context.beginPath();
        context.moveTo(rightTextX, 804);
        context.lineTo(rightTextX + rightTextW, 804);
        context.stroke();
        context.fillStyle = "#9f9187";
        context.font = '400 13px "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif';
        context.fillText("右侧保留统计与互动热度 · 左侧为六张封面拼贴", rightTextX, 833);

        context.strokeStyle = "rgba(244,237,229,0.16)";
        context.lineWidth = 2;
        drawCanvasRoundRect(context, heroX, heroY, heroW, heroH, 28);
        context.stroke();

        context.fillStyle = "rgba(255,248,240,0.045)";
        drawCanvasRoundRect(context, 56, 910, 968, 286, 26);
        context.fill();
        context.strokeStyle = "rgba(244,237,229,0.14)";
        context.lineWidth = 2;
        drawCanvasRoundRect(context, 56, 910, 968, 286, 26);
        context.stroke();
        context.fillStyle = persona.color;
        context.font = '700 17px "Helvetica Neue", "PingFang SC", "Microsoft YaHei", Arial, sans-serif';
        context.fillText("HIGHLIGHTS · 你的高光记录", 84, 956);
        context.strokeStyle = "rgba(244,237,229,0.11)";
        context.lineWidth = 1.5;
        context.beginPath();
        context.moveTo(84, 977);
        context.lineTo(996, 977);
        context.stroke();

        highlights = [
          {
            label: "最高分作品",
            value: snapshot.topWork ? "《" + snapshot.topWork.title + "》" : "尚未评分",
            detail: snapshot.topWork ? formatScoreValue(snapshot.topScore) + " / 10 · 已评 " + snapshot.ratedTracks + " 首" : "继续探索并写下你的第一份评分"
          },
          {
            label: "单曲最高",
            value: snapshot.topTrack ? "《" + snapshot.topTrack.name + "》" : "尚未产生",
            detail: snapshot.topTrack ? "《" + snapshot.topTrack.work.title + "》 · " + formatScoreValue(snapshot.topTrack.score) + " / 10" : "给任意一首曲目打分后出现"
          },
          {
            label: "手记关键词",
            value: snapshot.note && snapshot.note.moods.length ? snapshot.note.moods.join(" / ") : "尚未填写",
            detail: snapshot.note ? (snapshot.noteWork ? "手记主角：《" + snapshot.noteWork.title + "》" : "来自你的相遇手记") : "写下手记并选择心情后出现"
          }
        ];
        var colX, colWidth = 284;
        for (i = 0; i < highlights.length; i++) {
          colX = 84 + i * 316;
          if (i > 0) {
            context.strokeStyle = "rgba(244,237,229,0.11)";
            context.lineWidth = 1.5;
            context.beginPath();
            context.moveTo(colX - 16, 999);
            context.lineTo(colX - 16, 1136);
            context.stroke();
          }
          context.fillStyle = "#9f9187";
          context.font = '400 16px "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif';
          context.fillText(highlights[i].label, colX, 1018);
          titleSize = fitCanvasText(context, highlights[i].value, colWidth, 31, 19, '"Noto Serif SC", "Songti SC", "SimSun", serif', "500");
          context.fillStyle = "#f4ede5";
          context.font = '500 ' + titleSize + 'px "Noto Serif SC", "Songti SC", "SimSun", serif';
          context.fillText(highlights[i].value, colX, 1069);
          titleSize = fitCanvasText(context, highlights[i].detail, colWidth, 17, 13, '"Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif', "400");
          context.fillStyle = "#9f9187";
          context.font = '400 ' + titleSize + 'px "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif';
          context.fillText(highlights[i].detail, colX, 1112);
        }

        context.fillStyle = "rgba(255,248,240,0.045)";
        drawCanvasRoundRect(context, 56, 1222, 968, 240, 26);
        context.fill();
        context.strokeStyle = "rgba(244,237,229,0.14)";
        context.lineWidth = 2;
        drawCanvasRoundRect(context, 56, 1222, 968, 240, 26);
        context.stroke();
        context.fillStyle = "#f4ede5";
        context.font = '500 26px "Noto Serif SC", "Songti SC", "SimSun", serif';
        context.fillText("档案完成度", 84, 1268);
        context.fillStyle = persona.color;
        context.font = '400 27px "Bodoni Moda", "Bodoni MT", Georgia, serif';
        context.textAlign = "right";
        context.fillText(snapshot.completedSteps + " / 4", 996, 1268);
        context.textAlign = "left";
        context.fillStyle = "rgba(244,237,229,0.10)";
        drawCanvasRoundRect(context, 84, 1288, 912, 12, 6);
        context.fill();
        if (snapshot.completedSteps > 0) {
          context.fillStyle = persona.color;
          drawCanvasRoundRect(context, 84, 1288, 912 * snapshot.completedSteps / 4, 12, 6);
          context.fill();
        }

        var stepX, stepW = 219, stepH = 62;
        for (i = 0; i < snapshot.steps.length; i++) {
          stepX = 84 + i * 231;
          context.fillStyle = snapshot.steps[i].done ? "rgba(255,146,118,0.11)" : "rgba(255,248,240,0.025)";
          drawCanvasRoundRect(context, stepX, 1326, stepW, stepH, 13);
          context.fill();
          context.strokeStyle = snapshot.steps[i].done ? persona.color : "rgba(244,237,229,0.13)";
          context.lineWidth = snapshot.steps[i].done ? 1.8 : 1.3;
          drawCanvasRoundRect(context, stepX, 1326, stepW, stepH, 13);
          context.stroke();
          context.beginPath();
          context.arc(stepX + 22, 1357, 9, 0, Math.PI * 2);
          context.fillStyle = snapshot.steps[i].done ? persona.color : "rgba(244,237,229,0.13)";
          context.fill();
          context.fillStyle = snapshot.steps[i].done ? "#17110d" : "#8f8379";
          context.font = '700 11px "Helvetica Neue", "PingFang SC", "Microsoft YaHei", Arial, sans-serif';
          context.textAlign = "center";
          context.fillText(snapshot.steps[i].done ? "✓" : String(i + 1), stepX + 22, 1361);
          context.textAlign = "left";
          titleSize = fitCanvasText(context, snapshot.steps[i].title, 164, 15, 12, '"Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif', "700");
          context.fillStyle = snapshot.steps[i].done ? "#f2e8df" : "#a99c91";
          context.font = '700 ' + titleSize + 'px "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif';
          context.fillText(snapshot.steps[i].title, stepX + 42, 1362);
        }
        context.fillStyle = "#9f9187";
        context.font = '400 17px "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif';
        context.fillText("收藏 " + snapshot.favoriteCount + " 张  ·  评分 " + snapshot.ratedAlbums + " 张  ·  PK " + snapshot.pkRecords.length + " / 5 场  ·  手记 " + (snapshot.note ? "已保存" : "未填写"), 84, 1430);

        context.strokeStyle = "rgba(244,237,229,0.15)";
        context.lineWidth = 2;
        context.beginPath();
        context.moveTo(56, 1518);
        context.lineTo(1024, 1518);
        context.stroke();
        context.fillStyle = "#b2a59b";
        context.font = '400 17px "Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif';
        context.fillText("个人听歌档案 · 仅根据当前浏览器中的互动记录生成", 56, 1564);
        context.fillStyle = "#81756c";
        context.font = '400 15px "Helvetica Neue", "PingFang SC", "Microsoft YaHei", Arial, sans-serif';
        context.textAlign = "right";
        context.fillText("刘柏辛专辑介绍 · LEXIE LIU ARCHIVE", 1024, 1564);
        context.textAlign = "center";
        context.fillStyle = persona.color;
        context.font = '700 13px ui-monospace, "SFMono-Regular", Consolas, monospace';
        context.fillText(persona.en + " · LISTENING DNA · PERSONAL ARCHIVE", 540, 1628);
        context.textAlign = "left";

        try {
          canvas.toBlob(function (blob) {
            if (blob) resolve(blob);
            else reject(new Error("听歌档案海报生成失败"));
          }, "image/png");
        } catch (error) {
          reject(error);
        }
      });
    });
  }

  function generateDnaPoster() {
    var snapshot = buildDnaSnapshot();
    if (!snapshot.persona || !posterDialog) return;
    posterDialog.style.setProperty("--scroll-accent", snapshot.persona.color);
    posterDialogTitle.textContent = "我的听歌档案";
    posterStatus.textContent = "正在生成听歌档案海报…";
    posterPreview.removeAttribute("src");
    downloadPoster.disabled = true;
    currentPosterBlob = null;
    if (!posterDialog.open) posterDialog.showModal();

    createDnaPosterBlob(snapshot).then(function (blob) {
      if (currentPosterUrl) URL.revokeObjectURL(currentPosterUrl);
      currentPosterBlob = blob;
      currentPosterFileName = "刘柏辛-听歌档案-" + snapshot.persona.key + ".png";
      currentPosterUrl = URL.createObjectURL(blob);
      posterPreview.src = currentPosterUrl;
      posterStatus.textContent = "听歌档案海报已生成，可以下载保存。";
      downloadPoster.disabled = false;
    }).catch(function (error) {
      console.error(error);
      posterStatus.textContent = "听歌档案海报生成失败，请稍后重试。";
    });
  }

  buildPersonaCoverCloud();
  renderDna();
  renderPersonaCommunity();
  renderPersona();
  setLabTab("dna", false);

  for (var tabIndex = 0; tabIndex < labTabs.length; tabIndex++) {
    labTabs[tabIndex].addEventListener("click", function () {
      setLabTab(this.getAttribute("data-lab-tab"), false);
    });
    labTabs[tabIndex].addEventListener("keydown", function (event) {
      var currentIndex = Array.prototype.indexOf.call(labTabs, this), nextIndex = currentIndex, key = event.key;
      if (key !== "ArrowLeft" && key !== "ArrowRight" && key !== "Home" && key !== "End") return;
      event.preventDefault();
      if (key === "ArrowLeft") nextIndex = (currentIndex - 1 + labTabs.length) % labTabs.length;
      if (key === "ArrowRight") nextIndex = (currentIndex + 1) % labTabs.length;
      if (key === "Home") nextIndex = 0;
      if (key === "End") nextIndex = labTabs.length - 1;
      setLabTab(labTabs[nextIndex].getAttribute("data-lab-tab"), false);
      labTabs[nextIndex].focus();
    });
  }

  dnaPosterBtn.addEventListener("click", generateDnaPoster);
  dnaExploreBtn.addEventListener("click", function () { handleDnaAction("next"); });
  dnaPanel.addEventListener("click", function (event) {
    var stepButton = event.target.closest ? event.target.closest("[data-dna-step]") : null;
    var ratingButton, storyButton;
    if (stepButton) { handleDnaAction(stepButton.getAttribute("data-dna-step")); return; }
    ratingButton = event.target.closest ? event.target.closest("[data-dna-open-rating]") : null;
    if (ratingButton) { openReview(ratingButton.getAttribute("data-dna-open-rating"), true); return; }
    storyButton = event.target.closest ? event.target.closest("[data-dna-open-story]") : null;
    if (storyButton) openStory(storyButton.getAttribute("data-dna-open-story"), true);
  });

  personaStartBtn.addEventListener("click", startPersonaQuiz);
  personaOptions.addEventListener("click", function (event) {
    var option = event.target.closest ? event.target.closest("[data-persona-option]") : null;
    if (option) selectPersonaOption(Number(option.getAttribute("data-persona-option")));
  });
  personaPrevBtn.addEventListener("click", function () {
    if (quiz.current > 0) {
      quiz.current--;
      renderPersonaQuestion();
      renderPersonaVisual(scoreQuizAnswers(quiz.answers), false);
      personaQuestionText.focus({ preventScroll: true });
    }
  });
  personaNextBtn.addEventListener("click", function () {
    if (quiz.answers[quiz.current] < 0) return;
    if (quiz.current < QUESTIONS.length - 1) {
      quiz.current++;
      renderPersonaQuestion();
      renderPersonaVisual(scoreQuizAnswers(quiz.answers), false);
      personaQuestionText.focus({ preventScroll: true });
    } else {
      finishPersonaQuiz();
    }
  });
  personaOpenWork.addEventListener("click", function () {
    if (personaMainId) openStory(personaMainId, true);
  });
  personaCopyBtn.addEventListener("click", function () {
    copyText(buildPersonaShareText(), "人格测试结果已复制");
  });
  personaRetakeBtn.addEventListener("click", startPersonaQuiz);
  personaDnaBtn.addEventListener("click", function () {
    var dnaTabButton = document.getElementById("dnaTab");
    setLabTab("dna", true);
    window.requestAnimationFrame(function () {
      if (dnaTabButton) dnaTabButton.focus({ preventScroll: true });
    });
  });

  document.addEventListener("lexie:personal-data-changed", function () {
    dnaDirty = true;
    if (currentTab === "dna") scheduleDnaRender();
  });
})();
/* 移动端弹窗外链兜底：部分国产浏览器从 <dialog> 内打开新标签时会保留模态层，
   导致用户看起来像“点了没反应”。在默认跳转前先关闭所属弹窗。 */
(function initExternalDialogLinkFallback() {
  document.addEventListener("click", function (event) {
    var link = event.target;

    while (link && link !== document) {
      if (link.tagName === "A") break;
      link = link.parentNode;
    }
    if (!link || link === document || !link.getAttribute) return;

    var href = link.getAttribute("href") || "";
    if (!/^https?:\/\//i.test(href)) return;

    var container = link.parentNode;
    while (container && container !== document) {
      if (container.tagName === "DIALOG" && container.open) {
        if (typeof container.close === "function") container.close();
        break;
      }
      container = container.parentNode;
    }
  }, true);
})();

/* 每日听歌签到 · 单曲红心收藏夹 · 年度听歌档案卡 */
(function initCommunityExtras() {
  var checkinGrid = document.getElementById("checkinWorkGrid"),
      checkinSubmitBtn = document.getElementById("checkinSubmitBtn"),
      checkinStatus = document.getElementById("checkinStatus"),
      checkinStreak = document.getElementById("checkinStreak"),
      checkinTotal = document.getElementById("checkinTotal"),
      checkinLast = document.getElementById("checkinLast"),
      checkinCalendarGrid = document.getElementById("checkinGrid"),
      checkinMonthLabel = document.getElementById("checkinMonthLabel"),
      checkinDayHint = document.getElementById("checkinDayHint"),
      checkinHotList = document.getElementById("checkinHotList"),
      checkinPrevMonth = document.getElementById("checkinPrevMonth"),
      checkinNextMonth = document.getElementById("checkinNextMonth"),
      heartWorks = document.getElementById("heartWorks"),
      heartMineList = document.getElementById("heartMineList"),
      heartMineCount = document.getElementById("heartMineCount"),
      heartTopList = document.getElementById("heartTopList"),
      heartCopyBtn = document.getElementById("heartCopyBtn"),
      annualCardBtn = document.getElementById("annualCardBtn");
  if (!checkinGrid || !heartWorks || !annualCardBtn) return;

  var now = new Date(), selectedWorkId = "",
      viewMonth = new Date(now.getFullYear(), now.getMonth(), 1), selectedDay = "";

  function drawCanvasRoundRect(context, x, y, width, height, radius) {
    if (typeof drawRoundedRect === "function") drawRoundedRect(context, x, y, width, height, radius);
    else { context.beginPath(); context.rect(x, y, width, height); }
  }

  function pad2(n) { return n < 10 ? "0" + n : String(n); }
  function formatLocalDate(date) {
    return date.getFullYear() + "-" + pad2(date.getMonth() + 1) + "-" + pad2(date.getDate());
  }
  function shiftDate(dateStr, delta) {
    var parts = String(dateStr).split("-"), d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    d.setDate(d.getDate() + delta);
    return formatLocalDate(d);
  }
  function ensureClientId() {
    if (!reviewClientId) reviewClientId = loadReviewClientId();
    return reviewClientId;
  }
  function getMyCheckinDates() {
    var clientId = ensureClientId(), entry = cloudCheckins[clientId];
    return entry && entry.dates && typeof entry.dates === "object" ? entry.dates : {};
  }
  function getCheckinStreak(dates, today) {
    var cursor = dates[today] ? today : shiftDate(today, -1), streak = 0;
    while (dates[cursor]) { streak++; cursor = shiftDate(cursor, -1); }
    return streak;
  }
  function getTodayHot(today) {
    var counts = {}, clientId, dates, dayWork, list = [], id;
    for (clientId in cloudCheckins) {
      if (!Object.prototype.hasOwnProperty.call(cloudCheckins, clientId)) continue;
      dates = cloudCheckins[clientId] && cloudCheckins[clientId].dates;
      if (!dates || typeof dates !== "object") continue;
      dayWork = dates[today];
      if (dayWork && findWork(dayWork)) counts[dayWork] = (counts[dayWork] || 0) + 1;
    }
    for (id in counts) {
      if (Object.prototype.hasOwnProperty.call(counts, id)) list.push({ work: findWork(id), count: counts[id] });
    }
    list.sort(function (a, b) { return b.count - a.count; });
    return list;
  }

  function renderCheckinCommunity() {
    var today = formatLocalDate(new Date()), dates = getMyCheckinDates(),
        myToday = dates[today], html = "", i, work, active, count, streak,
        y = viewMonth.getFullYear(), m = viewMonth.getMonth(), firstDay, daysInMonth,
        dayStr, dayWork, dayWorkObj, classes, hot, maxHot = 1;

    for (i = 0; i < works.length; i++) {
      work = works[i];
      active = selectedWorkId === work.id;
      html += '<button type="button" class="checkin-work' + (active ? ' is-active' : '') + '" data-checkin-work="' +
        escapeReviewHtml(work.id) + '" aria-pressed="' + active + '">' +
        '<img src="' + escapeReviewHtml(work.cover) + '" alt="" loading="lazy">' +
        '<span>' + escapeReviewHtml(work.title) + '</span></button>';
    }
    checkinGrid.innerHTML = html;
    checkinSubmitBtn.disabled = !selectedWorkId || !findWork(selectedWorkId);
    checkinSubmitBtn.textContent = myToday ? "更新今日打卡" : "今天听了它";
    count = Object.keys(dates).length;
    streak = getCheckinStreak(dates, today);
    checkinStreak.textContent = streak + " 天";
    checkinTotal.textContent = count + " 天";
    checkinLast.textContent = myToday && findWork(myToday) ? "《" + findWork(myToday).title + "》" : "还没打卡";
    checkinStatus.textContent = myToday && findWork(myToday)
      ? "今天已打卡《" + findWork(myToday).title + "》，换一张专辑可更新记录。"
      : "选一张作品后点「今天听了它」，记录会同步到你的日历。";

    checkinMonthLabel.textContent = y + " 年 " + (m + 1) + " 月";
    firstDay = new Date(y, m, 1).getDay();
    daysInMonth = new Date(y, m + 1, 0).getDate();
    html = "";
    for (i = 0; i < firstDay; i++) html += '<span class="checkin-day is-empty" aria-hidden="true"></span>';
    for (i = 1; i <= daysInMonth; i++) {
      dayStr = y + "-" + pad2(m + 1) + "-" + pad2(i);
      dayWork = dates[dayStr];
      dayWorkObj = dayWork ? findWork(dayWork) : null;
      classes = "checkin-day" + (dayWorkObj ? " is-checked" : "") + (dayStr === today ? " is-today" : "") +
        (dayStr === selectedDay ? " is-selected" : "");
      html += '<button type="button" class="' + classes + '" data-checkin-day="' + dayStr + '"' +
        (dayWorkObj ? ' style="--day-color:' + escapeReviewHtml(dayWorkObj.color) + '"' : "") +
        ' aria-label="' + dayStr + (dayWorkObj ? " 听了《" + escapeReviewHtml(dayWorkObj.title) + "》" : " 未打卡") +
        '">' + i + (dayWorkObj ? "<i></i>" : "") + "</button>";
    }
    checkinCalendarGrid.innerHTML = html;

    hot = getTodayHot(today);
    for (i = 0; i < hot.length; i++) if (hot[i].count > maxHot) maxHot = hot[i].count;
    if (!hot.length) {
      checkinHotList.innerHTML = '<p class="checkin-hot-empty">今天还没有人打卡，来当第一个吧。</p>';
    } else {
      html = "";
      for (i = 0; i < hot.length; i++) {
        html += '<div class="checkin-hot-row"><span>' + escapeReviewHtml(hot[i].work.title) + '</span>' +
          '<i><b style="width:' + Math.round((hot[i].count / maxHot) * 100) + '%"></b></i>' +
          '<strong>' + hot[i].count + ' 人</strong></div>';
      }
      checkinHotList.innerHTML = html;
    }
  }

  function handleCheckinSubmit() {
    var clientId = ensureClientId(), today = formatLocalDate(new Date()), entry, stamp, work;
    if (!selectedWorkId) return;
    work = findWork(selectedWorkId);
    if (!work) return;
    entry = cloudCheckins[clientId];
    if (!entry || typeof entry !== "object") entry = cloudCheckins[clientId] = { dates: {}, updatedAt: 0 };
    if (!entry.dates || typeof entry.dates !== "object") entry.dates = {};
    stamp = Math.max(Date.now(), (Number(entry.updatedAt) || 0) + 1);
    entry.dates[today] = selectedWorkId;
    entry.updatedAt = stamp;
    pruneCheckinHistory();
    renderCheckinCommunity();
    scheduleCloudSync(true);
    showToast("今日打卡已同步 · 《" + work.title + "》", null, null, null, 3200);
  }

  function trackKeyOf(workId, index) { return workId + "::" + index; }
  function parseTrackKey(key) {
    var parts = String(key).split("::"), work = findWork(parts[0]), index = Number(parts[1]);
    if (!work || !isFinite(index) || Math.floor(index) !== index || index < 0 || index >= getTrackList(work).length) return null;
    return { key: key, work: work, index: index, name: String(getTrackList(work)[index]).trim() };
  }
  function countTrackLikes(bucket) {
    var clientId, count = 0;
    if (!bucket || typeof bucket !== "object") return 0;
    for (clientId in bucket) {
      if (Object.prototype.hasOwnProperty.call(bucket, clientId) && bucket[clientId] && bucket[clientId].v) count++;
    }
    return count;
  }
  function getMyHeartedTracks() {
    var clientId = ensureClientId(), key, bucket, out = [], parsed;
    for (key in cloudTrackLikes) {
      if (!Object.prototype.hasOwnProperty.call(cloudTrackLikes, key)) continue;
      bucket = cloudTrackLikes[key];
      if (!bucket || !bucket[clientId] || !bucket[clientId].v) continue;
      parsed = parseTrackKey(key);
      if (parsed) out.push(parsed);
    }
    out.sort(function (a, b) { return works.indexOf(a.work) - works.indexOf(b.work) || a.index - b.index; });
    return out;
  }
  function handleTrackHeartToggle(key) {
    var clientId = ensureClientId(), bucket = cloudTrackLikes[key];
    if (!bucket || typeof bucket !== "object") bucket = cloudTrackLikes[key] = {};
    toggleCloudLike(bucket, clientId);
    renderTrackHeartCommunity();
    scheduleCloudSync(true);
  }
  function copyToClipboard(text, message) {
    function fallback() {
      var field = document.createElement("textarea");
      field.value = text;
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      try { document.execCommand("copy"); showToast(message); } catch (error) { showToast("复制失败，请手动选中复制"); }
      document.body.removeChild(field);
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(function () { showToast(message); }).catch(fallback);
    } else fallback();
  }

  function renderTrackHeartCommunity() {
    var clientId = ensureClientId(), html = "", i, j, work, trackList, name, key, liked, count, parsed,
        mine = getMyHeartedTracks(), top = [], topMax = 1;
    for (i = 0; i < works.length; i++) {
      work = works[i];
      trackList = getTrackList(work);
      html += '<div class="heart-work"><div class="heart-work-head"><img src="' + escapeReviewHtml(work.cover) +
        '" alt="" loading="lazy"><strong>《' + escapeReviewHtml(work.title) + '》</strong><span>' + trackList.length + ' 首</span></div><div class="heart-track-list">';
      for (j = 0; j < trackList.length; j++) {
        name = String(trackList[j]).trim();
        key = trackKeyOf(work.id, j);
        liked = Boolean(cloudTrackLikes[key] && cloudTrackLikes[key][clientId] && cloudTrackLikes[key][clientId].v);
        count = countTrackLikes(cloudTrackLikes[key]);
        html += '<button type="button" class="heart-track' + (liked ? " is-liked" : "") + '" data-heart-track="' +
          escapeReviewHtml(key) + '" aria-pressed="' + liked + '"><span class="heart-icon" aria-hidden="true">' +
          (liked ? "♥" : "♡") + '</span><span class="heart-name">' + escapeReviewHtml(name) + '</span>' +
          (count ? '<span class="heart-count">' + count + '</span>' : "") + "</button>";
      }
      html += "</div></div>";
    }
    heartWorks.innerHTML = html;

    heartMineCount.textContent = String(mine.length);
    heartCopyBtn.disabled = !mine.length;
    if (!mine.length) {
      heartMineList.innerHTML = '<p class="heart-empty">还没有红心单曲，点上面的 ♡ 收藏吧。</p>';
    } else {
      html = "";
      for (i = 0; i < mine.length; i++) {
        html += '<div class="heart-mine-item"><span>' + escapeReviewHtml(mine[i].name) + '</span><small>《' +
          escapeReviewHtml(mine[i].work.title) + '》</small></div>';
      }
      heartMineList.innerHTML = html;
    }

    for (key in cloudTrackLikes) {
      if (!Object.prototype.hasOwnProperty.call(cloudTrackLikes, key)) continue;
      count = countTrackLikes(cloudTrackLikes[key]);
      if (!count) continue;
      parsed = parseTrackKey(key);
      if (parsed) top.push({ item: parsed, count: count });
    }
    top.sort(function (a, b) { return b.count - a.count; });
    top = top.slice(0, 10);
    for (i = 0; i < top.length; i++) if (top[i].count > topMax) topMax = top[i].count;
    if (!top.length) {
      heartTopList.innerHTML = '<p class="heart-empty">还没有全站红心数据。</p>';
    } else {
      html = "";
      for (i = 0; i < top.length; i++) {
        html += '<div class="heart-top-row"><span class="heart-rank">' + (i + 1) + '</span><div><strong>' +
          escapeReviewHtml(top[i].item.name) + '</strong><small>《' + escapeReviewHtml(top[i].item.work.title) +
          '》</small><i><b style="width:' + Math.round((top[i].count / topMax) * 100) + '%"></b></i></div><span class="heart-top-count">' +
          top[i].count + '</span></div>';
      }
      heartTopList.innerHTML = html;
    }
  }

  checkinGrid.addEventListener("click", function (event) {
    var button = event.target.closest ? event.target.closest("[data-checkin-work]") : null;
    if (!button) return;
    selectedWorkId = button.getAttribute("data-checkin-work");
    renderCheckinCommunity();
  });
  checkinSubmitBtn.addEventListener("click", handleCheckinSubmit);
  checkinPrevMonth.addEventListener("click", function () {
    viewMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() - 1, 1);
    selectedDay = "";
    checkinDayHint.textContent = "点选有记号的日期，查看那天听的专辑。";
    renderCheckinCommunity();
  });
  checkinNextMonth.addEventListener("click", function () {
    var current = new Date();
    var next = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1);
    if (next.getFullYear() > current.getFullYear() || (next.getFullYear() === current.getFullYear() && next.getMonth() > current.getMonth())) return;
    viewMonth = next;
    selectedDay = "";
    checkinDayHint.textContent = "点选有记号的日期，查看那天听的专辑。";
    renderCheckinCommunity();
  });
  checkinCalendarGrid.addEventListener("click", function (event) {
    var button = event.target.closest ? event.target.closest("[data-checkin-day]") : null;
    if (!button) return;
    var day = button.getAttribute("data-checkin-day"), workId = getMyCheckinDates()[day], work = workId ? findWork(workId) : null;
    selectedDay = day;
    checkinDayHint.textContent = work ? day + " · 听了《" + work.title + "》" : day + " · 这天没有打卡";
    renderCheckinCommunity();
  });
  heartWorks.addEventListener("click", function (event) {
    var button = event.target.closest ? event.target.closest("[data-heart-track]") : null;
    if (button) handleTrackHeartToggle(button.getAttribute("data-heart-track"));
  });
  heartCopyBtn.addEventListener("click", function () {
    var mine = getMyHeartedTracks(), lines = ["我的刘柏辛单曲红心歌单", ""];
    if (!mine.length) return;
    for (var i = 0; i < mine.length; i++) lines.push((i + 1) + ". " + mine[i].name + " — 《" + mine[i].work.title + "》");
    copyToClipboard(lines.join("\n"), "红心歌单已复制");
  });

  window.renderCheckinCommunity = renderCheckinCommunity;
  window.renderTrackHeartCommunity = renderTrackHeartCommunity;
  window.getMyAnnualSnapshot = function () {
    var clientId = ensureClientId(), scores = [], rated = 0, sum = 0, topWork = null, topScore = -1,
        dates = getMyCheckinDates(), today = formatLocalDate(new Date()),
        pk = cloudPkResults[clientId];
    for (var i = 0; i < works.length; i++) {
      var work = works[i], review = peekWorkReview(work), score = getReviewScore(review);
      scores.push({ work: work, score: score });
      if (score !== null) {
        rated++;
        sum += score;
        if (score > topScore) { topScore = score; topWork = work; }
      }
    }
    return {
      year: today.slice(0, 4),
      scores: scores,
      rated: rated,
      average: rated ? Math.round((sum / rated) * 10) / 10 : null,
      topWork: topWork,
      persona: typeof window.getMyPersonaSummary === "function" ? window.getMyPersonaSummary() : null,
      champion: pk && !pk.deleted && findWork(pk.champion) ? findWork(pk.champion) : null,
      checkinDays: Object.keys(dates).length,
      streak: getCheckinStreak(dates, today),
      heartCount: getMyHeartedTracks().length
    };
  };

  renderCheckinCommunity();
  renderTrackHeartCommunity();

  /* 年度听歌档案卡：复用收藏海报弹窗进行预览与下载 */
  function drawAnnualCard(snapshot, covers) {
    var canvas = document.createElement("canvas"), context = canvas.getContext("2d");
    var width = 1080, height = 1440, x = 64, y = 96, i, barX, barY, value, label;
    if (!context) return Promise.reject(new Error("当前浏览器不支持 Canvas"));
    canvas.width = width;
    canvas.height = height;
    var background = context.createLinearGradient(0, 0, width, height);
    background.addColorStop(0, "#231b17");
    background.addColorStop(0.5, "#151110");
    background.addColorStop(1, "#0d0b0a");
    context.fillStyle = background;
    context.fillRect(0, 0, width, height);

    var accent = snapshot.persona && snapshot.persona.color ? snapshot.persona.color : "#d9b18a";
    var glow = context.createRadialGradient(880, 90, 20, 880, 90, 620);
    glow.addColorStop(0, accent + "3d");
    glow.addColorStop(0.6, accent + "0d");
    glow.addColorStop(1, "rgba(0,0,0,0)");
    context.fillStyle = glow;
    context.fillRect(0, 0, width, 780);

    context.fillStyle = accent;
    context.font = '600 22px "Helvetica Neue", "PingFang SC", "Microsoft YaHei", Arial, sans-serif';
    context.fillText("LEXIE LIU · LISTENING ARCHIVE", x, 72);
    context.fillStyle = "#8f8379";
    context.font = '400 16px ui-monospace, "SFMono-Regular", Consolas, monospace';
    context.textAlign = "right";
    context.fillText(snapshot.year + " PERSONAL REPORT", width - x, 72);
    context.textAlign = "left";

    for (i = 0; i < covers.length && i < 6; i++) {
      var cx = x + i * 160, cy = 116, cw = 148, ch = 148;
      context.save();
      if (typeof drawCanvasRoundRect === "function") drawCanvasRoundRect(context, cx, cy, cw, ch, 12);
      else context.rect(cx, cy, cw, ch);
      context.clip();
      if (covers[i]) {
        var img = covers[i], ratio = Math.max(cw / img.width, ch / img.height),
            sw = cw / ratio, sh = ch / ratio, sx = (img.width - sw) / 2, sy = (img.height - sh) / 2;
        context.drawImage(img, sx, sy, sw, sh, cx, cy, cw, ch);
      }
      context.restore();
    }
    y = 306;
    context.fillStyle = "#f4ede5";
    context.font = '600 44px "Noto Serif SC", "Songti SC", "SimSun", Georgia, serif';
    context.fillText("我的 " + snapshot.year + " 听歌档案", x, y);
    context.fillStyle = "#b9aea4";
    context.font = '400 18px "Noto Serif SC", "Songti SC", "SimSun", Georgia, serif';
    context.fillText("由你在刘柏辛作品档案里留下的真实记录汇成", x, y + 34);

    var stats = [
      { label: "已评分作品", value: snapshot.rated + " / " + works.length },
      { label: "我的平均分", value: snapshot.average === null ? "—" : snapshot.average.toFixed(1) },
      { label: "累计签到", value: snapshot.checkinDays + " 天" },
      { label: "连续签到", value: snapshot.streak + " 天" }
    ];
    y = 392;
    for (i = 0; i < stats.length; i++) {
      var sx = x + (i % 2) * 488, sy = y + Math.floor(i / 2) * 116;
      context.fillStyle = "rgba(244,237,229,0.06)";
      if (typeof drawCanvasRoundRect === "function") drawCanvasRoundRect(context, sx, sy, 464, 96, 14);
      else context.rect(sx, sy, 464, 96);
      context.fill();
      context.fillStyle = "#a99d93";
      context.font = '400 16px "PingFang SC", "Microsoft YaHei", Arial, sans-serif';
      context.fillText(stats[i].label, sx + 24, sy + 34);
      context.fillStyle = "#f4ede5";
      context.font = '600 30px "Helvetica Neue", "PingFang SC", "Microsoft YaHei", Arial, sans-serif';
      context.fillText(stats[i].value, sx + 24, sy + 74);
    }

    y = 650;
    context.fillStyle = accent;
    context.font = '600 20px "PingFang SC", "Microsoft YaHei", Arial, sans-serif';
    context.fillText("PROFILE & HIGHLIGHTS", x, y);
    y += 44;
    var highlights = [
      ["专辑人格", snapshot.persona ? snapshot.persona.name + " · " + snapshot.persona.en : "尚未测过"],
      ["PK 冠军", snapshot.champion ? "《" + snapshot.champion.title + "》" : "还没决出"],
      ["最爱作品", snapshot.topWork ? "《" + snapshot.topWork.title + "》" : "还没打分"],
      ["红心单曲", snapshot.heartCount + " 首"]
    ];
    for (i = 0; i < highlights.length; i++) {
      label = highlights[i][0];
      context.fillStyle = "#a99d93";
      context.font = '400 17px "PingFang SC", "Microsoft YaHei", Arial, sans-serif';
      context.fillText(label, x, y);
      context.fillStyle = "#f4ede5";
      context.font = '500 18px "Noto Serif SC", "Songti SC", Georgia, serif';
      context.textAlign = "right";
      context.fillText(String(highlights[i][1]).slice(0, 42), width - x, y);
      context.textAlign = "left";
      context.strokeStyle = "rgba(244,237,229,0.12)";
      context.lineWidth = 1;
      context.beginPath();
      context.moveTo(x, y + 14);
      context.lineTo(width - x, y + 14);
      context.stroke();
      y += 52;
    }

    y += 24;
    context.fillStyle = accent;
    context.font = '600 20px "PingFang SC", "Microsoft YaHei", Arial, sans-serif';
    context.fillText("六张作品 · 我的评分", x, y);
    barY = y + 34;
    for (i = 0; i < snapshot.scores.length; i++) {
      value = snapshot.scores[i].score;
      context.fillStyle = "#e3d8ce";
      context.font = '400 17px "Noto Serif SC", "Songti SC", Georgia, serif';
      context.fillText("《" + snapshot.scores[i].work.title + "》", x, barY);
      barX = x + 260;
      context.fillStyle = "rgba(244,237,229,0.10)";
      if (typeof drawCanvasRoundRect === "function") drawCanvasRoundRect(context, barX, barY - 14, 600, 14, 7);
      else context.rect(barX, barY - 14, 600, 14);
      context.fill();
      if (value !== null) {
        context.fillStyle = snapshot.scores[i].work.color || accent;
        if (typeof drawCanvasRoundRect === "function") drawCanvasRoundRect(context, barX, barY - 14, Math.max(8, 600 * value / 10), 14, 7);
        else context.rect(barX, barY - 14, Math.max(8, 600 * value / 10), 14);
        context.fill();
      }
      context.fillStyle = "#f4ede5";
      context.font = '500 17px "Helvetica Neue", Arial, sans-serif';
      context.textAlign = "right";
      context.fillText(value === null ? "—" : value.toFixed(1), width - x, barY);
      context.textAlign = "left";
      barY += 46;
    }

    context.strokeStyle = "rgba(244,237,229,0.16)";
    context.beginPath();
    context.moveTo(x, 1352);
    context.lineTo(width - x, 1352);
    context.stroke();
    context.fillStyle = "#a99d93";
    context.font = '400 15px "PingFang SC", "Microsoft YaHei", Arial, sans-serif';
    context.fillText("LEXIE LIU ALBUM ARCHIVE · " + formatLocalDate(new Date()), x, 1394);
    context.textAlign = "right";
    context.fillText("groupies7.github.io", width - x, 1394);
    context.textAlign = "left";

    return new Promise(function (resolve, reject) {
      if (typeof canvas.toBlob === "function") canvas.toBlob(function (blob) {
        blob ? resolve(blob) : reject(new Error("图片生成失败"));
      }, "image/png");
      else reject(new Error("当前浏览器不支持 PNG 导出"));
    });
  }

  annualCardBtn.addEventListener("click", function () {
    if (!posterDialog || !posterPreview) return;
    var snapshot = window.getMyAnnualSnapshot();
    posterDialog.style.setProperty("--scroll-accent", snapshot.persona && snapshot.persona.color ? snapshot.persona.color : "#d9b18a");
    posterDialogTitle.textContent = "年度听歌档案卡";
    posterStatus.textContent = "正在生成年度听歌档案卡…";
    posterPreview.removeAttribute("src");
    downloadPoster.disabled = true;
    currentPosterBlob = null;
    if (!posterDialog.open) posterDialog.showModal();
    Promise.all(works.map(function (work) { return loadPosterImage(work.cover); })).then(function (covers) {
      return drawAnnualCard(snapshot, covers);
    }).then(function (blob) {
      if (currentPosterUrl) URL.revokeObjectURL(currentPosterUrl);
      currentPosterBlob = blob;
      currentPosterFileName = "刘柏辛-年度听歌档案卡-" + snapshot.year + ".png";
      currentPosterUrl = URL.createObjectURL(blob);
      posterPreview.src = currentPosterUrl;
      posterStatus.textContent = "年度听歌档案卡已生成，可以下载保存。";
      downloadPoster.disabled = false;
    }).catch(function (error) {
      console.error(error);
      posterStatus.textContent = "年度听歌档案卡生成失败，请稍后重试。";
    });
  });
})();

/* =========================================================
   盲评猜专辑 + 云端数据导出（原创固定题库与云端只读 GET，不新增云端字段）
   ========================================================= */
(function () {
  var BLIND_STORAGE_PREFIX = "six-signals-blind-quiz-v1::",
      BLIND_QUESTIONS = [
        { id: "q07", workId: "无限意识", text: "花了整整一年半制作九首歌，拒绝美国厂牌邀约、宣告成立独立小工作室，是哪张作品？" },
        { id: "q10", workId: "上线了", text: "以游戏术语「Gone Gold（进厂压盘）」为题，把升级闯关做成整张概念，是哪张作品？" },
        { id: "q16", workId: "Teenage Ramble", text: "被称作「一场正在进行中的成年礼」，想陪伴那个「成长得太匆忙」、有时迷路却始终在探索的你。是哪张作品？" }
      ],
      BLIND_RANKS = [
        { min: 15, name: "六专通鉴" },
        { min: 10, name: "光谱猎人" },
        { min: 6, name: "资深听友" },
        { min: 3, name: "上耳" },
        { min: 1, name: "初识辛" },
        { min: 0, name: "未开猜" }
      ],
      blindPanel = document.getElementById("blindPanel"),
      blindRankBadge = document.getElementById("blindRankBadge"),
      blindCorrectStat = document.getElementById("blindCorrectStat"),
      blindTotalStat = document.getElementById("blindTotalStat"),
      blindStreakStat = document.getElementById("blindStreakStat"),
      blindRankHint = document.getElementById("blindRankHint"),
      blindResetBtn = document.getElementById("blindResetBtn"),
      blindQuestionNo = document.getElementById("blindQuestionNo"),
      blindPoolInfo = document.getElementById("blindPoolInfo"),
      blindQuote = document.getElementById("blindQuote"),
      blindQuoteMeta = document.getElementById("blindQuoteMeta"),
      blindOptions = document.getElementById("blindOptions"),
      blindFeedback = document.getElementById("blindFeedback"),
      blindNextBtn = document.getElementById("blindNextBtn"),
      blindSkipBtn = document.getElementById("blindSkipBtn"),
      exportBtn = document.getElementById("exportCloudJsonBtn"),
      quizState = null,
      pool = [],
      currentQuestion = null,
      optionOrder = [],
      lastPickedWorkId = "",
      answered = false;

  function blindOwner() {
    return reviewClientId || loadReviewClientId();
  }
  function blindStatsKey() {
    return BLIND_STORAGE_PREFIX + blindOwner();
  }
  function loadBlindStats() {
    var owner = blindOwner(), raw = null;
    try { raw = JSON.parse(localStorage.getItem(blindStatsKey()) || "null"); } catch (error) { raw = null; }
    if (!raw || typeof raw !== "object" || raw.owner !== owner) {
      return { owner: owner, correct: 0, total: 0, streak: 0, bestStreak: 0, seen: [] };
    }
    return {
      owner: owner,
      correct: Math.max(0, Number(raw.correct) || 0),
      total: Math.max(0, Number(raw.total) || 0),
      streak: Math.max(0, Number(raw.streak) || 0),
      bestStreak: Math.max(0, Number(raw.bestStreak) || 0),
      seen: raw.seen instanceof Array ? raw.seen.slice(-120) : []
    };
  }
  function saveBlindStats() {
    try { localStorage.setItem(blindStatsKey(), JSON.stringify(quizState)); } catch (error) {
      console.warn("盲评战绩保存失败", error);
    }
  }
  function blindRankName() {
    var i;
    for (i = 0; i < BLIND_RANKS.length; i++) {
      if (quizState.correct >= BLIND_RANKS[i].min) return BLIND_RANKS[i].name;
    }
    return "未开猜";
  }
  function renderBlindRank() {
    blindRankBadge.textContent = blindRankName();
    blindCorrectStat.textContent = String(quizState.correct);
    blindTotalStat.textContent = String(quizState.total);
    blindStreakStat.textContent = String(quizState.bestStreak);
    if (quizState.correct < 1) blindRankHint.textContent = "累计答对 1 / 3 / 6 / 10 / 15 题，逐级解锁辨识力称号。";
    else if (quizState.correct < 3) blindRankHint.textContent = "再答对 " + (3 - quizState.correct) + " 题即可升级为「上耳」。";
    else if (quizState.correct < 6) blindRankHint.textContent = "再答对 " + (6 - quizState.correct) + " 题即可升级为「资深听友」。";
    else if (quizState.correct < 10) blindRankHint.textContent = "再答对 " + (10 - quizState.correct) + " 题即可升级为「光谱猎人」。";
    else if (quizState.correct < 15) blindRankHint.textContent = "再答对 " + (15 - quizState.correct) + " 题即可升级为「六专通鉴」。";
    else blindRankHint.textContent = "已解锁最高称号「六专通鉴」，继续刷新连对纪录吧。";
  }
  function buildBlindPool() {
    var out = [], i, item;
    for (i = 0; i < BLIND_QUESTIONS.length; i++) {
      item = BLIND_QUESTIONS[i];
      if (item && item.id && item.workId && item.text && findWork(item.workId)) {
        out.push({ key: item.id, workId: item.workId, text: item.text });
      }
    }
    return out;
  }
  function pickBlindQuestion(avoidKey) {
    var fresh = [], fallback = [], i, list;
    for (i = 0; i < pool.length; i++) {
      if (pool[i].key === avoidKey) continue;
      if (quizState.seen.indexOf(pool[i].key) === -1) fresh.push(pool[i]);
      else fallback.push(pool[i]);
    }
    list = fresh.length ? fresh : (fallback.length ? fallback : pool);
    if (!list.length) return null;
    return list[Math.floor(Math.random() * list.length)];
  }
  function shuffledWorkIds() {
    var arr = [], i, j, temp;
    for (i = 0; i < works.length; i++) arr.push(works[i].id);
    for (i = arr.length - 1; i > 0; i--) {
      j = Math.floor(Math.random() * (i + 1));
      temp = arr[i]; arr[i] = arr[j]; arr[j] = temp;
    }
    return arr;
  }
  function findWork(workId) {
    var i;
    for (i = 0; i < works.length; i++) if (works[i].id === workId) return works[i];
    return null;
  }
  function renderBlindOptions() {
    var i, work, btn, img, label;
    blindOptions.textContent = "";
    for (i = 0; i < optionOrder.length; i++) {
      work = findWork(optionOrder[i]);
      if (!work) continue;
      btn = document.createElement("button");
      btn.type = "button";
      btn.className = "blind-option";
      btn.setAttribute("data-work-id", work.id);
      img = document.createElement("img");
      img.src = work.cover;
      img.alt = "";
      img.setAttribute("aria-hidden", "true");
      label = document.createElement("span");
      label.textContent = "《" + work.title + "》";
      btn.appendChild(img);
      btn.appendChild(label);
      btn.addEventListener("click", (function (workId) {
        return function () { answerBlindQuestion(workId); };
      })(work.id));
      blindOptions.appendChild(btn);
    }
  }
  function startBlindQuestion(avoidKey) {
    currentQuestion = pickBlindQuestion(avoidKey);
    answered = false;
    lastPickedWorkId = "";
    optionOrder = shuffledWorkIds();
    renderBlindQuiz();
  }
  function answerBlindQuestion(workId) {
    if (answered || !currentQuestion) return;
    answered = true;
    lastPickedWorkId = workId;
    var correct = workId === currentQuestion.workId,
        answerWork = findWork(currentQuestion.workId),
        buttons = blindOptions.querySelectorAll(".blind-option"), i, btn;
    quizState.total++;
    if (correct) {
      quizState.correct++;
      quizState.streak++;
      if (quizState.streak > quizState.bestStreak) quizState.bestStreak = quizState.streak;
    } else quizState.streak = 0;
    quizState.seen.push(currentQuestion.key);
    if (quizState.seen.length > 120) quizState.seen = quizState.seen.slice(-120);
    saveBlindStats();
    renderBlindRank();
    for (i = 0; i < buttons.length; i++) {
      btn = buttons[i];
      btn.disabled = true;
      if (btn.getAttribute("data-work-id") === currentQuestion.workId) btn.classList.add("is-correct");
      else if (btn.getAttribute("data-work-id") === workId) btn.classList.add("is-wrong");
    }
    blindFeedback.textContent = correct
      ? "答对了！这道题的答案是《" + (answerWork ? answerWork.title : currentQuestion.workId) + "》 · 当前连对 " + quizState.streak + " 题。"
      : "差一点，这道题的答案是《" + (answerWork ? answerWork.title : currentQuestion.workId) + "》 · 去听听看？";
    blindFeedback.className = "blind-feedback " + (correct ? "is-correct" : "is-wrong");
    blindQuestionNo.textContent = "第 " + (quizState.total + 1) + " 题";
    blindNextBtn.hidden = false;
    blindSkipBtn.hidden = true;
  }
  function renderBlindQuiz() {
    if (!blindPanel) return;
    if (!quizState) quizState = loadBlindStats();
    pool = buildBlindPool();
    renderBlindRank();
    if (currentQuestion) {
      var stillExists = false, i;
      for (i = 0; i < pool.length; i++) if (pool[i].key === currentQuestion.key) { stillExists = true; break; }
      if (!stillExists) { currentQuestion = null; answered = false; lastPickedWorkId = ""; }
    }
    if (!currentQuestion) {
      currentQuestion = pickBlindQuestion();
      answered = false;
      lastPickedWorkId = "";
      optionOrder = shuffledWorkIds();
    }
    if (!optionOrder.length) optionOrder = shuffledWorkIds();
    blindQuestionNo.textContent = "第 " + (quizState.total + 1) + " 题";
    blindPoolInfo.textContent = "原创题库 " + pool.length + " 题 · 六张作品";
    blindQuote.textContent = currentQuestion.text;
    blindQuoteMeta.textContent = answered ? "已揭晓 · 正确答案见下方" : "从六张作品里选出它指向的那一张";
    renderBlindOptions();
    if (answered) {
      var buttons = blindOptions.querySelectorAll(".blind-option"), j, id;
      for (j = 0; j < buttons.length; j++) {
        buttons[j].disabled = true;
        id = buttons[j].getAttribute("data-work-id");
        if (id === currentQuestion.workId) buttons[j].classList.add("is-correct");
        else if (id === lastPickedWorkId) buttons[j].classList.add("is-wrong");
      }
      blindNextBtn.hidden = false;
      blindSkipBtn.hidden = true;
    } else {
      blindFeedback.textContent = "";
      blindFeedback.className = "blind-feedback";
      blindNextBtn.hidden = true;
      blindSkipBtn.hidden = false;
    }
  }
  window.renderBlindQuiz = renderBlindQuiz;
  window.getBlindQuizSnapshot = function () {
    return {
      stats: quizState,
      question: currentQuestion,
      order: optionOrder.slice(),
      answered: answered,
      poolSize: pool.length
    };
  };

  if (blindPanel) {
    blindSkipBtn.addEventListener("click", function () { startBlindQuestion(currentQuestion ? currentQuestion.key : ""); });
    blindNextBtn.addEventListener("click", function () { startBlindQuestion(currentQuestion ? currentQuestion.key : ""); });
    blindResetBtn.addEventListener("click", function () {
      if (!window.confirm("确定要清空你的盲评战绩吗？")) return;
      quizState = { owner: blindOwner(), correct: 0, total: 0, streak: 0, bestStreak: 0, seen: [] };
      saveBlindStats();
      startBlindQuestion(currentQuestion ? currentQuestion.key : "");
      showToast("盲评战绩已重置");
    });
    renderBlindQuiz();
  }

  // 导出云端原始 JSON：只读 GET，不触发任何 PUT
  if (exportBtn) {
    exportBtn.addEventListener("click", function () {
      var originalText = exportBtn.textContent;
      exportBtn.disabled = true;
      exportBtn.textContent = "正在读取云端…";
      function fetchRaw(timeoutMs) {
        return cloudRequestWithTimeout(CLOUD_REVIEW_URL + "?t=" + Date.now(),
          { method: "GET", cache: "no-store" }, timeoutMs);
      }
      fetchRaw(15000).catch(function () { return fetchRaw(20000); }).then(function (data) {
        var text = JSON.stringify(data, null, 2),
            blob = new Blob([text], { type: "application/json;charset=utf-8" }),
            url = URL.createObjectURL(blob),
            link = document.createElement("a"),
            now = new Date(), pad = function (n) { return n < 10 ? "0" + n : String(n); };
        link.href = url;
        link.download = "lexie-archive-backup-" + now.getFullYear() + pad(now.getMonth() + 1) + pad(now.getDate()) + "-" + pad(now.getHours()) + pad(now.getMinutes()) + ".json";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        showToast("已导出云端备份 · " + Math.max(1, Math.round(blob.size / 1024)) + " KB");
      }).catch(function (error) {
        console.warn("导出云端数据失败", error);
        showToast("云端读取失败，请稍后重试", null, null, null, 5000);
      }).then(function () {
        exportBtn.disabled = false;
        exportBtn.textContent = originalText;
      });
    });
  }

  // 导入云端原始 JSON：格式校验 + 差异提示 + 二次确认 + 整站覆盖
  var importBtn = document.getElementById("importCloudJsonBtn"),
      importInput = document.getElementById("importCloudJsonInput"),
      importStatus = document.getElementById("importCloudJsonStatus"),
      IMPORT_BUCKETS = [
        "submissions", "replies", "notes", "noteLikes", "noteReplies",
        "pkResults", "pkSpeeches", "pkSpeechLikes", "pkSpeechReplies",
        "personaShares", "personaAffirms", "personaReplies",
        "checkins", "trackLikes"
      ];

  function setImportStatus(text, tone) {
    if (!importStatus) return;
    importStatus.textContent = text || "";
    if (tone) importStatus.setAttribute("data-tone", tone);
    else importStatus.removeAttribute("data-tone");
  }
  function formatImportTime(stamp) {
    var n = Number(stamp) || 0;
    if (!n) return "未知时间";
    var d = new Date(n), pad = function (x) { return x < 10 ? "0" + x : String(x); };
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + " " + pad(d.getHours()) + ":" + pad(d.getMinutes());
  }
  function jsonByteSize(value) {
    var text = JSON.stringify(value);
    return {
      text: text,
      bytes: typeof TextEncoder === "function" ? new TextEncoder().encode(text).length : text.length
    };
  }
  function countImportRecords(data) {
    var total = 0, i, key, bucket;
    for (i = 0; i < IMPORT_BUCKETS.length; i++) {
      bucket = data && data[IMPORT_BUCKETS[i]];
      if (!bucket || typeof bucket !== "object") continue;
      for (key in bucket) {
        if (Object.prototype.hasOwnProperty.call(bucket, key)) total++;
      }
    }
    return total;
  }
  function describeImportSnapshot(data, stampOverride) {
    var size = jsonByteSize(data);
    return formatImportTime(stampOverride === undefined ? data.updatedAt : stampOverride) +
      " · " + (size.bytes / 1024).toFixed(1) + " KB · " + countImportRecords(data) + " 条记录";
  }
  function validateImportText(rawText) {
    var parsed, i, key, known = 0, size, payload, rawStamp;
    try { parsed = JSON.parse(rawText); } catch (error) { throw new Error("文件不是有效的 JSON 格式"); }
    if (!parsed || typeof parsed !== "object" || parsed instanceof Array) throw new Error("备份顶层结构不是对象");
    for (i = 0; i < IMPORT_BUCKETS.length; i++) {
      key = IMPORT_BUCKETS[i];
      if (Object.prototype.hasOwnProperty.call(parsed, key)) {
        known++;
        if (!parsed[key] || typeof parsed[key] !== "object" || parsed[key] instanceof Array) {
          throw new Error("备份字段 " + key + " 结构异常");
        }
      }
    }
    if (known < 2) throw new Error("这不是本站导出的云端备份文件");
    rawStamp = Number(parsed.updatedAt) || 0;
    payload = normalizeCloudData(parsed);
    payload.updatedAt = Math.max(Date.now(), rawStamp);
    size = jsonByteSize(payload);
    if (size.bytes > CLOUD_MAX_BYTES) throw new Error("备份恢复后超过 96 KB 容量保护线");
    if (!cloudDataHasContent(payload)) throw new Error("备份内容为空，拒绝覆盖云端");
    return { payload: payload, size: size, rawStamp: rawStamp };
  }
  function replaceLocalCloudState(data) {
    cloudSubmissions = data.submissions;
    cloudReplies = data.replies;
    cloudNotes = data.notes;
    cloudNoteLikes = data.noteLikes;
    cloudNoteReplies = data.noteReplies;
    cloudPkResults = data.pkResults;
    cloudPkSpeeches = data.pkSpeeches;
    cloudPkSpeechLikes = data.pkSpeechLikes;
    cloudPkSpeechReplies = data.pkSpeechReplies;
    cloudPersonaShares = data.personaShares;
    cloudPersonaAffirms = data.personaAffirms;
    cloudPersonaReplies = data.personaReplies;
    cloudCheckins = data.checkins;
    cloudTrackLikes = data.trackLikes;
    cloudDirty = false;
    cloudSyncQueued = false;
    pruneOldTombstones();
    renderAllRatingViews();
  }
  function waitCloudIdle() {
    return new Promise(function (resolve) {
      var tries = 0;
      (function step() {
        if (!cloudSyncBusy || ++tries > 40) { resolve(); return; }
        window.setTimeout(step, 100);
      })();
    });
  }
  function handleImportFile(file) {
    if (!file) return;
    importInProgress = true;
    setImportStatus("正在校验备份文件…", "muted");
    var reader = new FileReader();
    reader.onerror = function () {
      importInProgress = false;
      setImportStatus("文件读取失败，请重试", "error");
    };
    reader.onload = function () {
      var checked;
      try { checked = validateImportText(String(reader.result || "")); }
      catch (error) {
        importInProgress = false;
        setImportStatus("导入失败：" + error.message, "error");
        showToast("导入失败：" + error.message, null, null, null, 6000);
        return;
      }
      waitCloudIdle().then(function () {
        return cloudRequestWithTimeout(CLOUD_REVIEW_URL + "?t=" + Date.now(),
          { method: "GET", cache: "no-store" }, 15000);
      }).then(function (liveRaw) {
        var live = normalizeCloudData(liveRaw);
        var message = "即将用备份文件覆盖全站云端数据，此操作不可撤销。\n\n" +
          "备份文件：" + file.name + "\n" +
          "备份内容：" + describeImportSnapshot(checked.payload, checked.rawStamp) + "\n" +
          "当前云端：" + describeImportSnapshot(live) + "\n\n" +
          "确认后所有访客刷新页面将看到备份中的数据；若有人本地暂存了未同步内容，之后仍可能自动合并回云端。";
        if (!window.confirm(message)) {
          importInProgress = false;
          setImportStatus("已取消导入，云端数据未改动", "muted");
          return null;
        }
        setImportStatus("正在写入云端…", "muted");
        return cloudWriteReviews(checked.payload).then(function () {
          replaceLocalCloudState(checked.payload);
          setCloudSyncStatus("saved", "已从备份恢复 · 所有人可见");
          setImportStatus("恢复成功 · " + describeImportSnapshot(checked.payload, checked.rawStamp), "");
          showToast("云端数据已从备份恢复");
        });
      }).catch(function (error) {
        console.warn("导入云端备份失败", error);
        setImportStatus("导入失败：" + (error && error.message ? error.message : "云端写入失败，请稍后重试"), "error");
        showToast("导入失败，云端数据未改动", null, null, null, 6000);
      }).then(function () {
        importInProgress = false;
      });
    };
    reader.readAsText(file, "utf-8");
  }
  if (importBtn && importInput) {
    importBtn.addEventListener("click", function () { importInput.value = ""; importInput.click(); });
    importInput.addEventListener("change", function () { handleImportFile(importInput.files && importInput.files[0]); });
  }
})();

