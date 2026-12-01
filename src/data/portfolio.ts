export type Language = 'bn' | 'en';

export type ProjectCategory = 'all' | 'web' | 'capcut' | 'ai-video';

export interface LocalizedText {
  bn: string;
  en: string;
}

export interface ProjectMetric {
  value: string;
  label: LocalizedText;
}

export interface PortfolioProject {
  id: string;
  featured?: boolean;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: LocalizedText;
  year: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  summary: LocalizedText;
  challenge: LocalizedText;
  solution: LocalizedText;
  architectureNote: LocalizedText;
  client: LocalizedText;
  role: LocalizedText;
  duration: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  stack: string[];
  metrics: ProjectMetric[];
  liveUrl: string;
  repoUrl: string;
}

export interface CapabilityItem {
  index: string;
  title: LocalizedText;
  description: LocalizedText;
  tools: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: LocalizedText;
  organization: LocalizedText;
  location: LocalizedText;
  summary: LocalizedText;
  highlights: LocalizedText[];
}

export interface TestimonialItem {
  id: string;
  quote: LocalizedText;
  author: LocalizedText;
  role: LocalizedText;
  organization: LocalizedText;
  outcome: LocalizedText;
}

export interface ProfileData {
  name: LocalizedText;
  role: LocalizedText;
  location: LocalizedText;
  email: string;
  availability: LocalizedText;
  portraitImage: string;
  portraitAlt: LocalizedText;
  portraitCaption: LocalizedText;
  heroHeadline: LocalizedText;
  heroLead: LocalizedText;
  aboutHeading: LocalizedText;
  aboutParagraphs: LocalizedText[];
  socialLinks: {
    label: string;
    handle: string;
    href: string;
  }[];
}

