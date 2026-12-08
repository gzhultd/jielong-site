import type { Dict } from "./types";

export const zh: Dict = {
  htmlLang: "zh-CN",
  meta: {
    home: {
      title: "接龙 Jielong — 新西兰商家的社群接龙平台",
      description:
        "新西兰社群，就用新接龙。发布接龙，从微信群收集订单，统一备货，再配送或在自提点发放——专为新西兰商家打造，社群接龙、团购都适用。",
    },
    pricing: {
      title: "价格 — 接龙 Jielong",
      description: "Jielong 接龙的透明定价。免费开始，随接龙规模增长再升级。",
    },
  },
  logo: { edition: "新西兰版" },
  nav: {
    links: [
      { href: "/#how-it-works", label: "流程" },
      { href: "/#features", label: "功能" },
      { href: "/pricing", label: "价格" },
      { href: "/#faq", label: "常见问题" },
    ],
    merchantLogin: "商户登录",
    startFree: "免费开始",
    openMenu: "打开菜单",
    menuTitle: "Jielong — 新西兰版",
    switchLabel: "EN",
    switchAria: "Switch to English",
  },
  hero: {
    badge: "专为新西兰社群接龙打造",
    titleLine1: "发布接龙，集中收单。",
    titleLine2: "截单备货，统一交付。",
    body: "Jielong（接龙）让新西兰商家的社群接单更简单。发布限时接龙，买家在线下单并完成付款；截单后统一备货、统一交付，从发布到交付，一条接龙轻松搞定。",
    startFree: "免费开始",
    viewPricing: "查看价格",
    note: "免费开始 · 无需绑定银行卡 · 银行转账或 Online EFTPOS",
    alt: "Jielong 商户后台首页——待处理订单、累计入账、近期接龙走势",
    altPhone: "买家在手机上选好商品，购物车显示已选数量和优惠金额",
  },
  howItWorks: {
    title: "接龙怎么玩",
    subtitle: "从发布到交付，四步完成。",
    stepLabel: "第 {n} 步",
    steps: [
      {
        title: "发布接龙",
        description:
          "设置商品、优惠、自提点、配送区域和截单时间，一次完成。",
        icon: "CalendarClock",
      },
      {
        title: "收集订单",
        description:
          "分享链接或二维码。买家在线下单、付款，订单自动汇总。",
        icon: "Users",
      },
      {
        title: "统一备货",
        description:
          "截单后自动生成备货清单，按商品汇总数量，照单备货。",
        icon: "ClipboardList",
      },
      {
        title: "自提或配送",
        description:
          "买家选择自提或配送，并获得对应的时间和地点。到时间自动收到短信提醒。",
        icon: "Truck",
      },
    ],
  },
  showcase: {
    title: "产品预览",
    body: "商户后台和买家下单页面，都是 Jielong 的真实界面。",
    merchantHeading: "商户视角：备货、收款、管理，一目了然",
    merchantBody: "截单后自动汇总，商品数量、订单和付款状态都在后台。",
    merchantShots: [
      {
        caption: "订单汇总：按自提点和商品统计数量",
        alt: "商户后台的订单汇总页面，按自提点统计订单数和金额，并列出每款商品的数量",
      },
      {
        caption: "接龙订单：确认付款、筛选、打印",
        alt: "商户后台的接龙订单列表，显示买家、商品、自提点、金额和付款状态",
      },
      {
        caption: "接龙编辑器：富文本、图片、商品和优惠",
        alt: "商户后台的接龙编辑器，包含标题、详细介绍的富文本编辑和开始结束时间",
      },
      {
        caption: "商品库：保存商品、价格和图片，随时加入接龙",
        alt: "商户后台的商品库，按分类列出带图片的商品和价格",
      },
    ],
    buyerHeading: "买家视角：微信里点开链接就能下单",
    buyerBody: "不用安装 App，浏览无需登录；下单时用微信账号一键登录。",
    buyerShots: [
      {
        caption: "接龙页：倒计时、商品一览",
        alt: "买家看到的接龙页面，包含标题、截止倒计时、商品一览和详细介绍",
      },
      {
        caption: "选商品：库存、优惠一目了然",
        alt: "买家在商品列表选购，显示剩余库存、优惠活动和购物车合计",
      },
      {
        caption: "确认订单：选择自提或配送",
        alt: "买家确认订单页面，列出商品清单、优惠金额和自提点选择",
      },
      {
        caption: "付款：银行转账并上传截图",
        alt: "买家付款页面，显示应付金额、商户收款账户信息和上传付款截图的入口",
      },
    ],
  },
  features: {
    title: "接龙所需的一切",
    body: "从发布接龙、收集订单，到备货、收款和交付，Jielong 围绕社群接龙的真实运作方式而设计。",
    items: [
      {
        title: "接龙编辑器",
        description:
          "富文本编辑，支持图片、草稿和发布前预览。编辑时看到的，就是买家最终看到的页面。",
        icon: "FileEdit",
      },
      {
        title: "商品库",
        description:
          "建立可重复使用的商品库，保存价格、库存和分类；临时商品也可以直接添加到单次接龙中。",
        icon: "Package",
      },
      {
        title: "自提点与派送区域",
        description:
          "设置多个自提点、地图位置和每日取货时段；派送区域可设置起送金额和运费。还可按自提点打印订单清单，方便现场核对。",
        icon: "MapPin",
      },
      {
        title: "备货汇总",
        description:
          "截止后，订单自动按商品汇总数量。每款要做多少、备多少，一目了然，无需手动统计。",
        icon: "ClipboardList",
      },
      {
        title: "银行转账与 Online EFTPOS",
        description:
          "支持银行转账并上传付款截图，也支持 Pro 套餐的 Online EFTPOS。买家可在自己的银行 App 中完成授权，付款后订单自动确认。两种方式均无刷卡手续费。",
        icon: "Landmark",
      },
      {
        title: "为微信分享而生",
        description:
          "每个接龙自动生成专属链接和二维码，可直接发进微信群，并支持编辑分享文案和自定义分享卡片。买家在微信内打开即可下单，用微信号一键登录，无需注册，也无需安装 App。",
        icon: "Share2",
      },
      {
        title: "组合商品与优惠",
        description:
          "礼盒可支持每盒自选口味或盲盒；设置多档优惠、置顶主推商品，还可发起需要买家上传截图的小红书促销活动。",
        icon: "Gift",
      },
      {
        title: "商户后台",
        description:
          "查看入账趋势、自提点统计和热门商品，支持订单筛选与 CSV 导出。每个商户还拥有一个公开主页，用于展示近期接龙。",
        icon: "LineChart",
      },
      {
        title: "买家下单体验",
        description:
          "实时截单倒计时、剩余库存、购物车预览，以及带编号的接龙记录，让下单过程更清晰、更有信任感。「我的接龙」还会保留历史订单和常购商品，方便再次下单。",
        icon: "ShoppingBasket",
      },
    ],
  },
  comparison: {
    heading: "接龙，而不只是预订",
    closing: "先收单，再备货。\n把零散订单，变成一张清晰的备货清单。",
    colGeneric: "普通预订工具",
    colJielong: "Jielong",
    rows: [
      {
        label: "下单方式",
        generic: "随时下单，来一单做一单",
        jielong: "限时窗口，统一批量交付",
      },
      {
        label: "备货计划",
        generic: "需要自己统计数量",
        jielong: "自动生成按商品的备货汇总",
      },
      {
        label: "取货地点",
        generic: "通常只有一个门店",
        jielong: "多个自提点和派送区域，各有自己的时间段",
      },
      {
        label: "付款方式",
        generic: "刷卡支付，手续费约 2–3%",
        jielong: "银行转账或 Online EFTPOS（Pro）——无刷卡手续费",
      },
    ],
  },
  faq: {
    title: "常见问题",
    items: [
      {
        question: "接龙没有达到我的最低数量怎么办？",
        answer:
          "一切由你掌控——不会自动开工。截止后查看订单汇总，你可以选择照常履约、延长接龙时间，或取消并为受影响的订单退款。",
      },
      {
        question: "付款是怎么进行的？",
        answer:
          "默认情况下，买家通过银行转账付款到你的账户——付款页面会显示你的账户信息并带有一键复制按钮——并上传截图作为凭证，由你在订单列表中确认。Pro 套餐还支持 Online EFTPOS：买家在自己的银行 App 中授权付款，订单自动标记为已付。无论哪种方式，我们都不会保存银行卡信息，也没有刷卡手续费。",
      },
      {
        question: "可以同时进行多个接龙吗？",
        answer:
          "可以。每个接龙都有自己的时间窗口、商品和自提点，所以你可以并行开多个——比如每周固定的主打商品，加上一次性的节日特供。",
      },
      {
        question: "买家错过截止时间怎么办？",
        answer:
          "截止时间过后 2 天内，你可以重新开启已结束的接龙接受补单，也可以随时提前结束进行中的接龙。买家重新打开链接时，会收到未付款订单的提醒。",
      },
      {
        question: "买家可以在同一个接龙下多次下单吗？",
        answer:
          "可以——买家可以在同一个接龙下下多个订单，你的备货汇总会按商品把所有订单合并统计。",
      },
      {
        question: "我需要自己的网站或 App 吗？",
        answer:
          "不需要。你只需发布接龙并分享一个链接——它可以直接在浏览器中打开，包括微信和 WhatsApp 的内置浏览器，买家无需安装任何 App。",
      },
      {
        question: "以后可以更换套餐吗？",
        answer:
          "可以，随时可在商户后台升级或降级。变更从下一个计费周期起生效。",
      },
      {
        question: "有合约或绑定期吗？",
        answer:
          "任何套餐都没有绑定期。Starter 永久免费；Growth 和 Pro 按月或按年计费，可随时取消。",
      },
    ],
  },
  cta: {
    title: "免费发布你的第一场接龙",
    body: "几分钟完成设置，开始你的第一场接龙。",
    startFree: "免费开始",
    viewPricing: "查看价格",
  },
  pricing: {
    title: "选择适合你的套餐",
    body: "所有套餐都包含银行转账收款、接龙编辑器和备货汇总。接龙越开越多时再升级即可。",
    monthly: "月付",
    yearly: "年付",
    save: "省 20%",
    toggleAria: "切换年付价格",
    mostPopular: "最受欢迎",
    perMonth: " / 月",
    plans: [
      {
        id: "starter",
        name: "Starter",
        tagline: "适合刚起步的前几场接龙",
        monthlyPrice: 0,
        yearlyPrice: 0,
        cta: "免费开始",
        features: [
          "每月最多 3 场接龙",
          "每场接龙最多 10 个订单",
          "1 个自提点",
          "商品库与富文本编辑器",
          "银行转账收款，支持上传付款截图",
          "邮件支持",
        ],
      },
      {
        id: "growth",
        name: "Growth",
        tagline: "适合每周开接龙的商家",
        monthlyPrice: 79,
        yearlyPrice: 63,
        highlighted: true,
        cta: "选择 Growth",
        features: [
          "不限接龙数量和订单数量",
          "不限自提点和时间段",
          "派送区域与起送金额规则",
          "草稿、预览与复制接龙",
          "订单与备货汇总导出",
          "自提与配送到达短信通知",
          "优先邮件与在线客服支持",
        ],
      },
      {
        id: "pro",
        name: "Pro",
        tagline: "适合多员工、多站点运营",
        monthlyPrice: 149,
        yearlyPrice: 119,
        cta: "选择 Pro",
        features: [
          "包含 Growth 的全部功能",
          "Online EFTPOS 收款，自动确认",
          "多个员工账号与角色",
          "自定义品牌下单链接",
          "高级销售与备货报表",
          "专属上线指导",
          "电话支持",
        ],
      },
    ],
    contact: {
      message: "我想了解 Jielong {plan} 套餐（{detail}）。",
      free: "免费",
      paid: "NZ${price}/月，{billing}",
      billedMonthly: "按月计费",
      billedYearly: "按年计费",
    },
    addOns: {
      title: "附加服务",
      body: "任何套餐都可选购的一次性或可选附加服务。",
      items: [
        {
          name: "自定义域名",
          price: "$249 一次性",
          description:
            "把你自己的域名（如 order.yourbrand.co.nz）指向你的 Jielong 接龙。",
        },
        {
          name: "品牌分享卡片",
          price: "$149 一次性",
          description:
            "在买家于微信和 WhatsApp 看到的链接预览中，展示你的 logo 和品牌色。",
        },
        {
          name: "额外员工席位",
          price: "$15 / 席位 / 月",
          description: "在套餐包含的席位之外，增加更多商户登录账号。",
        },
      ],
    },
  },
  footer: {
    tagline: "为新西兰商家打造的接龙平台，让发布、收单、备货和交付变得更简单。",
    columns: [
      {
        heading: "产品",
        links: [
          { label: "流程", href: "/#how-it-works" },
          { label: "功能", href: "/#features" },
          { label: "价格", href: "/pricing" },
          { label: "常见问题", href: "/#faq" },
        ],
      },
      {
        heading: "公司",
        links: [
          { label: "关于 GZhu Limited", href: "https://www.gzhu.co.nz" },
          { label: "联系我们", href: "mailto:info@gzhu.co.nz" },
          { label: "客户支持", href: "mailto:info@gzhu.co.nz" },
        ],
      },
      {
        heading: "法律条款",
        links: [
          { label: "隐私政策", href: "#" },
          { label: "商户条款", href: "#" },
          { label: "买家条款", href: "#" },
        ],
      },
    ],
    copyrightBefore: "© {year} Jielong · ",
    company: "GZhu Limited",
    copyrightAfter: " 旗下产品",
    pricingNote: "新西兰元定价 · Pacific/Auckland",
  },
};
