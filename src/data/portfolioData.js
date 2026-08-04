export const navigationLinks = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
  { label: "Resume", href: "#Resume" },
];

export const profile = {
  name: "Sayali Vinod Deshmukh",
  title: "AI/ML Engineer, Python Developer, and MERN Stack Builder",
  location: "Kopargaon, Maharashtra, India",
  email: "sayalideshmukh2807@gmail.com", phone: "+91 7666004909",
  summary:
    "Computer Engineering student with hands-on experience across the full stack from building and deploying machine learning models to developing end-to-end web applications with the MERN stack, Django, Flask and FastAPI. Skilled in Python, SQL/NoSQL, data pipelines, model evaluation , and REST API design. Completed an international research internship at National Chung Cheng University, Taiwan, characterizing sensor data pipelines, plus an AI/ML internship in predictive analytics. Seeking a Software/ML Engineer role to apply strong programming, data, and full-stack development skills.",
};

export const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/Sayali-28",
    handle: "@Sayali-28",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sayali-deshmukh-219243288/",
    handle: "sayali-deshmukh-219243288",
  },
  {
    label: "LeetCode",
    href: "https://leetcode.com/u/Sayali_2005/",
    handle: "Sayali_2005",
  },
  {
    label: "CodeChef",
    href: "https://www.codechef.com/users/sayali_2807",
    handle: "sayali_2807",
  },
  {
    label: "HackerRank",
    href: "https://www.hackerrank.com/profile/sayalideshmukh21",
    handle: "sayalideshmukh21",
  },
];

export const quickStats = [
  { value: "8.99", label: "Current CGPA in Computer Engineering" },
  { value: "2", label: "Internships completed before graduation" },
  { value: "3", label: "Career-ready resume tracks for different roles" },
  { value: "2027", label: "Expected B.Tech graduation year" },
];

export const focusAreas = [
  {
    title: "AI/ML and Data Science",
    summary:
      "Builds machine learning pipelines, model benchmarks, and data analysis workflows with measurable evaluation metrics.",
    stack: ["Python", "PyTorch", "TensorFlow", "Scikit-learn", "Pandas", "NLP"],
  },
  {
    title: "Python Backend Development",
    summary:
      "Creates API-first products and practical backend systems using Django, Flask, FastAPI, and structured database design.",
    stack: ["Django", "Flask", "FastAPI", "REST APIs", "WebSockets", "SQL"],
  },
  {
    title: "SDE and MERN Stack",
    summary:
      "Designs responsive user experiences and end-to-end applications with React, Node.js, Express, MongoDB, and JWT-based auth.",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT", "Responsive UI"],
  },
];

export const highlights = [
  "Completed an international research internship at National Chung Cheng University, Taiwan.",
  "Benchmarked four model architectures on tactile sensor data with RMSE and accuracy-based evaluation.",
  "Co-inventor of the registered SmartMediTrack design patent in 2026.",
  "Combines AI/ML, Python backend, and MERN stack skills in a single portfolio.",
];

export const experience = [
  {
    role: "Research Intern",
    organization: "National Chung Cheng University, Taiwan",
    period: "March 2026 - May 2026",
    points: [
      "Built a Python data characterization pipeline for the eFlesh tactile sensing platform to predict spatial location and force from magnetic sensor readings.",
      "Benchmarked MLP, LSTM, CNN, and CNN-LSTM models through a custom Tkinter GUI across 100+ test iterations.",
      "Tuned learning rate, batch size, hidden layers, and sequence length while visualizing predicted versus actual outputs with Matplotlib.",
    ],
  },
  {
    role: "AI/ML Intern",
    organization: "Shamgar Software Solution",
    period: "November 2025 - January 2026",
    points: [
      "Built and evaluated machine learning models for predictive analytics and classification on structured datasets.",
      "Performed preprocessing, feature engineering, EDA, clustering, and segmentation across practical analytics use cases.",
      "Measured model quality using Accuracy, Precision, Recall, F1-score, ROC-AUC, and confusion matrices.",
    ],
  },
];

