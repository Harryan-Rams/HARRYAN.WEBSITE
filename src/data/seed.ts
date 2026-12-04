/* ============================================================================
   HARRYAN RAMS :: Seed content
   ----------------------------------------------------------------------------
   This is the *source of truth* used to populate the site on first run
   (local fallback) and to seed the Supabase database.

   IMPORTANT: names, dates and chapter titles below are taken directly from
   Harryan's supplied biography. No facts have been invented. Every field here
   is fully editable from the Admin Dashboard.
   ========================================================================== */

import type {
  Achievement,
  BlogPost,
  GalleryImage,
  LoveStory,
  LoveStoryEvent,
  MediaItem,
  Memory,
  Project,
  SiteProfile,
  SocialLink,
  StoryChapter,
} from '@/lib/types'

export const seedProfile: SiteProfile = {
  id: 'profile',
  full_name: 'Harryan Rams',
  tagline: 'My Personal World',
  headline: 'Creator, developer and storyteller — building a world worth remembering.',
  bio_short:
    'Harryan Rams is a young Kenyan creator working across technology, design and media. This is his personal world: his story, his projects and the moments that shaped him.',
  bio_long:
    'Born in Nairobi in 2009, Harryan Rams has grown from a curious child into a builder of technology, media and design projects. Along the way he discovered music, entered the world of technology, formed lifelong friendships, and began creating projects that serve real people in his community. This website is the home of that journey — an honest, living record of his story, his work and the people who matter most to him.',
  location: 'Nairobi, Kenya',
  email: 'harryanrams2007@gmail.com',
  phone: '',
  avatar_url: null,
  hero_url: null,
  favicon_url: null,
}

/* --------------------------------- STORY ---------------------------------- */

export const seedChapters: StoryChapter[] = [
  {
    id: 'chapter-01',
    order_index: 1,
    number: '01',
    title: 'Born in Nairobi',
    period: '2009',
    summary: 'The beginning of everything — born in Nairobi, Kenya, in 2009.',
    body: 'The story of Harryan Rams begins in Nairobi, Kenya, in 2009. This is the opening chapter — the place and the year where a new life, and a new world, started.',
    image_url: null,
  },
  {
    id: 'chapter-02',
    order_index: 2,
    number: '02',
    title: 'A New Beginning',
    period: '2016',
    summary: 'In 2016, a new beginning shaped the years that followed.',
    body: 'In 2016 a new beginning arrived. This chapter marks a turning point — the start of a new season in Harryan\u2019s life that would shape everything that came after.',
    image_url: null,
  },
  {
    id: 'chapter-03',
    order_index: 3,
    number: '03',
    title: 'Discovering Music',
    period: '',
    summary: 'The chapter where music entered the story.',
    body: 'This is the chapter of discovering music — the sounds, the feelings and the first sparks of creativity that would stay part of Harryan\u2019s world.',
    image_url: null,
  },
  {
    id: 'chapter-04',
    order_index: 4,
    number: '04',
    title: 'Entering Technology',
    period: '',
    summary: 'Stepping into the world of technology.',
    body: 'Here the story turns toward technology — the moment Harryan stepped into a world of computers, curiosity and building things that had never existed before.',
    image_url: null,
  },
  {
    id: 'chapter-05',
    order_index: 5,
    number: '05',
    title: 'Design, Friendship and Growth',
    period: '',
    summary: 'Design, friendship and personal growth came together.',
    body: 'A chapter about design, friendship and growth — learning to create, learning from people, and growing through both.',
    image_url: null,
  },
  {
    id: 'chapter-06',
    order_index: 6,
    number: '06',
    title: 'Programming and Media Journey',
    period: '',
    summary: 'The journey into programming and media took shape.',
    body: 'This chapter follows the programming and media journey — writing code, telling stories, and bringing the two together.',
    image_url: null,
  },
  {
    id: 'chapter-07',
    order_index: 7,
    number: '07',
    title: 'The Big Project',
    period: '',
    summary: 'The arrival of the big project.',
    body: 'The chapter of the big project — the moment ambition became something real, and a major idea began to take form.',
    image_url: null,
  },
  {
    id: 'chapter-08',
    order_index: 8,
    number: '08',
    title: 'Full Media Development',
    period: '',
    summary: 'Moving into full media development.',
    body: 'Here the story expands into full media development — producing, building and running media work end to end.',
    image_url: null,
  },
  {
    id: 'chapter-09',
    order_index: 9,
    number: '09',
    title: 'Compassion-Peach Project',
    period: '',
    summary: 'The Compassion-Peach project chapter.',
    body: 'A chapter centred on the Compassion-Peach project — work built with purpose, care and community in mind.',
    image_url: null,
  },
  {
    id: 'chapter-10',
    order_index: 10,
    number: '10',
    title: 'Today and Tomorrow',
    period: '',
    summary: 'Where things stand today, and where they go tomorrow.',
    body: 'This chapter looks at today and tomorrow — the present moment, and the direction the story is heading next.',
    image_url: null,
  },
  {
    id: 'chapter-11',
    order_index: 11,
    number: '11',
    title: 'Closing Summary',
    period: '',
    summary: 'A summary that brings the story together.',
    body: 'A closing summary — gathering the threads of the story so far, and honouring the journey that brought Harryan to this point.',
    image_url: null,
  },
  {
    id: 'chapter-12',
    order_index: 12,
    number: '12',
    title: 'The Best Chapters Are Yet to Come',
    period: '',
    summary: 'The story continues — the best chapters are yet to come.',
    body: 'The final chapter of this collection, and the first of the next: the best chapters are yet to come.',
    image_url: null,
  },
]

