/* =========================================================================
   KHAATA — DEMO DATA
   All tutors, subjects and areas live here. Every tutor is fictional and
   every photo is a copyright-free Unsplash portrait (see assets/CREDITS.md).
   Add a tutor by copying one object and changing the fields.
   ========================================================================= */

/* Subjects --------------------------------------------------------------- */
const SUBJECTS = [
  { name: "Mathematics", bangla: "গণিত", icon: "calculator", blurb: "School maths, SSC, HSC and admission algebra.", image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=900&h=700&q=80&auto=format&fit=crop" },
  { name: "Physics", bangla: "পদার্থবিজ্ঞান", icon: "atom", blurb: "Concepts first, then board questions." },
  { name: "Chemistry", bangla: "রসায়ন", icon: "flask-conical", blurb: "Organic, inorganic and practicals." },
  { name: "Biology", bangla: "জীববিজ্ঞান", icon: "dna", blurb: "HSC biology and medical admission." },
  { name: "English", bangla: "ইংরেজি", icon: "book-open", blurb: "Grammar, writing and spoken confidence." },
  { name: "Bangla", bangla: "বাংলা", icon: "pen-tool", blurb: "Literature, grammar and creative writing." },
  { name: "ICT", bangla: "আইসিটি", icon: "laptop", blurb: "Board ICT, coding basics and projects." },
  { name: "Accounting", bangla: "হিসাববিজ্ঞান", icon: "landmark", blurb: "SSC and HSC accounting made clear." },
  { name: "Economics", bangla: "অর্থনীতি", icon: "trending-up", blurb: "Micro, macro and admission economics." },
  { name: "IELTS", bangla: "আইইএলটিএস", icon: "languages", blurb: "Band 7+ coaching with writing feedback." },
  { name: "Quran", bangla: "কুরআন", icon: "book-marked", blurb: "Nazira, Tajweed and Surah memorisation.", image: "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=900&h=700&q=80&auto=format&fit=crop" },
  { name: "Music", bangla: "সংগীত", icon: "music", blurb: "Guitar, keyboard and Nazrul Sangeet." }
];

const LEVELS = ["Class 1-5", "Class 6-8", "SSC", "HSC", "Admission", "IELTS", "Quran", "Music"];
const MEDIUMS = ["Bangla", "English", "English Version", "Madrasah"];
const MODES = ["Home", "Online"];
const GENDERS = ["Female", "Male"];
const AREAS = [
  "Dhanmondi", "Mohammadpur", "Mirpur", "Uttara", "Gulshan", "Banani",
  "Bashundhara", "Badda", "Rampura", "Khilgaon", "Motijheel", "Old Dhaka",
  "Savar", "Narayanganj"
];

const SALARY_BANDS = [
  { id: "any", label: "Any budget", min: 0, max: Infinity },
  { id: "under-5", label: "Up to ৳5,000", min: 0, max: 5000 },
  { id: "5-8", label: "৳5,000 – ৳8,000", min: 5000, max: 8000 },
  { id: "8-12", label: "৳8,000 – ৳12,000", min: 8000, max: 12000 },
  { id: "12-plus", label: "৳12,000 and above", min: 12000, max: Infinity }
];

/* Tutors ----------------------------------------------------------------- */
const TUTORS = [
  {
    id: "KT-101",
    name: "Nusrat Jahan Mim",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=520&h=620&q=80&auto=format&fit=crop&crop=faces",
    gender: "Female",
    institution: "BUET",
    department: "Electrical & Electronic Engineering",
    year: "3rd year",
    verified: true,
    headline: "Maths that finally makes sense — step by step, no shortcuts.",
    subjects: ["Mathematics", "Physics"],
    levels: ["Class 6-8", "SSC"],
    medium: ["Bangla", "English"],
    mode: ["Home", "Online"],
    areas: ["Mirpur", "Savar"],
    days: 4,
    salaryMin: 6000,
    salaryMax: 9000,
    experience: 3,
    rating: 4.9,
    ratingCount: 38,
    about:
      "I teach maths the way I wish someone had taught me — slowly at the start, then with real board questions until the method is automatic. My students keep a single notebook for mistakes, and we revise it every Friday."
  },
  {
    id: "KT-102",
    name: "Tanvir Ahmed",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=520&h=620&q=80&auto=format&fit=crop&crop=faces",
    gender: "Male",
    institution: "University of Dhaka",
    department: "Physics",
    year: "MSc, final semester",
    verified: true,
    headline: "Physics for HSC and admission — derived, not memorised.",
    subjects: ["Physics", "Mathematics"],
    levels: ["SSC", "HSC", "Admission"],
    medium: ["Bangla", "English"],
    mode: ["Home", "Online"],
    areas: ["Dhanmondi", "Mohammadpur"],
    days: 5,
    salaryMin: 8000,
    salaryMax: 14000,
    experience: 6,
    rating: 4.8,
    ratingCount: 52,
    about:
      "Six years of coaching has taught me one thing: an HSC student does not need more notes, they need fewer but better explanations. I use one whiteboard, one past-paper set and a weekly problem sheet that I mark myself."
  },
  {
    id: "KT-103",
    name: "Farhana Akter",
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=520&h=620&q=80&auto=format&fit=crop&crop=faces",
    gender: "Female",
    institution: "University of Dhaka",
    department: "English Literature",
    year: "MA completed",
    verified: true,
    headline: "English medium support with a calm, patient pace.",
    subjects: ["English"],
    levels: ["Class 1-5", "Class 6-8", "SSC"],
    medium: ["English", "English Version"],
    mode: ["Online", "Home"],
    areas: ["Uttara"],
    days: 3,
    salaryMin: 5000,
    salaryMax: 8000,
    experience: 4,
    rating: 5.0,
    ratingCount: 41,
    about:
      "I work with English-medium students who understand the lessons but freeze in exams. We practise writing under a timer, then edit together line by line. Parents get a short progress note every month."
  },
  {
    id: "KT-104",
    name: "Rafiul Islam",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=520&h=620&q=80&auto=format&fit=crop&crop=faces",
    gender: "Male",
    institution: "BUET",
    department: "Chemical Engineering",
    year: "4th year",
    verified: true,
    headline: "Chemistry from the basics to admission shortcuts.",
    subjects: ["Chemistry", "Physics"],
    levels: ["SSC", "HSC", "Admission"],
    medium: ["Bangla", "English"],
    mode: ["Home"],
    areas: ["Bashundhara", "Banani"],
    days: 4,
    salaryMin: 7000,
    salaryMax: 12000,
    experience: 5,
    rating: 4.7,
    ratingCount: 33,
    about:
      "Organic chemistry is where most students lose marks, so I spend extra time on mechanisms and naming before touching past papers. I teach at the student's home and bring printed question sets for every session."
  },
  {
    id: "KT-105",
    name: "Sadia Rahman",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=520&h=620&q=80&auto=format&fit=crop&crop=faces",
    gender: "Female",
    institution: "Dhaka Medical College",
    department: "MBBS",
    year: "4th year",
    verified: true,
    headline: "Biology and medical admission guidance from a DMC student.",
    subjects: ["Biology", "Chemistry"],
    levels: ["SSC", "HSC"],
    medium: ["Bangla", "English"],
    mode: ["Home", "Online"],
    areas: ["Dhanmondi", "Mohammadpur"],
    days: 3,
    salaryMin: 6000,
    salaryMax: 10000,
    experience: 4,
    rating: 4.9,
    ratingCount: 29,
    about:
      "I still remember how overwhelming HSC biology felt, so I teach with diagrams and stories rather than long paragraphs. For medical aspirants I add a short weekly MCQ test and honest feedback on where the marks are leaking."
  },
  {
    id: "KT-106",
    name: "Mahmudul Hasan",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=520&h=620&q=80&auto=format&fit=crop&crop=faces",
    gender: "Male",
    institution: "University of Dhaka",
    department: "Applied Mathematics",
    year: "MSc completed",
    verified: true,
    headline: "Eight years of school maths, taught in Bangla medium.",
    subjects: ["Mathematics"],
    levels: ["Class 6-8", "SSC", "HSC"],
    medium: ["Bangla"],
    mode: ["Home", "Online"],
    areas: ["Mirpur", "Savar"],
    days: 6,
    salaryMin: 5000,
    salaryMax: 9000,
    experience: 8,
    rating: 4.8,
    ratingCount: 64,
    about:
      "General maths and higher maths need different habits. For classes 6–8 I focus on number sense and neat workings; for SSC and HSC I train students on timing, because most lose marks to the clock, not the question."
  },
  {
    id: "KT-107",
    name: "Ishrat Jahan",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=520&h=620&q=80&auto=format&fit=crop&crop=faces",
    gender: "Female",
    institution: "University of Dhaka",
    department: "Bangla",
    year: "MA completed",
    verified: true,
    headline: "Bangla literature, grammar and confident writing.",
    subjects: ["Bangla"],
    levels: ["Class 1-5", "Class 6-8", "SSC"],
    medium: ["Bangla"],
    mode: ["Home"],
    areas: ["Dhanmondi", "Khilgaon"],
    days: 3,
    salaryMin: 4000,
    salaryMax: 7000,
    experience: 5,
    rating: 4.9,
    ratingCount: 31,
    about:
      "Most students can read Bangla well but freeze when asked to write a paragraph. I use short daily writing prompts and correct them in the next class. For SSC, we build a personal bank of quotations and examples."
  },
  {
    id: "KT-108",
    name: "Fahim Rahman",
    photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=520&h=620&q=80&auto=format&fit=crop&crop=faces",
    gender: "Male",
    institution: "North South University",
    department: "Computer Science & Engineering",
    year: "4th year",
    verified: true,
    headline: "ICT and coding for SSC/HSC, explained on a shared screen.",
    subjects: ["ICT", "Mathematics"],
    levels: ["Class 6-8", "SSC", "HSC"],
    medium: ["Bangla", "English"],
    mode: ["Online", "Home"],
    areas: ["Uttara", "Bashundhara"],
    days: 2,
    salaryMin: 5000,
    salaryMax: 9000,
    experience: 4,
    rating: 4.6,
    ratingCount: 22,
    about:
      "I teach online with a shared screen so students can see every click, not just the final answer. We build small projects — a calculator, a quiz, a class routine — because ICT becomes easy once it is something you made."
  },
  {
    id: "KT-109",
    name: "Ayesha Siddika",
    photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=520&h=620&q=80&auto=format&fit=crop&crop=faces",
    gender: "Female",
    institution: "Al-Azhar University",
    department: "Islamic Studies",
    year: "BA (Hons) completed",
    verified: true,
    headline: "Quran with Tajweed, taught gently and consistently.",
    subjects: ["Quran"],
    levels: ["Quran", "Class 1-5", "Class 6-8"],
    medium: ["Bangla"],
    mode: ["Home", "Online"],
    areas: ["Mirpur", "Savar"],
    days: 5,
    salaryMin: 3000,
    salaryMax: 5000,
    experience: 7,
    rating: 5.0,
    ratingCount: 46,
    about:
      "I teach Nazira and Tajweed to children and adults, at whatever pace is comfortable. Lessons are short but daily, and I share a simple practice sheet so families can help between classes. Female students and young children are welcome."
  },
  {
    id: "KT-110",
    name: "Tasmia Islam",
    photo: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=520&h=620&q=80&auto=format&fit=crop&crop=faces",
    gender: "Female",
    institution: "University of Dhaka",
    department: "English (Applied Linguistics)",
    year: "MA completed",
    verified: true,
    headline: "IELTS Band 7+ with honest writing feedback.",
    subjects: ["IELTS", "English"],
    levels: ["IELTS", "HSC"],
    medium: ["English"],
    mode: ["Online", "Home"],
    areas: ["Gulshan", "Banani"],
    days: 3,
    salaryMin: 9000,
    salaryMax: 15000,
    experience: 6,
    rating: 4.9,
    ratingCount: 57,
    about:
      "I have marked hundreds of Task 2 scripts and the same four mistakes keep appearing. We fix those first, then work on timing and fluency. Every student gets two full mock tests with a band breakdown before the real exam."
  },
  {
    id: "KT-111",
    name: "Rukhsana Parvin",
    photo: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=520&h=620&q=80&auto=format&fit=crop&crop=faces",
    gender: "Female",
    institution: "Eden Mohila College",
    department: "BEd, Primary Education",
    year: "BEd completed",
    verified: true,
    headline: "Class 1–5 reading, writing and homework support.",
    subjects: ["English", "Bangla", "Mathematics"],
    levels: ["Class 1-5"],
    medium: ["Bangla", "English"],
    mode: ["Home"],
    areas: ["Old Dhaka"],
    days: 5,
    salaryMin: 3500,
    salaryMax: 5500,
    experience: 10,
    rating: 4.8,
    ratingCount: 72,
    about:
      "Young children need routine more than pressure. I keep a 45-minute lesson with a warm-up, one new skill and a small win at the end. I have worked with families in Old Dhaka for ten years and I am comfortable with both Bangla and English medium."
  },
  {
    id: "KT-112",
    name: "Sumaiya Akter",
    photo: "https://images.unsplash.com/photo-1502378735452-bc7d86632805?w=520&h=620&q=80&auto=format&fit=crop&crop=faces",
    gender: "Female",
    institution: "Jagannath University",
    department: "English",
    year: "BA (Hons), 3rd year",
    verified: true,
    headline: "Grammar made friendly for classes 6–10.",
    subjects: ["English", "Bangla"],
    levels: ["Class 6-8", "SSC"],
    medium: ["Bangla", "English"],
    mode: ["Home", "Online"],
    areas: ["Rampura", "Badda", "Khilgaon"],
    days: 4,
    salaryMin: 4500,
    salaryMax: 7500,
    experience: 3,
    rating: 4.7,
    ratingCount: 19,
    about:
      "I use a lot of quick drills and a little competition — students learn grammar faster when it feels like a game. I also help with school assignments, but only after the student has tried the work themselves."
  },
  {
    id: "KT-113",
    name: "Nabila Hossain",
    photo: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=520&h=620&q=80&auto=format&fit=crop&crop=faces",
    gender: "Female",
    institution: "University of Dhaka",
    department: "Accounting & Information Systems",
    year: "4th year",
    verified: true,
    headline: "Accounting with clear workings and real examples.",
    subjects: ["Accounting", "Economics"],
    levels: ["SSC", "HSC"],
    medium: ["Bangla", "English"],
    mode: ["Home", "Online"],
    areas: ["Motijheel", "Khilgaon"],
    days: 3,
    salaryMin: 5000,
    salaryMax: 8000,
    experience: 3,
    rating: 4.6,
    ratingCount: 17,
    about:
      "Accounting rewards neat working, so I insist on formats from day one. I use real shop and family-budget examples to explain journals and ledgers, then move to board-style problems once the logic feels familiar."
  },
  {
    id: "KT-114",
    name: "Arif Hossain",
    photo: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=520&h=620&q=80&auto=format&fit=crop&crop=faces",
    gender: "Male",
    institution: "University of Dhaka",
    department: "Economics",
    year: "MSS completed",
    verified: true,
    headline: "Economics for HSC and university admission.",
    subjects: ["Economics", "Mathematics"],
    levels: ["HSC", "Admission"],
    medium: ["Bangla", "English"],
    mode: ["Home", "Online"],
    areas: ["Dhanmondi", "Mohammadpur"],
    days: 4,
    salaryMin: 7000,
    salaryMax: 11000,
    experience: 5,
    rating: 4.7,
    ratingCount: 26,
    about:
      "Economics is a story about choices, and I teach it that way — with Bangladeshi examples students can actually see. For admission candidates we practise MCQ elimination and graph interpretation under time pressure."
  },
  {
    id: "KT-115",
    name: "Meherun Nesa",
    photo: "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=520&h=620&q=80&auto=format&fit=crop&crop=faces",
    gender: "Female",
    institution: "BUET",
    department: "Chemistry",
    year: "3rd year",
    verified: true,
    headline: "Chemistry and biology, with diagrams that stick.",
    subjects: ["Chemistry", "Biology"],
    levels: ["SSC", "HSC"],
    medium: ["Bangla", "English"],
    mode: ["Online", "Home"],
    areas: ["Mirpur", "Bashundhara"],
    days: 3,
    salaryMin: 6000,
    salaryMax: 9000,
    experience: 3,
    rating: 4.9,
    ratingCount: 24,
    about:
      "I draw everything — reaction cycles, cells, organic chains — because a picture is easier to remember than a paragraph. Classes include a five-minute recap of the previous lesson, and a short quiz every second week."
  },
  {
    id: "KT-116",
    name: "Kamrul Hasan",
    photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=520&h=620&q=80&auto=format&fit=crop&crop=faces",
    gender: "Male",
    institution: "BUET",
    department: "Civil Engineering",
    year: "BSc completed",
    verified: true,
    headline: "Engineering admission maths and physics, exam-first.",
    subjects: ["Mathematics", "Physics"],
    levels: ["Admission", "HSC"],
    medium: ["Bangla", "English"],
    mode: ["Home", "Online"],
    areas: ["Uttara", "Banani"],
    days: 5,
    salaryMin: 10000,
    salaryMax: 18000,
    experience: 7,
    rating: 4.9,
    ratingCount: 61,
    about:
      "Admission tests are won on speed and question selection. We work through BUET and DU question banks, then practise the harder skill: knowing which question to skip. I take a maximum of four students per season so I can track each one."
  },
  {
    id: "KT-117",
    name: "Sharmin Sultana",
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=520&h=620&q=80&auto=format&fit=crop&crop=faces",
    gender: "Female",
    institution: "University of Dhaka",
    department: "English",
    year: "MA completed",
    verified: true,
    headline: "English literature and IELTS writing, with feedback that helps.",
    subjects: ["English", "IELTS"],
    levels: ["Class 6-8", "SSC", "IELTS"],
    medium: ["English", "English Version"],
    mode: ["Home", "Online"],
    areas: ["Gulshan", "Banani"],
    days: 4,
    salaryMin: 7000,
    salaryMax: 12000,
    experience: 8,
    rating: 4.8,
    ratingCount: 48,
    about:
      "I have taught English for eight years, mostly to students who were told they were 'weak' in it. My classes are small, conversational and structured: reading, then writing, then speaking about the same topic, so the language repeats until it stays."
  },
  {
    id: "KT-118",
    name: "Tahmina Akter",
    photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=520&h=620&q=80&auto=format&fit=crop&crop=faces",
    gender: "Female",
    institution: "Islamic University",
    department: "Al-Quran & Islamic Studies",
    year: "MA completed",
    verified: true,
    headline: "Quran, Tajweed and duas at a comfortable pace.",
    subjects: ["Quran"],
    levels: ["Quran", "Class 1-5"],
    medium: ["Bangla"],
    mode: ["Home", "Online"],
    areas: ["Mohammadpur", "Dhanmondi"],
    days: 4,
    salaryMin: 3000,
    salaryMax: 5000,
    experience: 6,
    rating: 5.0,
    ratingCount: 35,
    about:
      "I start with correct pronunciation, then build slowly into Tajweed rules. Adults who are shy about reading are especially welcome — classes are private, unhurried, and there is no pressure to perform. A short practice recording is shared after each lesson."
  },
  {
    id: "KT-119",
    name: "Shafin Ahmed",
    photo: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=520&h=620&q=80&auto=format&fit=crop&crop=faces",
    gender: "Male",
    institution: "University of Dhaka",
    department: "Music",
    year: "BA (Hons) completed",
    verified: true,
    headline: "Guitar and keyboard for beginners, no sight-reading fear.",
    subjects: ["Music"],
    levels: ["Music", "Class 6-8"],
    medium: ["Bangla", "English"],
    mode: ["Home", "Online"],
    areas: ["Dhanmondi", "Mohammadpur"],
    days: 2,
    salaryMin: 4000,
    salaryMax: 7000,
    experience: 6,
    rating: 4.9,
    ratingCount: 28,
    about:
      "I teach guitar and keyboard through songs students actually want to play. We start with three chords, then a full song, then theory — in that order. Instruments are provided at my Dhanmondi studio for the first month."
  },
  {
    id: "KT-120",
    name: "Imran Kabir",
    photo: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=520&h=620&q=80&auto=format&fit=crop&crop=faces",
    gender: "Male",
    institution: "BUET",
    department: "Mechanical Engineering",
    year: "BSc completed",
    verified: true,
    headline: "Maths and physics online, with recorded solutions.",
    subjects: ["Mathematics", "Physics"],
    levels: ["SSC", "HSC", "Admission"],
    medium: ["Bangla", "English"],
    mode: ["Online"],
    areas: ["Mirpur", "Savar"],
    days: 3,
    salaryMin: 8000,
    salaryMax: 13000,
    experience: 5,
    rating: 4.7,
    ratingCount: 30,
    about:
      "I teach only online, which means every lesson can be recorded. Students get the recording and my handwritten solution the same evening, so revision does not depend on memory. Live classes run on Zoom with a pen tablet."
  },
  {
    id: "KT-121",
    name: "Anisur Rahman",
    photo: "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=520&h=620&q=80&auto=format&fit=crop&crop=faces",
    gender: "Male",
    institution: "University of Dhaka",
    department: "Management",
    year: "MBA completed",
    verified: true,
    headline: "Business studies, accounting and economics for HSC.",
    subjects: ["Accounting", "Economics"],
    levels: ["HSC", "Admission"],
    medium: ["Bangla", "English"],
    mode: ["Home", "Online"],
    areas: ["Motijheel", "Old Dhaka"],
    days: 3,
    salaryMin: 6000,
    salaryMax: 10000,
    experience: 12,
    rating: 4.8,
    ratingCount: 44,
    about:
      "Twelve years in a classroom taught me that commerce students need context before formulas. I bring current examples from Bangladeshi businesses, then link them back to the textbook. Exam technique and presentation are part of every lesson."
  },
  {
    id: "KT-122",
    name: "Farida Yasmin",
    photo: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=520&h=620&q=80&auto=format&fit=crop&crop=faces",
    gender: "Female",
    institution: "University of Dhaka",
    department: "Botany",
    year: "MSc completed",
    verified: true,
    headline: "Biology for SSC and classes 6–8, calm and thorough.",
    subjects: ["Biology", "English"],
    levels: ["Class 1-5", "Class 6-8", "SSC"],
    medium: ["Bangla", "English"],
    mode: ["Home"],
    areas: ["Uttara"],
    days: 4,
    salaryMin: 4000,
    salaryMax: 7000,
    experience: 9,
    rating: 4.9,
    ratingCount: 39,
    about:
      "I have taught in Uttara for nine years, mostly to families who want one steady tutor rather than a new one every term. Lessons are patient, with regular small tests and a monthly conversation with the guardian."
  },
  {
    id: "KT-123",
    name: "Tahmid Chowdhury",
    photo: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?w=520&h=620&q=80&auto=format&fit=crop&crop=faces",
    gender: "Male",
    institution: "Independent University, Bangladesh",
    department: "Electrical & Electronic Engineering",
    year: "4th year",
    verified: true,
    headline: "Physics and ICT for SSC/HSC, online after school hours.",
    subjects: ["Physics", "ICT"],
    levels: ["SSC", "HSC"],
    medium: ["Bangla", "English"],
    mode: ["Online"],
    areas: ["Bashundhara", "Badda"],
    days: 3,
    salaryMin: 5000,
    salaryMax: 8000,
    experience: 3,
    rating: 4.6,
    ratingCount: 15,
    about:
      "I am an engineering student, so I teach the way I revise: short explanations, then lots of practice. Online classes include a shared whiteboard and a weekly quiz. I reply to questions on WhatsApp between classes."
  },
  {
    id: "KT-124",
    name: "Jubayer Hossain",
    photo: "https://images.unsplash.com/photo-1546525848-3ce03ca516f6?w=520&h=620&q=80&auto=format&fit=crop&crop=faces",
    gender: "Male",
    institution: "North South University",
    department: "Computer Science & Engineering",
    year: "BSc completed",
    verified: true,
    headline: "ICT and maths, from board syllabus to first Python project.",
    subjects: ["ICT", "Mathematics"],
    levels: ["Class 6-8", "SSC", "HSC"],
    medium: ["Bangla", "English"],
    mode: ["Online", "Home"],
    areas: ["Badda", "Rampura", "Gulshan"],
    days: 4,
    salaryMin: 6000,
    salaryMax: 10000,
    experience: 4,
    rating: 4.7,
    ratingCount: 20,
    about:
      "I teach the board syllabus first because marks matter, then add a small coding project because curiosity matters more. Students leave with working files they can keep. I am comfortable in both Bangla and English medium."
  }
];

/* Availability is derived from the weekly day count so the profile page has
   a real schedule without duplicating data in every tutor object. */
const WEEK = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];
TUTORS.forEach(function (tutor, index) {
  if (tutor.availableDays) return;
  var days = [];
  for (var i = 0; i < tutor.days; i += 1) {
    days.push(WEEK[(index + i) % 6]); /* Friday is the weekly off day */
  }
  tutor.availableDays = days;
  tutor.slot = index % 3 === 0 ? "Morning" : index % 3 === 1 ? "Evening" : "Afternoon";
});

