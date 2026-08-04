export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  images: string[];
  tags: string[];
  technologies: {
    name: string;
    icon: string;
  }[];
}

export const projectsData: Project[] = [
    {
        id: 1,
        title: 'Nebulearn : Gamified E-learning Platform',
        description:
        'Innovative e-learning platform for algerian CS students & teachers that combines gamification with interactive learning experiences. Features include courses, games, and a statistics dashboard.',
        image:
        'https://res.cloudinary.com/dxostkajd/image/upload/v1755370761/Nebulearn-logo_lfbytd.png',
        images: [
        'https://res.cloudinary.com/dxostkajd/image/upload/hero_lzxori.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/v1755368688/why_td3ehj.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/v1755368685/footer_vkdw8t.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/v1755371192/signup_rd4pwg.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/v1755368684/courses_xdxe4n.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/v1755368685/crashing-ship_pi7dew.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/v1755368686/quiz-invaders_w18p0r.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/v1755368685/add-course_xblrko.png'
        ],
        tags: ['E-learning', 'Gamification', 'Computer Science'],
        technologies: [
        { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
        { name: 'CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
        { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
        { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
        { name: 'Django REST', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg' }
        ]
    },
    {
        id: 2,
        title: 'Golden Spoon : Restaurant Website',
        description:
        'A fancy and responsive restaurant website featuring a menu, reservation system, and location map.',
        image:
        'https://res.cloudinary.com/dxostkajd/image/upload/v1755378435/Golden-spoon-logo_rhtkcx.png',
        images: [
        'https://res.cloudinary.com/dxostkajd/image/upload/v1755378437/hero_n4l00o.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/v1755378437/menu_efptw1.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/v1755378441/reservation_nm7ku0.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/v1755378553/rating_octfi8.png'
        ],
        tags: ['Restaurant'],
        technologies: [
        { name: 'HTML', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
        { name: 'CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
        { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
        { name: 'PHP', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg' }
        ]
    },
    {
        id: 3,
        title: 'LBoulot : Job Matching Platform',
        description:
        'A website designed to help job seekers & employers connect efficiently. Features include job listings, application tracking, and a chat system for direct communication.',
        image:
        'https://res.cloudinary.com/dxostkajd/image/upload/v1755380365/lboulot-logo_kzluau.png',
        images: [
        'https://res.cloudinary.com/dxostkajd/image/upload/v1755380362/hero_tx0m87.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/v1755380356/comment_zyq1wx.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/v1755380357/contact_n33a3h.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/v1755380364/jobseeker-save_czdm72.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/v1755380358/employer_zzxjyn.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/v1755380371/verif_xbmovb.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/v1755380367/premium_gsiftb.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/v1755380360/expenses_hmersa.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/v1755380369/users_nll8eq.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/v1755380373/wilaya_coaamw.png'
        ],
        tags: ['Recruitment', 'Job Portal'],
        technologies: [
        { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
        { name: 'MUI', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/materialui/materialui-original.svg' },
        { name: 'Express', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg' },
        { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
        { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
        { name: 'Socket.IO', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/socketio/socketio-original.svg' }
        ]
    },
    {
        id: 4,
        title: 'Play To Speak : Language Learning Platform For Kids',
        description: ' ',
        image:
        'https://res.cloudinary.com/dxostkajd/image/upload/v1785621216/video_play2speak_xjwoni.png',
        images: [
        'https://res.cloudinary.com/dxostkajd/image/upload/v1785617739/Capture_d_%C3%A9cran_2026-08-01_214747_j13k10.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/v1785617717/Capture_d_%C3%A9cran_2026-08-01_214807_m8jyjt.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/v1785617716/Capture_d_%C3%A9cran_2026-08-01_214827_xkcpo5.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/v1785617723/Capture_d_%C3%A9cran_2026-08-01_214835_i3r7vl.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/v1785617718/Capture_d_%C3%A9cran_2026-08-01_214850_cwoekq.png'
        ],
        tags: ['E-learning', 'Orthophony'],
        technologies: [
        { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg' },
        { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
        { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
        { name: 'Supabase', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg' }
        ]
    }, 
    {
        id: 5,
        title: 'Portfolio Website',
        description: ' ',
        image: '',
        images: [
        ],
        tags: ['Portfolio', 'Web Development'],
        technologies: []
    },
    {
        id: 6,
        title: 'Portfolio Website',
        description: ' ',
        image: '',
        images: [],
        tags: ['Portfolio', 'Web Development'],
        technologies: []
    },
    {
        id: 7,
        title: 'Portfolio Website',
        description: ' ',
        image: '',
        images: [],
        tags: ['Portfolio', 'Web Development'],
        technologies: []
    },
    {
        id: 8,
        title: 'Portfolio Website',
        description: ' ',
        image: '',
        images: [],
        tags: ['Portfolio', 'Web Development'],
        technologies: []
    },
];
