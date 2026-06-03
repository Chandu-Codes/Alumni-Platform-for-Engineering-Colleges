const bcrypt = require('bcryptjs');

const users = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@alumni.edu',
    password: bcrypt.hashSync('admin123', 10),
    role: 'admin',
    batch: '2010',
    branch: 'Computer Science',
    company: 'Alumni Association',
    designation: 'Administrator',
    location: 'Hyderabad',
    phone: '+91-9876543210',
    bio: 'Alumni Association Administrator',
    avatar: 'AU',
    linkedin: '',
    skills: ['Leadership', 'Management'],
    joinedAt: '2024-01-01'
  },
  {
    id: '2',
    name: 'Rahul Sharma',
    email: 'rahul@alumni.edu',
    password: bcrypt.hashSync('password123', 10),
    role: 'alumni',
    batch: '2015',
    branch: 'Computer Science',
    company: 'Google',
    designation: 'Senior Software Engineer',
    location: 'Bangalore',
    phone: '+91-9876543211',
    bio: 'Passionate software engineer with 8 years of experience in distributed systems.',
    avatar: 'RS',
    linkedin: 'https://linkedin.com/in/rahulsharma',
    skills: ['Python', 'Kubernetes', 'Go', 'System Design'],
    joinedAt: '2024-01-15'
  },
  {
    id: '3',
    name: 'Priya Nair',
    email: 'priya@alumni.edu',
    password: bcrypt.hashSync('password123', 10),
    role: 'alumni',
    batch: '2018',
    branch: 'Electronics & Communication',
    company: 'Microsoft',
    designation: 'Product Manager',
    location: 'Hyderabad',
    phone: '+91-9876543212',
    bio: 'Product leader focused on developer tools and cloud infrastructure.',
    avatar: 'PN',
    linkedin: 'https://linkedin.com/in/priyanair',
    skills: ['Product Strategy', 'Agile', 'Data Analysis', 'Leadership'],
    joinedAt: '2024-02-01'
  },
  {
    id: '4',
    name: 'Amit Patel',
    email: 'amit@alumni.edu',
    password: bcrypt.hashSync('password123', 10),
    role: 'alumni',
    batch: '2012',
    branch: 'Mechanical Engineering',
    company: 'Tesla',
    designation: 'Design Engineer',
    location: 'Pune',
    phone: '+91-9876543213',
    bio: 'EV enthusiast and mechanical design expert.',
    avatar: 'AP',
    linkedin: 'https://linkedin.com/in/amitpatel',
    skills: ['CAD', 'FEA', 'Thermal Analysis', 'EV Design'],
    joinedAt: '2024-02-10'
  },
  {
    id: '5',
    name: 'Sneha Reddy',
    email: 'sneha@alumni.edu',
    password: bcrypt.hashSync('password123', 10),
    role: 'alumni',
    batch: '2020',
    branch: 'Information Technology',
    company: 'Infosys',
    designation: 'Full Stack Developer',
    location: 'Chennai',
    phone: '+91-9876543214',
    bio: 'Recent grad building scalable web applications.',
    avatar: 'SR',
    linkedin: '',
    skills: ['React', 'Node.js', 'MongoDB', 'AWS'],
    joinedAt: '2024-03-01'
  }
];

const events = [
  {
    id: 'e1',
    title: 'Annual Alumni Meet 2025',
    date: '2025-12-15',
    time: '10:00 AM',
    location: 'Main Auditorium, CBIT Campus',
    description: 'Join us for the grand annual alumni gathering. Network with fellow alumni, attend keynote sessions, and relive your campus memories.',
    category: 'Networking',
    image: 'meet',
    organizer: 'Alumni Association',
    registrations: 245,
    maxCapacity: 500,
    registeredUsers: ['2', '3'],
    status: 'upcoming'
  },
  {
    id: 'e2',
    title: 'Tech Talk: AI & Future of Engineering',
    date: '2025-11-10',
    time: '3:00 PM',
    location: 'Online (Zoom)',
    description: 'Industry experts from top tech companies discuss how AI is reshaping engineering roles and what skills graduates need for the future.',
    category: 'Tech Talk',
    image: 'tech',
    organizer: 'CS Department Alumni',
    registrations: 312,
    maxCapacity: 1000,
    registeredUsers: ['3', '5'],
    status: 'upcoming'
  },
  {
    id: 'e3',
    title: 'Career Guidance Workshop',
    date: '2025-10-20',
    time: '11:00 AM',
    location: 'Seminar Hall B',
    description: 'Senior alumni share career insights with final year students. Resume review, mock interviews, and career roadmap sessions.',
    category: 'Workshop',
    image: 'workshop',
    organizer: 'Placement Cell',
    registrations: 89,
    maxCapacity: 150,
    registeredUsers: ['2'],
    status: 'upcoming'
  },
  {
    id: 'e4',
    title: 'Startup Pitch Competition',
    date: '2025-09-05',
    time: '9:00 AM',
    location: 'Innovation Hub',
    description: 'Alumni entrepreneurs pitch their startups to a panel of investors. Networking session with angel investors post event.',
    category: 'Startup',
    image: 'startup',
    organizer: 'E-Cell Alumni',
    registrations: 45,
    maxCapacity: 100,
    registeredUsers: ['4'],
    status: 'upcoming'
  }
];

