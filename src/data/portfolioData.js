export const portfolioData = {
  personal: {
    name: "MANOJ S V",
    title: "Machine Learning Engineer & Full-Stack Developer",
    degree: "B.Tech in Computer Science Engineering (2025)",
    university: "Amrita Vishwa Vidyapeetham, Coimbatore",
    email: "manojsv44155@gmail.com",
    phone: "6382030396",
    location: "Tamil Nadu, India",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    summary:
      "Computer Science graduate (2025) with hands-on experience developing software applications, REST APIs, backend services, and full-stack web applications using Java, Python, JavaScript, and SQL. Strong foundation in data structures, algorithms, object-oriented programming, software development lifecycle (SDLC), debugging, unit testing, and problem solving. Passionate about building reliable software and continuously learning new technologies."
  },
  stats: [
    { label: "Deep Learning Models Trained", value: "3+", color: "cyan" },
    { label: "Visual Explanations Generated", value: "1,000+", color: "purple" },
    { label: "ML Model Accuracy Achieved", value: "90%", color: "emerald" },
    { label: "REST APIs Built & Integrated", value: "10+", color: "amber" },
    { label: "Production Defects Resolved", value: "12+", color: "cyan" },
    { label: "Springer Research Publication", value: "1 Book Chapter", color: "purple" }
  ],
  education: [
    {
      institution: "Amrita Vishwa Vidyapeetham",
      degree: "B.Tech in Computer Science Engineering",
      period: "2021 – 2025",
      location: "Coimbatore",
      coursework: [
        "Data Structures and Algorithms",
        "Object-Oriented Programming",
        "Database Management Systems",
        "Operating Systems",
        "Computer Networks"
      ]
    }
  ],
  skills: {
    programming: [
      { name: "Python", category: "Languages", level: 92, icon: "🐍" },
      { name: "Java", category: "Languages", level: 88, icon: "☕" },
      { name: "C / C++", category: "Languages", level: 85, icon: "⚡" },
      { name: "JavaScript", category: "Languages", level: 90, icon: "📜" },
      { name: "Go", category: "Languages", level: 78, icon: "🐹" }
    ],
    softwareDev: [
      { name: "Object-Oriented Programming", level: 95 },
      { name: "Data Structures & Algorithms", level: 90 },
      { name: "Software Development Lifecycle (SDLC)", level: 88 },
      { name: "Debugging & Unit Testing", level: 92 }
    ],
    webTech: [
      { name: "React.js", category: "Web Technologies", level: 90 },
      { name: "Node.js", category: "Web Technologies", level: 88 },
      { name: "Express.js", category: "Web Technologies", level: 88 },
      { name: "REST APIs", category: "Web Technologies", level: 94 },
      { name: "HTML5 / CSS3", category: "Web Technologies", level: 95 }
    ],
    database: [
      { name: "MySQL", category: "Database", level: 88 },
      { name: "Azure SQL", category: "Database", level: 82 }
    ],
    tools: [
      { name: "Git", category: "Tools", level: 92 },
      { name: "GitHub", category: "Tools", level: 94 },
      { name: "Linux", category: "Tools", level: 85 },
      { name: "VS Code", category: "Tools", level: 95 }
    ],
    machineLearning: [
      { name: "TensorFlow / Keras", category: "Machine Learning", level: 90 },
      { name: "Scikit-Learn", category: "Machine Learning", level: 92 },
      { name: "Convolutional Neural Networks (CNNs)", category: "Machine Learning", level: 92 },
      { name: "Explainable AI (Grad-CAM, LIME, Saliency)", category: "Machine Learning", level: 95 }
    ]
  },
  experience: [
    {
      role: "Machine Learning Engineer Intern",
      company: "Productize Tech",
      type: "Remote",
      period: "Aug 2023 – Sep 2023",
      highlights: [
        "Developed reusable Python modules following software engineering best practices for data processing pipelines.",
        "Debugged production code, performed unit testing, and resolved 12+ software defects.",
        "Collaborated using Git for version control and code reviews.",
        "Improved maintainability and code quality through modular software design."
      ]
    }
  ],
  projects: [
    {
      id: "xai-cnn",
      title: "Understanding CNNs with XAI and White Box AI",
      period: "2024 – 2025",
      type: "Deep Learning & AI Research",
      tags: ["Python", "TensorFlow", "Keras", "Grad-CAM", "LIME", "Saliency Maps", "CNNs", "XAI"],
      summary: "Developed and visualised white-box Explainable AI pipelines across 20+ convolutional layers to interpret neural network decision-making.",
      bullets: [
        "Developed and trained 3 CNN-based deep learning models using Python and TensorFlow/Keras for image classification tasks.",
        "Implemented Grad-CAM, LIME, and Saliency Maps to generate over 1,000 visual explanations for model predictions.",
        "Performed layer-wise contribution analysis across 20+ convolutional layers to improve model interpretability.",
        "Compared black-box and white-box AI approaches, automating visualization pipelines and improving explainability workflows."
      ],
      interactiveDemo: "xai-visualizer"
    },
    {
      id: "heart-disease",
      title: "Heart Disease Prediction System",
      period: "2023 – 2024",
      type: "Machine Learning & Healthcare AI",
      tags: ["Python", "Scikit-Learn", "Clinical Data Analysis", "Cross-Validation", "Classification"],
      summary: "Built and evaluated clinical machine learning models achieving ~90% accuracy on 300+ patient records using 13 clinical attributes.",
      bullets: [
        "Developed and evaluated multiple machine learning models using Scikit-learn on a dataset containing 300+ patient records.",
        "Performed data preprocessing and feature engineering on 13 clinical attributes to improve prediction quality.",
        "Achieved approximately 90% prediction accuracy using optimized classification algorithms.",
        "Automated model evaluation using Accuracy, Precision, Recall, and F1-Score metrics with cross-validation."
      ],
      interactiveDemo: "heart-predictor"
    },
    {
      id: "friend-matcher",
      title: "Friend Matcher Web Application",
      period: "2021 – 2022",
      type: "Full-Stack Web Development",
      tags: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "MERN Stack"],
      summary: "Full-stack MERN application incorporating a recommendation algorithm with 15+ personality and interest parameters.",
      bullets: [
        "Designed and developed a full-stack MERN web application with React.js frontend and Node.js/Express backend.",
        "Built and integrated 10+ REST APIs for user authentication, profile management, and interest-based matching.",
        "Implemented a recommendation algorithm utilizing 15+ personality and interest parameters for user matching."
      ],
      interactiveDemo: "friend-matcher"
    }
  ],
  publications: [
    {
      title: "Understanding Convolutional Neural Networks with Explainable AI and White Box AI",
      type: "Book Chapter (Chapter 11)",
      venue: "Proceedings of International Joint Conference on Advances in Computational Intelligence (IJCACI 2024, Volume 2)",
      publisher: "Springer Nature, 2024",
      year: "2024",
      authors: "Manoj S V et al.",
      abstract:
        "This research explores white-box AI methodologies for interpreting Convolutional Neural Networks (CNNs). By integrating Grad-CAM, LIME, and Saliency Maps across multi-layer deep learning architectures, the study presents automated visual explanation pipelines that demystify black-box neural decisions in visual recognition systems.",
      bibtex: `@incollection{manojsv2024cnn,\n  author    = {Manoj S V},\n  title     = {Understanding Convolutional Neural Networks with Explainable AI and White Box AI},\n  booktitle = {Proceedings of International Joint Conference on Advances in Computational Intelligence (IJCACI 2024, Vol. 2)},\n  chapter   = {11},\n  publisher = {Springer Nature},\n  year      = {2024}\n}`
    }
  ],
  achievements: [
    {
      title: "1st Place - Code Father Technical Competition",
      category: "Coding, Hardware & UI Design",
      description: "Secured top rank in national level technical competition evaluating algorithmic problem solving, hardware interfacing, and user interface design.",
      icon: "🏆"
    },
    {
      title: "Gold Medalist - State-Level Firing Competition (NCC)",
      category: "Leadership & Discipline",
      description: "Gold Medalist representing Tamil Nadu at the prestigious All India Thal Sainik Camp (AITSC), showcasing extreme discipline, precision, and state-level excellence.",
      icon: "🥇"
    }
  ]
};
