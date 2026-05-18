import Header from '../components/Header';
import Hero from '../components/Hero';
import { Bot, BrainCircuit, Code, LaptopMinimal } from 'lucide-react';
import { useNavigate } from 'react-router';


const skillButtons = [
  { icon: <LaptopMinimal className="w-5 h-5" />, label: 'Fullstack' },
  { icon: <Bot className="w-5 h-5" />, label: 'Robotics / IoT' },
  { icon: <BrainCircuit className="w-5 h-5" />, label: 'Machine Learning' },
  { icon: <Code className="w-5 h-5" />, label: 'OOP / Functional Programming' },
];


const HomePage = () => {
  const navigate = useNavigate();
  return (
    <main className="relative min-h-screen overflow-x-hidden">

      <img
        className="absolute top-0 right-0 opacity-60 -z-10 pointer-events-none"
        src="/gradient.png" alt=""
      />
      <div className="h-0 w-[40rem] absolute top-[20%] right-[-5%]
        shadow-[0_0_900px_20px_#e99b63] -rotate-[30deg] -z-10 pointer-events-none"
      />

      <Header />

      <div className="flex items-start gap-8 px-6 lg:px-10 pt-6">

        <div className="flex flex-col space-y-6 justify-center items-center">
          <img
            src="/Headshot_joanna.png"
            alt="Joanna Andrews"
            className="w-56 object-cover"
            style={{
              maskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)',
            }}
          />
          <a
            href="https://github.com/JoannaAndrews"
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn flex items-center gap-2 px-4 py-2 rounded-md text-sm cursor-pointer">

            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.605-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z" />
            </svg>
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/joanna-andrews-3bab62241"
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn flex items-center gap-2 px-4 py-2 rounded-md text-sm cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            LinkedIn
          </a>
        </div>

        <div className="pt-2 max-w-2xl">
          <p style={{
            fontSize: '11px',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#fdba74',
            marginBottom: '0.5rem',
            opacity: 0.8,
          }}>
            About me
          </p>
          <p className="text-base tracking-wide leading-relaxed" style={{ color: 'var(--text)' }}>
            I am a software developer with a passion for learning new things and for solving complex
            problems. My experience ranges from fullstack development and computational biology to
            robotics and machine learning. I am excited about building innovative software solutions
            and leveraging emerging technologies like AI and robotics to develop features and products
            that enhance peoples' lives.
          </p>
          <div className="flex flex-col justify-center gap-10">
            <div className="pt-10 flex gap-4 shrink-0">
              {skillButtons.map(({ icon, label }) => (
                <button
                  onClick={() => navigate('/projects', { state: { category: label } })}
                  key={label}
                  className="skill-btn w-[140px] h-[140px] rounded-md flex flex-col gap-3 items-center justify-center text-sm text-center px-2 cursor-pointer"
                >
                  {icon}
                  {label}
                </button>
              ))}
            </div>
            <button onClick={() => navigate("/projects")}>View All Projects →</button>
          </div>


        </div>

        <div className="flex-1 h-[350px] overflow-hidden">
          <Hero />
        </div>
      </div>





    </main>
  );
};

export default HomePage;