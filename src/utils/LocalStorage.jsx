const employees = [
  {
    id: 1,
    name: "Amit Sharma",
    email: "e@e.com",
    password: "123",
    taskCount: { active: 1, newTask: 1, completed: 1, failed: 0 },
    tasks: [
      { id: "101", active: false, newTask: true, completed: false, failed: false, title: "Design Login Page", description: "Create UI for login page", details: "Design a responsive and user-friendly login page with proper validation and error handling.", date: "2026-04-01", category: "Design" },
      { id: "102", active: false, newTask: false, completed: true, failed: false, title: "Fix Bug", description: "Resolve navbar issue", details: "Fix the navbar alignment issue and ensure proper responsiveness across all screen sizes.", date: "2026-03-28", category: "Development" },
      { id: "103", active: true, newTask: false, completed: false, failed: false, title: "API Integration", description: "Connect frontend with backend", details: "Integrate frontend UI with backend APIs and handle data fetching with proper error handling.", date: "2026-04-02", category: "Backend" }
    ]
  },
  {
    id: 2,
    name: "Priya Verma",
    email: "emp2@gmail.com",
    password: "123",
    taskCount: { active: 0, newTask: 1, completed: 1, failed: 1 },
    tasks: [
      { id: "201", active: false, newTask: true, completed: false, failed: false, title: "Dashboard UI", description: "Create dashboard layout", details: "Design a clean and interactive dashboard UI with charts, cards, and proper layout structure.", date: "2026-04-03", category: "Design" },
      { id: "202", active: false, newTask: false, completed: true, failed: false, title: "Testing", description: "Test login functionality", details: "Perform unit and manual testing of login functionality and fix any discovered issues.", date: "2026-03-30", category: "QA" },
      { id: "203", active: false, newTask: false, completed: false, failed: true, title: "Deploy App", description: "Deploy to server", details: "Attempt deployment to production server and resolve environment configuration issues.", date: "2026-03-29", category: "DevOps" }
    ]
  },
  {
    id: 3,
    name: "Rahul Singh",
    email: "emp3@gmail.com",
    password: "123",
    taskCount: { active: 1, newTask: 1, completed: 1, failed: 0 },
    tasks: [
      { id: "301", active: false, newTask: true, completed: false, failed: false, title: "Write Docs", description: "Prepare project documentation", details: "Write detailed project documentation including setup guide, API usage, and architecture.", date: "2026-04-04", category: "Documentation" },
      { id: "302", active: false, newTask: false, completed: true, failed: false, title: "Code Review", description: "Review PRs", details: "Review pull requests, suggest improvements, and ensure code quality standards.", date: "2026-03-31", category: "Development" },
      { id: "303", active: true, newTask: false, completed: false, failed: false, title: "Optimize Code", description: "Improve performance", details: "Optimize application performance by reducing load time and improving rendering efficiency.", date: "2026-04-05", category: "Optimization" }
    ]
  },
  {
    id: 4,
    name: "Sneha Patel",
    email: "emp4@gmail.com",
    password: "123",
    taskCount: { active: 0, newTask: 1, completed: 1, failed: 1 },
    tasks: [
      { id: "401", active: false, newTask: true, completed: false, failed: false, title: "Create API", description: "Build REST API", details: "Develop REST APIs with proper routing, controllers, and database integration.", date: "2026-04-06", category: "Backend" },
      { id: "402", active: false, newTask: false, completed: true, failed: false, title: "Fix UI Bug", description: "Resolve button issue", details: "Fix UI bugs related to button alignment, color inconsistency, and responsiveness.", date: "2026-03-27", category: "Frontend" },
      { id: "403", active: false, newTask: false, completed: false, failed: true, title: "Database Setup", description: "Setup MongoDB", details: "Setup MongoDB database, create schemas, and establish connection with backend.", date: "2026-03-26", category: "Database" }
    ]
  },
  {
    id: 5,
    name: "Karan Gupta",
    email: "emp5@gmail.com",
    password: "123",
    taskCount: { active: 1, newTask: 1, completed: 1, failed: 0 },
    tasks: [
      { id: "501", active: false, newTask: true, completed: false, failed: false, title: "Landing Page", description: "Design landing page", details: "Create an attractive landing page with proper layout, CTA buttons, and responsiveness.", date: "2026-04-07", category: "Design" },
      { id: "502", active: false, newTask: false, completed: true, failed: false, title: "SEO Setup", description: "Optimize for search engines", details: "Implement SEO best practices including meta tags, keywords, and performance optimization.", date: "2026-03-25", category: "Marketing" },
      { id: "503", active: true, newTask: false, completed: false, failed: false, title: "Add Animations", description: "Improve UI animations", details: "Add smooth animations and transitions to improve user experience and interactivity.", date: "2026-04-08", category: "Frontend" }
    ]
  }
];
  const admin=[ {
    "id": 1,
    "email": "admin@gmail.com",
    "password": "123"
  }
  ];

  export const setLocalStorage=()=>{
      localStorage.setItem("employees",JSON.stringify(employees));
      localStorage.setItem("admin",JSON.stringify(admin));
  }

  export const getLocalStorage=()=>{
         const employees=JSON.parse(localStorage.getItem("employees"));
         const admin =JSON.parse(localStorage.getItem("admin"));
         return {employees,admin};
  }

  