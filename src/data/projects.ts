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
        tags: ['E-learning', 'Gamification', 'Education'],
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
        title: 'EduSense : AI-Based Automated Assessment and Feedback System for Teachers',
        description: 'An AI-powered platform that automates the assessment and feedback process for teachers, providing insights and analytics to improve student learning outcomes.',
        image: 'https://res.cloudinary.com/dxostkajd/image/upload/edusense-logo.jpg',
        images: [
        'https://res.cloudinary.com/dxostkajd/image/upload/edusense-1.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/edusense-2.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/edusense-3.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/edusense-4.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/edusense-5.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/edusense-6.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/edusense-7.png',
        ],
        tags: ['AI', 'Education', 'Assessment'],
        technologies: [
        { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg' },
        { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
        { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
        { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
        { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
        { name: 'Express', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg' },
        { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
        { name: 'Redis', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg' }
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
        title: 'SoShop: E-commerce Template',
        description: 'A modern e-commerce template built with React and Vanilla CSS.',
        image: 'https://res.cloudinary.com/dxostkajd/image/upload/soshop-logo.jpg',
        images: [
        'https://res.cloudinary.com/dxostkajd/image/upload/v1785883404/soshop-1.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/soshop-2.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/soshop-3.png',
        ],
        tags: ['Template', 'E-commerce'],
        technologies: [
        { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
        { name: 'CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
        { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' }
        ]
    },
    {
        id: 5,
        title: 'Play To Speak : Language Learning Platform For Kids',
        description: 'A fun and interactive language learning platform designed for children to improve their hearing and speaking skills with games.',
        image:
        'https://res.cloudinary.com/dxostkajd/image/upload/v1785621216/video_play2speak_xjwoni.png',
        images: [
        'https://res.cloudinary.com/dxostkajd/image/upload/v1785617739/Capture_d_%C3%A9cran_2026-08-01_214747_j13k10.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/v1785617717/Capture_d_%C3%A9cran_2026-08-01_214807_m8jyjt.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/v1785617716/Capture_d_%C3%A9cran_2026-08-01_214827_xkcpo5.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/v1785617723/Capture_d_%C3%A9cran_2026-08-01_214835_i3r7vl.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/v1785617718/Capture_d_%C3%A9cran_2026-08-01_214850_cwoekq.png'
        ],
        tags: ['Prototype', 'E-learning', 'Orthophony'],
        technologies: [
        { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg' },
        { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
        { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
        ]
    }, 
    {
        id: 6,
        title: 'Coso-Assess: Internal Control System For Companies',
        description: 'An internal control system designed for companies to manage and monitor their control processes.',
        image: 'https://res.cloudinary.com/dxostkajd/image/upload/coso-assess-logo.png',
        images: [
        'https://res.cloudinary.com/dxostkajd/image/upload/coso-1.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/coso-2.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/coso-3.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/coso-4.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/coso-5.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/coso-6.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/coso-7.png',
        ],
        tags: ['Prototype', 'Assessment', 'Security'],
        technologies: [
        { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg' },
        { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
        { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
        { name: 'Zustand', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/zustand/zustand-original.svg' },
        { name: 'Supabase', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg' }
        ]
    },
    {
        id: 7,
        title: 'Tassadaq : Charity Platform',
        description: 'A charity platform that connects donors with charitable organizations',
        image: 'https://res.cloudinary.com/dxostkajd/image/upload/tassadaq-logo.jpg',
        images: [
        'https://res.cloudinary.com/dxostkajd/image/upload/v1785871856/tassadaq-1.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/tassadaq-2.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/tassadaq-3.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/tassadaq-4.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/tassadaq-5.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/tassadaq-6.png',
        ],
        tags: ['Prototype', 'Charity', 'Donations'],
        technologies: [
        { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg' },
        { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
        { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
        ]
    },
        {
        id: 8,
        title: 'The Golden Spoon : Restaurant Website',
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
        id: 9,
        title: 'Dinariflow: A Smart Finance Companion',
        description: 'A smart finance companion that helps users manage their finances and track expenses.',
        image: 'https://res.cloudinary.com/dxostkajd/image/upload/dinariflow-logo.jpg',
        images: [
        'https://res.cloudinary.com/dxostkajd/image/upload/dinariflow-1.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/dinariflow-2.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/dinariflow-3.png',
        'https://res.cloudinary.com/dxostkajd/image/upload/dinariflow-4.png',
        ],
        tags: ['Prototype', 'Finance', 'Assistant'],
        technologies: [
        { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg' },
        { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
        { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
        { name: 'Zustand', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/zustand/zustand-original.svg' }
        ]
    },
];