/* -------------------------------- PROJECTS -------------------------------- */

export const seedProjects: Project[] = [
  {
    id: 'project-hbank',
    title: 'H-BANK',
    slug: 'h-bank',
    category: 'Fintech',
    summary: 'A banking and financial technology project.',
    description:
      'H-BANK is one of Harryan\u2019s core technology projects — a venture in the world of banking and financial technology. Details, features and links can be managed at any time from the Admin Dashboard.',
    image_url: null,
    tags: ['Fintech', 'Technology', 'Product'],
    link: null,
    status: 'active',
    featured: true,
    order_index: 1,
  },
  {
    id: 'project-compassion-safe',
    title: 'Compassion Safe',
    slug: 'compassion-safe',
    category: 'Community',
    summary: 'A compassion-driven safety and community project.',
    description:
      'Compassion Safe is a project built around compassion and community safety. It reflects Harryan\u2019s commitment to work that protects and serves the people around him.',
    image_url: null,
    tags: ['Compassion', 'Community', 'Impact'],
    link: null,
    status: 'active',
    featured: true,
    order_index: 2,
  },
  {
    id: 'project-compassion-peach',
    title: 'Compassion-Peach',
    slug: 'compassion-peach',
    category: 'Community',
    summary: 'The Compassion-Peach project — warm, human-centred work.',
    description:
      'Compassion-Peach is a project close to Harryan\u2019s heart, and the subject of its own chapter in his story. It stands for warmth, care and building something that helps people.',
    image_url: null,
    tags: ['Compassion', 'Design', 'Community'],
    link: null,
    status: 'active',
    featured: true,
    order_index: 3,
  },
  {
    id: 'project-fgck-media',
    title: 'FGCK Lwanda CDC Media Group',
    slug: 'fgck-lwanda-cdc-media-group',
    category: 'Media',
    summary: 'A media group covering full media development.',
    description:
      'FGCK Lwanda CDC Media Group is Harryan\u2019s media collective — covering full media development, from production to publishing. It is the home of his media work and creative output.',
    image_url: null,
    tags: ['Media', 'Production', 'Team'],
    link: null,
    status: 'active',
    featured: true,
    order_index: 4,
  },
]

/* --------------------------------- MEDIA ---------------------------------- */

export const seedMedia: MediaItem[] = [
  {
    id: 'media-01',
    title: 'FGCK Lwanda CDC Media Group — Showreel',
    type: 'video',
    description: 'A showcase of the media group\u2019s production work.',
    thumbnail_url: null,
    media_url: null,
    embed_url: null,
    year: '2025',
    order_index: 1,
  },
  {
    id: 'media-02',
    title: 'Music & Sound',
    type: 'audio',
    description: 'Original music and sound work from the journey into music.',
    thumbnail_url: null,
    media_url: null,
    embed_url: null,
    year: '2024',
    order_index: 2,
  },
  {
    id: 'media-03',
    title: 'Design Collection',
    type: 'design',
    description: 'Selected graphic and product design work.',
    thumbnail_url: null,
    media_url: null,
    embed_url: null,
    year: '2025',
    order_index: 3,
  },
]