/* Reviewer names and subject-specific review lines (demo content). */
const REVIEWERS = [
  "Shahana Parvin", "Md. Rezaul Karim", "Nasrin Akter", "Aftab Uddin",
  "Rokeya Begum", "Sabbir Ahmed", "Lutfun Nahar", "Mizanur Rahman",
  "Ferdousi Islam", "Delwar Hossain", "Tahmina Chowdhury", "Golam Mostafa"
];

const REVIEW_LINES = {
  Mathematics: [
    "My daughter used to skip maths homework. Now she sits down on her own and checks her answers before showing me. The weekly mistake notebook made the biggest difference.",
    "He explains the same thing three different ways until it clicks, never makes my son feel slow. His SSC result went from a C to an A- in maths.",
    "Very punctual and well prepared. He brings his own question papers and always leaves five minutes to tell me what to practise."
  ],
  Physics: [
    "Physics finally stopped being memorisation for my son. The derivations are explained from scratch and the past-paper practice is serious.",
    "He is patient with questions, even the basic ones. My daughter now explains circuits to her younger brother, which says everything.",
    "We tried two tutors before this. The difference is preparation — every class has a plan and a short test at the end."
  ],
  Chemistry: [
    "Organic chemistry was her weakest topic. The mechanism sheets he gives are still on her wall and her HSC preparation feels much steadier.",
    "Friendly, calm, and very good with a student who is anxious about exams. Marks improved steadily rather than overnight, which felt honest.",
    "The practical explanations helped a lot. He also replied on WhatsApp when my son was stuck before a school test."
  ],
  Biology: [
    "My daughter remembers diagrams now instead of cramming paragraphs. She actually enjoys biology lessons, which I did not expect.",
    "She is gentle with younger students and very organised. We get a short progress message every month without having to ask.",
    "Excellent for HSC biology. The weekly MCQ tests caught mistakes early and the feedback was always specific."
  ],
  English: [
    "My son's writing improved within two months. She marks every paragraph and explains exactly why a sentence is weak.",
    "She made grammar feel less scary for my daughter. English medium homework is no longer a nightly battle in our house.",
    "The speaking practice gave my daughter confidence she did not have before. Her teacher noticed the change at school."
  ],
  Bangla: [
    "She helped my daughter build her own bank of quotations and examples for SSC Bangla. The writing is much more organised now.",
    "Very patient with a student who disliked Bangla. The short daily writing prompts worked better than long weekly homework.",
    "My son's handwriting and paragraph writing both improved. She is strict about neat work without being harsh."
  ],
  ICT: [
    "The project-based approach worked. My son built a small quiz app and now understands the chapters behind it.",
    "Clear screen sharing and recordings after every class. Even when my daughter missed a lesson, she could catch up the same night.",
    "He is good at explaining the board syllabus without making it boring. The weekly quiz kept my son honest."
  ],
  Accounting: [
    "Neat formats and clear workings from the first class. My daughter's presentation marks improved immediately.",
    "She uses real examples from shops and family budgets, which made ledgers much easier to understand.",
    "My son used to lose marks on silly format errors. That stopped after a few weeks of her checking every line."
  ],
  Economics: [
    "The Bangladeshi examples made economics feel relevant. My son can now explain a budget or an inflation story at dinner.",
    "Good balance of theory and MCQ practice. The admission preparation was structured and realistic.",
    "He is honest about how much work is needed and does not promise miracles. We appreciated that."
  ],
  IELTS: [
    "Two full mock tests with a band breakdown changed everything. I got 7.5 on my first attempt after six weeks.",
    "Her writing feedback is direct and specific. She showed me exactly where my Task 2 arguments were losing marks.",
    "The speaking practice felt like a real exam, which made the actual test much less frightening."
  ],
  Quran: [
    "My daughter looks forward to her Quran class, which is the best review I can give. Very gentle with children.",
    "I am an adult learner and was embarrassed about my reading. She made the class comfortable from the first day.",
    "Correct Tajweed, a clear practice sheet, and a teacher who never rushes. Exactly what we were looking for."
  ],
  Music: [
    "My son learned a full song in three weeks and played it for his grandmother. He practises without being told now.",
    "Patient with a complete beginner, and the studio sessions are relaxed. The theory comes gradually, not all at once.",
    "My daughter enjoys every class. He lets her choose songs, then sneaks the technique in through them."
  ]
};

