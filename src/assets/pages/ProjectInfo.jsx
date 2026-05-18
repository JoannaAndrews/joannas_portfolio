import { useLocation, useNavigate } from 'react-router';
import Header from '../components/Header';
import ImageSlider from '../components/ImageSlider';

const ProjectInfo = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const project = location.state;
  if (!project) return null;

  return (
    <main className="relative min-h-screen overflow-x-hidden">

      {/* Background glow */}
      <div className="h-0 w-[40rem] absolute top-[15%] right-[-10%]
        shadow-[0_0_600px_20px_#e99b63] -rotate-[30deg] -z-10 pointer-events-none" />

      <Header />

      <article className="max-w-4xl mx-auto px-6 lg:px-10 py-10">

        {/* Back button */}
        <button
          onClick={() => navigate("/projects")}
          className="social-btn flex items-center gap-2 px-4 py-2 rounded-md text-sm mb-10 cursor-pointer"
        >
          ← Back to Projects
        </button>

        {/* Category tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.categories?.map((cat, index) => (
            <span
              key={index}
              style={{
                fontSize: '11px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#fdba74',
                border: '1px solid rgba(253,186,116,0.35)',
                borderRadius: '999px',
                padding: '3px 12px',
                fontWeight: 500,
              }}
            >
              {cat}
            </span>
          ))}
        </div>

        {/* Title */}
        <h1 style={{
          fontSize: '42px',
          fontWeight: 300,
          color: '#fff',
          letterSpacing: '-0.02em',
          margin: '0 0 2rem',
          lineHeight: 1.1,
        }}>
          {project.title}
        </h1>

        {/* Images */}
        {project.images?.length > 0 && (
          <ImageSlider images={project.images} title={project.title} />
        )}

        {/* Description */}
        <div className="mb-10" style={{ borderLeft: '1px solid rgba(253,186,116,0.25)', paddingLeft: '1.5rem' }}>
          {project.description_long
            .split(/\n+/)
            .map((para, index) => (
              <p key={index} style={{
                fontSize: '15px',
                color: 'rgba(255,255,255,0.6)',
                lineHeight: 1.8,
                marginBottom: '1rem',
              }}>
                {para}
              </p>
            ))}
        </div>

        {/* Technologies */}
        <div style={{
          paddingTop: '2rem',
          borderTop: '1px solid rgba(255,255,255,0.08)',
        }}>
          <p style={{
            fontSize: '11px',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: '#fdba74',
            marginBottom: '1rem',
            opacity: 0.8,
          }}>
            Technologies Used
          </p>
          <div className="flex flex-wrap gap-2">
            {project.technologies_used?.map((tech, index) => (
              <span
                key={index}
                style={{
                  fontSize: '12px',
                  color: 'rgba(255,255,255,0.6)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  background: 'rgba(255,255,255,0.03)',
                  borderRadius: '6px',
                  padding: '4px 12px',
                  letterSpacing: '0.03em',
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

      </article>
    </main>
  );
};

export default ProjectInfo;