/* -------------------------------- GALLERY --------------------------------- */

export const seedGallery: GalleryImage[] = [
  {
    id: 'gallery-01',
    title: 'Portrait',
    caption: 'A portrait moment.',
    image_url: '',
    album: 'Portraits',
    order_index: 1,
    hero: false,
  },
  {
    id: 'gallery-02',
    title: 'In the Field',
    caption: 'Working on location.',
    image_url: '',
    album: 'Work',
    order_index: 2,
    hero: false,
  },
  {
    id: 'gallery-03',
    title: 'With the Team',
    caption: 'Moments with the media group.',
    image_url: '',
    album: 'Work',
    order_index: 3,
    hero: false,
  },
]

/* ------------------------------ ACHIEVEMENTS ------------------------------ */

export const seedAchievements: Achievement[] = [
  {
    id: 'ach-01',
    title: 'Founded FGCK Lwanda CDC Media Group',
    description: 'Established a media group dedicated to full media development.',
    date: '2025-01-01',
    category: 'Media',
    icon: 'Radio',
    order_index: 1,
  },
  {
    id: 'ach-02',
    title: 'Launched the Compassion-Peach Project',
    description: 'Created a compassion-driven project centred on helping people.',
    date: '2025-06-01',
    category: 'Community',
    icon: 'Heart',
    order_index: 2,
  },
]

/* --------------------------------- BLOG ----------------------------------- */

export const seedPosts: BlogPost[] = [
  {
    id: 'post-01',
    title: 'Welcome to my personal world',
    slug: 'welcome-to-my-personal-world',
    excerpt: 'An introduction to this website, and to the story it holds.',
    content:
      'Welcome. This website is my personal world — a place for my story, my projects, my media, my gallery and my thoughts.\n\nEverything here is built from my own experience. Take your time, look around, and get to know the journey.',
    cover_url: null,
    tags: ['Personal', 'Introduction'],
    status: 'published',
    published_at: '2025-11-24',
  },
]

/* ------------------------- PRIVATE AREA :: MEMORIES ----------------------- */

export const seedMemories: Memory[] = [
  {
    id: 'memory-01',
    title: 'My first memory to keep here',
    content:
      'This is a private space for my own memories. I can add, edit and remove them any time from the Admin Dashboard. Nothing here is ever shown on the public website.',
    date: '2025-11-24',
    image_url: null,
    category: 'Personal',
    order_index: 1,
  },
]

/* ------------------------ PRIVATE AREA :: LOVE STORIES -------------------- */