TUTORS.forEach(function (tutor, index) {
  var lines = REVIEW_LINES[tutor.subjects[0]] || REVIEW_LINES.Mathematics;
  var count = 2 + (index % 2);
  var months = ["July 2026", "August 2026", "September 2026", "October 2026"];
  tutor.reviews = [];
  for (var i = 0; i < count; i += 1) {
    tutor.reviews.push({
      name: REVIEWERS[(index * 2 + i) % REVIEWERS.length],
      rating: i === count - 1 && index % 7 === 0 ? 4 : 5,
      date: months[(index + i) % months.length],
      text: lines[i % lines.length]
    });
  }
});

/* Landing-page testimonials ------------------------------------------------- */
const TESTIMONIALS = [
  {
    quote:
      "I was nervous about letting a stranger teach my daughter at home. Khaata sent the tutor's documents first, arranged a trial class, and called me after a month to check how it was going.",
    bangla: "ভেরিফিকেশন আর ট্রায়াল ক্লাস — দুটোই ভরসা দিয়েছে।",
    name: "Shahana Parvin",
    meta: "Guardian · Dhanmondi · Class 8 maths"
  },
  {
    quote:
      "We changed three tutors before finding the right one. This time I shortlisted two profiles and wrote what my son actually needed. The match was right on the first try.",
    bangla: "সঠিক শিক্ষক খুঁজতে আর সময় নষ্ট হয়নি।",
    name: "Md. Rezaul Karim",
    meta: "Guardian · Mirpur · HSC physics"
  },
  {
    quote:
      "The IELTS writing feedback was the part I could never get from YouTube. Two mocks, a band breakdown, and a clear plan for the last three weeks. I scored 7.5.",
    bangla: "রাইটিং ফিডব্যাকটাই আমার সবচেয়ে বড় পরিবর্তন এনেছে।",
    name: "Tasnim Rahman",
    meta: "Student · Gulshan · IELTS"
  },
  {
    quote:
      "As a tutor, I joined Khaata last year. They ask real questions about experience, check my student ID and certificates, and send students who fit my subject. No time wasters.",
    bangla: "শিক্ষক হিসেবে সিরিয়াস শিক্ষার্থী পাওয়া সহজ হয়েছে।",
    name: "Mahmudul Hasan",
    meta: "Tutor · Mirpur · Mathematics"
  },
  {
    quote:
      "My son is in class 3 and loses focus quickly. His tutor keeps lessons to 45 minutes with a small reward at the end. He now finishes homework before I remind him.",
    bangla: "ছোট ক্লাসে ধৈর্য ধরে পড়ানোর জন্য খুব ভালো।",
    name: "Nasrin Akter",
    meta: "Guardian · Uttara · Class 3"
  }
];