export const PROFILE_DATA: ProfileData = {
  name: {
    bn: 'আহানাব আবিদ',
    en: 'Ahanab Abid',
  },
  role: {
    bn: 'ওয়েব ডেভেলপার ও ভিডিও ক্রিয়েটর',
    en: 'Web Developer & Video Creator',
  },
  location: {
    bn: 'ঢাকা, বাংলাদেশ',
    en: 'Dhaka, Bangladesh',
  },
  email: 'khanahnafabidkhan@gmail.com',
  availability: {
    bn: 'নতুন প্রজেক্ট ও ফ্রিল্যান্স কাজের জন্য উন্মুক্ত',
    en: 'Available for web, editing & AI video projects',
  },
  portraitImage:
    '/assets/aistudio/WhatsApp_Image_2026-11-20_at_3.49.02_PM_95504b15.jpeg',
  portraitAlt: {
    bn: 'আহানাব আবিদ — ওয়েব ডেভেলপমেন্ট, ক্যাপকাট ও এআই ভিডিও ক্রিয়েশন',
    en: 'Ahanab Abid — Web Development, CapCut Editing & AI Video Creation',
  },
  portraitCaption: {
    bn: 'আহানাব আবিদ · ওয়েব ডেভেলপমেন্ট · ক্যাপকাট এডিট · এআই ভিডিও',
    en: 'Ahanab Abid · Web Development · CapCut Edit · AI Video',
  },
  heroHeadline: {
    bn: 'আধুনিক ওয়েব ডেভেলপমেন্ট, ক্যাপকাট ভিডিও এডিট এবং এআই ভিডিও ক্রিয়েশন।',
    en: 'Modern web development, CapCut video editing, and AI video creation.',
  },
  heroLead: {
    bn: 'আমি আহানাব আবিদ—ব্র্যান্ড ও ক্রিয়েটরদের জন্য দ্রুতগতির ওয়েবসাইট তৈরি, হাই-রিটেনশন ক্যাপকাট ভিডিও এডিটিং এবং আকর্ষণীয় এআই ভিডিও প্রোডাকশনে কাজ করি। পরিষ্কার ডিজাইন, নিখুঁত গল্পবলা এবং দর্শক ধরে রাখার কৌশলই আমার কাজের মূল শক্তি।',
    en: 'I am Ahanab Abid, helping brands and creators grow through responsive web development, high-retention CapCut video editing, and creative AI video production. Clean design, sharp pacing, and audience engagement drive every project.',
  },
  aboutHeading: {
    bn: 'কোড আর ক্রিয়েটিভ ভিজ্যুয়াল—দুটির সমন্বয়ে ব্র্যান্ডকে আলাদা পরিচিতি দেওয়াই আমার লক্ষ্য।',
    en: 'Combining clean web engineering with high-impact visual storytelling.',
  },
  aboutParagraphs: [
    {
      bn: 'একটি আধুনিক ব্যবসা বা কনটেন্ট ক্রিয়েটরের শুধু ভালো ওয়েবসাইটই নয়, সাথে দর্শকের মনোযোগ ধরে রাখার মতো মানসম্মত ভিডিও কনটেন্টও প্রয়োজন। আমি এক ছাদের নিচে ওয়েব ডেভেলপমেন্ট, ক্যাপকাট ভিডিও এডিটিং এবং এআই ভিডিও ক্রিয়েশন সার্ভিস দিয়ে থাকি।',
      en: 'Modern brands and creators need both fast, conversion-focused websites and scroll-stopping video content. I bring web development, CapCut editing, and AI video creation together in one streamlined workflow.',
    },
    {
      bn: 'প্রজেক্টের ধারণা থেকে শুরু করে চূড়ান্ত ডেলিভারি পর্যন্ত প্রতিটি ধাপে গুণগত মান, সময়ানুবর্তিতা এবং পরিষ্কার যোগাযোগ বজায় রাখি।',
      en: 'From initial concept to final launch or export, I focus on crisp execution, reliable turnaround times, and clear communication.',
    },
  ],
  socialLinks: [
    { label: 'GitHub', handle: 'github.com/ahanababid', href: 'https://github.com' },
    { label: 'LinkedIn', handle: 'linkedin.com/in/ahanababid', href: 'https://linkedin.com' },
    { label: 'YouTube / Reels', handle: '@ahanababid', href: 'https://youtube.com' },
  ],
};

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'finledger-analytics',
    featured: true,
    category: 'web',
    categoryLabel: { bn: 'ওয়েব ডেভেলপমেন্ট', en: 'Web Development' },
    year: '2026',
    title: {
      bn: 'ফিনলেজার — বিজনেস ড্যাশবোর্ড ও ওয়েব অ্যাপ্লিকেশন',
      en: 'FinLedger — Business Dashboard & Web Application',
    },
    subtitle: {
      bn: 'আধুনিক রেসপন্সিভ ওয়েব অ্যাপ ও অ্যানালিটিক্স প্ল্যাটফর্ম',
      en: 'Responsive SaaS web application and real-time analytics workspace',
    },
    summary: {
      bn: 'ব্যবসায়িক আয়-ব্যয় ট্র্যাকিং, স্বয়ংক্রিয় ইনভয়েসিং এবং পরিষ্কার ডেটা ভিজ্যুয়ালাইজেশনের জন্য তৈরি দ্রুতগতির আধুনিক ওয়েব অ্যাপ্লিকেশন।',
      en: 'A fast, responsive web application engineered for business reporting, automated invoicing, and clear real-time dashboards.',
    },
    challenge: {
      bn: 'পুরোনো সিস্টেমে রিপোর্ট দেখতে অনেক সময় লাগত এবং মোবাইল বা ট্যাবলেট থেকে সঠিকভাবে ব্যবহার করা যেত না।',
      en: 'The previous workflow relied on slow spreadsheets and offered no responsive mobile or browser dashboard experience.',
    },
    solution: {
      bn: 'React, TypeScript এবং Tailwind CSS দিয়ে হালকা ও দ্রুতগতির ওয়েব ইন্টারফেস তৈরি করা হয়েছে যা যেকোনো স্ক্রিনে নিখুঁতভাবে কাজ করে।',
      en: 'Built a responsive React, TypeScript, and Tailwind CSS web platform with structured tables, interactive charts, and instant exports.',
    },
    architectureNote: {
      bn: 'কম্পোনেন্ট-ভিত্তিক ক্লিন আর্কিটেকচার এবং অপ্টিমাইজড লোডিংয়ের ফলে পেজ লোড স্পিড ও ইউজার এক্সপেরিয়েন্স উল্লেখযোগ্যভাবে উন্নত হয়েছে।',
      en: 'Modular component architecture and optimized asset loading ensure smooth navigation and rapid first paint.',
    },
    client: { bn: 'প্রোটোটাইপ কেস স্টাডি · ওয়েব', en: 'Prototype Case Study · Web' },
    role: { bn: 'ওয়েব ডেভেলপার', en: 'Web Developer' },
    duration: { bn: '৬ সপ্তাহ', en: '6 Weeks' },
    image: '/src/assets/images/project_fintech_dashboard_1796148411528.jpg',
    imageAlt: {
      bn: 'ল্যাপটপ স্ক্রিনে আধুনিক ওয়েব ড্যাশবোর্ড প্রজেক্ট',
      en: 'Modern web dashboard project displayed on a silver laptop',
    },
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js'],
    metrics: [
      { value: '68%', label: { bn: 'রিপোর্টিং সময় সাশ্রয়', en: 'Faster reporting' } },
      { value: '1.1s', label: { bn: 'প্রথম পেজ লোড (LCP)', en: 'First load speed' } },
      { value: '100%', label: { bn: 'মোবাইল রেসপন্সিভ স্কোর', en: 'Mobile responsive' } },
    ],
    liveUrl: '#contact',
    repoUrl: 'https://github.com',
  },
  {
    id: 'aether-commerce',
    category: 'web',
    categoryLabel: { bn: 'ওয়েব ডেভেলপমেন্ট', en: 'Web Development' },
    year: '2025',
    title: {
      bn: 'এথার এডিট — ব্র্যান্ড ই-কমার্স ওয়েবসাইট',
      en: 'Aether Edit — Brand E-Commerce Website',
    },
    subtitle: {
      bn: 'মোবাইল-ফার্স্ট স্টোরফ্রন্ট ও দ্রুত চেকআউট ডিজাইন',
      en: 'Mobile-first online storefront with streamlined checkout flow',
    },
    summary: {
      bn: 'আধুনিক লাইফস্টাইল ব্র্যান্ডের জন্য প্রিমিয়াম পোর্টফোলিও ও ই-কমার্স ওয়েবসাইট—ইনস্ট্যান্ট প্রোডাক্ট ফিল্টারিং এবং সহজ অর্ডার ফ্লো সহ।',
      en: 'Clean e-commerce storefront designed for a lifestyle brand with instant catalog filtering and frictionless mobile ordering.',
    },
    challenge: {
      bn: 'আগের সাইটটি মোবাইলে ধীরগতির ছিল এবং প্রোডাক্ট খুঁজে পেতে ক্রেতাদের অসুবিধা হতো।',
      en: 'Slow mobile load times and cluttered navigation led to high bounce rates during product discovery.',
    },
    solution: {
      bn: 'পরিষ্কার গ্রিড লেআউট, দ্রুতগতির ইমেজ লোডিং এবং সহজ চেকআউট অভিজ্ঞতা তৈরি করে ক্রেতাদের অর্ডার কনভার্সন বাড়ানো হয়েছে।',
      en: 'Engineered a crisp responsive grid, optimized media loading, and a streamlined checkout experience.',
    },
    architectureNote: {
      bn: 'SEO-ফ্রেন্ডলি স্ট্রাকচার ও ক্লিন মার্কআপ ব্যবহারের ফলে সার্চ র‍্যাংকিং এবং সোশ্যাল শেয়ারিং প্রিভিউ আরও আকর্ষণীয় হয়েছে।',
      en: 'Semantic markup and SEO-ready metadata strengthen search discovery and social link previews.',
    },
    client: { bn: 'প্রোটোটাইপ কেস স্টাডি · ই-কমার্স', en: 'Prototype Case Study · E-Commerce' },
    role: { bn: 'ওয়েব ডেভেলপার', en: 'Web Developer' },
    duration: { bn: '৪ সপ্তাহ', en: '4 Weeks' },
    image: '/src/assets/images/project_ecommerce_platform_1796148411198.jpg',
    imageAlt: {
      bn: 'ল্যাপটপ ও স্মার্টফোনে আধুনিক ব্র্যান্ড ওয়েবসাইট ইন্টারফেস',
      en: 'Modern brand e-commerce website on laptop and smartphone screens',
    },
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'SEO'],
    metrics: [
      { value: '+34%', label: { bn: 'মোবাইল অর্ডার কনভার্সন', en: 'Mobile conversion lift' } },
      { value: '98/100', label: { bn: 'পারফরম্যান্স স্কোর', en: 'Performance score' } },
      { value: '2.1x', label: { bn: 'দ্রুততর পেজ লোড', en: 'Faster page loads' } },
    ],
    liveUrl: '#contact',
    repoUrl: 'https://github.com',
  },
  {
    id: 'capcut-reels-campaign',
    category: 'capcut',
    categoryLabel: { bn: 'ক্যাপকাট ভিডিও এডিট', en: 'CapCut Video Edit' },
    year: '2026',
    title: {
      bn: 'হাই-রিটেনশন রিলস ও শর্টস — ক্যাপকাট ভিডিও এডিটিং সিরিজ',
      en: 'High-Retention Reels & Shorts — CapCut Editing Series',
    },
    subtitle: {
      bn: 'ডায়নামিক ক্যাপশন, স্মুথ ট্রানজিশন ও সাউন্ড ডিজাইন প্যাকেজ',
      en: 'Dynamic captions, kinetic pacing, color grading, and sound design',
    },
    summary: {
      bn: 'ফেসবুক রিলস, ইউটিউব শর্টস এবং টিকটকের জন্য দর্শক ধরে রাখার উপযোগী ক্যাপকাট ভিডিও এডিটিং—প্রথম ৩ সেকেন্ডের হুক, অ্যানিমেটেড সাবটাইটেল ও সাউন্ড ইফেক্টসহ।',
      en: 'Short-form CapCut editing built for Reels, YouTube Shorts, and TikTok featuring punchy 3-second hooks, kinetic captions, and crisp SFX.',
    },
    challenge: {
      bn: 'সাধারণ কাঁচা ভিডিওতে দর্শকেরা ৫ সেকেন্ডের আগেই স্ক্রল করে চলে যেতেন, ফলে রিচ ও এনগেজমেন্ট কম ছিল।',
      en: 'Raw talking-head videos lost viewers within the first 5 seconds, limiting organic reach and watch completion.',
    },
    solution: {
      bn: 'ক্যাপকাট প্রো-তে রিদমিক জাম্প-কাট, বাংলা ও ইংরেজি অ্যানিমেটেড ক্যাপশন, বি-রোল লেয়ারিং এবং ব্যালেন্সড অডিও মিক্সিং যুক্ত করা হয়েছে।',
      en: 'Crafted rhythmic jump-cuts, bilingual animated captions, layered B-roll, and clean audio mastering in CapCut Pro.',
    },
    architectureNote: {
      bn: 'প্রতিটি ভিডিও ৯:১৬ ভার্টিক্যাল ও ১৬:৯ ল্যান্ডস্কেপ উভয় ফরম্যাটের জন্য অপ্টিমাইজড কালার গ্রেডিং ও হাই-বিটরেটে এক্সপোর্ট করা হয়েছে।',
      en: 'Delivered in crisp high-bitrate 9:16 and 16:9 exports with consistent brand typography and color LUTs.',
    },
    client: { bn: 'প্রোটোটাইপ কেস স্টাডি · ক্রিয়েটর ও ব্র্যান্ড', en: 'Prototype Case Study · Creators' },
    role: { bn: 'ক্যাপকাট ভিডিও এডিটর', en: 'CapCut Video Editor' },
    duration: { bn: 'মাসিক সিরিজ', en: 'Monthly Series' },
    image: '/src/assets/images/project_desktop_erp_1796148411585.jpg',
    imageAlt: {
      bn: 'ডেস্কটপ এডিটিং ওয়ার্কস্টেশনে ভিডিও প্রজেক্ট ও টাইমলাইন প্রিভিউ',
      en: 'Desktop studio workstation showcasing creative video editing workflow',
    },
    stack: ['CapCut Pro', 'Motion Captions', 'Sound Design', 'Color Grading'],
    metrics: [
      { value: '3.2x', label: { bn: 'গড় ওয়াচ-টাইম বৃদ্ধি', en: 'Watch-time increase' } },
      { value: '40+', label: { bn: 'সম্পাদিত রিলস ও শর্টস', en: 'Edited Reels & Shorts' } },
      { value: '24h', label: { bn: 'দ্রুত ডেলিভারি সময়', en: 'Turnaround time' } },
    ],
    liveUrl: '#contact',
    repoUrl: 'https://youtube.com',
  },
  {
    id: 'ai-product-commercial',
    category: 'ai-video',
    categoryLabel: { bn: 'এআই ভিডিও ক্রিয়েশন', en: 'AI Video Creation' },
    year: '2026',
    title: {
      bn: 'নেক্সট-জেন প্রোডাক্ট প্রোমো — এআই ভিডিও ক্রিয়েশন',
      en: 'Next-Gen Product Promo — AI Video Creation',
    },
    subtitle: {
      bn: 'সিনেম্যাটিক এআই ভিজ্যুয়াল, ভয়েসওভার ও ব্র্যান্ড স্টোরিটেলিং',
      en: 'Cinematic AI visual generation, voiceover sync, and brand storytelling',
    },
    summary: {
      bn: 'বড় শ্যুটিং সেটআপ ছাড়াই আধুনিক এআই ভিডিও জেনারেশন, স্ক্রিপ্ট-টু-সিন স্টোরিবোর্ডিং, ভয়েসওভার এবং ক্যাপকাট ফিনিশিংয়ে তৈরি সিনেম্যাটিক প্রোমোশনাল ভিডিও।',
      en: 'Studio-grade promotional videos crafted with AI scene generation, storyboard scripting, synchronized voiceovers, and CapCut post-production.',
    },
    challenge: {
      bn: 'নতুন ব্র্যান্ড ও স্টার্টআপের জন্য প্রচলিত ভিডিও প্রোডাকশন ছিল ব্যয়বহুল ও সময়সাপেক্ষ।',
      en: 'Traditional studio commercial shoots were cost-prohibitive and slow for rapid digital ad testing.',
    },
    solution: {
      bn: 'এআই ইমেজ ও ভিডিও জেনারেশন টুলের সাথে নিখুঁত প্রম্পট ডিরেকশন, কনসিস্টেন্ট ক্যারেক্টার/প্রোডাক্ট ফ্রেমিং এবং প্রফেশনাল সাউন্ড ডিজাইন যুক্ত করে হাই-ইমপ্যাক্ট অ্যাড তৈরি করা হয়েছে।',
      en: 'Combined precision AI video workflows, consistent visual framing, AI voiceover direction, and seamless CapCut finishing.',
    },
    architectureNote: {
      bn: 'মাল্টি-সিন স্টোরিবোর্ড, স্মুথ আপস্কেলিং এবং সোশ্যাল অ্যাডের জন্য একাধিক হুক ভ্যারিয়েশন একসাথে ডেলিভারি করা হয়।',
      en: 'Multi-scene storyboarding, crisp upscaling, and A/B hook variations tailored for social ad campaigns.',
    },
    client: { bn: 'প্রোটোটাইপ কেস স্টাডি · ডিজিটাল অ্যাডস', en: 'Prototype Case Study · Digital Ads' },
    role: { bn: 'এআই ভিডিও ক্রিয়েটর', en: 'AI Video Creator' },
    duration: { bn: '১ সপ্তাহ', en: '1 Week' },
    image: '/src/assets/images/project_api_cloud_1796148411533.jpg',
    imageAlt: {
      bn: 'সিনেম্যাটিক লাইটিং ও আধুনিক প্রোডাক্ট ভিজ্যুয়াল কম্পোজিশন',
      en: 'Minimalist studio visual composition representing AI creative production',
    },
    stack: ['AI Video Tools', 'Prompt Direction', 'AI Voiceover', 'CapCut Pro'],
    metrics: [
      { value: '70%', label: { bn: 'প্রোডাকশন খরচ সাশ্রয়', en: 'Lower production cost' } },
      { value: '4K', label: { bn: 'আপস্কেলড ভিজ্যুয়াল কোয়ালিটি', en: 'Upscaled visual output' } },
      { value: '5x', label: { bn: 'দ্রুত ক্যাম্পেইন লঞ্চ', en: 'Faster ad turnaround' } },
    ],
    liveUrl: '#contact',
    repoUrl: 'https://youtube.com',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: '01',
    title: { bn: 'ওয়েব ডেভেলপমেন্ট', en: 'Web Development' },
    description: {
      bn: 'ব্যবসা, পোর্টফোলিও এবং স্টার্টআপের জন্য আধুনিক, দ্রুতগতির এবং সম্পূর্ণ মোবাইল-রেসপন্সিভ ওয়েবসাইট ও ওয়েব অ্যাপ্লিকেশন তৈরি।',
      en: 'Building fast, responsive, modern websites, landing pages, and custom web applications tailored to your brand.',
    },
    tools: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML5 / CSS3'],
  },
  {
    index: '02',
    title: { bn: 'ক্যাপকাট ভিডিও এডিট', en: 'CapCut Video Editing' },
    description: {
      bn: 'ইউটিউব শর্টস, ফেসবুক রিলস, টিকটক ও প্রোমোশনাল ভিডিওর জন্য আকর্ষণীয় জাম্প-কাট, অ্যানিমেটেড ক্যাপশন, ট্রানজিশন, কালার গ্রেডিং ও সাউন্ড ডিজাইন।',
      en: 'High-retention editing for Reels, Shorts, TikTok, and promos with smooth transitions, dynamic captions, color grading, and SFX.',
    },
    tools: ['CapCut Pro', 'Reels & Shorts', 'Animated Captions', 'Color Grading', 'Sound Design'],
  },
  {
    index: '03',
    title: { bn: 'এআই ভিডিও ক্রিয়েশন', en: 'AI Video Creation' },
    description: {
      bn: 'আধুনিক এআই টুলস ব্যবহার করে ব্র্যান্ড স্টোরি, প্রোডাক্ট প্রোমো, স্টোরিবোর্ড সিন, ভয়েসওভার এবং কনসিস্টেন্ট সিনেম্যাটিক ভিডিও কনটেন্ট নির্মাণ।',
      en: 'Crafting cinematic AI-generated commercials, brand explainers, storyboarded scenes, and synchronized voiceover videos.',
    },
    tools: ['AI Video Generation', 'Storyboard Prompting', 'AI Voiceover', '4K Upscaling', 'Post-Production'],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'exp-1',
    period: '2024 — Present',
    role: {
      bn: 'ওয়েব ডেভেলপার ও এআই ভিডিও ক্রিয়েটর',
      en: 'Web Developer & AI Video Creator',
    },
    organization: {
      bn: 'স্বাধীন ক্রিয়েটিভ ও ফ্রিল্যান্স সার্ভিস (প্রোটোটাইপ)',
      en: 'Independent Freelance Studio (Prototype)',
    },
    location: { bn: 'ঢাকা / রিমোট', en: 'Dhaka / Remote' },
    summary: {
      bn: 'ব্যবসা, ই-কমার্স ও কনটেন্ট ক্রিয়েটরদের জন্য আধুনিক ওয়েবসাইট ডেভেলপমেন্ট, ক্যাপকাট শর্ট-ফর্ম এডিটিং এবং এআই ভিডিও অ্যাড প্রোডাকশন।',
      en: 'Delivering modern websites, CapCut short-form video edits, and AI promotional videos for digital brands and creators.',
    },
    highlights: [
      {
        bn: 'রেসপন্সিভ পোর্টফোলিও, ল্যান্ডিং পেজ ও ব্র্যান্ড ওয়েবসাইট ডিজাইন ও ডেভেলপমেন্ট।',
        en: 'Designed and launched responsive business websites, portfolios, and landing pages.',
      },
      {
        bn: 'সোশ্যাল মিডিয়া ক্যাম্পেইনের জন্য হাই-রিটেনশন ক্যাপকাট রিলস ও এআই ভিডিও কনটেন্ট তৈরি।',
        en: 'Produced high-retention CapCut Reels and AI-driven promotional video campaigns.',
      },
    ],
  },
  {
    id: 'exp-2',
    period: '2023 — 2024',
    role: {
      bn: 'ক্যাপকাট ভিডিও এডিটর ও ফ্রন্টএন্ড ডেভেলপার',
      en: 'CapCut Video Editor & Frontend Developer',
    },
    organization: {
      bn: 'ডিজিটাল ক্রিয়েটিভ প্রজেক্টস (প্রোটোটাইপ)',
      en: 'Digital Creative Projects (Prototype)',
    },
    location: { bn: 'ঢাকা, বাংলাদেশ', en: 'Dhaka, Bangladesh' },
    summary: {
      bn: 'অনলাইন ক্রিয়েটর ও লোকাল ব্র্যান্ডগুলোর জন্য নিয়মিত শর্ট-ফর্ম ভিডিও এডিটিং এবং ওয়েব ল্যান্ডিং পেজ ডেভেলপমেন্ট।',
      en: 'Managed weekly short-form CapCut video pipelines and responsive web landing pages for local brands.',
    },
    highlights: [
      {
        bn: 'ক্যাপকাট প্রো ওয়ার্কফ্লো দিয়ে দ্রুত ডেলিভারি ও কনসিস্টেন্ট ব্র্যান্ড ভিজ্যুয়াল নিশ্চিত করা।',
        en: 'Built repeatable CapCut Pro caption and grading templates for fast 24-hour delivery.',
      },
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    quote: {
      bn: 'আমাদের ব্র্যান্ডের ওয়েবসাইট এবং প্রোমোশনাল ক্যাপকাট রিলস—দুটোই আহানাব দারুণ নিখুঁতভাবে তৈরি করে দিয়েছেন। সময়ের আগেই কাজ বুঝিয়ে দিয়েছেন।',
      en: 'Ahanab built our brand website and edited our promotional CapCut reels with sharp attention to detail and fast delivery.',
    },
    author: { bn: 'তানভীর আহমেদ', en: 'Tanvir Ahmed' },
    role: { bn: 'ফাউন্ডার', en: 'Founder' },
    organization: { bn: 'নর্থস্টার স্টুডিও (প্রোটোটাইপ রিভিউ)', en: 'Northstar Studio (Prototype Review)' },
    outcome: { bn: 'ওয়েব ও রিলস এনগেজমেন্ট ৩ গুণ বৃদ্ধি', en: '3x web & social engagement' },
  },
  {
    id: 'test-2',
    quote: {
      bn: 'কোনো বড় শ্যুটিং ছাড়াই আহানাবের তৈরি এআই ভিডিও অ্যাড আমাদের প্রোডাক্ট লঞ্চে অসাধারণ সাড়া এনে দিয়েছে। ভিজ্যুয়াল ও এডিটিং কোয়ালিটি ছিল প্রিমিয়াম।',
      en: 'Ahanab produced an AI product launch video without an expensive studio shoot, and the pacing and visual polish stood out immediately.',
    },
    author: { bn: 'ফারহানা ইসলাম', en: 'Farhana Islam' },
    role: { bn: 'মার্কেটিং লিড', en: 'Marketing Lead' },
    organization: { bn: 'ক্রেসেন্ট ডিজিটাল (প্রোটোটাইপ রিভিউ)', en: 'Crescent Digital (Prototype Review)' },
    outcome: { bn: 'প্রোডাকশন খরচ ৭০% সাশ্রয়', en: '70% lower production cost' },
  },
];