export const seedLoveStories: LoveStory[] = [
  {
    id: 'love-marion',
    name: 'Marion Masha',
    nickname: '',
    relationship_label: 'Official relationship',
    first_met: '',
    official_date: '2025-11-24',
    met_where:
      'Homa Bay Cluster Compassion Kenya — Soft Talents event at Ambassador Pamela Mboya Girls High School',
    story: [
      'How we met',
      'Our journey began through the Homa Bay Cluster Compassion Kenya. We first met at Ambassador Pamela Mboya Girls High School when we attended a Soft Talents event.',
      '',
      'The day she said YES',
      'Our official relationship began on 24 November 2025. That was the special day Marion said YES to me, marking the beginning of our relationship.',
      '',
      'Who Marion is',
      'Marion is such an amazing girl. She is cool, understanding, caring and easy to talk to. She has a beautiful heart, a humble spirit and a special way of making people feel comfortable around her. She listens, respects others and knows how to handle situations maturely. Honestly, she is one of those rare girls whose personality speaks louder than words.',
      '',
      'Our challenges and understanding',
      'Even though we sometimes experience conflicts and misunderstandings, what matters is the ability to understand each other, remain calm and work through difficult moments. Like every relationship, ours has its own challenges, but every experience becomes another part of our story.',
      '',
      'A special message',
      'Marion, you are a special part of my journey. Our story is still being written, and I hope the memories we create will always remain meaningful. 24 November 2025 — the day she said YES.',
    ].join('\n'),
    portrait_url: null,
    accent: 'wine',
    order_index: 1,
    is_public: true,
  },
  {
    id: 'love-leonida',
    name: 'Leonida Akinyi Juma',
    nickname: '',
    relationship_label: 'The girl I once admired from a distance',
    first_met: '',
    official_date: null,
    met_where: 'Bishop Odongo Academy',
    story: [
      'The Girl I Once Admired From a Distance',
      '',
      'Sometimes, life brings someone into your heart long before you get the courage to tell them how you feel.',
      '',
      'I first met Leonida Akinyi Juma when I was studying at Bishop Odongo Academy. From the first time I saw her, I found her beautiful and special. I admired her, but approaching her and expressing my feelings was my biggest challenge.',
      '',
      'During my second week at that school, I gathered the courage to approach her and tell her how I felt. But as soon as I got close to her, everything I had planned disappeared. I became confused, nervous and almost lost my words.',
      '',
      'Time passed, but the feelings remained in my heart.',
      '',
      'Then, in 2026, something beautiful happened. We met again on Facebook. This time, I decided not to hide my feelings. I opened my heart and told her everything I had wanted to say for so long. To my happiness, she accepted me.',
      '',
      'Why I Love Her',
      '',
      'Leonida is:',
      '- Cool and calm.',
      '- Understanding and caring.',
      '- Kind-hearted.',
      '- Loving and supportive.',
      '- Humble and respectful.',
      '- Beautiful inside and out.',
      '- Patient and trustworthy.',
      '- Special because of her personality.',
      '',
      'Leonida, I don\'t just love you because of your beauty. I appreciate the person you are, your character, your kindness and the peace your presence brings.',
      '',
      'You were once the girl I admired from a distance, but today, you are someone I am grateful to have in my life.',
      '',
      'I may have taken time to express my feelings, but one thing is certain: you are special to me.',
    ].join('\n'),
    portrait_url: null,
    accent: 'wine',
    order_index: 2,
    is_public: false,
  },
  {
    id: 'love-nancy',
    name: 'Nancy Jojo',
    nickname: 'Jojo',
    relationship_label: 'A story of love, patience and appreciation',
    first_met: '2025-12-26',
    official_date: null,
    met_where: 'Youth Conference',
    story: [
      'A Story of Love, Patience and Appreciation',
      '',
      'Some people come into our lives and leave a special mark on our hearts. For me, one of those people is a girl I lovingly call Jojo.',
      '',
      'Our story began on 26th December 2025, during a Youth Conference. It was a special day because that was when I gathered the courage to approach her and express my feelings.',
      '',
      'I told her that I loved her and that I would really like to date her. She told me that she would call me and let me know her decision.',
      '',
      'I waited, hoping to hear from her, but months passed without receiving that call. Despite the silence, I still wanted to understand what had happened.',
      '',
      'Then came 23rd November 2026, when we met again. I decided to ask her what had happened and why I never received the response I was waiting for. She finally explained her reason, and that gave me a better understanding of the situation.',
      '',
      'Why I Love Jojo',
      '',
      'What makes me love a girl is not simply her physical beauty. It is her character, her beautiful smile, her understanding, her honesty and the respect she gives me.',
      '',
      'I appreciate a girl who supports me, communicates openly with me, remains loyal and genuinely cares about me.',
      '',
      'I admire someone who understands me even when I struggle to express myself, stands beside me during difficult moments and makes me feel valued and appreciated.',
      '',
      'To me, love is not just about physical attraction or how someone makes you feel. It is about appreciating who someone truly is.',
      '',
      'I believe that a beautiful face may attract your eyes, but a beautiful heart can capture your soul.',
      '',
      'A Special Message to Jojo',
      '',
      'Jojo, you have a special place in my heart. I may not have the perfect words to explain everything I feel, but I want you to know that I appreciate you for who you are.',
      '',
      'I believe that genuine love begins with friendship, understanding, honesty, respect and patience.',
      '',
      'Whatever tomorrow brings, I want you to know that meeting you was a beautiful part of my journey.',
      '',
      'You are not just a name in my story; you are someone who inspired a beautiful chapter of it.',
      '',
      'With love,\nSomeone who calls you JOJO.',
    ].join('\n'),
    portrait_url: null,
    accent: 'blush',
    order_index: 3,
    is_public: false,
  },
]

