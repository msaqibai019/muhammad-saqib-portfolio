export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  role: string;
  stack: string[];
  modules?: string[];
  outcome?: string;
  liveUrl?: string | null;
  storyUrl?: string | null;
  image?: string | null;
  imageAlt?: string;
  featured: boolean;
}

export interface SkillPillar {
  title: string;
  description: string;
  example: string;
}

export interface ArticleSection {
  heading?: string;
  content: string;
}

export interface Article {
  title: string;
  slug: string;
  path: string;
  backHref: string;
  sections: ArticleSection[];
}

export const portfolioData = {
  personal: {
    name: "Muhammad Saqib",
    headline: "BS Artificial Intelligence Student & Software Developer",
    location: "Swat, Pakistan",
    email: "msaqib1656@gmail.com",
    linkedin: "https://www.linkedin.com/in/muhammad-saqib-3a98a3452",
    portraitImage: "/images/profile.jpg",
    portraitAlt: "Muhammad Saqib portrait in formal suit",
    intro:
      "I’m a BS Artificial Intelligence student in Swat. I build websites, develop desktop software, and train machine learning models. My projects range from an offline pharmacy management system to AI demos you can try online.",
    about:
      "I’m in the fifth semester of my BS in Artificial Intelligence at the University of Computing Sciences and Information Technology Swat (UCSIT). Outside university, I spend time coding and building my own projects. After graduation, I plan to pursue a master’s degree in AI or a related field and build expertise in the area I choose.",
  },

  education: {
    degree: "BS in Artificial Intelligence (5th Semester)",
    institution:
      "University of Computing Sciences and Information Technology Swat (UCSIT)",
    status: "Current",
    details:
      "Currently pursuing undergraduate studies focusing on computer science fundamentals, artificial intelligence, and software development.",
  },

  experience: [
    {
      role: "Web Development Intern",
      company: "Arch Technologies",
      period: "Remote · Current",
      type: "First Internship",
      description:
        "Building real-world web applications and engineering high-quality digital experiences as part of the Arch Technologies internship program.",
    },
  ],

  skills: [
    {
      title: "Web Development",
      description:
        "Modern frontend development with responsive layouts, semantic structure, and performant web technologies.",
      example: "Demonstrated through the Saqib Restaurant web application deployed on Vercel.",
    },
    {
      title: "Desktop Development",
      description:
        "Offline-first desktop software engineering with local storage, cross-platform architecture, and business logic.",
      example: "Demonstrated through the Tauri & SQLite Pharmacy Management System.",
    },
    {
      title: "Machine Learning",
      description:
        "Model training, dataset preparation, and interactive public deployment of AI classifiers and estimators.",
      example: "Demonstrated through two deployed Hugging Face spaces for MRI classification and diabetes risk prediction.",
    },
  ] as SkillPillar[],

  projects: [
    {
      id: "pharmacy-management-system",
      title: "Pharmacy Management System",
      tagline:
        "License-based, offline desktop application for pharmacy owners to manage everyday shop records without requiring internet connectivity.",
      description:
        "A complete offline management tool built from the login screen to the database. It handles daily shop operations including sales, purchases, medicine inventory, suppliers, customers, expenses, dues, and reporting, with automated local data backups.",
      role: "Sole developer. Built the login system, frontend, backend integration, and local database.",
      stack: ["Next.js", "TypeScript", "Tauri", "SQLite"],
      modules: [
        "Dashboard",
        "Sales",
        "Purchases",
        "Inventory",
        "Medicine Records",
        "Suppliers",
        "Customers",
        "Expenses",
        "Dues",
        "Reports",
        "Settings",
        "Automatic Backups",
      ],
      outcome: "A pharmacy owner has tried the software.",
      liveUrl: null,
      storyUrl: "/writing/building-my-pharmacy-management-system",
      image: "/images/pharmacy-dashboard.png",
      imageAlt: "Pharmacy Management System dashboard interface screenshot",
      featured: true,
    },
    {
      id: "saqib-restaurant",
      title: "Saqib Restaurant",
      tagline:
        "First website built for practice and deployed on Vercel.",
      description:
        "My first website was a restaurant site I built for practice and deployed on Vercel. Visitors can browse the dishes, explore the home page, and find contact information.",
      role: "Independent learning project.",
      stack: ["Web Development", "Vercel"],
      outcome: "Successfully deployed and tested as a foundational web development project.",
      liveUrl: null, // Will display button when real URL is provided
      storyUrl: null,
      image: null,
      imageAlt: "Saqib Restaurant website preview",
      featured: false,
    },
    {
      id: "brain-tumor-mri-classifier",
      title: "Brain Tumor MRI Classifier",
      tagline:
        "Image classification deep learning model deployed on Hugging Face Spaces.",
      description:
        "I built this project during my second semester. I trained an image classification model in Google Colab using a brain MRI dataset from Kaggle, then deployed it on Hugging Face Spaces. A visitor uploads an MRI image and selects Submit. The app shows the model’s top prediction and a percentage score for each of four labels: no tumor, glioma, meningioma and pituitary tumor.",
      role: "Independent student machine learning project.",
      stack: ["Python", "Google Colab", "Kaggle Dataset", "Hugging Face Spaces"],
      outcome: "Active public live demo on Hugging Face Spaces.",
      liveUrl: "https://huggingface.co/spaces/hk019/brain-tumor-mri-classifier",
      storyUrl: null,
      image: "/images/brain-mri-demo.jpg",
      imageAlt: "Brain Tumor MRI Classifier interface on Hugging Face Spaces",
      featured: false,
    },
    {
      id: "diabetes-risk-predictor",
      title: "Diabetes Risk Predictor",
      tagline:
        "Machine learning model estimating diabetes risk from clinical inputs, deployed on Hugging Face Spaces.",
      description:
        "I trained a machine learning model to estimate diabetes risk and deployed it on Hugging Face Spaces. The demo takes eight inputs: glucose, blood pressure, insulin, BMI, skin thickness, number of pregnancies, age and diabetes pedigree function. Selecting “Analyze Patient Data” displays the model’s risk estimate.",
      role: "Machine learning project.",
      stack: ["Python", "Machine Learning", "Hugging Face Spaces"],
      outcome: "Active public live demo on Hugging Face Spaces.",
      liveUrl: "https://huggingface.co/spaces/hk019/diabetes-risk-predictor",
      storyUrl: null,
      image: "/images/diabetes-demo.jpg",
      imageAlt: "Diabetes Risk Predictor input form on Hugging Face Spaces",
      featured: false,
    },
  ] as Project[],

  article: {
    title: "How I Built My Offline Pharmacy Management System",
    slug: "building-my-pharmacy-management-system",
    path: "/writing/building-my-pharmacy-management-system",
    backHref: "/#projects",
    sections: [
      {
        content:
          "I built a desktop application that lets a pharmacy owner manage everyday shop records offline. Sales, purchases and medicine inventory are part of the same application. It also keeps track of suppliers, customers, expenses and dues.",
      },
      {
        heading: "Building the application",
        content:
          "I developed the application myself, from the login screen to the database. I used Next.js and TypeScript to build the interface, Tauri for the desktop application, and SQLite to store the records locally. The software uses a license-based system and supports automatic backups.",
      },
      {
        heading: "A look inside the software",
        content:
          "A pharmacy owner can add medicines, record purchases and sales, and review stock. The dashboard and reports give the owner other ways to review the shop’s records.",
      },
      {
        heading: "Testing it with a pharmacy owner",
        content:
          "After testing the software myself, I gave it to a pharmacy owner to try. That was the first time someone outside my own testing used the application.",
      },
    ],
  } as Article,

  navigation: [
    { label: "Projects", href: "/#projects" },
    { label: "About", href: "/#about" },
    { label: "Writing", href: "/#writing" },
    { label: "Contact", href: "/#contact" },
  ],
};

