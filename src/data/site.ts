// ─────────────────────────────────────────────────────────────
//  Media paths point to /public/media. Leave a media field empty ('')
//  and a labelled placeholder shows instead, so the layout holds.
//  Lines marked  ⚠ CONFIRM  must be checked with Todimu before launch.
// ─────────────────────────────────────────────────────────────

export const site = {
    name: 'Todimu Adegoke',
    shortRole: 'Film & TV Producer · Digital Creative',
    descriptor: 'Film & TV Producer | Cinematographer | Director | Editor | Development Executive',
    location: 'United Kingdom',
    url: 'https://todimuadegoke.com', // ⚠ CONFIRM final domain (also in astro.config.mjs + public/robots.txt)
    email: 'todimu@xclusivefilmworks.com',
    portfolio: 'https://linktr.ee/tothemu_portfolio',
    imdb: 'https://www.imdb.com/name/nm16424644/',

    // SEO (from the handoff document)
    seoTitle: 'Todimu Adegoke | Film & TV Producer, Cinematographer, Director & Editor',
    seoDescription:
        'Explore the work of Todimu Adegoke, a Film and TV Producer, Cinematographer, Director, Editor and Development Executive working across feature films, television, documentaries and branded content.',
    shareTitle: 'Todimu Adegoke — Stories Built With Vision',
    shareDescription:
        'From story development to the final frame: film, television, documentary and branded storytelling.',
    shareImage: '/og-image.jpg', // 1200×630, add to /public
    shareImageAlt: 'Todimu Adegoke on a film production set operating a camera.',

    // Media — drop files in /public/media and fill these in
    heroVideo: '/media/hero-loop2.mp4', // e.g. '/media/hero-loop.mp4'  (muted 10–20s loop, under 4 MB)
    heroPoster: '/media/hero-poster.jpg', // e.g. '/media/hero-poster.jpg' (first frame of the loop, 2.39:1)
    portrait: '/media/portrait2.jpeg',  //e.g. '/media/portrait.png'    (hero card, 4:5)
    portraitBw: '/media/portrait-bw.jpeg',  //e.g. '/media/portrait-bw.png' (Story section, black & white)
    btsStill: '/media/bts.png', // e.g. '/media/bts.jpg'         (Story section, small inset)
    reelEmbed: 'https://www.youtube-nocookie.com/embed/9sfiCV0DwVY', // e.g. 'https://player.vimeo.com/video/000000000'
    reelPoster: '/media/reel-poster.jpg', // e.g. '/media/reel-poster.jpg'
    reelRuntime: '02:00', // ⚠ CONFIRM — final runtime of the approved reel, e.g. '02:30'

    // Contact form: paste a Web3Forms access key to send enquiries by email.
    // Empty = the form opens the visitor's email app instead.
    web3formsKey: 'b7e25a8b-f769-43f0-a725-469dbd0b371b',

    // Socials — only add confirmed URLs. Empty ones are hidden automatically.
    socials: [
        { label: 'Portfolio', href: 'https://linktr.ee/tothemu_portfolio' },
        { label: 'IMDb', href: 'https://tr.ee/39bBwjQHxQ' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/todimu-adegoke/' }, // ⚠ CONFIRM
        { label: 'Instagram', href: 'https://www.instagram.com/tothemu/' },  // ⚠ CONFIRM
        { label: 'Vimeo', href: '' }, // ⚠ CONFIRM
        { label: 'Youtube', href: 'https://tr.ee/YXNeJClb4s' },
    ],
};

export const nav = [
    { no: '01', label: 'Vision', href: '/#vision' },
    { no: '02', label: 'Selected Work', href: '/#work' },
    { no: '03', label: 'Story', href: '/#story' },
    { no: '04', label: 'Credits', href: '/#credits' },
    { no: '05', label: 'Blog', href: '/journal/' },
];

export const hero = {
    label: 'Showreel · Film / TV / Documentary / Branded',
    arc: 'Story → Production → Cinematography → Delivery',
    titleLines: ['The story', 'starts before', 'the camera'],
    titleAccent: 'rolls.',
    text: 'Film and television producer, cinematographer, director and editor. I develop stories, shape visual language and lead productions from the first idea through filming, post-production and final delivery. Across narrative film, television, documentary and branded content, my focus is work with a clear point of view and a human connection.',
    card: {
        role: 'Film & TV Producer · Cinematographer · Editor · Development Executive',
        location: 'United Kingdom',
        status: 'Available for selected projects',
    },
    strip: ['Story', 'Production', 'Cinematography', 'Editing', 'Delivery'],
};

export const vision = {
    headline: 'I don’t just capture the story.',
    headlineMuted: 'I help build it.',
    text: 'A strong image matters. So does the idea behind it, the people at its centre and the decisions that carry it from script to screen. My work brings development, production and post-production into one creative process — so the story remains clear, purposeful and engaging at every stage.',
    principles: [
        {
            title: 'Story before spectacle',
            text: 'Every creative decision should serve the story. I begin by understanding the subject, audience and emotional core, then build the visual approach around what the work needs to communicate.',
        },
        {
            title: 'From concept to final frame',
            text: 'I work across development, writing, producing, directing, cinematography and editing. That connected perspective helps keep the original intention alive through every stage of production.',
        },
        {
            title: 'Craft with purpose',
            text: 'Strong visuals and polished post-production should do more than impress. They should make the work clearer, more memorable and more meaningful to the people watching.',
        },
    ],
};

export const reel = {
    label: 'Selected work · Showreel',
    title: 'A body of work. Many ways to tell a story.',
    caption:
        'A selection of narrative, documentary, television and branded work across producing, directing, cinematography and editing.',
};

// ── ACT II — SELECTED WORK ──────────────────────────────────
export type Category = 'Feature Film' | 'Television' | 'Documentary' | 'Education' | 'Branded / Digital';

export const workIntro =
    'A selection of projects across film, television, documentary, education and branded storytelling. Each project reflects a different part of the process — from developing the idea and leading production to shaping the image and finishing the story.';

export const filters: ('All' | Category)[] = [
    'All',
    'Feature Film',
    'Television',
    'Documentary',
    'Education',
    'Branded / Digital',
];

export type Work = {
    no: string;
    title: string;
    format: string;
    category: Category;
    credit: string;
    text: string;
    image: string; // approved still / key art only
    embed?: string; // optional: YouTube/Vimeo EMBED link — plays inside the pop-up
    videoUrl?: string; // optional: link to the full video (opens in a new tab)
    videoLabel?: string; // optional: button text, default 'Watch full video'
};

export const works: Work[] = [
    {
        no: 'SC.01',
        title: 'Tokunbo',
        format: 'Feature Film · Netflix Original',
        category: 'Feature Film',
        credit: 'Development Executive · Lead Writer',
        text: 'A feature film developed and written by Todimu, released as a Netflix Original. The film received an AMVCA 2025 nomination and reached Netflix Top 10 lists in multiple countries.',
        image: '/media/tokunbo.jpg',
        embed: 'https://www.youtube-nocookie.com/embed/RSWLW7bzFrQ', // trailer, plays in the pop-up
        videoUrl: 'https://www.youtube.com/watch?v=RSWLW7bzFrQ', // full film, opens in a new tab
        videoLabel: 'Watch on Netflix',
    },
    {
        no: 'SC.02',
        title: 'Unscripted',
        format: 'Television Series',
        category: 'Television',
        credit: 'Writer · Director · Editor · Post-Production Supervisor',
        text: 'A television series for which Todimu shaped the writing and creative direction, directed the production, edited the episodes and supervised post-production.',
        image: '/media/unscripted.png',
        //embed: 'https://www.youtube-nocookie.com/embed/videoID', // trailer, plays in the pop-up
        videoUrl: 'https://www.youtube.com/watch?v=RSWLW7bzFrQ', // full film, opens in a new tab
        videoLabel: 'Watch on Netflix',
    },
    {
        no: 'SC.03',
        title: 'OAO Masterclass',
        format: 'Educational Series / Masterclass',
        category: 'Education',
        credit: 'Co-Director',
        text: 'An educational series credit demonstrating experience in purpose and building a six-figure childminding business.',
        image: '/media/oao-masterclass.jpg',
        embed: 'https://www.youtube-nocookie.com/embed/r2FbBIE7RJ0', // trailer, plays in the pop-up
        videoUrl: 'https://www.youtube.com/watch?v=r2FbBIE7RJ0', // full film, opens in a new tab
        videoLabel: 'Watch on Youtube',
    },
    {
        no: 'SC.04',
        title: 'Kari',
        format: 'Advocacy Film',
        category: 'Documentary',
        credit: 'Producer · Director · Cinematographer · Editor',
        text: 'An advocacy film on which Todimu held creative and production responsibilities across the full filmmaking process.',
        image: '/media/kari.jpg',
        embed: 'https://www.youtube-nocookie.com/embed/9sfiCV0DwVY', // trailer, plays in the pop-up
        videoUrl: 'https://www.youtube.com/watch?v=9sfiCV0DwVY', // full film, opens in a new tab
        videoLabel: 'Watch on Youtube',
    },
    {
        no: 'SC.05',
        title: 'TFPAW Documentary',
        format: 'Documentary',
        category: 'Documentary',
        credit: 'Producer · Cinematographer · Editor',
        text: 'A documentary project produced, shot and edited by Todimu, reflecting his work in documentary and community-focused storytelling.',
        image: '/media/tfpaw.png',
        embed: 'https://www.youtube-nocookie.com/embed/pvSx5a6u9M4', // trailer, plays in the pop-up
        videoUrl: 'https://www.youtube.com/watch?app=desktop&v=pvSx5a6u9M4', // full film, opens in a new tab
        videoLabel: 'Watch on Youtube',
    },
    {
        no: 'SC.06',
        title: 'COVID Commercial',
        format: 'Motion Graphics / Editorial / Screen Project', // ⚠ CONFIRM exact format
        category: 'Branded / Digital', // ⚠ CONFIRM category once the format is known
        credit: 'Producer · Editor',
        text: 'A screen project during the covid19 pandemic, for which Todimu was credited as producer and editor.',
        image: '/media/covid19.png',
        //embed: 'https://www.youtube-nocookie.com/embed/RSWLW7bzFrQ', // trailer, plays in the pop-up
        videoUrl: 'https://www.youtube.com/@Tothemu/featured', // full film, opens in a new tab
        videoLabel: 'Watch on Youtube',
    },
];

// ── ACT III — STORY ─────────────────────────────────────────
export const story = {
    headline: 'The filmmaker behind the frame.',
    paragraphs: [
        'Todimu Adegoke is a Film and TV Producer, Cinematographer, Editor and Development Executive whose work spans feature films, television, documentaries, educational productions, branded campaigns and digital content. Since beginning his professional career in 2016, he has worked across the full screen-production process — developing ideas, writing scripts and treatments, producing and directing projects, operating camera, shaping edits and overseeing post-production through final delivery.',
        'His approach is grounded in story and collaboration. Whether developing a feature screenplay, producing a documentary, directing a television project or creating content for a brand, he looks for the human detail that gives the work meaning and the visual language that helps an audience connect with it.',
        'As Development Executive and Lead Writer on TOKUNBO, a Netflix Original, he helped take a story from development and screenplay through to a global streaming release. His work on UNSCRIPTED brought together writing, directing, editing and post-production supervision. Across other projects, he has created educational and advocacy content, led multi-camera studio and live-event productions, and worked with creative teams and NGO stakeholders to deliver stories with clear audience and advocacy goals.',
        'He is trained in Advanced Cinema Editing at the University of Southern California’s School of Cinematic Arts through its partnership with Netflix, under Oscar-winning editor Doug Blush. His further training includes post-production with Niyi Akinmolayan, post-production training at Anthill Studios, story development through the Catalyst Story Institute and U.S. Embassy fellowship, and film production and business programmes.',
        'Todimu is endorsed under the UK Global Talent route in the Exceptional Talent category for his work in Film and Television. He was selected as one of 35 global producers for the Berlinale 2026 European Film Market Producer’s Toolbox and was also selected for the U.S. Embassy x Catalyst Story Institute Global Storytelling Initiative in 2021.',
    ],
    caption: 'Behind the frame: developing the idea, building the image and bringing the production together.',
    stats: [
        { value: '10+', label: 'Years of professional screen-production experience' },
        { value: '60+', label: 'Emerging filmmakers mentored through Xclusive Hideout Film Workshop' },
        { value: '35', label: 'Producers selected globally for the Berlinale 2026 EFM Producer’s Toolbox' },
    ],
};

// ── ACT IV — CREDITS ────────────────────────────────────────

export const filmography = [
    { year: '2024', title: 'Tokunbo', director: '', format: 'Feature Film / Netflix Original', role: 'Development Executive · Lead Writer' },
    { year: '2023', title: 'Unscripted', director: '', format: 'Television Series', role: 'Writer · Director · Editor · Post-Production Supervisor' },
    { year: '2022', title: 'Sesame Square [NY]', director: '', format: 'Educational Series', role: 'Co-Director' },
    { year: '2021', title: 'Kari', director: '', format: 'Advocacy Film', role: 'Producer · Director · Cinematographer · Editor' },
    { year: '2020', title: 'TFPAW Documentary', director: '', format: 'Documentary', role: 'Producer · Cinematographer · Editor' },
    { year: '2019', title: 'The Bid', director: '', format: 'Screen Project', role: 'Producer · Editor' },
    { year: '2028', title: 'Exhale', director: '', format: 'Europe–African Co-production', role: 'Lead Writer' },
    { year: '2018', title: 'The Brunt', director: '', format: 'Screen Project', role: 'Director · Editor · Cinematographer' },
    { year: '2027', title: 'Makoko', director: '', format: 'Feature in Development (Sozo Films)', role: 'Co-Writer' },
    { year: '2019', title: 'ThePelumiAlabi Series', director: '', format: 'Series', role: 'Director · Cinematographer · Editor' }, // ⚠ CONFIRM spelling
    { year: '2020', title: 'My 18th Birthday', director: '', format: 'Screen Project', role: 'Director · Editor · Producer' },
];

// `show: false` keeps an item off the site until it is confirmed.
export const recognition = [
    { label: 'Exceptional Talent', title: 'UK Global Talent', text: 'Endorsed under the Exceptional Talent category for Film and Television (PACT / Arts Council England).', show: true },
    { label: 'Selected Producer', title: 'Berlinale 2026 — EFM Producer’s Toolbox', text: 'One of 35 producers selected globally for the European Film Market Producer’s Toolbox Programme, Germany.', show: true },
    { label: 'Nominee', title: 'AMVCA 2025 — Tokunbo', text: 'Africa Magic Viewers’ Choice Awards nomination for the Netflix Original.', show: true },
    { label: 'Netflix Global Top 10', title: 'Tokunbo', text: 'Reached Netflix global Top 10 lists in multiple countries.', show: true },
    { label: 'Selected Filmmaker', title: 'U.S. Embassy × Catalyst Story Institute', text: 'Global Storytelling Initiative, 2021.', show: true },
    { label: 'Speaker', title: 'Nigerian International Film Summit', text: 'Next Generation Filmmakers Panel, 2021.', show: true },
    { label: '2026', title: 'Toronto International Film Festival', text: 'Confirm the exact nature of participation before publishing.', show: false }, // ⚠ CONFIRM
];

export const training = [
    { year: '2026', title: 'Berlinale European Film Market', text: 'EFM Producer’s Toolbox Fellowship — Film and Documentary Production' },
    { year: '2022', title: 'USC School of Cinematic Arts × Netflix × KAP', text: 'Advanced Cinema Editing, under Oscar-winning editor Doug Blush' },
    { year: '2021', title: 'NIFS FilmBiz Hub', text: 'Business of Film' },
    { year: '2021', title: 'Next-Gen Cohort', text: 'Film Production Standards' },
    { year: '2020', title: 'Post with Niyi Akinmolayan (Anthill studio)', text: 'Post-Production: Editing and Colour Grading' },
    { year: '2017', title: 'Mastershots Film Academy', text: 'Cinematography, Editing and Directing' },
    //{ year: '', title: 'Anthill Studios', text: 'Post-production training' },
    { year: '2021', title: 'Catalyst Story Institute + U.S. Embassy Fellowship', text: 'Story Development' },
    { year: '2021', title: 'MCWCO 2.0 Filmmaker Residency', text: 'Film and TV Production' },
    { year: '2024', title: 'Teesside University, United Kingdom', text: 'MSc Computer Science' },
    { year: '2019', title: 'University of Ilorin, Nigeria', text: 'BEng Computer Engineering' },
];

// ── SERVICES + KIT ──────────────────────────────────────────
export const services = [
    { title: 'Film & Television Production', text: 'From development and planning to production and delivery. Producing narrative films, television programmes and screen projects with attention to story, people, resources and execution.' },
    { title: 'Cinematography & Directing', text: 'Visual storytelling shaped through camera, lighting, composition and direction. Single-camera and multi-camera production for narrative, documentary, studio and live-event work.' },
    { title: 'Editing & Post-Production', text: 'Story-led editing, post-production supervision and finishing. From footage organisation and editorial structure to colour, motion graphics, versioning and platform-ready delivery.' },
    { title: 'Documentary & Social-Impact Storytelling', text: 'Human-centred stories that bring people, communities and issues into focus. Documentary, advocacy, educational and NGO-related content developed with sensitivity and purpose.' },
    { title: 'Branded & Digital Content', text: 'Promotional campaigns, branded films, podcasts and social-first content adapted for television, web and digital platforms.' },
];

export const kit = [
    { label: 'Camera systems', value: 'RED, Sony camera systems and Canon cameras; single- and multi-camera setups' },
    { label: 'Cinematography', value: 'Camera operation, composition, visual storytelling and lighting design' },
    { label: 'Lighting', value: 'Studio, location, interview and multi-camera productions' },
    { label: 'Audio', value: 'Sound setup and production audio for video and multi-camera workflows' },
    { label: 'Post-production', value: 'Premiere Pro (Advanced), After Effects, DaVinci Resolve, Final Cut Pro' },
    { label: 'Design & development', value: 'Photoshop, CorelDRAW, Final Draft, Microsoft Office' },
    { label: 'Drone', value: 'CAA-certified drone pilot' },
];

export const craftStatement =
    'My approach is grounded in both practical production experience and formal craft development. I trained in Advanced Cinema Editing at USC School of Cinematic Arts in partnership with Netflix under Oscar-winning editor Doug Blush, and have undertaken further training in post-production, editing, colour grading, cinematography, directing and film development.';

// ── TESTIMONIAL ─────────────────────────────────────────────
// Leave `quote` empty until Todimu supplies a real, approved quote
// with written permission. While empty, the collaboration statement shows.
export const testimonial = {
    quote: '',
    name: '',
    project: '',
    fallbackTitle: 'Good work is always a collaboration.',
    fallbackText:
        'Every project is built with the people who bring it to life — writers, directors, producers, crew, cast, clients and creative partners.',
};

// ── CONTACT ─────────────────────────────────────────────────
export const contact = {
    label: 'Fade out — Contact',
    titleLines: ['Let’s make', 'something that'],
    titleAccent: 'stays with you.',
    text: 'Have a story to tell, a project to develop or a production to bring to life? Get in touch. I’m available for selected film, television, documentary and branded-content collaborations.',
    cta: 'Send a project brief',
    projectTypes: ['Feature film', 'Television', 'Documentary', 'Branded / digital content', 'Education / NGO', 'Other'],
    success: 'Thank you for reaching out. Your project enquiry has been received.',
};

// ─────────────────────────────────────────────────────────────
//  VISUAL UPGRADE — hero scroll story, gallery marquee, Vision 3D
// ─────────────────────────────────────────────────────────────

// HERO SCROLL STORY
// Each chapter has its own picture. As the text changes on scroll,
// the picture behind it cross-fades to the next one.
// Leave an image '' and a placeholder glow shows instead.
export const heroStory = {
    image: '/media/hero-poster.jpg', // chapter 00 — behind the main headline
    chapters: [
        { no: '01', label: 'Production', title: 'Production', text: 'From development and planning to production and delivery.', image: '/media/hero1.jpg' },
        { no: '02', label: 'Cinematography', title: 'Cinematography', text: 'Visual storytelling shaped through camera, lighting, composition and direction.', image: '/media/hero3.png' },
        { no: '03', label: 'Editing', title: 'Editing', text: 'Story-led editing, post-production supervision and finishing.', image: '/media/hero2.jpg' },
        { no: '04', label: 'Delivery', title: 'Final frame', text: 'From the first idea to the final frame, Todimu brings story, image and execution together.', image: '/media/hero4.jpg' },
    ],
};

// GALLERY MARQUEE — stills that drift under the hero. Add or remove freely.
export const gallery = [
    { src: '/media/marquee1.jpg', caption: 'gallery' },
    { src: '/media/marquee2.jpg', caption: 'gallery' },
    { src: '/media/marquee3.jpg', caption: 'gallery' },
    { src: '/media/marquee4.jpg', caption: 'gallery' },
    { src: '/media/marquee5.jpg', caption: 'gallery' },
    { src: '/media/marquee6.jpg', caption: 'gallery' },
    { src: '/media/marquee7.jpg', caption: 'gallery' },
    { src: '/media/marquee8.jpg', caption: 'gallery' },
    { src: '/media/marquee9.jpg', caption: 'gallery' },
    { src: '/media/marquee10.jpg', caption: 'gallery' },
];

// VISION — one photo per principle, shown on hover (same order as vision.principles)
export const principleImages = ['/media/principle1.jpg', '/media/principle2.jpg', '/media/principle3.jpg'];

// VISION TURNTABLE — real photos of a camera turning, played by scroll.
// Put the frames in /public/media/turntable/ named frame-01.webp, frame-02.webp, …
// and set `count` to how many there are. count: 0 = use the 3D camera built in code.
export const turntable = {
    folder: '/media/turntable/',
    count: 61,
    ext: 'webp',
};