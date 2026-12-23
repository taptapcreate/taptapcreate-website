export type Platform = 'iOS' | 'Android' | 'macOS';
export type AppCategory = 'Creativity' | 'AI & Writing' | 'Productivity' | 'Utilities' | 'Finance';

export interface AppFeatureGroup {
  title: string;
  description: string;
  highlights: string[];
}

export interface AppPlanTier {
  name: string;
  badge?: string;
  summary: string;
  bullets: string[];
}

export interface AppFAQ {
  question: string;
  answer: string;
}

export interface StoreLink {
  label: string;
  platform: Platform | 'All Platforms';
  href: string;
  note?: string;
  disabled?: boolean;
}

export interface TapTapApp {
  slug: string;
  name: string;
  shortName: string;
  subtitle: string;
  tagline: string;
  description: string;
  category: AppCategory;
  platforms: Platform[];
  bundleId: string;
  icon: string;
  previewImage?: string;
  previewCaption?: string;
  accentColor: string;
  accentSecondary: string;
  gradientClass: string;
  badgeText: string;
  comingSoon?: boolean;
  heroStats: { label: string; value: string }[];
  storeLinks: StoreLink[];
  featureGroups: AppFeatureGroup[];
  integrations: string[];
  plans: AppPlanTier[];
  privacyHighlights: string[];
  faqs: AppFAQ[];
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ||
  'https://taptapcreate-website.vercel.app';

export const STUDIO = {
  name: 'TapTapCreate',
  url: SITE_URL,
  founder: 'Pursharth Zutshi',
  email: 'taptapcreate43@gmail.com',
  tagline: 'Thoughtful AI, Creative & Productivity Apps for Mobile and Mac.',
  description:
    'TapTapCreate is an independent software studio crafting fast, privacy-conscious apps across iOS, Android, and macOS—from camera-powered family coloring studios to native AI workspaces and local-first task managers.',
  appleDeveloperUrl: 'https://apps.apple.com/developer/pursharth-zutshi/id1856952308',
  googlePlayDeveloperUrl: 'https://play.google.com/store/apps/dev?id=6039030544696005344',
  avenlithAppStoreUrl: 'https://apps.apple.com/us/app/avenlith/id6757496314',
  avenlithPlayStoreUrl: 'https://play.google.com/store/apps/details?id=com.taptapcreate.ainotes',
  todoListAppStoreUrl: 'https://apps.apple.com/app/todo-list-organize-achieve/id6755927675',
  todoListPlayStoreUrl: 'https://play.google.com/store/apps/details?id=com.taptapcreate.TodoApp',
  ageCalculatorAppStoreUrl: 'https://apps.apple.com/app/age-calculator-dob-zodiac/id6756681508',
  ageCalculatorPlayStoreUrl: 'https://play.google.com/store/apps/details?id=com.taptapcreate.agecalculator',
  moneyManagerAppStoreUrl: 'https://apps.apple.com/app/money-manager-track-expenses/id6755887312',
  moneyManagerPlayStoreUrl: 'https://play.google.com/store/apps/details?id=com.taptapcreate.moneymanager',
  sketchlyPlayStoreUrl: 'https://play.google.com/store/apps/details?id=com.taptapcreate.aicolorsketch',
};

export const APPS: TapTapApp[] = [
  {
    slug: 'sketchly',
    name: 'Sketchly',
    shortName: 'Sketchly',
    subtitle: 'Live Object-to-Sketch Creative Studio',
    tagline:
      'A family creativity studio that turns real-world photos into coloring pages, interactive puzzles, and custom story books.',
    description:
      'Point your camera at a pet, favorite toy, flower, or snapshot and watch Sketchly turn it into a crisp coloring page. Color with studio-grade brushes, animated glitter, and custom palettes, play interactive puzzles or Tabletop AR, and compile watermark-free PDF coloring books.',
    category: 'Creativity',
    platforms: ['iOS', 'Android'],
    bundleId: 'com.taptapcreate.aicolorsketch',
    icon: '/images/apps/sketchly-icon.png',
    previewImage: '/images/previews/sketchly-preview.jpg',
    previewCaption: 'Camera-to-sketch flow: snap real-world objects, turn them into outlines, color, and print.',
    accentColor: '#F97316',
    accentSecondary: '#F59E0B',
    gradientClass: 'from-orange-500 via-amber-500 to-rose-500',
    badgeText: 'Family & Creativity',
    comingSoon: true,
    heroStats: [
      { label: 'Platforms', value: 'iOS & Android' },
      { label: 'Export', value: 'Watermark-Free' },
      { label: 'Modes', value: 'Light, Dark & Kids' },
      { label: 'Max Export', value: 'Up to 4096 px & PDF' },
    ],
    storeLinks: [
      {
        label: 'Google Play',
        platform: 'Android',
        href: STUDIO.sketchlyPlayStoreUrl,
        disabled: true,
      },
      {
        label: 'App Store',
        platform: 'iOS',
        href: STUDIO.appleDeveloperUrl,
        note: 'Coming soon to the App Store',
        disabled: true,
      },
    ],
    featureGroups: [
      {
        title: 'Photo & Camera to Coloring Page',
        description:
          'Turn everyday moments into clean line art built for kids, parents, and hobbyists.',
        highlights: [
          'Capture live objects with your camera or pick photos from your library',
          'Choose Simple & Standard outlines (Free) or Detailed & Intricate line work (Pro)',
          'Auto-save unfinished drawings as editable local drafts so strokes stay modifiable',
          'Explore quests with camera object recognition that do not consume sketch credits',
        ],
      },
      {
        title: 'Expressive Canvas & Brushes',
        description:
          'A responsive Skia-powered drawing engine with tactile brushes and playful effects.',
        highlights: [
          'Studio Pen, HB Pencil, and Crayon with 11 classic swatches included free',
          'Fine-art brushes, custom color picker, and adjustable opacity in Pro',
          'Animated Glitter & Neon brushes, Glitter Fill, and Glitter Studio in Pro+',
          'Parallax artwork tilt preview and high-resolution PNG, JPG, and PDF sharing',
        ],
      },
      {
        title: 'Interactive Puzzles & Tabletop AR',
        description:
          'Every finished coloring page unlocks playful ways to interact with your art.',
        highlights: [
          '3×3 tile puzzle included free; 4×4, 5×5, and Color Reveal puzzles in Pro',
          'Scratch Reveal and Rainbow / Classic 3D Foil reveal experiences',
          'Pro+ Shattered Glass, Camera Puzzle, and Tabletop AR (ARKit / ARCore)',
          'Child-friendly session break reminders and parental gate controls',
        ],
      },
      {
        title: 'Story Books & Printable Coloring Books',
        description:
          'Bring artwork into bedtime stories and physical printed booklets.',
        highlights: [
          'Generate adventure stories (Pro) and moral stories (Pro+) with zero story quota',
          'Compile PDF coloring books—up to 10 pages in Pro, unlimited in Pro+',
          'Themed book covers: Classic, Rainbow, Space, and Garden designs',
          'Direct OS printing and watermark-free artwork sharing across every tier',
        ],
      },
    ],
    integrations: [
      'ARKit & ARCore Tabletop AR',
      'Native OS Print & Share Sheet',
      'High-Res 2048px / 4096px Export',
      'Local Opt-in Daily Creative Reminders',
    ],
    plans: [
      {
        name: 'Free',
        summary: 'Start creating right away with core sketching, coloring, and watermark-free sharing.',
        bullets: [
          'Simple & Standard photo-to-sketch conversions',
          'Studio Pen, HB Pencil, Crayon & 11 basic swatches',
          'Ordinary fill & 3×3 tile puzzle',
          'Auto-saved drafts, break timer & watermark-free sharing',
        ],
      },
      {
        name: 'Pro',
        badge: '35 Monthly Credits',
        summary: 'Ideal for active families and regular sketchers.',
        bullets: [
          '35 monthly AI sketch credits',
          'Detailed & Intricate sketch complexity + fine-art brushes',
          'Custom color picker & opacity controls',
          'PDF coloring books (up to 10 pages), printing & regular stories',
          'Scratch Reveal, 4×4 / 5×5 puzzles & Rainbow foil',
        ],
      },
      {
        name: 'Pro+',
        badge: '60 Monthly Credits',
        summary: 'The complete creative studio with AR, Glitter Studio, and unlimited-page books.',
        bullets: [
          '60 monthly AI sketch credits',
          'Glitter & Neon brushes, Glitter Fill & all 3D foil themes',
          'Tabletop AR, Camera Puzzle & Shattered Glass mode',
          'Moral stories & unlimited-page PDF books with themed covers',
        ],
      },
      {
        name: 'Top-Up Packs',
        summary: 'Need extra AI sketches without a monthly plan? Pick one-time packs (5, 10, 50, 120, or 300 credits).',
        bullets: [
          'Lifetime credits stay valid until used',
          'Explicit consent prompt before spending wallet credits after monthly allowance',
        ],
      },
    ],
    privacyHighlights: [
      'Drawings, drafts, and finished coloring books are stored locally on your device.',
      'Camera and photo access are requested only when capturing or selecting an image.',
      'Designed for families with Toddler/Kid themes, session break timers, and a parental gate.',
      'Watermark-free exports on all tiers—including Free.',
    ],
    faqs: [
      {
        question: 'Do exported sketches or PDF books have a watermark?',
        answer:
          'No. Every tier in Sketchly—including the Free tier—exports and shares artwork completely watermark-free.',
      },
      {
        question: 'Do Story Books use up my sketch credits?',
        answer:
          'No. Story generation included with Pro and Pro+ does not deduct from your monthly or lifetime sketch credits.',
      },
      {
        question: 'What happens if I leave a drawing halfway?',
        answer:
          'Auto-Save keeps unfinished drawings locally under My Creations → Unfinished Drawings with editable strokes and Undo intact.',
      },
    ],
  },
  {
    slug: 'ai-notes',
    name: 'Avenlith',
    shortName: 'Avenlith',
    subtitle: 'Smart Notes & Smart Reply for iOS and Android',
    tagline:
      'Turn text, photos, voice, PDFs, Office documents, videos, and webpages into organized notes—and craft polished replies fast.',
    description:
      'Avenlith brings two everyday superpowers together on iPhone, iPad, and Android. Capture anything from meetings, screenshots, voice memos, or documents into structured notes with optional Mermaid diagrams, or switch to Smart Reply to draft, refine, and tone-match any message.',
    category: 'AI & Writing',
    platforms: ['iOS', 'Android'],
    bundleId: 'com.taptapcreate.ainotes',
    icon: '/images/apps/ai-notes-icon.png',
    accentColor: '#7C3AED',
    accentSecondary: '#0EA5E9',
    gradientClass: 'from-violet-600 via-purple-600 to-sky-500',
    badgeText: 'Mobile AI Companion',
    heroStats: [
      { label: 'Platforms', value: 'iOS, iPadOS & Android' },
      { label: 'Note Formats', value: '13 Built-in Formats' },
      { label: 'Languages', value: '20 Output Languages' },
      { label: 'Credit Sync', value: 'Cross-Device Code' },
    ],
    storeLinks: [
      {
        label: 'App Store',
        platform: 'iOS',
        href: STUDIO.avenlithAppStoreUrl,
      },
      {
        label: 'Google Play',
        platform: 'Android',
        href: STUDIO.avenlithPlayStoreUrl,
      },
    ],
    featureGroups: [
      {
        title: 'Smart Notes from Almost Any Source',
        description:
          'Bring real-world inputs into a clean reading view without manual retyping.',
        highlights: [
          'Text, up to 5 images/screenshots, and voice or audio recordings (up to 5 minutes)',
          'Unlocked PDFs (selectable text or cloud OCR) and Word, Excel, PowerPoint, or CSV imports',
          'Local video frame extraction (MP4/MOV/WebM up to 5 min) with audio kept on-device',
          'Public webpages, iPad Apple Pencil / finger sketches, Calendar events, and Places (Pro)',
        ],
      },
      {
        title: '13 Formats, 4 Lengths & Visual Diagrams',
        description:
          'Shape every note to match how you actually study, work, or share.',
        highlights: [
          'Free everyday formats: Bullet Points, Summary, To-Do List, Fix Grammar, and ELI5',
          '8 Pro formats: Meeting Minutes, Study Guide, Quiz Gen, Blog Post, Social Media, Code Explainer, Email Draft, Recipe',
          'Brief, Standard, Detailed, and Pro In-depth lengths across 20 output languages',
          'Toggle Include Diagram or tap Visualize to generate Mermaid mindmaps & flowcharts',
        ],
      },
      {
        title: 'Smart Reply, Compose & Tone Check',
        description:
          'Answer tricky emails, DMs, or team threads with confidence.',
        highlights: [
          'Reply, Compose, and Refine modes with 3 options free (5 options with Pro)',
          'Customize tone, writing style, length, and output language per conversation',
          'Pro tools: "Explain before replying" and "How my message could sound"',
          'Reply using an attached Word, Excel, CSV, or text file for full context',
        ],
      },
      {
        title: 'Private Library & Cross-Device Credits',
        description:
          'Keep your notes strictly on your device while carrying credits everywhere.',
        highlights: [
          'Searchable local history, source filters, folders, and Text / Markdown export',
          'Share directly to and from Apple Notes or Android Share Sheet',
          'Private recovery code links purchased credits across iPhone, iPad, Mac, and Android',
          'Apple Pro subscriptions automatically share their daily allowance across your Apple devices',
        ],
      },
    ],
    integrations: [
      'Apple Notes Share Sheet',
      'Word, Excel, PowerPoint & CSV Preview',
      'iPad Apple Pencil Sketch Input',
      'Device Calendar & Places Context',
    ],
    plans: [
      {
        name: 'Free',
        summary: 'All core input sources and everyday note & reply tools.',
        bullets: [
          'Text, up to 5 images, screenshots, audio, PDFs, Office files, websites & video',
          '5 everyday formats (Bullet Points, Summary, To-Do, Fix Grammar, ELI5)',
          'Smart Reply, Compose & Refine with 3 reply options + visual diagrams',
        ],
      },
      {
        name: 'Pro Subscription',
        badge: 'Daily Allowance + Ad-Free',
        summary: 'Unlock advanced formats, deeper analysis, and an ad-free workspace.',
        bullets: [
          'Daily Pro generation allowance shared across verified Apple devices',
          'All 8 Pro formats + In-depth detail level + 5 Smart Reply options',
          'Places, Calendar prep, Sketch notes, Reply with attachment & Tone tools',
          'Completely ad-free experience',
        ],
      },
      {
        name: 'Credit Packs',
        summary: 'Optional one-time credit packs that never expire and link via recovery code.',
        bullets: [
          'Pro daily allowance is always used first before wallet credits',
          'Explicit confirmation before spending wallet credits on extra requests',
        ],
      },
    ],
    privacyHighlights: [
      'Your saved notes and reply history remain locally on your device—linking credits does not sync your private notes.',
      'Document, spreadsheet, and video frame previews let you review and approve the exact excerpt before any AI call.',
      'Interrupted AI requests recover safely without double-charging credits.',
    ],
    faqs: [
      {
        question: 'Does linking my recovery code sync my notes between phone and Mac?',
        answer:
          'No. Your recovery code links your purchased credit balance across devices while keeping your saved note library private on each device.',
      },
      {
        question: 'Can I preview spreadsheets or videos before sending them to AI?',
        answer:
          'Yes. You pick the exact worksheet range, Word/PowerPoint sections, or up to 12 video frames and approve them before generation. Video audio stays on your device.',
      },
      {
        question: 'Can I read my notes offline?',
        answer:
          'Yes. Your entire saved library is stored on-device and readable offline anytime. An internet connection is needed only when generating new AI results or syncing credits.',
      },
    ],
  },
  {
    slug: 'ai-notes-mac',
    name: 'Avenlith for Mac',
    shortName: 'Avenlith Mac',
    subtitle: 'Focused AI Workspace, Book Studio & macOS Integrations',
    tagline:
      'Everything from Avenlith—reimagined for macOS with Book Studio, screen & window capture, Apple Notes sync, and optional workplace connectors.',
    description:
      'Built specifically for macOS with Electron and native Swift helpers, Avenlith for Mac turns your desktop into a calm, ad-free command center for writing, research, and long-form book creation. Capture screen regions, compare two windows, invoke macOS Services in any app, or preview tasks from Asana, Jira, Todoist, and databases before sending a single line to AI.',
    category: 'AI & Writing',
    platforms: ['macOS'],
    bundleId: 'com.taptapcreate.ainotes',
    icon: '/images/apps/ai-notes-mac-icon.png',
    previewImage: '/images/previews/ai-notes-mac-preview.png',
    previewCaption: 'Avenlith for Mac Home dashboard: Smart Notes, Smart Reply, Screenshot tools, AI Impact, and local folders.',
    accentColor: '#8B5CF6',
    accentSecondary: '#06B6D4',
    gradientClass: 'from-slate-900 via-violet-900 to-cyan-700',
    badgeText: 'macOS Desktop Pro',
    heroStats: [
      { label: 'Platform', value: 'macOS 14+ Native Helpers' },
      { label: 'Exclusive', value: 'Book Studio & Widgets' },
      { label: 'Ads', value: 'Zero Ads' },
      { label: 'Security', value: 'Keychain Encrypted' },
    ],
    storeLinks: [
      {
        label: 'Mac App Store',
        platform: 'macOS',
        href: STUDIO.avenlithAppStoreUrl,
      },
    ],
    featureGroups: [
      {
        title: 'Book Studio (Mac Pro Exclusive)',
        description:
          'A dedicated long-form authoring studio for chapters, structured pages, and guided AI editing.',
        highlights: [
          'Organize multi-chapter books with collapsible Pages, AI Tools, and Formatting panels',
          'Smart page-by-page zoom (Fit Page, Fit Width, numeric zoom) and safe auto-save toasts',
          'Contextual AI tools: Suggest Next, Suggest Alternatives, Expand Selection, and Writing Review',
          'Opt-in adjacent-paragraph context keeps AI requests focused without uploading whole books',
        ],
      },
      {
        title: 'macOS Screen, Window & Walkthrough Capture',
        description:
          'Turn what is on your screen into clear documentation in seconds.',
        highlights: [
          'Screenshot to Notes (⌘⌥N) and Screenshot Explain (⌘⌥E) with instant preview',
          'Compare two selected windows side-by-side to summarize differences',
          'Record short walkthroughs with optional narration and turn steps into written guides',
          'Built-in mouse/trackpad Sketching, Apple Maps Places, and Calendar event preparation',
        ],
      },
      {
        title: 'Apple Notes, Services & Desktop Widgets',
        description:
          'Works directly inside the macOS apps and workflows you already rely on.',
        highlights: [
          'Save formatted rich text to Apple Notes or import plain-text copies on demand',
          'macOS Services (Summarize, Explain, Rewrite with in-place replacement) & Finder Quick Actions',
          'macOS 14+ Notification Center Widgets: Quick Capture, Recent Notes, and AI Credits',
          'Full keyboard workflow: ⌘N, ⌘⇧N, ⌘K search, ⌘↵ generate, and ⌘⇧E export',
        ],
      },
      {
        title: 'Optional Workplace & Database Connectors',
        description:
          'Connect external tools safely with explicit preview approval before any AI request.',
        highlights: [
          'Workplace connectors: Asana, Todoist, Microsoft To Do, Jira Cloud, Zoho Projects, Trello, Apple Reminders',
          'Database schema inspection for PostgreSQL / Supabase and MongoDB / Atlas',
          'Connecting and previewing are free; nothing is sent to AI until you approve the preview',
          'Credentials stored in macOS Keychain encryption and excluded from AI requests & backups',
        ],
      },
    ],
    integrations: [
      'Apple Notes & Finder Quick Actions',
      'macOS Services & Notification Center Widgets',
      'Asana, Jira, Todoist, Trello, Zoho, MS To Do',
      'PostgreSQL, Supabase & MongoDB Schemas',
    ],
    plans: [
      {
        name: 'Free on Mac',
        summary: 'Ad-free desktop workspace with local library, folders, templates, and core AI inputs.',
        bullets: [
          'Text, PDFs, images (up to 5), audio (up to 5 min), websites & video capture',
          'All everyday formats, Smart Reply, Mermaid visual summaries & JSON/Markdown/PDF export',
          'Free connection & preview for Workplace & Database sources',
        ],
      },
      {
        name: 'Universal Pro & Credit Packs',
        badge: 'Shared with iOS & iPadOS',
        summary: 'Use your existing Apple Pro subscription or credit recovery code across Mac and mobile.',
        bullets: [
          'Unlocks Book Studio, Screenshot Explain, Window Compare & Walkthrough guides',
          'Apple Pro daily allowance shares automatically with your Apple Account',
          'Zero ads across the entire macOS experience',
        ],
      },
    ],
    privacyHighlights: [
      'Completely ad-free desktop app with atomic local library saves and JSON backup/restore.',
      'Workplace & database credentials are stored separately using macOS Keychain encryption.',
      'Screenshot PNGs stay in temporary memory and are deleted immediately after processing.',
      'Optional workplace connectors never auto-post or send data without your explicit preview approval.',
    ],
    faqs: [
      {
        question: 'Does my iPhone/iPad Avenlith Pro subscription work on Mac?',
        answer:
          'Yes. Use Restore purchases with the same Apple Account on your Mac to share your active Apple Pro daily allowance, and link your recovery code for purchased credits.',
      },
      {
        question: 'Does connecting Asana, Jira, or PostgreSQL automatically send data to AI?',
        answer:
          'No. Authorizing and previewing are free and local. You explicitly select and approve the exact preview before clicking Generate notes.',
      },
      {
        question: 'Are my Apple Notes automatically synced or modified?',
        answer:
          'Never automatically. Importing from Apple Notes copies only the single note you select, and Save to Apple Notes opens macOS’s own sharing dialog.',
      },
    ],
  },
  {
    slug: 'todo-list',
    name: 'Todo List',
    shortName: 'Todo List',
    subtitle: 'Plan Deeper · Focus Better · Finish Stronger',
    tagline:
      'A fast, local-first task studio for macOS and mobile featuring native Notification Center widgets, local OCR, checkpoints, and calendar time-blocking.',
    description:
      'Todo List (TodoApp) helps you move from scattered tasks to calm execution. Built around an offline-first SQLite & local architecture, it pairs rich daily/weekly planning, subtasks, and recurring series with macOS-native superpowers: interactive WidgetKit widgets, on-device screenshot OCR, task checkpoints, attached file workspaces, and an optional VS Code IDE bridge.',
    category: 'Productivity',
    platforms: ['macOS', 'iOS', 'Android'],
    bundleId: 'com.taptapcreate.TodoApp',
    icon: '/images/apps/todo-list-icon.png',
    accentColor: '#5B21B6',
    accentSecondary: '#7862D9',
    gradientClass: 'from-indigo-700 via-violet-700 to-purple-600',
    badgeText: 'Task & Focus Studio',
    heroStats: [
      { label: 'Platforms', value: 'macOS, iOS & Android' },
      { label: 'Architecture', value: 'Offline-First SQLite' },
      { label: 'Widgets', value: 'macOS 14+ Interactive' },
      { label: 'OCR', value: 'On-Device Apple Vision' },
    ],
    storeLinks: [
      {
        label: 'App Store',
        platform: 'iOS',
        href: STUDIO.todoListAppStoreUrl,
      },
      {
        label: 'Google Play',
        platform: 'Android',
        href: STUDIO.todoListPlayStoreUrl,
      },
      {
        label: 'Mac App Store',
        platform: 'macOS',
        href: STUDIO.todoListAppStoreUrl,
      },
    ],
    featureGroups: [
      {
        title: 'Structured Daily, Weekly & Folder Planning',
        description:
          'Stay focused without drowning in menus—every view is keyboard and mouse ready.',
        highlights: [
          'Dashboard, All-Days, Wishlist, Completed, and custom Color Folders with subtasks',
          'Flexible recurring task series with independent completion and clean duplication',
          'Desktop batch selection (Shift-click, ⌘A), drag-and-drop reordering, and instant Undo/Redo',
          'Light, Dark, and Mint workspace themes with adjustable font scale',
        ],
      },
      {
        title: 'Native macOS Widgets & Menu Bar Companion',
        description:
          'Act on your tasks straight from the desktop without interrupting your flow.',
        highlights: [
          'macOS 14+ My Tasks & Today & Overdue widgets in Small, Medium, and Large sizes',
          'Background App Intent lets you check off tasks without launching the main window',
          'Frameless Quick-Add glass panel (+) and one-click sun/moon widget appearance toggle',
          'Floating companion toolbar with active-app detection and Menu Bar tray quick access',
        ],
      },
      {
        title: 'Local Checkpoints, Voice & Apple Vision OCR',
        description:
          'Resume complex work instantly and capture tasks from anywhere on your screen.',
        highlights: [
          'Checkpoints record "Where I stopped" and "Next step" inside every task',
          'On-device speech dictation for quick voice updates and multi-line task creation',
          'Local Apple Vision Screenshot OCR turns images or dropped screenshots into editable task drafts',
          'Attach local files, project folders, and HTTPS links—and open your workspace in one click',
        ],
      },
      {
        title: 'Calendar Blocking, Imports & IDE Bridge',
        description:
          'Connect your schedule, browser, and coding editor when you need them.',
        highlights: [
          '7-day Agenda, Day, and Week planner with optional Apple Calendar block reservation',
          'Import from Apple Reminders, UTF-8 CSV (with column mapping), Todoist, or pasted checklists',
          'Browser Quick Capture extension and Finder Service ("Show Related Todo Tasks")',
          'Optional VS Code IDE Task Bridge plus Finish & Handover PDF / rich-text exports',
        ],
      },
    ],
    integrations: [
      'macOS WidgetKit & Menu Bar Tray',
      'Apple Calendar & Apple Reminders Import',
      'Apple Vision On-Device OCR',
      'VS Code Task Bridge & Browser Capture',
    ],
    plans: [
      {
        name: 'Core Workspace (Free)',
        summary: 'Full offline-first task manager, recurring tasks, folders, checkpoints, and local OCR.',
        bullets: [
          'Unlimited local tasks, subtasks, folders & Undo/Redo history',
          '7-day Calendar planner, CSV / Todoist / Reminders import & PDF/text sharing',
          'macOS Widgets, Checkpoints, Resources & Apple Vision screenshot OCR',
        ],
      },
      {
        name: 'Pro Subscription & Ad-Free',
        badge: 'Mac App Store & Cross-Platform',
        summary: 'Unlock power productivity views, batch workflows, and optional sync.',
        bullets: [
          'Batch multi-select actions, advanced analytics & Pro customization',
          'One-time Ad-Free unlock option keeps your workspace distraction-free forever',
          'Supports Apple In-App Purchases alongside PayPal & Razorpay checkout',
        ],
      },
    ],
    privacyHighlights: [
      'Offline-first architecture stores tasks locally on your device using SQLite and local storage.',
      'Apple Vision OCR and speech dictation run on-device—no cloud upload required for local task tools.',
      'Attached file and folder resources stay in their original locations using macOS security-scoped bookmarks.',
    ],
    faqs: [
      {
        question: 'Can I complete or add tasks from macOS widgets without opening the whole app?',
        answer:
          'Yes. Both My Tasks and Today & Overdue widgets support background task completion and a compact Quick-Add glass panel that leaves the main window hidden.',
      },
      {
        question: 'Does attaching files or project folders upload them anywhere?',
        answer:
          'No. Files stay in their original disk locations. Todo List stores only metadata and macOS security-scoped bookmarks locally.',
      },
      {
        question: 'How does Screenshot OCR work?',
        answer:
          'Drop, paste, or pick any PNG/JPEG image and the built-in Apple Vision helper extracts lines locally on your Mac so you can edit and save them as tasks.',
      },
    ],
  },
  {
    slug: 'age-calculator',
    name: 'Age Calculator – DOB & Zodiac',
    shortName: 'Age Calculator',
    subtitle: 'Exact Age, Milestones, Zodiac & Greetings Companion',
    tagline:
      'Calculate your exact age down to the second, track baby, pet, and relationship milestones, explore zodiac & planetary ages, and share curated greetings.',
    description:
      'Age Calculator – DOB & Zodiac is more than a simple date tool. Enter any birth date to see exact age in years, months, weeks, days, hours, minutes, and seconds—plus birthday countdowns, baby & pet age calculators, relationship trackers, Western & Chinese zodiac insights, planetary ages, and hundreds of 1-tap shareable greetings.',
    category: 'Utilities',
    platforms: ['iOS', 'Android'],
    bundleId: 'com.taptapcreate.agecalculator',
    icon: '/images/apps/age-calculator-icon.jpg',
    accentColor: '#2563EB',
    accentSecondary: '#6366F1',
    gradientClass: 'from-blue-600 via-indigo-600 to-sky-500',
    badgeText: 'Life Timeline & Tools',
    heroStats: [
      { label: 'Platforms', value: 'iOS & Android' },
      { label: 'Precision', value: 'Years to Seconds' },
      { label: 'Astro Tools', value: 'Zodiac & Planets' },
      { label: 'Theme', value: 'Light & Dark Mode' },
    ],
    storeLinks: [
      {
        label: 'App Store',
        platform: 'iOS',
        href: STUDIO.ageCalculatorAppStoreUrl,
      },
      {
        label: 'Google Play',
        platform: 'Android',
        href: STUDIO.ageCalculatorPlayStoreUrl,
      },
    ],
    featureGroups: [
      {
        title: 'Precision Age & Life Statistics',
        description:
          'Accurate leap-year-aware calculations with rich time breakdowns and upcoming milestones.',
        highlights: [
          'Exact age in years, months, weeks, days, hours, minutes, and live seconds',
          'Next birthday countdown with full date details and milestone trackers (18, 21, 30, 50 & more)',
          'Life statistics including total days, weeks, hours, minutes, and estimated heartbeats',
        ],
      },
      {
        title: 'Specialized Age & Lifestyle Calculators',
        description:
          'Dedicated calculators for parents, couples, and pet owners—all in one lightweight app.',
        highlights: [
          'Baby Age Tracker measuring infant and toddler age precisely in weeks and days',
          'Future Age Predictor (age on any future date) & Reverse Calculator (age to birth year)',
          'Relationship / Love Tracker down to the exact day plus Dog & Cat pet-to-human age converters',
        ],
      },
      {
        title: 'Zodiac, Astro & Planetary Ages',
        description:
          'Explore fun personality, birthstone, and cosmic insights based on your date of birth.',
        highlights: [
          'Western & Chinese Zodiac signs with spirit animal, personality traits, and compatibility',
          'Birthstone details along with lucky numbers and lucky days',
          'Planetary Age calculator across Mercury, Venus, Earth, Mars, Jupiter, and Saturn',
        ],
      },
      {
        title: 'Curated Greetings & Occasions Library',
        description:
          'Find and share thoughtful messages for every celebration in a single tap.',
        highlights: [
          'Hundreds of ready-to-send greetings for Birthdays, Anniversaries, Holidays, and New Year',
          'Categories for Family (Mom, Dad, Brother, Sister), Motivation, Thank You, and Sorry',
          'Clean modern interface with dark mode support and instant 1-tap sharing',
        ],
      },
    ],
    integrations: [
      '1-Tap Native OS Share Sheet',
      'Leap-Year Standard Date Engine',
      'Western & Chinese Zodiac Lookup',
      'Dark Mode & Lightweight Offline UI',
    ],
    plans: [
      {
        name: 'Free with Optional Upgrades',
        summary: 'All core age calculators, zodiac insights, milestone trackers, and greetings included.',
        bullets: [
          'Exact DOB calculation, life stats & birthday milestone countdowns',
          'Baby, future, reverse, relationship & dog/cat pet age calculators',
          'Western/Chinese zodiac, planetary ages & full greetings library',
          'Supported by ads with optional in-app purchases',
        ],
      },
    ],
    privacyHighlights: [
      'All date, zodiac, pet, and milestone calculations run locally and instantly on your device.',
      'Lightweight utility built without requiring accounts or cloud profiles.',
      'Dedicated app Privacy Policy & Terms available at age-calculator-website-beta.vercel.app.',
    ],
    faqs: [
      {
        question: 'Does Age Calculator account for leap years accurately?',
        answer:
          'Yes. All calculations follow standard leap-year calendar rules to show accurate years, months, weeks, days, and countdowns.',
      },
      {
        question: 'Can I calculate pet ages or baby ages in weeks?',
        answer:
          'Yes. Dedicated tools include a Baby Age Tracker (in weeks and days), Dog and Cat human-age converters, a Future Age Predictor, a Reverse Birth Year calculator, and a Relationship Tracker.',
      },
      {
        question: 'Does it include shareable birthday and anniversary messages?',
        answer:
          'Yes. Browse hundreds of curated greetings across Birthdays, Anniversaries, Holidays, Family, Motivation, Thank You, and Sorry—ready to share with one tap.',
      },
    ],
  },
  {
    slug: 'money-manager',
    name: 'Money Manager – Track Expenses',
    shortName: 'Money Manager',
    subtitle: 'Track Income, Expenses, Budgets & Spending Trends',
    tagline:
      'A clean, intuitive finance manager for tracking daily income, expenses, monthly category budgets, and spending trends across personal and business profiles.',
    description:
      'Money Manager – Track Expenses gives you a clear picture of where your money goes in one calm dashboard. Log income and expenses fast with quick date pills and region-scaled amount chips, hide balances instantly with the Privacy Balance toggle, organize monthly budgets by category with auto-calculated totals, and analyze spending trends.',
    category: 'Finance',
    platforms: ['iOS', 'Android'],
    bundleId: 'com.taptapcreate.moneymanager',
    icon: '/images/apps/money-manager-icon.jpg',
    accentColor: '#059669',
    accentSecondary: '#10B981',
    gradientClass: 'from-emerald-600 via-green-600 to-teal-500',
    badgeText: 'Personal & Business Finance',
    heroStats: [
      { label: 'Platforms', value: 'iOS, iPadOS & Android' },
      { label: 'Profiles', value: 'Personal & Business' },
      { label: 'Privacy', value: 'Balance Hide Toggle' },
      { label: 'Latest', value: 'v1.0.3 Quick Entry' },
    ],
    storeLinks: [
      {
        label: 'App Store',
        platform: 'iOS',
        href: STUDIO.moneyManagerAppStoreUrl,
      },
      {
        label: 'Google Play',
        platform: 'Android',
        href: STUDIO.moneyManagerPlayStoreUrl,
      },
    ],
    featureGroups: [
      {
        title: 'Clear Income & Expense Timeline',
        description:
          'See every transaction clearly organized with income, spending, and balance at a glance.',
        highlights: [
          'Unified timeline displaying income and expenses together for quick daily review',
          'Separate Personal and Business finance tracking in one simple dashboard',
          '1-tap sharing from transaction details to send clean summary notes',
        ],
      },
      {
        title: 'Fast Entry & Privacy Balance Toggle',
        description:
          'Updated in v1.0.3 to make recording transactions effortless and discreet in public.',
        highlights: [
          'Privacy Balance toggle on the Dashboard to quickly hide or show your amounts anytime',
          'Today and Yesterday quick date pills when adding a new transaction',
          'Currency- and region-scaled quick amount chips (e.g., +$5, +$10, +$50, +$100)',
        ],
      },
      {
        title: 'Monthly & Category Budgeting',
        description:
          'Plan your month ahead and stay in control of how much remains.',
        highlights: [
          'Set monthly budgets and immediately see remaining funds as you log expenses',
          'Add category-level budget amounts with instant auto-calculated monthly totals',
          'Stay organized across recurring everyday categories like food, travel, bills, and healthcare',
        ],
      },
      {
        title: 'Spending Trends & Visual Insights',
        description:
          'Understand your financial habits with clear breakdowns over time.',
        highlights: [
          'Visual category charts including multi-month spending breakdowns (e.g., last 4 months)',
          'At-a-glance monthly income, spending, and balance summary cards',
          'Optimized performance and compatibility across iPhone, iPad, and Android',
        ],
      },
    ],
    integrations: [
      'Currency- & Region-Scaled Quick Chips',
      '1-Tap Transaction Summary Sharing',
      'iOS, iPadOS & Android Support',
      'Encrypted Data in Transit',
    ],
    plans: [
      {
        name: 'Free with Optional Upgrades',
        summary: 'Core income, expense, budgeting, and spending analytics available free to start.',
        bullets: [
          'Income & expense timeline with Personal & Business tracking',
          'Monthly category budgets with auto-calculated totals',
          'Privacy Balance toggle, quick date pills & scaled amount chips',
          'Supported by ads with optional in-app purchases',
        ],
      },
    ],
    privacyHighlights: [
      'Privacy Balance toggle hides sensitive dashboard numbers in one tap when around others.',
      'Data is encrypted in transit per Google Play Data safety disclosures.',
      'Dedicated app Privacy Policy & Terms available at money-manager-app-website.vercel.app.',
    ],
    faqs: [
      {
        question: 'Can I hide my balances on the dashboard?',
        answer:
          'Yes. Version 1.0.3 added a Privacy Balance toggle directly on the Dashboard so you can quickly hide or show your amounts anytime.',
      },
      {
        question: 'Can I track both personal and business spending?',
        answer:
          'Yes. Money Manager lets you organize monthly budgets and separate personal and business finances inside one clean dashboard.',
      },
      {
        question: 'How does quick transaction entry work?',
        answer:
          'When adding a transaction, use Today / Yesterday quick date pills and currency-scaled amount chips (such as +$5, +$10, +$50, +$100) for faster entry, then share a clean summary note in 1 tap.',
      },
    ],
  },
];

export function getAppBySlug(slug: string): TapTapApp | undefined {
  return APPS.find((app) => app.slug === slug);
}

export const STUDIO_FAQS = [
  {
    category: 'General',
    question: 'What is TapTapCreate?',
    answer:
      'TapTapCreate is an independent app studio co-founded by three software engineers—Pursharth Zutshi, Mahika Panesar, and Paras Bagri—focused on building fast, privacy-respecting mobile and macOS desktop apps across creativity (Sketchly), AI writing & research (Avenlith Mobile & Mac), task productivity (Todo List), utilities (Age Calculator), and personal finance (Money Manager).',
  },
  {
    category: 'Cross-Device & Credits',
    question: 'How do Avenlith credits and subscriptions work across devices?',
    answer:
      'In Avenlith, an active Apple Pro subscription shares its daily allowance automatically across your iPhone, iPad, and Mac using the same Apple Account (via Restore Purchases). Purchased credit packs can also be linked across iOS, Android, and macOS using your private recovery code.',
  },
  {
    category: 'Privacy',
    question: 'Does TapTapCreate sync my private notes, sketches, or tasks to a cloud library?',
    answer:
      'Sketchly drawings, Avenlith libraries, and Todo List task stores are designed local-first—your saved files live on your device unless you explicitly export, back up, or connect an optional sync/workplace integration.',
  },
  {
    category: 'Support',
    question: 'How can I contact support or report a bug?',
    answer:
      'Email us anytime at taptapcreate43@gmail.com with your app name, platform (iOS, Android, or macOS), and a brief description of your issue or suggestion.',
  },
];
