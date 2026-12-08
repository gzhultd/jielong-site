import type { Dict } from "./types";

export const en: Dict = {
  htmlLang: "en",
  meta: {
    home: {
      title: "接龙 Jielong — Group Ordering for NZ Merchants",
      description:
        "新西兰社群，就用新接龙. Open a group order, collect orders from your WeChat group, prepare everything in one batch, then deliver or hand out at pickup. Group order and group buy software built for New Zealand merchants.",
    },
    pricing: {
      title: "Pricing — 接龙 Jielong",
      description:
        "Simple, transparent pricing for running group orders on Jielong. Start free, upgrade as your orders grow.",
    },
  },
  logo: { edition: "NZ Edition" },
  nav: {
    links: [
      { href: "/#how-it-works", label: "How it works" },
      { href: "/#features", label: "Features" },
      { href: "/pricing", label: "Pricing" },
      { href: "/#faq", label: "FAQ" },
    ],
    merchantLogin: "Merchant login",
    startFree: "Start free",
    openMenu: "Open menu",
    menuTitle: "Jielong — NZ Edition",
    switchLabel: "中文",
    switchAria: "切换到中文",
  },
  hero: {
    badge: "Built for NZ community group orders",
    titleLine1: "Take orders together.",
    titleLine2: "Prepare them once.",
    body: "Jielong (接龙) is a group ordering platform for New Zealand merchants. Open a group order, let customers order and pay individually before the cut-off, then prepare and fulfil everything together.",
    startFree: "Start free",
    viewPricing: "View pricing",
    note: "Free to start · No card required · Bank transfer or Online EFTPOS",
    alt: "The Jielong merchant dashboard — pending orders, total revenue, and a trend of recent group orders",
    altPhone: "A customer picking products on a phone, with the cart showing the item count and discount",
  },
  howItWorks: {
    title: "How a group order works",
    subtitle: "Four steps from opening a window to handing over the last order.",
    stepLabel: "Step {n}",
    steps: [
      {
        title: "Open a group order",
        description:
          "Set up everything in one place: details and photos, products, promotions, pickup points and delivery zones — then set an order deadline.",
        icon: "CalendarClock",
      },
      {
        title: "Collect orders",
        description:
          "Share one link or QR code. Customers order within the window, choose pickup or delivery, and pay by bank transfer or Online EFTPOS — no guesswork on quantities.",
        icon: "Users",
      },
      {
        title: "Batch-produce",
        description:
          "When the window closes, see every order rolled up into one production sheet: totals per product, ready for the kitchen.",
        icon: "ClipboardList",
      },
      {
        title: "Pick up or deliver",
        description:
          "Set multiple pickup points and delivery zones with their own time windows. Customers see exactly where and when, and get an SMS when their order is ready.",
        icon: "Truck",
      },
    ],
  },
  showcase: {
    title: "See it in action",
    body: "The real merchant console and customer ordering pages. The product interface is in Chinese.",
    merchantHeading: "For merchants: prepare, collect, and manage in one place",
    merchantBody:
      "When the window closes, quantities, orders, and payment status are already summarised.",
    merchantShots: [
      {
        caption: "Order summary: totals per pickup point and per product",
        alt: "Merchant console order summary, with order counts and totals per pickup point and the quantity of each product",
      },
      {
        caption: "Orders: confirm payment, filter, print",
        alt: "Merchant console order list showing customer, products, pickup point, amount, and payment status",
      },
      {
        caption: "Editor: rich text, photos, products, and discounts",
        alt: "Merchant console group order editor with a title, a rich-text description, and start and end times",
      },
      {
        caption: "Catalogue: reusable products with prices and photos",
        alt: "Merchant console product catalogue listing products with photos and prices, grouped by category",
      },
    ],
    buyerHeading: "For customers: open the link in WeChat and order",
    buyerBody: "No app to install, no login to browse — customers sign in with WeChat when they order.",
    buyerShots: [
      {
        caption: "The group order page: countdown and menu",
        alt: "Customer view of a group order with the title, countdown to the deadline, product strip, and description",
      },
      {
        caption: "Pick products: stock and discounts at a glance",
        alt: "Customer choosing products, with remaining stock, a promotion, and the cart total",
      },
      {
        caption: "Confirm: choose pickup or delivery",
        alt: "Customer checkout page with the item list, discount, and pickup point selection",
      },
      {
        caption: "Pay by bank transfer and upload a screenshot",
        alt: "Customer payment page with the amount due, the merchant's bank details, and a screenshot upload",
      },
    ],
  },
  features: {
    title: "Everything you need to run a group order",
    body: "From the group order builder to the production summary, built around how group orders actually run.",
    items: [
      {
        title: "Group order builder",
        description:
          "Rich-text editor for group order details with inline images, save-as-draft, and a true customer preview before you publish.",
        icon: "FileEdit",
      },
      {
        title: "Product catalogue",
        description:
          "Keep a reusable catalogue with pricing, stock, and categories, or add one-off products straight on the group order page.",
        icon: "Package",
      },
      {
        title: "Pickup points & delivery zones",
        description:
          "Several pickup points with map previews and daily time windows, plus delivery zones with minimum-order rules and optional under-minimum fees. Print per-pickup-point order lists for your helpers.",
        icon: "MapPin",
      },
      {
        title: "Production summary",
        description:
          "Orders automatically roll up into a per-product total, so you know exactly how much to cook or pack — no manual tallying.",
        icon: "ClipboardList",
      },
      {
        title: "Bank transfer & Online EFTPOS",
        description:
          "Customers pay by direct bank transfer with a screenshot as proof, or — on the Pro plan — approve an Online EFTPOS payment in their own banking app and have it confirmed automatically. No card fees either way.",
        icon: "Landmark",
      },
      {
        title: "Built for sharing",
        description:
          "Every group order gets a link and QR code you can post straight into your WeChat group, with an editable share text and a custom share card. Customers open it inside WeChat and sign in with one tap — no sign-up, no app install.",
        icon: "Share2",
      },
      {
        title: "Bundles & promotions",
        description:
          "Sell gift boxes with per-box flavour choice or blind boxes, stack multi-buy discounts, pin hero items to the top, and run Xiaohongshu promos with a customer screenshot.",
        icon: "Gift",
      },
      {
        title: "Merchant dashboard",
        description:
          "Income trend charts, per-pickup-point stats, popular products, and order filters with CSV export — plus a public merchant homepage showing your recent group orders.",
        icon: "LineChart",
      },
      {
        title: "Easy ordering for customers",
        description:
          "Live countdown, remaining-stock counts, a cart preview, a numbered Jielong order list for social proof, and a personal My Jielong page with frequently bought items.",
        icon: "ShoppingBasket",
      },
    ],
  },
  comparison: {
    heading: "More than pre-orders. Built for batching.",
    body: "Most pre-order tools handle orders one at a time. Jielong brings everyone into one time-limited ordering window. When it closes, you know exactly what to prepare and where it needs to go — so you can produce once and fulfil everyone together.",
    colGeneric: "Generic pre-order tools",
    colJielong: "Jielong",
    rows: [
      {
        label: "Ordering model",
        generic: "Order anytime, fulfilled as it comes in",
        jielong: "Time-limited window, fulfilled as one batch",
      },
      {
        label: "Production planning",
        generic: "You track quantities yourself",
        jielong: "Automatic per-product production summary",
      },
      {
        label: "Pickup locations",
        generic: "Usually one storefront",
        jielong:
          "Multiple pickup points and delivery zones, each with own time windows",
      },
      {
        label: "Payments",
        generic: "Card processing, ~2–3% fees",
        jielong: "Bank transfer or Online EFTPOS (Pro) — no card fees",
      },
    ],
  },
  faq: {
    title: "Frequently asked questions",
    items: [
      {
        question: "What happens if a group order doesn't hit my minimum quantity?",
        answer:
          "You're always in control — nothing produces automatically. Review the order summary when the window closes, and either fulfil, extend the window, or cancel and refund affected orders.",
      },
      {
        question: "How does payment work?",
        answer:
          "By default customers pay by direct bank transfer to your account — the payment page shows your details with copy buttons — and upload a screenshot as proof, which you confirm in the order list. Online EFTPOS is available on the Pro plan: customers approve the payment in their own banking app and the order is marked paid automatically. Either way no card details are stored and there are no card-processing fees.",
      },
      {
        question: "Can I run more than one group order at a time?",
        answer:
          "Yes. Each group order has its own window, products, and pickup points, so you can run several in parallel — for example a weekly staple alongside a one-off seasonal batch.",
      },
      {
        question: "What if a customer misses the deadline?",
        answer:
          "You can reopen an ended group order for late orders within 2 days, or end an ongoing one early whenever you like. Customers who reopen the link are reminded of any unpaid orders.",
      },
      {
        question: "Can customers order more than once in the same group order?",
        answer:
          "Yes — a customer can place multiple orders in one group order, and your production summary aggregates across all of them per product.",
      },
      {
        question: "Do I need a website or app of my own?",
        answer:
          "No. You publish a group order and share one link — it opens directly in a browser, including inside WeChat and WhatsApp webviews, with no app install required for customers.",
      },
      {
        question: "Can I change plans later?",
        answer:
          "Yes, upgrade or downgrade at any time from your merchant console. Changes apply from your next billing cycle.",
      },
      {
        question: "Is there a contract or lock-in?",
        answer:
          "No lock-in on any plan. Starter is free indefinitely; Growth and Pro are billed monthly or yearly and can be cancelled anytime.",
      },
    ],
  },
  cta: {
    title: "Run your first group order for free",
    body: "Open a group order in minutes. No card required to start.",
    startFree: "Start free",
    viewPricing: "View pricing",
  },
  pricing: {
    title: "Choose the plan that fits your group orders",
    body: "Every plan includes bank-transfer payments, the group order builder, and the production summary. Upgrade as you run more group orders.",
    monthly: "Monthly",
    yearly: "Yearly",
    save: "Save 20%",
    toggleAria: "Toggle yearly pricing",
    mostPopular: "Most popular",
    perMonth: " / month",
    plans: [
      {
        id: "starter",
        name: "Starter",
        tagline: "For your first few group orders",
        monthlyPrice: 0,
        yearlyPrice: 0,
        cta: "Start free",
        features: [
          "Up to 3 group orders / month",
          "Up to 10 customer orders per group order",
          "1 pickup point",
          "Product catalogue & rich-text editor",
          "Bank-transfer payments with proof upload",
          "Email support",
        ],
      },
      {
        id: "growth",
        name: "Growth",
        tagline: "For merchants running weekly group orders",
        monthlyPrice: 79,
        yearlyPrice: 63,
        highlighted: true,
        cta: "Choose Growth",
        features: [
          "Unlimited group orders & customer orders",
          "Unlimited pickup points & time slots",
          "Delivery zones with minimum-order rules",
          "Draft, preview & duplicate group orders",
          "Order & production summary exports",
          "SMS notifications for pickup & delivery arrival",
          "Priority email & chat support",
        ],
      },
      {
        id: "pro",
        name: "Pro",
        tagline: "For multi-staff and multi-site operations",
        monthlyPrice: 149,
        yearlyPrice: 119,
        cta: "Choose Pro",
        features: [
          "Everything in Growth",
          "Online EFTPOS payments with automatic confirmation",
          "Multiple staff accounts & roles",
          "Custom branded ordering link",
          "Advanced sales & production reports",
          "Dedicated onboarding",
          "Phone support",
        ],
      },
    ],
    contact: {
      message: "I'm interested in the Jielong {plan} plan ({detail}).",
      free: "free",
      paid: "NZ${price}/month, billed {billing}",
      billedMonthly: "monthly",
      billedYearly: "yearly",
    },
    addOns: {
      title: "Add-ons",
      body: "One-time or optional add-ons available on any plan.",
      items: [
        {
          name: "Custom domain",
          price: "$249 one-time",
          description:
            "Point your own domain (e.g. order.yourbrand.co.nz) at your Jielong group orders.",
        },
        {
          name: "Branded share cards",
          price: "$149 one-time",
          description:
            "Your logo and colours on the link preview customers see in WeChat and WhatsApp.",
        },
        {
          name: "Extra staff seats",
          price: "$15 / seat / month",
          description: "Add more merchant logins beyond your plan's included seats.",
        },
      ],
    },
  },
  footer: {
    tagline:
      "Group ordering for New Zealand merchants — open a group order, collect orders, prepare once, deliver together.",
    columns: [
      {
        heading: "Product",
        links: [
          { label: "How it works", href: "/#how-it-works" },
          { label: "Features", href: "/#features" },
          { label: "Pricing", href: "/pricing" },
          { label: "FAQ", href: "/#faq" },
        ],
      },
      {
        heading: "Company",
        links: [
          { label: "About GZhu Limited", href: "https://www.gzhu.co.nz" },
          { label: "Contact", href: "mailto:info@gzhu.co.nz" },
          { label: "Support", href: "mailto:info@gzhu.co.nz" },
        ],
      },
      {
        heading: "Legal",
        links: [
          { label: "Privacy policy", href: "#" },
          { label: "Merchant terms", href: "#" },
          { label: "Consumer terms", href: "#" },
        ],
      },
    ],
    copyrightBefore: "© {year} Jielong, a product of ",
    company: "GZhu Limited",
    copyrightAfter: ". Made for Aotearoa New Zealand.",
    pricingNote: "NZD pricing · Pacific/Auckland",
  },
};