export const projects = [
  {
    title: "Cryptocurrency Price Prediction",
    description:
      "Built a time-series forecasting model to predict Bitcoin/Ethereum price trends using historical OHLC data from Kaggle.",
    tag: "Data Science",
    stack: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib"],
    highlights: [
      "Applied Linear Regression and ARIMA for trend forecasting.",
      "Performed feature engineering (moving averages, lag features) and compared performance via RMSE/MAE.",
    ],
  },
  {
    title: "Resume Screening System (NLP)",
    description:
      "An NLP system to screen and rank resumes against job descriptions (simulated ATS) using TF-IDF, cosine similarity, and NER for skill extraction.",
    tag: "NLP",
    stack: ["Python", "NLTK", "spaCy", "Scikit-learn", "Streamlit", "TF-IDF"],
    highlights: [
      "Ranked resumes with TF-IDF and cosine similarity.",
      "Used NER for skill extraction.",
      "Wrapped the workflow in a Streamlit experience.",
    ],
  },
  {
    title: "Early Detection Of Parkinson’s Disease",
    description:
      "Built an ML model predicting Parkinson's disease from biomedical voice measurements (UCI dataset), with feature scaling and EDA on jitter/shimmer/frequency features.",
    tag: "Machine Learning",
    stack: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn"],
    highlights: [
      "Trained and compared SVM, Random Forest, and XGBoost to identify the best-performing classifier.",
      "Performed feature scaling and exploratory data analysis on voice measurement data.",
    ],
  },
  {
    title: "Agrisarthi",
    description:
      "An AI-powered farming assistant that combines crop recommendation, plant disease detection, and a GenAI chatbot into one accessible product experience.",
    tag: "AI Product",
    stack: ["Python", "React", "Flask", "TensorFlow", "OpenCV", "OpenAI API"],
    highlights: [
      "Used soil and weather inputs for crop recommendation.",
      "Applied CNN-based disease detection on plant leaf images.",
      "Connected a React interface to Python ML services.",
    ],
  },
  
  {
    title: "Real-Time Chat Application",
    description:
      "A multi-room chat product built with FastAPI and WebSockets for live message broadcasting and persistent sessions.",
    tag: "Realtime",
    stack: ["Python", "FastAPI", "WebSockets", "Async I/O", "SQLite", "MongoDB"],
    highlights: [
      "Managed concurrent client connections asynchronously.",
      "Supported multiple live chat rooms.",
      "Persisted chat history and user sessions.",
    ],
  },
  {
    title: "E-Commerce Website",
    description:
      "A Django-based e-commerce application with catalog browsing, checkout flows, and admin-side product management.",
    tag: "Python Backend",
    stack: ["Python", "Django", "Django ORM", "PostgreSQL", "Bootstrap"],
    highlights: [
      "Built product, order, and user flows with Django ORM.",
      "Implemented authentication and session-based cart persistence.",
      "Designed the system for end-to-end order handling.",
    ],
  },{
  title: "Wikipedia Search Engine",
  description:
    "A Flask-based search application that retrieves and ranks relevant Wikipedia articles using text similarity techniques for accurate search results.",
  tag: "Python / Flask",
  stack: [
    "Python",
    "Flask",
    "Wikipedia API",
    "Requests",
    "TF-IDF",
    "HTML",
    "CSS"
  ],
  highlights: [
    "Built a search engine that fetches Wikipedia articles based on user queries.",
    "Implemented TF-IDF and cosine similarity for improved relevance ranking.",
    "Designed a responsive Flask frontend with search suggestions and paginated results.",
  ],
},
{
  title: "Student Self-Record Management System",
  description:
    "A full-stack web application that enables students to securely manage academic and personal records with authentication and role-based access.",
  tag: "Full Stack",
  stack: [
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "JWT",
    "REST API"
  ],
  highlights: [
    "Developed secure JWT-based authentication and role-based authorization.",
    "Built REST APIs for CRUD operations on student records.",
    "Designed a React dashboard for viewing, editing, and exporting academic records.",
  ],
},
  
  {
    title: "Cattle Feed Provider",
    description:
      "A full stack e-commerce platform for a cattle feed provider with ordering, inventory control, and admin management features.",
    tag: "Full Stack",
    stack: ["React", "Node.js", "Express.js", "MongoDB", "Bootstrap"],
    highlights: [
      "Built product catalog, cart, and order placement flows.",
      "Created APIs for products, users, and orders.",
      "Optimized the UI for desktop and mobile shoppers.",
    ],
  },
];

export const skillGroups = [
  {
    title: "AI, ML, and Data",
    skills: [
      "Python",
      "Machine Learning",
      "Deep Learning",
      "NLP",
      "Computer Vision",
      "Scikit-learn",
      "TensorFlow",
      "Keras",
      "PyTorch",
      "Pandas",
      "NumPy",
      "OpenCV",
    ],
  },
  {
    title: "Backend and Databases",
    skills: [
      "Django",
      "Flask",
      "FastAPI",
      "REST APIs",
      "WebSockets",
      "SQL",
      "NoSQL",
      "MongoDB",
      "PostgreSQL",
      "SQLite",
      "JWT Authentication",
      "Async I/O",
    ],
  },
  {
    title: "Frontend and MERN",
    skills: [
      "React",
      "Node.js",
      "Express.js",
      "Redux",
      "HTML5",
      "CSS3",
      "Bootstrap",
      "Responsive Design",
      "UI Architecture",
      "Dashboard Design",
    ],
  },
  {
    title: "Tools and Workflow",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "Jupyter Notebook",
      "Google Colab",
      "Power BI",
      "Tableau",
      "Tkinter",
      "Matplotlib",
      "Seaborn",
    ],
  },
];

export const education = [
  {
    degree: "B.Tech in Computer Engineering",
    institution: "Sanjivani College of Engineering",
    period: "2023 - 2027",
    highlight: "Honors in Artificial Intelligence and Machine Learning with an 8.99 CGPA.",
  },
  {
    degree: "Higher Secondary Certificate",
    institution: "Pravara Kanya Vidya Mandir",
    period: "2022 - 2023",
    highlight: "Scored 77.50% in HSC.",
  },
  {
    degree: "Secondary School Certificate",
    institution: "Ashwamedh Public School",
    period: "2020 - 2021",
    highlight: "Scored 96% in SSC.",
  },
];

export const certifications = [
  {
    title: "Employment Communication and E-Business",
    issuer: "NPTEL - Top 5%",
  },
  {
    title: "Data Science and AIML",
    issuer: "Infosys Springboard",
  },
  {
    title: "Generative AI and Agentic AI",
    issuer: "Udemy",
  },
  {
    title: "DSA, Computer Networks, and Operating Systems",
    issuer: "Coursera",
  },
  {
    title: "Python, Java, SQL, C++, and C",
    issuer: "HackerRank",
  },
  {
    title: "Japanese Language Certification",
    issuer: "NAT Q5",
  },
];

export const recognitions = [
  "Co-inventor of the SmartMediTrack registered design patent (Government of India, Design No. 504778-001, 2026).",
  "Winner of SPACE 2025 Poster Competition.",
  "Winner of Sanjivani Tech Fest in Web Technology.",
  "Volunteer at Smart India Hackathon.",
  "Secretary of EPC Club and Joint Secretary of Kaizen Club.",
];

export const languages = ["English", "Marathi", "Japanese (NAT Q5)"];