export const seedLoveStoryEvents: LoveStoryEvent[] = [
  {
    id: 'lse-marion-1',
    story_id: 'love-marion',
    title: 'We first met',
    description:
      'We first met at Ambassador Pamela Mboya Girls High School during a Soft Talents event, through the Homa Bay Cluster Compassion Kenya.',
    date: '',
    image_url: null,
    order_index: 1,
  },
  {
    id: 'lse-marion-2',
    story_id: 'love-marion',
    title: 'She said YES',
    description: 'The special day Marion said YES to me — the beginning of our relationship.',
    date: '2025-11-24',
    image_url: null,
    order_index: 2,
  },
  {
    id: 'lse-leonida-1',
    story_id: 'love-leonida',
    title: 'First meeting at Bishop Odongo Academy',
    description:
      'I first met Leonida Akinyi Juma while studying at Bishop Odongo Academy. From the first moment I saw her, I found her beautiful and special — though I kept my feelings to myself.',
    date: '',
    image_url: null,
    order_index: 1,
  },
  {
    id: 'lse-leonida-2',
    story_id: 'love-leonida',
    title: 'The second week — gathering the courage',
    description:
      'During my second week at the school, I finally gathered the courage to approach her and tell her how I felt. My heart was racing the whole way there.',
    date: '',
    image_url: null,
    order_index: 2,
  },
  {
    id: 'lse-leonida-3',
    story_id: 'love-leonida',
    title: 'The nervous first approach',
    description:
      'As soon as I got close to her, everything I had planned disappeared. I became confused, nervous and almost lost my words. The feelings stayed, even though the words did not.',
    date: '',
    image_url: null,
    order_index: 3,
  },
  {
    id: 'lse-leonida-4',
    story_id: 'love-leonida',
    title: 'Reconnecting on Facebook in 2026',
    description:
      'Time passed, but the feelings remained. Then in 2026 something beautiful happened — we met again on Facebook, and this time I decided not to hide how I felt.',
    date: '',
    image_url: null,
    order_index: 4,
  },
  {
    id: 'lse-leonida-5',
    story_id: 'love-leonida',
    title: 'She said yes',
    description:
      'I opened my heart and told her everything I had wanted to say for so long. To my happiness, she accepted me.',
    date: '',
    image_url: null,
    order_index: 5,
  },
  {
    id: 'lse-nancy-1',
    story_id: 'love-nancy',
    title: 'First meeting at a Youth Conference',
    description:
      'Our story began on 26th December 2025, during a Youth Conference. It was a special day because that was when I gathered the courage to approach her.',
    date: '2025-12-26',
    image_url: null,
    order_index: 1,
  },
  {
    id: 'lse-nancy-2',
    story_id: 'love-nancy',
    title: 'I told her I loved her',
    description:
      'I told her that I loved her and that I would really like to date her. She told me that she would call me and let me know her decision.',
    date: '2025-12-26',
    image_url: null,
    order_index: 2,
  },
  {
    id: 'lse-nancy-3',
    story_id: 'love-nancy',
    title: 'Waiting for the call',
    description:
      'I waited, hoping to hear from her, but months passed without receiving that call. Despite the silence, I still wanted to understand what had happened.',
    date: '',
    image_url: null,
    order_index: 3,
  },
  {
    id: 'lse-nancy-4',
    story_id: 'love-nancy',
    title: 'Meeting again and finding understanding',
    description:
      'On 23rd November 2026 we met again. I asked her what had happened and why I never received the response I was waiting for. She finally explained her reason, and that gave me a better understanding of the situation.',
    date: '2026-11-23',
    image_url: null,
    order_index: 4,
  },
]

/* ------------------------------ SOCIAL LINKS ------------------------------ */

export const seedSocialLinks: SocialLink[] = [
  { id: 'social-ig', label: 'Instagram', url: 'https://instagram.com/', icon: 'Instagram', order_index: 1 },
  { id: 'social-yt', label: 'YouTube', url: 'https://youtube.com/', icon: 'Youtube', order_index: 2 },
  { id: 'social-x', label: 'X', url: 'https://x.com/', icon: 'Twitter', order_index: 3 },
  { id: 'social-mail', label: 'Email', url: 'mailto:harryanrams2007@gmail.com', icon: 'Mail', order_index: 4 },
]