export const UI_COPY = {
  nav: {
    projects: { bn: 'কাজ', en: 'Work' },
    skills: { bn: 'সার্ভিস', en: 'Services' },
    experience: { bn: 'অভিজ্ঞতা', en: 'Experience' },
    about: { bn: 'পরিচিতি', en: 'About' },
    contactCta: { bn: 'যোগাযোগ', en: 'Contact' },
    openMenu: { bn: 'মেনু খুলুন', en: 'Open navigation menu' },
    closeMenu: { bn: 'মেনু বন্ধ করুন', en: 'Close navigation menu' },
  },
  hero: {
    primaryCta: { bn: 'নির্বাচিত কাজ দেখুন', en: 'View Selected Work' },
    secondaryCta: { bn: 'রিজিউমে প্রিভিউ', en: 'Preview Resume' },
    languageLabel: { bn: 'ভাষা নির্বাচন', en: 'Select language' },
  },
  marquee: {
    bn: 'ওয়েব ডেভেলপমেন্ট · ক্যাপকাট ভিডিও এডিট · এআই ভিডিও ক্রিয়েশন · আধুনিক ওয়েবসাইট · হাই-রিটেনশন রিলস · ক্রিয়েটিভ প্রোডাকশন',
    en: 'Web Development · CapCut Video Editing · AI Video Creation · Modern Websites · High-Retention Reels · Creative Production',
  },
  projects: {
    kicker: { bn: 'নির্বাচিত কাজ', en: 'Selected Work' },
    heading: { bn: 'প্রজেক্ট ও পোর্টফোলিও শোকেস', en: 'Projects & Creative Showcase' },
    lead: {
      bn: 'ওয়েব ডেভেলপমেন্ট, ক্যাপকাট ভিডিও এডিট এবং এআই ভিডিও ক্রিয়েশনের নির্বাচিত প্রোটোটাইপ কাজ। যেকোনো প্রজেক্টে ক্লিক করে বিস্তারিত দেখুন।',
      en: 'Selected prototype work across web development, CapCut video editing, and AI video creation. Click any item to inspect the full case study.',
    },
    searchPlaceholder: { bn: 'প্রজেক্ট বা সার্ভিস খুঁজুন (যেমন: React, CapCut, AI)...', en: 'Search projects or tools (e.g. React, CapCut, AI)...' },
    searchLabel: { bn: 'প্রজেক্ট অনুসন্ধান', en: 'Search projects' },
    viewDetails: { bn: 'বিস্তারিত দেখুন', en: 'View Details' },
    emptyTitle: { bn: 'কোনো প্রজেক্ট পাওয়া যায়নি', en: 'No matching projects found' },
    emptyDescription: {
      bn: 'অন্য ক্যাটাগরি নির্বাচন করুন অথবা সার্চ শব্দটি পরিবর্তন করে আবার চেষ্টা করুন।',
      en: 'Try selecting another category or clearing your search query.',
    },
    resetFilters: { bn: 'ফিল্টার রিসেট করুন', en: 'Reset Filters' },
    categories: {
      all: { bn: 'সবগুলো', en: 'All' },
      web: { bn: 'ওয়েব ডেভেলপমেন্ট', en: 'Web Development' },
      capcut: { bn: 'ক্যাপকাট ভিডিও এডিট', en: 'CapCut Video Edit' },
      'ai-video': { bn: 'এআই ভিডিও ক্রিয়েশন', en: 'AI Video Creation' },
    },
    modal: {
      close: { bn: 'বন্ধ করুন', en: 'Close modal' },
      challenge: { bn: 'মূল চ্যালেঞ্জ', en: 'The Challenge' },
      solution: { bn: 'সমাধান ও বাস্তবায়ন', en: 'Creative & Technical Approach' },
      architecture: { bn: 'ওয়ার্কফ্লো ও ডেলিভারি নোট', en: 'Workflow & Delivery Notes' },
      stack: { bn: 'ব্যবহৃত টুলস ও প্রযুক্তি', en: 'Tools & Stack' },
      outcomes: { bn: 'প্রজেক্ট ফলাফল', en: 'Measured Outcomes' },
      client: { bn: 'ধরন', en: 'Engagement' },
      role: { bn: 'দায়িত্ব', en: 'Role' },
      duration: { bn: 'সময়কাল', en: 'Duration' },
      discussProject: { bn: 'অনুরূপ প্রজেক্ট নিয়ে আলোচনা করুন', en: 'Discuss a Similar Project' },
      viewSource: { bn: 'প্রজেক্ট লিংক', en: 'View Link' },
    },
  },
  skills: {
    kicker: { bn: 'মূল সার্ভিসসমূহ', en: 'Core Services' },
    heading: { bn: 'যে সার্ভিসগুলো আমি প্রদান করি', en: 'Services & Capabilities' },
    lead: {
      bn: 'ওয়েব ডেভেলপমেন্ট, ক্যাপকাট ভিডিও এডিট এবং এআই ভিডিও ক্রিয়েশন—এই তিনটি মূল সার্ভিসে ফোকাস করে মানসম্মত কাজ ডেলিভারি করি।',
      en: 'Focused on three core disciplines—web development, CapCut video editing, and AI video creation—to deliver sharp digital results.',
    },
  },
  experience: {
    kicker: { bn: 'কর্মঅভিজ্ঞতা ও পরিচিতি', en: 'Experience & Background' },
    heading: { bn: 'অভিজ্ঞতার ধারা', en: 'Experience Timeline' },
    testimonialsHeading: { bn: 'ক্লায়েন্ট মতামত', en: 'Client Endorsements' },
  },
  contact: {
    kicker: { bn: 'যোগাযোগ', en: 'Get in Touch' },
    heading: { bn: 'নতুন প্রজেক্ট বা সার্ভিসের বিষয়ে কথা বলুন', en: 'Start a Project Together' },
    lead: {
      bn: 'ওয়েব ডেভেলপমেন্ট, ক্যাপকাট ভিডিও এডিট বা এআই ভিডিও ক্রিয়েশন—আপনার প্রয়োজনীয়তা জানিয়ে বার্তা পাঠান। সাধারণত ২৪ ঘণ্টার মধ্যে উত্তর দিই।',
      en: 'Need a website, CapCut video editing, or an AI video campaign? Send your brief below and I will respond within 24 hours.',
    },
    directEmail: { bn: 'সরাসরি ইমেইল', en: 'Direct Email' },
    copyEmail: { bn: 'ইমেইল কপি করুন', en: 'Copy Email' },
    copied: { bn: 'কপি হয়েছে', en: 'Copied' },
    locationLabel: { bn: 'অবস্থান', en: 'Location' },
    socialLabel: { bn: 'সোশ্যাল ও পোর্টফোলিও প্রোফাইল', en: 'Profiles' },
    form: {
      nameLabel: { bn: 'আপনার নাম', en: 'Your Name' },
      namePlaceholder: { bn: 'যেমন: রাফি হাসান', en: 'e.g. Rafi Hasan' },
      emailLabel: { bn: 'ইমেইল ঠিকানা', en: 'Email Address' },
      emailPlaceholder: { bn: 'you@example.com', en: 'you@example.com' },
      projectTypeLabel: { bn: 'সার্ভিসের ধরন', en: 'Service Type' },
      projectTypes: [
        { value: 'web-dev', label: { bn: 'ওয়েব ডেভেলপমেন্ট', en: 'Web Development' } },
        { value: 'capcut-edit', label: { bn: 'ক্যাপকাট ভিডিও এডিট', en: 'CapCut Video Editing' } },
        { value: 'ai-video', label: { bn: 'এআই ভিডিও ক্রিয়েশন', en: 'AI Video Creation' } },
        { value: 'full-package', label: { bn: 'ওয়েব + ভিডিও প্রজেক্ট প্যাকেজ', en: 'Web + Video Package' } },
      ],
      messageLabel: { bn: 'প্রজেক্টের সংক্ষিপ্ত বিবরণ', en: 'Project Brief' },
      messagePlaceholder: {
        bn: 'আপনার ওয়েবসাইট বা ভিডিও প্রজেক্টের লক্ষ্য, সময়সীমা বা প্রয়োজনীয়তা লিখুন...',
        en: 'Share your goals, timeline, and project requirements...',
      },
      submit: { bn: 'বার্তা পাঠান', en: 'Send Message' },
      successTitle: { bn: 'আপনার বার্তা গ্রহণ করা হয়েছে', en: 'Message Received' },
      successDescription: {
        bn: 'ধন্যবাদ! আপনার বার্তাটি সেশনে সংরক্ষিত হয়েছে। দ্রুত যোগাযোগ করার জন্য সরাসরি ইমেইলেও নক করতে পারেন।',
        en: 'Thank you. Your inquiry has been recorded in this session and is ready to wire to your email endpoint.',
      },
      sendAnother: { bn: 'আরেকটি বার্তা পাঠান', en: 'Send Another Message' },
      recentSubmissions: { bn: 'এই সেশনে পাঠানো বার্তা', en: 'Sent in This Session' },
    },
  },
  resume: {
    title: { bn: 'রিজিউমে প্রিভিউ — আহানাব আবিদ', en: 'Resume Preview — Ahanab Abid' },
    subtitle: { bn: 'ওয়েব ডেভেলপার ও ভিডিও ক্রিয়েটর · ঢাকা, বাংলাদেশ', en: 'Web Developer & Video Creator · Dhaka, Bangladesh' },
    summaryHeading: { bn: 'পেশাগত সারসংক্ষেপ', en: 'Professional Summary' },
    skillsHeading: { bn: 'মূল সার্ভিস ও টুলস', en: 'Core Services & Tools' },
    experienceHeading: { bn: 'কর্মঅভিজ্ঞতা', en: 'Experience' },
    educationHeading: { bn: 'শিক্ষাগত যোগ্যতা (আপডেটযোগ্য)', en: 'Education (Ready to Customize)' },
    educationDegree: { bn: 'কম্পিউটার সায়েন্স / ডিজিটাল মিডিয়া (প্রোটোটাইপ)', en: 'Computer Science / Digital Media (Prototype)' },
    educationNote: {
      bn: 'আপনার আসল শিক্ষাগত তথ্য দিলে এখানে সাথে সাথে আপডেট করে দেওয়া হবে।',
      en: 'Your actual education details will replace this slot once provided.',
    },
    printAction: { bn: 'প্রিন্ট / PDF সংরক্ষণ', en: 'Print / Save PDF' },
  },
  footer: {
    rights: { bn: 'সর্বস্বত্ব সংরক্ষিত', en: 'All rights reserved' },
    prototypeNote: { bn: 'পার্সোনাল পোর্টফোলিও', en: 'Personal Portfolio' },
  },
} as const;
