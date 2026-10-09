import profileImg from '../assets/profile.jpg';

export const content = {
  hero: {
    headline: "Building thoughtful solutions with code and AI.",
    intro: "Hi, I'm Anu, an MCA student specializing in Generative AI. I'm developing my skills in software development and AI to turn ideas into practical, user-friendly solutions. I enjoy learning by building, solving problems, and exploring how technology can make everyday work easier.",
    primaryButton: { label: "Explore My Projects ↘", href: "#projects" },
    secondaryButton: { label: "About Me", href: "#about" },
    image: profileImg,
    imageAlt: "Anu - Software Developer",
  },
  about: {
    title: "About Me",
    background: "I am a motivated MCA student at SRM Institute of Science and Technology, specializing in Generative AI. Currently, I am seeking an entry-level trainee role to apply my programming, debugging, and problem-solving skills while gaining hands-on industry experience in software and IT operations.",
    interests: "My passion lies in bridging the gap between design and functionality. I thrive in collaborative environments and enjoy continuous learning.",
    careerDirection: "I am driven towards developing AI-powered applications and building intuitive, responsive web experiences."
  },
  skills: {
    title: "Skills & Expertise",
    categories: [
      {
        title: "Programming Languages",
        items: [
          { name: "Python", level: "Know" },
          { name: "Java", level: "Know (Intermediate)" },
          { name: "C++", level: "Learning (Basic)" },
        ]
      },
      {
        title: "Web Technologies",
        items: [
          { name: "React", level: "Know" },
          { name: "Next.js", level: "Know" },
          { name: "Tailwind CSS", level: "Know" }
        ]
      },
      {
        title: "Tools & Core Skills",
        items: [
          { name: "Git", level: "Know" },
          { name: "VS Code", level: "Know" },
          { name: "Problem-Solving", level: "Know" },
          { name: "Debugging", level: "Know" }
        ]
      }
    ]
  },
  projects: {
    title: "Projects",
    items: [
      {
        id: "p1",
        title: "Ticket Assignment Automation",
        description: "Automated ticket categorization and assignment based on predefined rules in ServiceNow.",
        problem: "Manual categorization was slow and led to delayed IT support responses.",
        solution: "Implemented predefined rules to streamline assignment, improving response time and reducing manual workload in the IT support workflow.",
        tags: ["ServiceNow", "Automation", "Workflow"],
        link: "#",
        demoLink: "#"
      },
      {
        id: "p2",
        title: "Student Record Management",
        description: "A console-based application to store, update, and retrieve student records efficiently.",
        problem: "Managing student records manually is tedious and error-prone.",
        solution: "Built a Python-based system using core concepts like functions, loops, and file handling for reliable data storage.",
        tags: ["Python", "File Handling", "Console App"],
        link: "#",
        demoLink: "#"
      },
      {
        id: "p3",
        title: "Freelance Website Projects",
        description: "Collaborated to design and build 5-6 freelance client websites from concept to launch.",
        problem: "Clients needed modern, performant web presence that looked good on mobile.",
        solution: "Created mobile-friendly, responsive user interfaces using React, Next.js, and Tailwind CSS. Handled layout, styling, and deployment to get sites live.",
        tags: ["React", "Next.js", "Tailwind CSS", "Deployment"],
        link: "#",
        demoLink: "#"
      }
    ]
  },
  education: {
    title: "Education & Certifications",
    degrees: [
      {
        title: "MCA (Generative AI)",
        institution: "SRM Institute of Science and Technology, Kattankulathur",
        period: "Currently pursuing",
        details: "Specializing in Generative AI."
      },
      {
        title: "BCA",
        institution: "Rajeswari Vedachalam Govt. Arts College, Chengalpattu",
        period: "2023 – 2026",
        details: "Completed."
      },
      {
        title: "HSC",
        institution: "Government Higher Secondary School, Maraimalai Nagar",
        period: "2021 – 2023",
        details: "Percentage: 79.16%"
      },
      {
        title: "SSLC",
        institution: "Dr. Mangalam High School, Kattankulathur",
        period: "2020 – 2021",
        details: ""
      }
    ],
    certifications: [
      { name: "Python Programming", issuer: "Infosys Springboard" },
      { name: "Web Development Fundamentals", issuer: "Edunet Foundation" },
      { name: "System Admin with IT Service Management and AI Emphasis", issuer: "SmartBridge" },
      { name: "Active Basic IT", issuer: "Magic Bus" },
      { name: "Typing (Junior Grade)", issuer: "" }
    ]
  },
  contact: {
    title: "Let's Connect",
    message: "I'm always open to discussing entry-level roles, collaborative projects, or just chatting about technology and AI.",
    email: "anusooyai2005@gmail.com",
    phone: "+91 7092446918",
    linkedin: "https://www.linkedin.com/in/anusooyai-shanmugam-4263b0340", // Placeholder
    github: "#" // Placeholder
  }
};
