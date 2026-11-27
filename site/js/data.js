// EDIT THIS FILE to update the whole website. Keep the quotes and commas.
const DATA = {
  name: "Shahzaib Shaikh",
  headline: "Software Engineering Student",
  location: "Hyderabad, Sindh, Pakistan",
  email: "shahzaibshk90i@gmail.com",
  github: "https://github.com/shahzaibshk90i-bit",
  linkedin: "", // paste your LinkedIn URL here when you have one
  cv: "assets/Shahzaib_Shaikh_Europass_CV.pdf",
  intro: "I study software engineering at the University of Sindh, Jamshoro. I enjoy turning unclear needs into clear requirements, testing software, and learning how to keep systems secure.",
  about: [
    "I am a software engineering student who likes to understand a problem fully before building the solution. In my projects I have worked as a requirement engineer, a tester and a developer.",
    "Outside coursework I research the universe, study cybersecurity, and learn artificial intelligence, especially reinforcement learning. My long-term goal is to apply software engineering to exploring space."
  ],
  strengths: ["Requirement analysis", "Software testing", "Curious researcher"],
  interests: ["Astrophysics and the universe", "Cybersecurity", "Reinforcement learning", "Mobile app development"],
  objective: "To grow as a software engineer in requirement engineering, mobile application development and cybersecurity, and to apply software and AI skills to space and astrophysics research.",
  education: { degree: "Bachelor’s degree in Software Engineering", school: "University of Sindh, Jamshoro", dates: "January 2024 to December 2027",
    highlights: ["Requirement engineering and testing on a bus seat reservation system (Seatnix)", "Developed a role-based university portal (FET Portal)", "Requirement engineering and testing for an AI-based faculty complaint service", "Coursework includes Parallel and Distributed Computing"] },
  skills: [
    { group: "Programming & web", items: [["Python", "Intermediate", 60], ["PHP (backend)", "Beginner", 40], ["HTML & CSS", "Intermediate", 60], ["JavaScript", "Beginner", 40]] },
    { group: "Databases & cloud", items: [["Firebase", "Beginner", 40]] },
    { group: "Software engineering", items: [["Requirement engineering", "Intermediate", 65], ["Software testing", "Intermediate", 60]] },
    { group: "Security, AI & systems", items: [["Cybersecurity fundamentals", "Learning", 30], ["Reinforcement learning", "Learning", 25], ["Parallel & distributed concepts", "Learning", 30], ["Windows / Linux", "Beginner", 40]] },
    { group: "Developer tools", items: [["Git & GitHub", "Beginner", 40], ["Python libraries (Turtle and more)", "Intermediate", 55], ["Vercel deployment", "Beginner", 35]] }
  ],
  projects: [
    { name: "Seatnix", cats: ["Requirements", "Testing"], role: "Requirement engineer and tester",
      problem: "Passengers and bus operators need a clear, reliable way to reserve bus seats.",
      solution: "Gathered and documented the requirements for a bus seat reservation system and tested it against them.",
      stack: ["Requirement engineering", "Testing"], github: "", live: "", image: "" },
    { name: "FET Portal", cats: ["Development"], role: "Developer",
      problem: "A university faculty needs different users to see and do different things in one system.",
      solution: "Built a role-based portal at university level where each role gets its own access.",
      stack: ["Web portal", "Role-based access"], github: "", live: "", image: "" },
    { name: "AI Smart Service", cats: ["Requirements", "Testing"], role: "Requirement engineer and tester",
      problem: "Faculty complaints are slow to read and easy to send to the wrong department.",
      solution: "A faculty web application that receives complaints, summarizes them with AI and forwards them to the concerned department.",
      stack: ["Web application", "AI summarization"], github: "", live: "", image: "" },
    { name: "Classic Snake Game", cats: ["Development", "Game"], role: "Developer",
      problem: "I wanted to practise game logic, user input and state handling in Python.",
      solution: "Built the classic snake game with score, high score, growing tail and collision reset.",
      stack: ["Python", "Turtle"], github: "https://github.com/shahzaibshk90i-bit", live: "", image: "" }
  ],
  caseStudy: {
    title: "Classic Snake Game in Python", role: "Sole developer: design, coding and testing.",
    process: ["Planned the game objects: head, food, tail segments and a score display.", "Used Python’s turtle module to draw a 600 by 600 window and handle arrow-key input.", "Wrote a main loop that moves the snake, checks food and wall collisions, and updates the score.", "Played the game repeatedly to test edge cases and tune the speed."],
    choices: "Turtle needs no extra installation. I turned off automatic screen updates (tracer) and refreshed the screen once per loop to keep movement smooth.",
    challenges: ["Stopping the snake from reversing into itself: each direction handler ignores the opposite direction.", "Making the tail follow the head: each segment moves to the position of the one before it.", "Resetting cleanly after a collision: segments move off screen, the list is cleared, and the score and speed reset."],
    outcome: "A working game with a live score, a session high score, a growing tail, increasing speed and a reset after wall or self collision.",
    code: "for index in range(len(segments) - 1, 0, -1):\n    x = segments[index - 1].xcor()\n    y = segments[index - 1].ycor()\n    segments[index].goto(x, y)\n\nif len(segments) > 0:\n    segments[0].goto(head.xcor(), head.ycor())"
  },
  experience: [
    { title: "Requirement Engineer and Tester, Seatnix", text: "Academic project: documented requirements and tested a bus seat reservation system." },
    { title: "Developer, FET Portal", text: "Academic project: built a role-based portal for a university faculty." },
    { title: "Requirement Engineer and Tester, AI Smart Service", text: "Academic project: specified and tested a complaint summarizing and routing application." }
  ],
  certs: [{ name: "Google AI course", note: "Completed", link: "" }, { name: "Google Agile course", note: "Completed", link: "" }],
  achievements: "Ongoing learning. I am building my record through projects and courses and will add awards here when I earn them.",
  spec: ["Cybersecurity", "Requirement engineering", "Mobile application development", "Artificial intelligence and reinforcement learning", "Software for astrophysics and space exploration"],
  leader: ["Worked in project teams as requirement engineer, tester and developer.", "Turned stakeholder needs into clear written requirements the whole team could build and test against.", "Shared test results so teammates could fix defects quickly."],
  process: ["Understand the problem and write requirements first.", "Build in small steps and test each one.", "Keep source code in Git and GitHub.", "Deploy early and fix what real use shows."],
  languages: [["English", "Fluent"], ["Urdu", "Fluent"], ["Sindhi", "Fluent"]],
  soft: ["Analytical thinking", "Documentation", "Communication", "Teamwork", "Time management", "Self-directed research"],
  availability: "I am open to internships and project collaboration. Get in touch if you would like to work together."
};