const jobs = [
  {
    id: 'j1',
    title: 'Senior Software Engineer',
    company: 'Google',
    location: 'Bangalore / Remote',
    type: 'Full-time',
    experience: '3-6 years',
    salary: '25-40 LPA',
    description: 'Join Google\'s infrastructure team to build planet-scale distributed systems.',
    skills: ['Go', 'Kubernetes', 'Distributed Systems', 'Python'],
    postedBy: '2',
    postedByName: 'Rahul Sharma',
    postedAt: '2025-10-01',
    deadline: '2025-11-30',
    applicants: 23,
    status: 'active'
  },
  {
    id: 'j2',
    title: 'Product Manager - Developer Tools',
    company: 'Microsoft',
    location: 'Hyderabad',
    type: 'Full-time',
    experience: '4-8 years',
    salary: '30-50 LPA',
    description: 'Drive product vision for developer productivity tools used by millions worldwide.',
    skills: ['Product Management', 'SQL', 'Data Analysis', 'Agile'],
    postedBy: '3',
    postedByName: 'Priya Nair',
    postedAt: '2025-10-05',
    deadline: '2025-11-15',
    applicants: 41,
    status: 'active'
  },
  {
    id: 'j3',
    title: 'EV Design Engineer',
    company: 'Tesla India',
    location: 'Pune',
    type: 'Full-time',
    experience: '2-5 years',
    salary: '18-30 LPA',
    description: 'Design thermal management systems for next-gen electric vehicles.',
    skills: ['CAD/CAM', 'Thermal Analysis', 'FEA', 'MATLAB'],
    postedBy: '4',
    postedByName: 'Amit Patel',
    postedAt: '2025-10-08',
    deadline: '2025-12-01',
    applicants: 17,
    status: 'active'
  },
  {
    id: 'j4',
    title: 'Full Stack Developer Intern',
    company: 'Infosys',
    location: 'Chennai / Hybrid',
    type: 'Internship',
    experience: '0-1 years',
    salary: '25-35k/month',
    description: 'Work on live client projects using React and Node.js stack.',
    skills: ['React', 'Node.js', 'MongoDB', 'REST APIs'],
    postedBy: '5',
    postedByName: 'Sneha Reddy',
    postedAt: '2025-10-12',
    deadline: '2025-11-20',
    applicants: 78,
    status: 'active'
  }
];

const news = [
  {
    id: 'n1',
    title: 'Alumni Rahul Sharma Joins Google as Engineering Director',
    content: 'We are proud to announce that our 2015 batch alumnus Rahul Sharma has been promoted to Engineering Director at Google, leading a team of 150+ engineers working on Google Cloud infrastructure. Rahul credits his strong foundations from CBIT for his success.',
    category: 'Achievement',
    author: 'Alumni Association',
    publishedAt: '2025-10-15',
    image: 'achievement'
  },
  {
    id: 'n2',
    title: 'CBIT Ranks in Top 50 Engineering Colleges - NIRF 2025',
    content: 'The National Institutional Ranking Framework has placed CBIT in the top 50 engineering colleges in India for 2025. This achievement reflects the dedication of faculty, students, and alumni who have contributed to the institution\'s growth over decades.',
    category: 'College News',
    author: 'Administration',
    publishedAt: '2025-10-10',
    image: 'college'
  },
  {
    id: 'n3',
    title: '3 CBIT Alumni Startups Receive Series A Funding',
    content: 'Three startups founded by CBIT alumni have collectively raised ₹120 crores in Series A funding this quarter. The startups span fintech, healthtech, and edtech sectors, showcasing the entrepreneurial spirit of our graduates.',
    category: 'Startup',
    author: 'E-Cell',
    publishedAt: '2025-10-05',
    image: 'startup'
  },
  {
    id: 'n4',
    title: 'New Alumni Mentorship Program Launches with 100 Mentors',
    content: 'The Alumni Association is thrilled to launch the revamped Mentorship Program connecting 100 experienced alumni mentors with final year students. Applications for mentees are now open.',
    category: 'Program',
    author: 'Alumni Association',
    publishedAt: '2025-09-28',
    image: 'mentorship'
  }
];

const donations = [];
const mentorships = [];
const forumPosts = [
  {
    id: 'f1',
    title: 'Tips for cracking FAANG interviews in 2025',
    content: 'After 3 years of interviews and offers from Google, Meta, and Amazon, here are my top tips for fellow alumni and students...',
    author: 'Rahul Sharma',
    authorId: '2',
    category: 'Career',
    likes: 34,
    comments: 12,
    postedAt: '2025-10-14',
    likedBy: []
  },
  {
    id: 'f2',
    title: 'EV industry opportunities for Mechanical engineers',
    content: 'The EV revolution is creating massive opportunities. Here\'s what I\'ve seen from my experience at Tesla...',
    author: 'Amit Patel',
    authorId: '4',
    category: 'Industry',
    likes: 21,
    comments: 8,
    postedAt: '2025-10-12',
    likedBy: []
  },
  {
    id: 'f3',
    title: 'Batch of 2020 - Where are we now? 5 year reunion planning',
    content: 'Hey batch mates! As our 5-year reunion approaches, let\'s plan something memorable. Drop your current location and what you\'re up to!',
    author: 'Sneha Reddy',
    authorId: '5',
    category: 'Batch',
    likes: 67,
    comments: 43,
    postedAt: '2025-10-10',
    likedBy: []
  }
];

module.exports = { users, events, jobs, news, donations, mentorships, forumPosts };
