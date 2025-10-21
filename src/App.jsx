import React from "react";
import { Link } from "react-scroll";
import { motion } from "framer-motion";

function App() {
  const skills = [
    {
      title: "💻 Languages & Frameworks",
      color: "bg-red-100",
      items: ["Java", "Python", "SQL", "JavaScript", "Spring Boot", "REST APIs", "React", "C"],
    },
    {
      title: "📡 Backend & Messaging",
      color: "bg-yellow-100",
      items: ["Kafka", "SQS", "Microservices Architecture", "Functional Programming (Scala - Learning)"],
    },
    {
      title: "☁️ Cloud & Infrastructure",
      color: "bg-blue-100",
      items: ["AWS (ECS, Lambda, S3, CloudWatch)", "Docker", "Kubernetes", "CI/CD"],
    },
    {
      title: "🧠 Databases",
      color: "bg-emerald-100",
      items: ["MySQL", "PostgreSQL", "NoSQL"],
    },
    {
      title: "🧪 Tools & Testing",
      color: "bg-indigo-100",
      items: ["JUnit", "Postman", "IntelliJ IDEA", "VS Code", "Jira"],
    },
  ];

  // floating bounce animation for buttons
  const buttonVariants = {
    initial: { y: 0 },
    animate: {
      y: [0, -15, 0],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  // section scroll animation
  const sectionFade = {
    hidden: { opacity: 0, y: 120 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-100 text-gray-900 scroll-smooth">

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full bg-white/70 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h2 className="text-xl font-bold text-indigo-600">Keerthi Reddy</h2>
          <ul className="hidden md:flex gap-6 text-gray-700 font-medium">
            {["about","skills","experience","education","certifications","projects","contact"].map((sec) => (
              <li key={sec}>
                <Link to={sec} smooth duration={500} className="cursor-pointer hover:text-indigo-600">
                  {sec.charAt(0).toUpperCase() + sec.slice(1)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* HERO */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        variants={sectionFade}
        viewport={{ once: true }}
        className="pt-28 min-h-[70vh] flex flex-col justify-center items-center text-center px-4"
      >
        <img
          src="/profile.jpg"
          alt="Keerthi Reddy"
          className="w-52 h-52 rounded-full shadow-lg mb-10 object-cover border-4 border-indigo-500"
        />
        <h1 className="text-5xl font-extrabold mb-3 bg-gradient-to-r from-indigo-600 to-blue-400 bg-clip-text text-transparent animate-pulse">
          Keerthi Reddy
        </h1>
        <h2 className="text-2xl text-gray-700 mb-6">
          👩‍💻 Java FullStack Developer | Spring Boot | AWS
        </h2>

        <div className="flex flex-wrap justify-center gap-4">
<AnimatedButton
  href="https://www.linkedin.com/in/keerthireddy1826/"
  color="bg-blue-600"
  label="💼 LinkedIn"
/>
          <AnimatedButton href="mailto:keerthijntu256@gmail.com" color="bg-gray-900" label="📧 Email Me" />
          <AnimatedButton href="/Keerthi_Reddy_Resume.pdf" color="bg-indigo-600" label="📄 Download Resume" download />
        </div>
      </motion.div>

      {/* ABOUT */}
      <motion.section
        id="about"
        variants={sectionFade}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-4xl mx-auto px-6 py-14 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-2xl shadow-lg mt-10"
      >
        <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          👩‍💻 About Me
        </h3>
        <p className="leading-relaxed text-lg text-gray-700">
  Hey there! 👋 I’m <span className="font-semibold text-indigo-600">Keerthi Reddy</span>, a passionate 
  <strong> Java FullStack Developer</strong> who loves building clean, scalable, and high-performing solutions 🚀.
  <br/><br/>
  My expertise lies in <strong>Java</strong>, <strong>Spring Boot</strong>, <strong>Microservices</strong>, and <strong>AWS</strong>.
  I enjoy turning complex ideas into reliable systems that are easy to maintain and built to last.
  <br/><br/>
  I believe good engineering is not just about code — it’s about solving problems with clarity, creativity, and impact.
  I thrive in team environments where ideas are shared freely and solutions are crafted collaboratively. 🤝
  <br/><br/>
  I’m a quick learner who loves exploring new technologies, improving existing systems, and finding better ways to build products.
  My goal is to create meaningful applications that make a difference while growing as an engineer every single day. ✨
</p>

      </motion.section>

      {/* SKILLS */}
      <motion.section
        id="skills"
        variants={sectionFade}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-6xl mx-auto px-6 py-14 bg-gray-50 rounded-2xl mt-14"
      >
        <h3 className="text-3xl font-extrabold text-center mb-12 bg-gradient-to-r from-indigo-600 to-blue-400 bg-clip-text text-transparent">
          🧰 Technical Skills
        </h3>
        <div className="grid md:grid-cols-2 gap-8">
          {skills.map((section, idx) => (
            <div key={idx} className={`p-6 rounded-xl ${section.color} shadow-sm`}>
              <h4 className="text-xl font-bold mb-4 text-gray-800">{section.title}</h4>
              <div className="flex flex-wrap gap-3">
                {section.items.map((item, index) => (
                  <span
                    key={index}
                    className="bg-white text-gray-800 border border-gray-300 px-3 py-1 rounded-lg text-sm font-medium shadow-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* EXPERIENCE */}
      <AnimatedSection id="experience" title="💼 Work Experience" bg="bg-indigo-50">
        <div className="p-6 rounded-2xl shadow-lg bg-white hover:shadow-2xl transition duration-300">
          <h4 className="text-xl font-bold text-indigo-600 mb-1">
            👩‍💻 Software Engineer — Turvi Consulting Services
          </h4>
          <p className="text-gray-500 text-sm mb-4">
            Jun 2022 – Jul 2023 · Hyderabad, India
          </p>
          <p className="text-gray-700 leading-relaxed">
  During my time at <strong>Turvi Consulting Services</strong>, I had the opportunity to work on designing and developing
  scalable backend solutions that truly impacted real users. I focused on building robust <strong>Spring Boot</strong> microservices,
  integrating them seamlessly with <strong>AWS</strong> to support event-driven architectures. ⚡
  <br/><br/>
  I was responsible for improving data flow, optimizing pipelines, and ensuring the systems performed efficiently under real workloads.
  I collaborated closely with my team to brainstorm solutions, troubleshoot challenges, and deliver production-ready features on time.
  <br/><br/>
  This experience strengthened my problem-solving skills, gave me hands-on exposure to real-world backend challenges,
  and taught me the importance of clean, maintainable code and strong teamwork 🚀.
</p>

        </div>
      </AnimatedSection>

      {/* EDUCATION */}
      <AnimatedSection id="education" title="🎓 Education" bg="bg-blue-50">
        <div className="space-y-6">
          <EduCard degree="Master of Science in Computer Science" school="University of Central Missouri" years="2023–2024" />
          <EduCard degree="Bachelor of Technology in Computer Science" school="JNTUH" years="2019–2023" />
        </div>
      </AnimatedSection>

      {/* CERTIFICATIONS */}
      <AnimatedSection id="certifications" title="🏅 Certifications" bg="bg-emerald-50">
        <div className="grid md:grid-cols-2 gap-8">
          <CertCard
            title="AWS Certified Developer – Associate"
            org="Amazon Web Services (AWS)"
            date="August 2025"
            link="https://www.credly.com/badges/84c164a0-7940-43e4-b1ce-badfebb56b8f/linked_in_profile"
          />
          <CertCard
            title="Oracle Certified Associate, Java SE 8 Programmer"
            org="Oracle"
            date="August 2025"
            link="https://catalog-education.oracle.com/pls/certview/sharebadge?id=47291F610675F90CABD3A52F4B96EAD76CC5F3C5A582C4EA492FACF4140D68DF"
          />
          <CertCard
            title="Object-Oriented Programming with Java"
            org="Coursera"
            date="June 2020"
            link="https://coursera.org/share/4b4f95d8b6e83bf528815779568a7e2e"
          />
          <CertCard
            title="Programming for Everybody (Getting Started with Python)"
            org="Coursera"
            date="June 2020"
            link="https://coursera.org/share/ed93a6ee34abec966842ba3089b44200"
          />
        </div>
      </AnimatedSection>

      {/* PROJECTS */}
      <AnimatedSection id="projects" title="🚀 Featured Projects" bg="bg-gradient-to-r from-blue-50 to-indigo-50">
        <ProjectCard
          img="/real-time-ad.jpeg"
          title="Real-Time Ad Metrics Platform"
          desc="A real-time analytics platform built with Spring Boot, Kafka, and AWS."
          tech={["Spring Boot", "Kafka", "AWS Lambda", "DynamoDB"]}
        />
        <ProjectCard
          img="/smart-health.jpeg"
          title="Smart Health Monitoring System"
          desc="A healthcare monitoring platform using microservices, Cassandra, and AWS."
          tech={["Spring Boot", "Cassandra", "AWS", "Microservices"]}
        />
        <ProjectCard
          img="/insurance.png"
          title="Insurance Management System"
          desc="A microservices-based insurance platform with Policy, Claim, and Payment modules."
          tech={["Spring Boot", "MySQL", "Microservices"]}
        />
      </AnimatedSection>

      {/* CONTACT */}
      <AnimatedSection id="contact" title="📬 Let’s Connect" bg="bg-gray-100">
        <p className="text-gray-600 mb-6 max-w-md mx-auto">
          I’m excited to collaborate on meaningful projects and open to new opportunities.  
          📞 <strong>+1 913-349-2146</strong>
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <AnimatedButton href="mailto:keerthijntu256@gmail.com" color="bg-indigo-600" label="📧 Email Me" />
<AnimatedButton
  href="https://www.linkedin.com/in/keerthireddy1826/"
  color="bg-blue-600"
  label="💼 LinkedIn"
/>
          <AnimatedButton href="https://github.com/keerthi" color="bg-gray-900" label="🐙 GitHub" />
        </div>
      </AnimatedSection>

      {/* FOOTER */}
      <footer className="text-center py-6 text-sm text-gray-500 border-t mt-10">
        © {new Date().getFullYear()} Keerthi Reddy · Built with 💙 React & Tailwind
      </footer>
    </main>
  );
}

/* ===== REUSABLE COMPONENTS ===== */
const AnimatedButton = ({ href, color, label, download }) => (
  <motion.a
    variants={{
      initial: { y: 0 },
      animate: { y: [0, -15, 0], transition: { duration: 2, repeat: Infinity, ease: "easeInOut" } },
    }}
    initial="initial"
    animate="animate"
    whileHover={{ scale: 1.1 }}
    href={href}
    download={download}
    target="_blank"
    rel="noreferrer"
    className={`${color} text-white rounded-lg px-6 py-2 shadow-md transition`}
  >
    {label}
  </motion.a>
);

const AnimatedSection = ({ id, title, bg, children }) => (
  <motion.section
    id={id}
    initial="hidden"
    whileInView="visible"
    variants={{
      hidden: { opacity: 0, y: 120 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
    }}
    viewport={{ once: true }}
    className={`max-w-6xl mx-auto px-6 py-14 ${bg} rounded-2xl mt-14`}
  >
    <h3 className="text-3xl font-extrabold text-center mb-10 bg-gradient-to-r from-indigo-600 to-blue-400 bg-clip-text text-transparent">
      {title}
    </h3>
    {children}
  </motion.section>
);

const CertCard = ({ title, org, date, link }) => (
  <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
    <h4 className="text-lg font-semibold text-indigo-600 mb-2">{title}</h4>
    <p className="text-gray-700">{org}</p>
    <p className="text-gray-500 text-sm mb-2">{date}</p>
    <a href={link} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">
      View Certificate 📜
    </a>
  </div>
);

const EduCard = ({ degree, school, years }) => (
  <div className="bg-white p-6 rounded-2xl shadow-lg">
    <h4 className="text-xl font-bold text-indigo-600">{degree}</h4>
    <p className="text-gray-500 text-sm">{school} — {years}</p>
  </div>
);

const ProjectCard = ({ img, title, desc, tech }) => (
  <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
    <img src={img} alt={title} className="w-full md:w-1/2 rounded-xl shadow-lg hover:scale-105 transition duration-300" />
    <div className="md:w-1/2">
      <h4 className="text-2xl font-bold mb-2 text-indigo-600">{title}</h4>
      <p className="text-gray-600 mb-4 leading-relaxed">{desc}</p>
      <div className="flex gap-2 mb-4 flex-wrap">
        {tech.map((t, i) => (
          <span key={i} className="bg-white border border-gray-300 px-3 py-1 rounded-lg text-sm font-medium shadow-sm">
            {t}
          </span>
        ))}
      </div>
    </div>
  </div>
);

export default App;