/* FAQ --------------------------------------------------------------------- */
const FAQS = [
  {
    q: "Is the trial class really free?",
    a: "Yes. The first 45-minute class is a trial for both sides. If the teaching style does not feel right, tell us and we will suggest another tutor. No media fee and no payment is due for the trial class."
  },
  {
    q: "How does Khaata verify a tutor?",
    a: "Every tutor submits a student ID or NID, an institutional email or transcript, and one academic reference. We check the documents, meet the tutor online, and ask subject questions before the profile goes live. The verified tick means those checks are complete."
  },
  {
    q: "When and how do I pay the tutor?",
    a: "You pay the tutor directly, after the first class, in cash or through bKash. Khaata does not hold tuition money. Monthly salary is agreed between you and the tutor before classes begin, using the range shown on the profile."
  },
  {
    q: "What is the media fee and who pays it?",
    a: "The media fee is paid by the tutor after a placement is confirmed, never by the guardian. It is first month's 50% salary, as stated in the fee policy. If the tutor leaves within seven days, the fee is refunded in full to the tutor."
  },
  {
    q: "Can I request a female tutor for my daughter?",
    a: "Yes. Choose your preference in the request form and we will only suggest matching tutors. About half of our verified tutors are female, across maths, science, English and Quran."
  },
  {
    q: "What if the tutor cannot come or the classes stop?",
    a: "Message us on WhatsApp. We arrange a replacement at the same budget where possible, without a second media fee. Guardians can stop classes at any time; we ask for seven days' notice for the tutor's schedule."
  },
  {
    q: "Do you offer online tuition?",
    a: "Most tutors teach both at home and online. Online classes run on Zoom or Google Meet with a shared whiteboard, and recordings are available from several tutors. Choose Online in the search filter to see who is available."
  }
];

