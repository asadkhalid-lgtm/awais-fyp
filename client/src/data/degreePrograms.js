const base = [
{
  id: 'cs',
  name: 'Bachelor of Science in Computer Science (BSCS)',
  description: 'A comprehensive program covering fundamental and advanced concepts in computer science, software development, and algorithms.',
  schemeOfStudies: [
    { semester: 1, courses: ['Introduction to Programming', 'Calculus I', 'Applied Physics', 'English Composition', 'Islamic Studies/Ethics'] },
    { semester: 2, courses: ['Object-Oriented Programming', 'Calculus II', 'Digital Logic Design', 'Communication Skills', 'Pakistan Studies'] },
    { semester: 3, courses: ['Data Structures and Algorithms', 'Discrete Structures', 'Linear Algebra', 'Computer Organization & Assembly Language', 'Probability & Statistics'] },
    { semester: 4, courses: ['Database Systems', 'Operating Systems', 'Software Engineering', 'Differential Equations', 'Technical & Business Writing'] },
    { semester: 5, courses: ['Computer Networks', 'Web Technologies', 'Artificial Intelligence', 'Theory of Automata', 'Elective I'] },
    { semester: 6, courses: ['Distributed Systems', 'Mobile Application Development', 'Machine Learning', 'Compiler Construction', 'Elective II'] },
    { semester: 7, courses: ['Information Security', 'Cloud Computing', 'Final Year Project I', 'Professional Practices', 'Elective III'] },
    { semester: 8, courses: ['Data Warehousing & Mining', 'Big Data Analytics', 'Final Year Project II', 'Entrepreneurship', 'Elective IV'] },
  ],
},
{
  id: 'ee',
  name: 'Bachelor of Science in Electrical Engineering (BSEE)',
  description: 'Focuses on the study and application of electricity, electronics, and electromagnetism, preparing students for diverse roles in the power and electronics industries.',
  schemeOfStudies: [
    { semester: 1, courses: ['Applied Physics', 'Calculus I', 'Engineering Drawing', 'Introduction to Electrical Engineering', 'English Composition'] },
    { semester: 2, courses: ['Circuit Analysis I', 'Calculus II', 'Linear Algebra', 'Programming Fundamentals', 'Pakistan Studies'] },
    { semester: 3, courses: ['Circuit Analysis II', 'Electronic Devices & Circuits', 'Differential Equations', 'Signals & Systems', 'Electromagnetic Theory'] },
    { semester: 4, courses: ['Digital Signal Processing', 'Power Electronics', 'Control Systems', 'Microprocessor Systems', 'Numerical Methods'] },
    { semester: 5, courses: ['Communication Systems', 'Power Systems Analysis', 'Electrical Machines', 'Digital System Design', 'Elective I'] },
    { semester: 6, courses: ['Renewable Energy Systems', 'VLSI Design', 'Industrial Electronics', 'Antennas & Wave Propagation', 'Elective II'] },
    { semester: 7, courses: ['High Voltage Engineering', 'Optical Fiber Communication', 'Final Year Project I', 'Professional Ethics', 'Elective III'] },
    { semester: 8, courses: ['Smart Grids', 'Robotics & Automation', 'Final Year Project II', 'Engineering Management', 'Elective IV'] },
  ],
},
{
  id: 'ba',
  name: 'Bachelor of Business Administration (BBA)',
  description: 'A comprehensive program designed to provide students with a strong foundation in business principles, management, and leadership skills.',
  schemeOfStudies: [
    { semester: 1, courses: ['Introduction to Business', 'Principles of Accounting', 'Microeconomics', 'Business Mathematics', 'English Composition'] },
    { semester: 2, courses: ['Principles of Management', 'Financial Accounting', 'Macroeconomics', 'Business Statistics', 'Pakistan Studies'] },
    { semester: 3, courses: ['Marketing Management', 'Human Resource Management', 'Business Law', 'Cost Accounting', 'Organizational Behavior'] },
    { semester: 4, courses: ['Financial Management', 'Operations Management', 'Business Communication', 'Research Methods', 'Entrepreneurship'] },
    { semester: 5, courses: ['Supply Chain Management', 'International Business', 'Consumer Behavior', 'Business Ethics', 'Elective I (Finance/Marketing/HR)'] },
    { semester: 6, courses: ['Strategic Management', 'Project Management', 'E-commerce', 'Internship/Project', 'Elective II (Finance/Marketing/HR)'] },
    { semester: 7, courses: ['Investment Analysis', 'Brand Management', 'Performance Management', 'Business Analytics', 'Elective III (Finance/Marketing/HR)'] },
    { semester: 8, courses: ['Corporate Finance', 'Digital Marketing', 'Leadership & Team Building', 'Global Business Strategy', 'Elective IV (Finance/Marketing/HR)'] },
  ],
},
];

