import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import ProjectCard from "../components/ProjectCard";
import Header from "../components/Header";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const location = useLocation();

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => setProjects(data))
      .catch((err) => console.error("Failed to load projects:", err));
  }, []);

  // Pre-select category if navigated from HomePage
  useEffect(() => {
    if (location.state?.category) {
      setSelectedCategories([location.state.category]);
    }
  }, [location.state]);

  const categories = Array.from(
    new Set(projects.flatMap((project) => project.categories || []))
  );

  const toggleCategory = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const filteredProjects =
    selectedCategories.length === 0
      ? projects
      : projects.filter((project) =>
        project.categories?.some((cat) => selectedCategories.includes(cat))
      );

  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <div className="h-0 w-[40rem] absolute top-[10%] left-[-10%]
        shadow-[0_0_600px_20px_#e99b63] -rotate-[30deg] -z-10 pointer-events-none" />

      <Header />

      <div className="text-center pt-10 pb-2">
        <p style={{
          fontSize: '11px',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: '#fdba74',
          marginBottom: '0.4rem',
          opacity: 0.8,
        }}>
          Portfolio
        </p>
        <h2 style={{
          fontSize: '32px',
          fontWeight: 300,
          color: '#fff',
          margin: 0,
          letterSpacing: '-0.02em',
        }}>
          All Projects
        </h2>
      </div>

      <div className="flex items-center justify-center py-6 px-4">
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => toggleCategory(cat)}
              className={`filter-btn h-[44px] px-6 rounded-full flex items-center justify-center cursor-pointer text-sm tracking-wide ${selectedCategories.includes(cat) ? 'active' : ''
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="py-4 px-4 lg:px-20 pb-20">
        <div className="grid justify-center gap-8 grid-cols-[repeat(auto-fill,400px)]">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </div>
    </main>
  );
};

export default Projects;