/* Expose the data on window so the store and per-page scripts can read it. */
window.SUBJECTS = SUBJECTS;
window.LEVELS = LEVELS;
window.MEDIUMS = MEDIUMS;
window.MODES = MODES;
window.GENDERS = GENDERS;
window.AREAS = AREAS;
window.SALARY_BANDS = SALARY_BANDS;
window.TUTORS = TUTORS;
window.TESTIMONIALS = TESTIMONIALS;
window.FAQS = FAQS;

/* =========================================================================
   SHARED UI HELPERS — used by the landing, search and profile pages
   Kept next to the data so every tutor card looks and behaves the same.
   ========================================================================= */
(function () {
  "use strict";

  function esc(value) {
    if (window.Store && window.Store.esc) return window.Store.esc(value);
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function money(n) {
    return window.formatMoney ? window.formatMoney(n) : "৳" + Number(n || 0).toLocaleString("en-IN");
  }

  window.tutorCount = function (subject) {
    return TUTORS.filter(function (t) { return t.subjects.indexOf(subject) !== -1; }).length;
  };

  window.tutorCardHTML = function (tutor) {
    var shortlisted = window.Store ? window.Store.has(tutor.id) : false;
    var subjects = (tutor.subjects || []).slice(0, 2).map(function (s) {
      return '<span class="chip">' + esc(s) + "</span>";
    }).join("");
    var extra = (tutor.subjects || []).length > 2
      ? '<span class="chip more">+' + (tutor.subjects.length - 2) + "</span>" : "";
    var modes = (tutor.mode || []).join(" · ");
    var areaText = (tutor.areas || []).slice(0, 2).join(" · ");
    var levels = (tutor.levels || []).slice(0, 2).join(", ");
    var alt = tutor.name + ", " + tutor.subjects.join(" and ") + " tutor in " + tutor.areas[0];

    return (
      '<article class="tutor-card" data-tilt>' +
        '<div class="glare" aria-hidden="true"></div>' +
        '<div class="card-media">' +
          '<img src="' + esc(tutor.photo) + '" alt="' + esc(alt) + '" width="520" height="620" loading="lazy" decoding="async" data-fade ' +
            'onerror="this.onerror=null;this.src=\'/assets/img/fallback-person.svg\'">' +
          '<div class="card-top">' +
            '<span class="verified-pill"><i data-lucide="badge-check" aria-hidden="true"></i>Verified</span>' +
            '<span class="mode-pill">' + esc(modes) + "</span>" +
          "</div>" +
          '<button type="button" class="shortlist-heart" data-shortlist="' + esc(tutor.id) + '" ' +
            'aria-pressed="' + (shortlisted ? "true" : "false") + '" ' +
            'aria-label="' + (shortlisted ? "Remove from shortlist" : "Add to shortlist") + '">' +
            '<i data-lucide="heart" aria-hidden="true"></i>' +
          "</button>" +
        "</div>" +
        '<div class="card-body">' +
          '<h3 class="card-name"><a href="/tutor?id=' + encodeURIComponent(tutor.id) + '">' + esc(tutor.name) + "</a></h3>" +
          '<p class="card-inst"><i data-lucide="building-2" aria-hidden="true"></i>' +
            esc(tutor.institution) + " · " + esc(tutor.department) + "</p>" +
          '<div class="card-chips">' + subjects + extra + "</div>" +
          '<div class="card-facts">' +
            '<span><i data-lucide="map-pin" aria-hidden="true"></i>' + esc(areaText) + "</span>" +
            '<span><i data-lucide="calendar-days" aria-hidden="true"></i>' + tutor.days + " days/week</span>" +
            '<span><i data-lucide="graduation-cap" aria-hidden="true"></i>' + esc(levels) + "</span>" +
            '<span><i data-lucide="clock" aria-hidden="true"></i>' + tutor.experience + " yrs experience</span>" +
          "</div>" +
          '<div class="card-foot">' +
            '<div class="salary"><small>Expected salary</small>' +
              "<strong>" + money(tutor.salaryMin) + "–" + money(tutor.salaryMax) + "</strong>" +
              "<span>per month</span></div>" +
            '<span class="rating"><i data-lucide="star" aria-hidden="true"></i>' +
              tutor.rating.toFixed(1) + ' <span class="r-count">(' + tutor.ratingCount + ")</span></span>" +
          "</div>" +
        "</div>" +
      "</article>"
    );
  };

  window.initTilt = function (root) {
    var fine = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    (root || document).querySelectorAll("[data-tilt]").forEach(function (card) {
      if (card.dataset.tiltBound === "1") return;
      card.dataset.tiltBound = "1";
      var frame = null;

      card.addEventListener("pointermove", function (event) {
        if (frame) return;
        frame = requestAnimationFrame(function () {
          frame = null;
          var rect = card.getBoundingClientRect();
          var x = (event.clientX - rect.left) / rect.width;
          var y = (event.clientY - rect.top) / rect.height;
          card.style.setProperty("--ry", ((x - 0.5) * 7).toFixed(2) + "deg");
          card.style.setProperty("--rx", ((0.5 - y) * 6).toFixed(2) + "deg");
          card.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
          card.style.setProperty("--my", (y * 100).toFixed(1) + "%");
          card.classList.add("is-tilting");
        });
      }, { passive: true });

      card.addEventListener("pointerleave", function () {
        card.classList.remove("is-tilting");
        card.style.removeProperty("--rx");
        card.style.removeProperty("--ry");
      });
    });
  };
})();