// ---- Additional BS programs ----
const extra = [
 {
  "id": "se",
  "program": "Software Engineering",
  "name": "Bachelor of Science in Software Engineering (BSSE)",
  "description": "A four-year undergraduate program in Software Engineering, covering core theory, practical skills and a final year project to prepare graduates for careers and higher studies.",
  "schemeOfStudies": [
   {
    "semester": 1,
    "courses": [
     "English Composition",
     "Islamic Studies",
     "Programming Fundamentals",
     "Calculus I",
     "Introduction to Software Engineering"
    ]
   },
   {
    "semester": 2,
    "courses": [
     "Communication Skills",
     "Pakistan Studies",
     "Object-Oriented Programming",
     "Discrete Structures",
     "Digital Logic Design"
    ]
   },
   {
    "semester": 3,
    "courses": [
     "Data Structures",
     "Software Requirements Engineering",
     "Database Systems",
     "Computer Organization",
     "Quantitative Reasoning"
    ]
   },
   {
    "semester": 4,
    "courses": [
     "Software Design & Architecture",
     "Operating Systems",
     "Web Engineering",
     "Linear Algebra",
     "Research Methods"
    ]
   },
   {
    "semester": 5,
    "courses": [
     "Software Construction",
     "Software Quality Assurance",
     "Human Computer Interaction",
     "Computer Networks",
     "Elective I"
    ]
   },
   {
    "semester": 6,
    "courses": [
     "Software Project Management",
     "Mobile App Development",
     "DevOps & Cloud",
     "Software Maintenance",
     "Elective II"
    ]
   },
   {
    "semester": 7,
    "courses": [
     "Information Security",
     "Agile Methodologies",
     "Final Year Project I",
     "Professional Ethics",
     "Elective III"
    ]
   },
   {
    "semester": 8,
    "courses": [
     "Software Testing Automation",
     "Engineering Economics",
     "Final Year Project II",
     "Entrepreneurship",
     "Internship"
    ]
   }
  ]
 },
 {
  "id": "it",
  "program": "Information Technology",
  "name": "Bachelor of Science in Information Technology (BSIT)",
  "description": "A four-year undergraduate program in Information Technology, covering core theory, practical skills and a final year project to prepare graduates for careers and higher studies.",
  "schemeOfStudies": [
   {
    "semester": 1,
    "courses": [
     "English Composition",
     "Islamic Studies",
     "Introduction to ICT",
     "Programming Fundamentals",
     "Applied Calculus"
    ]
   },
   {
    "semester": 2,
    "courses": [
     "Communication Skills",
     "Pakistan Studies",
     "Object-Oriented Programming",
     "Digital Logic",
     "Database Management"
    ]
   },
   {
    "semester": 3,
    "courses": [
     "Data Structures",
     "Computer Networks",
     "Web Development",
     "Operating Systems",
     "Quantitative Reasoning"
    ]
   },
   {
    "semester": 4,
    "courses": [
     "Systems Analysis & Design",
     "Network Administration",
     "Server Administration",
     "Cloud Fundamentals",
     "Research Methods"
    ]
   },
   {
    "semester": 5,
    "courses": [
     "Information Security",
     "IT Project Management",
     "E-Commerce Systems",
     "Mobile Computing",
     "Elective I"
    ]
   },
   {
    "semester": 6,
    "courses": [
     "Enterprise Systems",
     "IT Infrastructure",
     "Multimedia Systems",
     "Technical Writing",
     "Elective II"
    ]
   },
   {
    "semester": 7,
    "courses": [
     "Cyber Law",
     "Data Analytics",
     "Final Year Project I",
     "Professional Ethics",
     "Elective III"
    ]
   },
   {
    "semester": 8,
    "courses": [
     "IT Service Management",
     "Professional Practices",
     "Final Year Project II",
     "Entrepreneurship",
     "Internship"
    ]
   }
  ]
 },
 {
  "id": "ds",
  "program": "Data Science",
  "name": "Bachelor of Science in Data Science (BSData Science)",
  "description": "A four-year undergraduate program in Data Science, covering core theory, practical skills and a final year project to prepare graduates for careers and higher studies.",
  "schemeOfStudies": [
   {
    "semester": 1,
    "courses": [
     "English Composition",
     "Islamic Studies",
     "Programming for Data Science",
     "Calculus I",
     "Introduction to Data Science"
    ]
   },
   {
    "semester": 2,
    "courses": [
     "Communication Skills",
     "Pakistan Studies",
     "Object-Oriented Programming",
     "Linear Algebra",
     "Probability Theory"
    ]
   },
   {
    "semester": 3,
    "courses": [
     "Data Structures",
     "Statistical Inference",
     "Database Systems",
     "Data Visualization",
     "Quantitative Reasoning"
    ]
   },
   {
    "semester": 4,
    "courses": [
     "Machine Learning",
     "Data Mining",
     "Big Data Analytics",
     "Optimization Techniques",
     "Research Methods"
    ]
   },
   {
    "semester": 5,
    "courses": [
     "Deep Learning",
     "Natural Language Processing",
     "Time Series Analysis",
     "Cloud Computing",
     "Elective I"
    ]
   },
   {
    "semester": 6,
    "courses": [
     "Data Ethics & Privacy",
     "Business Intelligence",
     "Computer Vision",
     "Recommender Systems",
     "Elective II"
    ]
   },
   {
    "semester": 7,
    "courses": [
     "Data Engineering",
     "MLOps",
     "Final Year Project I",
     "Professional Ethics",
     "Elective III"
    ]
   },
   {
    "semester": 8,
    "courses": [
     "Reinforcement Learning",
     "Data Science Seminar",
    "Final Year Project II",
     "Entrepreneurship",
     "Internship"
    ]
   }
  ]
 },
 {
  "id": "ai",
  "program": "Artificial Intelligence",
  "name": "Bachelor of Science in Artificial Intelligence (BSArtificial Intelligence)",
  "description": "A four-year undergraduate program in Artificial Intelligence, covering core theory, practical skills and a final year project to prepare graduates for careers and higher studies.",
  "schemeOfStudies": [
   {
    "semester": 1,
    "courses": [
     "English Composition",
     "Islamic Studies",
     "Programming Fundamentals",
     "Calculus I",
     "Introduction to AI"
    ]
   },
   {
    "semester": 2,
    "courses": [
     "Communication Skills",
     "Pakistan Studies",
     "Object-Oriented Programming",
     "Discrete Mathematics",
     "Linear Algebra"
    ]
   },
   {
    "semester": 3,
    "courses": [
     "Data Structures",
     "Probability & Statistics",
     "Artificial Intelligence",
     "Database Systems",
     "Quantitative Reasoning"
    ]
   },
   {
    "semester": 4,
    "courses": [
     "Machine Learning",
     "Knowledge Representation",
     "Deep Learning",
     "Natural Language Processing",
     "Research Methods"
    ]
   },
   {
    "semester": 5,
    "courses": [
     "Computer Vision",
     "Robotics Fundamentals",
     "Intelligent Agents",
     "Neural Networks",
     "Elective I"
    ]
   },
   {
    "semester": 6,
    "courses": [
     "AI Ethics",
     "Speech Processing",
     "Reinforcement Learning",
     "Generative Models",
     "Elective II"
    ]
   },
   {
    "semester": 7,
    "courses": [
     "Expert Systems",
     "Cognitive Computing",
     "Final Year Project I",
     "Professional Ethics",
     "Elective III"
    ]
   },
   {
    "semester": 8,
    "courses": [
     "Parallel Computing",
     "Applied AI Systems",
     "Final Year Project II",
     "Entrepreneurship",
     "Internship"
    ]
   }
  ]
 },
 {
  "id": "cy",
  "program": "Cyber Security",
  "name": "Bachelor of Science in Cyber Security (BSCyber Security)",
  "description": "A four-year undergraduate program in Cyber Security, covering core theory, practical skills and a final year project to prepare graduates for careers and higher studies.",
  "schemeOfStudies": [
   {
    "semester": 1,
    "courses": [
     "English Composition",
     "Islamic Studies",
     "Programming Fundamentals",
     "Calculus I",
     "Introduction to Cyber Security"
    ]
   },
   {
    "semester": 2,
    "courses": [
     "Communication Skills",
     "Pakistan Studies",
     "Object-Oriented Programming",
     "Discrete Structures",
     "Digital Logic Design"
    ]
   },
   {
    "semester": 3,
    "courses": [
     "Data Structures",
     "Computer Networks",
     "Operating Systems",
     "Cryptography",
     "Quantitative Reasoning"
    ]
   },
   {
    "semester": 4,
    "courses": [
     "Network Security",
     "Secure Software Development",
     "Digital Forensics",
     "Ethical Hacking",
     "Research Methods"
    ]
   },
   {
    "semester": 5,
    "courses": [
     "Malware Analysis",
     "Web Application Security",
     "Security Risk Management",
     "Cloud Security",
     "Elective I"
    ]
   },
   {
    "semester": 6,
    "courses": [
     "Incident Response",
     "Cyber Law & Ethics",
     "Penetration Testing",
     "Mobile Security",
     "Elective II"
    ]
   },
   {
    "semester": 7,
    "courses": [
     "Blockchain Security",
     "Security Auditing",
     "Final Year Project I",
     "Professional Ethics",
     "Elective III"
    ]
   },
   {
    "semester": 8,
    "courses": [
     "IoT Security",
     "Threat Intelligence",
     "Final Year Project II",
     "Entrepreneurship",
     "Internship"
    ]
   }
  ]
 },
 {
  "id": "af",
  "program": "Accounting and Finance",
  "name": "Bachelor of Science in Accounting and Finance (BSAccounting & Finance)",
  "description": "A four-year undergraduate program in Accounting and Finance, covering core theory, practical skills and a final year project to prepare graduates for careers and higher studies.",
  "schemeOfStudies": [
   {
    "semester": 1,
    "courses": [
     "English Composition",
     "Islamic Studies",
     "Principles of Accounting",
     "Business Mathematics",
     "Principles of Economics"
    ]
   },
   {
    "semester": 2,
    "courses": [
     "Communication Skills",
     "Pakistan Studies",
     "Financial Accounting",
     "Business Statistics",
     "Introduction to Finance"
    ]
   },
   {
    "semester": 3,
    "courses": [
     "Cost Accounting",
     "Intermediate Accounting",
     "Business Law",
     "Corporate Finance",
     "Quantitative Reasoning"
    ]
   },
   {
    "semester": 4,
    "courses": [
     "Management Accounting",
     "Taxation",
     "Auditing",
     "Financial Statement Analysis",
     "Research Methods"
    ]
   },
   {
    "semester": 5,
    "courses": [
     "Islamic Banking & Finance",
     "Banking Operations",
     "Investment Analysis",
     "Advanced Accounting",
     "Elective I"
    ]
   },
   {
    "semester": 6,
    "courses": [
     "International Finance",
     "Financial Markets",
     "Risk Management",
     "Forensic Accounting",
     "Elective II"
    ]
   },
   {
    "semester": 7,
    "courses": [
     "Public Sector Accounting",
     "Derivatives",
     "Final Year Project I",
     "Professional Ethics",
     "Elective III"
    ]
   },
   {
    "semester": 8,
    "courses": [
     "Portfolio Management",
     "Corporate Governance",
     "Final Year Project II",
     "Entrepreneurship",
     "Internship"
    ]
   }
  ]
 },
 {
  "id": "ec",
  "program": "Economics",
  "name": "Bachelor of Science in Economics (BSEconomics)",
  "description": "A four-year undergraduate program in Economics, covering core theory, practical skills and a final year project to prepare graduates for careers and higher studies.",
  "schemeOfStudies": [
   {
    "semester": 1,
    "courses": [
     "English Composition",
     "Islamic Studies",
     "Principles of Microeconomics",
     "Business Mathematics",
     "Introduction to Economics"
    ]
   },
   {
    "semester": 2,
    "courses": [
     "Communication Skills",
     "Pakistan Studies",
     "Principles of Macroeconomics",
     "Statistics for Economists",
     "Economic History"
    ]
   },
   {
    "semester": 3,
    "courses": [
     "Intermediate Microeconomics",
     "Intermediate Macroeconomics",
     "Mathematical Economics",
     "Pakistan Economy",
     "Quantitative Reasoning"
    ]
   },
   {
    "semester": 4,
    "courses": [
     "Econometrics I",
     "Public Finance",
     "Monetary Economics",
     "International Trade",
     "Research Methods"
    ]
   },
   {
    "semester": 5,
    "courses": [
     "Development Economics",
     "Econometrics II",
     "Labour Economics",
     "Industrial Economics",
     "Elective I"
    ]
   },
   {
    "semester": 6,
    "courses": [
     "Environmental Economics",
     "Islamic Economics",
     "Behavioral Economics",
     "Economic Policy Analysis",
     "Elective II"
    ]
   },
   {
    "semester": 7,
    "courses": [
     "Game Theory",
     "Agricultural Economics",
     "Final Year Project I",
     "Professional Ethics",
     "Elective III"
    ]
   },
   {
    "semester": 8,
    "courses": [
     "Financial Economics",
     "Research Methodology",
     "Final Year Project II",
     "Entrepreneurship",
     "Internship"
    ]
   }
  ]
 },
 {
  "id": "bc",
  "program": "Commerce",
  "name": "Bachelor of Science in Commerce (BSCommerce)",
  "description": "A four-year undergraduate program in Commerce, covering core theory, practical skills and a final year project to prepare graduates for careers and higher studies.",
  "schemeOfStudies": [
   {
    "semester": 1,
    "courses": [
     "English Composition",
     "Islamic Studies",
     "Principles of Commerce",
     "Business Mathematics",
     "Principles of Accounting"
    ]
   },
   {
    "semester": 2,
    "courses": [
     "Communication Skills",
     "Pakistan Studies",
     "Business Economics",
     "Business Statistics",
     "Principles of Management"
    ]
   },
   {
    "semester": 3,
    "courses": [
     "Business Communication",
     "Company Law",
     "Cost Accounting",
     "Marketing Principles",
     "Quantitative Reasoning"
    ]
   },
   {
    "semester": 4,
    "courses": [
     "Banking & Insurance",
     "Business Finance",
     "Income Tax Law",
     "Auditing",
     "Research Methods"
    ]
   },
   {
    "semester": 5,
    "courses": [
     "Sales Management",
     "Entrepreneurship",
     "E-Commerce",
     "Business Ethics",
     "Elective I"
    ]
   },
   {
    "semester": 6,
    "courses": [
     "International Trade",
     "Financial Management",
     "Advertising",
     "Human Resource Management",
     "Elective II"
    ]
   },
   {
    "semester": 7,
    "courses": [
     "Retail Management",
     "Business Research",
     "Final Year Project I",
     "Professional Ethics",
     "Elective III"
    ]
   },
   {
    "semester": 8,
    "courses": [
     "Corporate Law",
     "Supply Chain Basics",
     "Final Year Project II",
     "Entrepreneurship",
     "Internship"
    ]
   }
  ]
 },
 {
  "id": "ma",
  "program": "Mathematics",
  "name": "Bachelor of Science in Mathematics (BSMathematics)",
  "description": "A four-year undergraduate program in Mathematics, covering core theory, practical skills and a final year project to prepare graduates for careers and higher studies.",
  "schemeOfStudies": [
   {
    "semester": 1,
    "courses": [
     "English Composition",
     "Islamic Studies",
     "Calculus I",
     "Foundations of Mathematics",
     "Introduction to Computing"
    ]
   },
   {
    "semester": 2,
    "courses": [
     "Communication Skills",
     "Pakistan Studies",
     "Calculus II",
     "Linear Algebra",
     "Set Theory & Logic"
    ]
   },
   {
    "semester": 3,
    "courses": [
     "Real Analysis I",
     "Differential Equations",
     "Abstract Algebra I",
     "Vector Calculus",
     "Quantitative Reasoning"
    ]
   },
   {
    "semester": 4,
    "courses": [
     "Real Analysis II",
     "Complex Analysis",
     "Abstract Algebra II",
     "Numerical Analysis",
     "Research Methods"
    ]
   },
   {
    "semester": 5,
    "courses": [
     "Topology",
     "Mechanics",
     "Probability Theory",
     "Partial Differential Equations",
     "Elective I"
    ]
   },
   {
    "semester": 6,
    "courses": [
     "Functional Analysis",
     "Number Theory",
     "Graph Theory",
     "Mathematical Modeling",
     "Elective II"
    ]
   },
   {
    "semester": 7,
    "courses": [
     "Differential Geometry",
     "Operations Research",
     "Final Year Project I",
     "Professional Ethics",
     "Elective III"
    ]
   },
   {
    "semester": 8,
    "courses": [
     "Mathematical Statistics",
     "Research Project Methods",
     "Final Year Project II",
     "Entrepreneurship",
     "Internship"
    ]
   }
  ]
 },
 {
  "id": "ph",
  "program": "Physics",
  "name": "Bachelor of Science in Physics (BSPhysics)",
  "description": "A four-year undergraduate program in Physics, covering core theory, practical skills and a final year project to prepare graduates for careers and higher studies.",
  "schemeOfStudies": [
   {
    "semester": 1,
    "courses": [
     "English Composition",
     "Islamic Studies",
     "Mechanics",
     "Calculus I",
     "Physics Lab I"
    ]
   },
   {
    "semester": 2,
    "courses": [
     "Communication Skills",
     "Pakistan Studies",
     "Waves & Oscillations",
     "Calculus II",
     "Physics Lab II"
    ]
   },
   {
    "semester": 3,
    "courses": [
     "Electricity & Magnetism",
     "Thermal Physics",
     "Mathematical Methods of Physics",
     "Optics",
     "Quantitative Reasoning"
    ]
   },
   {
    "semester": 4,
    "courses": [
     "Modern Physics",
     "Electronics",
     "Quantum Mechanics I",
     "Classical Mechanics",
     "Research Methods"
    ]
   },
   {
    "semester": 5,
    "courses": [
     "Statistical Mechanics",
     "Solid State Physics",
     "Quantum Mechanics II",
     "Electrodynamics",
     "Elective I"
    ]
   },
   {
    "semester": 6,
    "courses": [
     "Nuclear Physics",
     "Computational Physics",
     "Atomic & Molecular Physics",
     "Astrophysics",
     "Elective II"
    ]
   },
   {
    "semester": 7,
    "courses": [
     "Laser Physics",
     "Materials Science",
     "Final Year Project I",
     "Professional Ethics",
     "Elective III"
    ]
   },
   {
    "semester": 8,
    "courses": [
     "Particle Physics",
     "Advanced Physics Lab",
     "Final Year Project II",
     "Entrepreneurship",
     "Internship"
    ]
   }
  ]
 },
 {
  "id": "ch",
  "program": "Chemistry",
  "name": "Bachelor of Science in Chemistry (BSChemistry)",
  "description": "A four-year undergraduate program in Chemistry, covering core theory, practical skills and a final year project to prepare graduates for careers and higher studies.",
  "schemeOfStudies": [
   {
    "semester": 1,
    "courses": [
     "English Composition",
     "Islamic Studies",
     "General Chemistry",
     "Calculus I",
     "Chemistry Lab I"
    ]
   },
   {
    "semester": 2,
    "courses": [
     "Communication Skills",
     "Pakistan Studies",
     "Organic Chemistry I",
     "Physical Chemistry I",
     "Chemistry Lab II"
    ]
   },
   {
    "semester": 3,
    "courses": [
     "Inorganic Chemistry I",
     "Analytical Chemistry",
     "Organic Chemistry II",
     "Physical Chemistry II",
     "Quantitative Reasoning"
    ]
   },
   {
    "semester": 4,
    "courses": [
     "Inorganic Chemistry II",
     "Instrumental Analysis",
     "Biochemistry",
     "Polymer Chemistry",
     "Research Methods"
    ]
   },
   {
    "semester": 5,
    "courses": [
     "Spectroscopy",
     "Environmental Chemistry",
     "Industrial Chemistry",
     "Electrochemistry",
     "Elective I"
    ]
   },
   {
    "semester": 6,
    "courses": [
     "Medicinal Chemistry",
     "Organometallic Chemistry",
     "Nanochemistry",
     "Quantum Chemistry",
     "Elective II"
    ]
   },
   {
    "semester": 7,
    "courses": [
     "Green Chemistry",
     "Food Chemistry",
     "Final Year Project I",
     "Professional Ethics",
     "Elective III"
    ]
   },
   {
    "semester": 8,
    "courses": [
     "Advanced Chemistry Lab",
     "Research Methodology",
     "Final Year Project II",
     "Entrepreneurship",
     "Internship"
    ]
   }
  ]
 },
 {
  "id": "st",
  "program": "Statistics",
  "name": "Bachelor of Science in Statistics (BSStatistics)",
  "description": "A four-year undergraduate program in Statistics, covering core theory, practical skills and a final year project to prepare graduates for careers and higher studies.",
  "schemeOfStudies": [
   {
    "semester": 1,
    "courses": [
     "English Composition",
     "Islamic Studies",
     "Introduction to Statistics",
     "Calculus I",
     "Statistical Computing"
    ]
   },
   {
    "semester": 2,
    "courses": [
     "Communication Skills",
     "Pakistan Studies",
     "Probability Theory",
     "Linear Algebra",
     "Calculus II"
    ]
   },
   {
    "semester": 3,
    "courses": [
     "Statistical Inference",
     "Sampling Techniques",
     "Regression Analysis",
     "Design of Experiments",
     "Quantitative Reasoning"
    ]
   },
   {
    "semester": 4,
    "courses": [
     "Multivariate Analysis",
     "Time Series Analysis",
     "Stochastic Processes",
     "Biostatistics",
     "Research Methods"
    ]
   },
   {
    "semester": 5,
    "courses": [
     "Demography",
     "Nonparametric Methods",
     "Operations Research",
     "Econometrics",
     "Elective I"
    ]
   },
   {
    "semester": 6,
    "courses": [
     "Bayesian Statistics",
     "Quality Control",
     "Survey Methods",
     "Data Mining",
     "Elective II"
    ]
   },
   {
    "semester": 7,
    "courses": [
     "Actuarial Statistics",
     "Statistical Software",
     "Final Year Project I",
     "Professional Ethics",
     "Elective III"
    ]
   },
   {
    "semester": 8,
    "courses": [
     "Official Statistics",
     "Research Methodology",
     "Final Year Project II",
     "Entrepreneurship",
     "Internship"
    ]
   }
  ]
 },
 {
  "id": "en",
  "program": "English Literature & Linguistics",
  "name": "Bachelor of Science in English Literature & Linguistics (BSEnglish)",
  "description": "A four-year undergraduate program in English Literature & Linguistics, covering core theory, practical skills and a final year project to prepare graduates for careers and higher studies.",
  "schemeOfStudies": [
   {
    "semester": 1,
    "courses": [
     "English Composition",
     "Islamic Studies",
     "Introduction to Literature",
     "Introduction to Linguistics",
     "Grammar & Composition"
    ]
   },
   {
    "semester": 2,
    "courses": [
     "Communication Skills",
     "Pakistan Studies",
     "Poetry",
     "Phonetics & Phonology",
     "Reading Skills"
    ]
   },
   {
    "semester": 3,
    "courses": [
     "Prose",
     "Drama",
     "Morphology & Syntax",
     "Literary Criticism",
     "Quantitative Reasoning"
    ]
   },
   {
    "semester": 4,
    "courses": [
     "Shakespeare Studies",
     "Semantics & Pragmatics",
     "Romantic Literature",
     "Modern Literature",
     "Research Methods"
    ]
   },
   {
    "semester": 5,
    "courses": [
     "Sociolinguistics",
     "Postcolonial Literature",
     "American Literature",
     "Discourse Analysis",
     "Elective I"
    ]
   },
   {
    "semester": 6,
    "courses": [
     "Pakistani Literature in English",
     "Translation Studies",
     "Applied Linguistics",
     "Literary Theory",
     "Elective II"
    ]
   },
   {
    "semester": 7,
    "courses": [
     "Creative Writing",
     "ELT Methodology",
     "Final Year Project I",
     "Professional Ethics",
     "Elective III"
    ]
   },
   {
    "semester": 8,
    "courses": [
     "Stylistics",
     "Research Writing",
     "Final Year Project II",
     "Entrepreneurship",
     "Internship"
    ]
   }
  ]
 },
 {
  "id": "ps",
  "program": "Psychology",
  "name": "Bachelor of Science in Psychology (BSPsychology)",
  "description": "A four-year undergraduate program in Psychology, covering core theory, practical skills and a final year project to prepare graduates for careers and higher studies.",
  "schemeOfStudies": [
   {
    "semester": 1,
    "courses": [
     "English Composition",
     "Islamic Studies",
     "Introduction to Psychology",
     "Biological Psychology",
     "Psychology of Learning"
    ]
   },
   {
    "semester": 2,
    "courses": [
     "Communication Skills",
     "Pakistan Studies",
     "Developmental Psychology",
     "Social Psychology",
     "Statistics for Psychology"
    ]
   },
   {
    "semester": 3,
    "courses": [
     "Cognitive Psychology",
     "Personality Theories",
     "Research Methods I",
     "Abnormal Psychology",
     "Quantitative Reasoning"
    ]
   },
   {
    "semester": 4,
    "courses": [
     "Psychological Testing",
     "Research Methods II",
     "Counseling Psychology",
     "Health Psychology",
     "Research Methods"
    ]
   },
   {
    "semester": 5,
    "courses": [
     "Clinical Psychology",
     "Industrial Psychology",
     "Educational Psychology",
     "Positive Psychology",
     "Elective I"
    ]
   },
   {
    "semester": 6,
    "courses": [
     "Forensic Psychology",
     "Cross-Cultural Psychology",
     "Child Psychology",
     "Neuropsychology",
     "Elective II"
    ]
   },
   {
    "semester": 7,
    "courses": [
     "Psychotherapy Approaches",
     "Community Psychology",
     "Final Year Project I",
     "Professional Ethics",
     "Elective III"
    ]
   },
   {
    "semester": 8,
    "courses": [
     "Ethics in Psychology",
     "Applied Practicum",
     "Final Year Project II",
     "Entrepreneurship",
     "Internship"
    ]
   }
  ]
 },
 {
  "id": "mc",
  "program": "Mass Communication",
  "name": "Bachelor of Science in Mass Communication (BSMass Communication)",
  "description": "A four-year undergraduate program in Mass Communication, covering core theory, practical skills and a final year project to prepare graduates for careers and higher studies.",
  "schemeOfStudies": [
   {
    "semester": 1,
    "courses": [
     "English Composition",
     "Islamic Studies",
     "Introduction to Mass Communication",
     "Media Writing",
     "Communication Theories"
    ]
   },
   {
    "semester": 2,
    "courses": [
     "Communication Skills",
     "Pakistan Studies",
     "Reporting & Editing",
     "Photography Basics",
     "Media History"
    ]
   },
   {
    "semester": 3,
    "courses": [
     "Radio Production",
     "Television Production",
     "Media Laws & Ethics",
     "Public Relations",
     "Quantitative Reasoning"
    ]
   },
   {
    "semester": 4,
    "courses": [
     "Print Journalism",
     "Digital Media",
     "Advertising",
     "Film Studies",
     "Research Methods"
    ]
   },
   {
    "semester": 5,
    "courses": [
     "Media Research Methods",
     "Development Communication",
     "Broadcast Journalism",
     "Social Media Management",
     "Elective I"
    ]
   },
   {
    "semester": 6,
    "courses": [
     "Documentary Production",
     "Political Communication",
     "Investigative Journalism",
     "Media Management",
     "Elective II"
    ]
   },
   {
    "semester": 7,
    "courses": [
     "Corporate Communication",
     "Video Editing",
     "Final Year Project I",
     "Professional Ethics",
     "Elective III"
    ]
   },
   {
    "semester": 8,
    "courses": [
     "International Media",
     "Media Practicum",
     "Final Year Project II",
     "Entrepreneurship",
     "Internship"
    ]
   }
  ]
 },
 {
  "id": "ed",
  "program": "Education",
  "name": "Bachelor of Science in Education (BSEducation)",
  "description": "A four-year undergraduate program in Education, covering core theory, practical skills and a final year project to prepare graduates for careers and higher studies.",
  "schemeOfStudies": [
   {
    "semester": 1,
    "courses": [
     "English Composition",
     "Islamic Studies",
     "Foundations of Education",
     "Educational Psychology",
     "Introduction to Teaching"
    ]
   },
   {
    "semester": 2,
    "courses": [
     "Communication Skills",
     "Pakistan Studies",
     "Curriculum Development",
     "Teaching Methodologies",
     "Child Development"
    ]
   },
   {
    "semester": 3,
    "courses": [
     "Classroom Management",
     "Educational Assessment",
     "Philosophy of Education",
     "Educational Technology",
     "Quantitative Reasoning"
    ]
   },
   {
    "semester": 4,
    "courses": [
     "Inclusive Education",
     "Educational Research",
     "Educational Leadership",
     "Comparative Education",
     "Research Methods"
    ]
   },
   {
    "semester": 5,
    "courses": [
     "Guidance & Counseling",
     "Early Childhood Education",
     "Teaching of Science",
     "Teaching of Mathematics",
     "Elective I"
    ]
   },
   {
    "semester": 6,
    "courses": [
     "Teaching of English",
     "Teacher Education",
     "Educational Policy",
     "Language Teaching",
     "Elective II"
    ]
   },
   {
    "semester": 7,
    "courses": [
     "Educational Administration",
     "Action Research",
     "Final Year Project I",
     "Professional Ethics",
     "Elective III"
    ]
   },
   {
    "semester": 8,
    "courses": [
     "School Management",
     "Teaching Practice",
     "Final Year Project II",
     "Entrepreneurship",
     "Internship"
    ]
   }
  ]
 }
];

const names = { cs: 'Computer Science', ee: 'Electrical Engineering', ba: 'Business Administration' };
const withProgram = base.map((p) => ({ ...p, program: names[p.id] }));
export const degreePrograms = [...withProgram, ...extra];
export const programNames = degreePrograms.map((p) => p.program);
