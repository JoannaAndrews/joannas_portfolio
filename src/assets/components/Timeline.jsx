import { useEffect, useRef, useState } from 'react';

const experiences = [
  {
    title: 'AI Intern',
    company: 'The Estée Lauder Companies',
    date: 'June - Aug 2025',
    color: '#fdba74',
    bullets: [
      'Built an LLM-powered feature using Azure OpenAI + LangChain for domain-specific Q&A',
      'Developed a Retrieval-Augmented Generation system to inject document context into queries',
      'Optimized prompt and retrieval pipelines to maximize model accuracy and relevance',
      'Implemented a React + TypeScript frontend and Flask backend for an end-to-end ML app',
    ],
    image: "/estee.png",
    tags: ['LLM', 'RAG', 'LangChain', 'React', 'Flask'],
  },
  {
    title: 'ML / CS Intern',
    company: 'Johns Hopkins Applied Physics Laboratory',
    date: 'May – Aug 2024',
    color: '#fdba74',
    bullets: [
      'Developed ML models (MLP, LSTM, Logistic Regression) for fault management',
      'Built data preprocessing pipelines using Pandas and Scikit-learn for large-scale datasets',
      'Evaluated dimensionality reduction techniques (PCA, UMAP) on ~15,000-feature dataset',
      'Fine-tuned a Decision Transformer (HuggingFace) to predict actions from system states',
    ],
    image: "/apl.png",
    tags: ['PyTorch', 'HuggingFace', 'PCA', 'UMAP', 'Scikit-learn'],
  },
  {
    title: 'ML Engineer Intern',
    company: 'Research Square',
    date: 'Aug 2025 – Dec 2025',
    color: '#fdba74',
    bullets: [
      'Fine-tuned a transformer encoder-decoder model for sentence boundary detection',
      'Evaluated model predictions and visualized training results using TensorBoard',
      'Fine-tuned NN-based sentence tokenizer to correct specific model behaviors',
      'Identified and troubleshot a decoder error caused by the existing tokenizer',
    ],
    image: "/research.png",
    tags: ['NLP', 'Transformers', 'TensorBoard', 'Tokenization'],
  },
  {
    title: 'Software Developer',
    company: 'Cornell University Autoboat Team',
    date: 'Oct 2022 – Present',
    color: '#fdba74',
    bullets: [
      'Trained and evaluated YOLO-v8 for real-time object detection for autonomous navigation',
      'Designed navigation logic enabling autonomous return-to-origin behavior',
      'Implemented subscribers and callbacks within a communication node to stream system data',
      'Wrote unit tests for object filtration functions in the team codebase',
    ],
    image: "/clifford.png",
    tags: ['YOLO', 'Computer Vision', 'ROS', 'Robotics'],
  },
  {
    title: 'Course Consultant – C++ Programming',
    company: 'Cornell University',
    date: '2022 – 2023',
    color: '#fdba74',
    bullets: [
      'Held office hours and graded assignments for a 77-student C++ programming course',
    ],
    image: "/cornell.png",
    tags: ['C++', 'Teaching'],
  },
];

const TimelineEntry = ({ exp, index }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const isLeft = index % 2 === 0;

  return (
    <div
      ref={ref}
      style={{
        display: 'flex',
        justifyContent: isLeft ? 'flex-start' : 'flex-end',
        position: 'relative',
        marginBottom: '3rem',
        opacity: visible ? 1 : 0,
        transform: visible
          ? 'translateX(0)'
          : `translateX(${isLeft ? '-40px' : '40px'})`,
        transition: `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`,
      }}
    >
      {/* Card */}
      <div
        className="timeline-card"
        style={{
          width: 'calc(50% - 2.5rem)',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '12px',
          padding: '1.5rem',
          position: 'relative',
          transition: 'border-color 0.2s, background 0.2s',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.borderColor = 'rgba(253,186,116,0.4)';
          e.currentTarget.style.background = 'rgba(253,186,116,0.04)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
          e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
        }}
      >
        {/* Image placeholder */}
        <div style={{
          width: '100%',
          height: '120px',
          background: 'rgba(253,186,116,0.06)',
          border: '1px dashed rgba(253,186,116,0.25)',
          borderRadius: '8px',
          marginBottom: '1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'rgba(253,186,116,0.4)',
          fontSize: '12px',
          letterSpacing: '0.1em',
        }}>
          <img src={exp.image} className='h-[105px]'></img>
        </div>

        {/* Date badge */}
        {/* <span style={{
          fontSize: '11px',
          color: '#fdba74',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          opacity: 0.8,
        }}>
          {exp.date}
        </span> */}

        <h3 style={{
          margin: '0.4rem 0 0.15rem',
          fontSize: '17px',
          fontWeight: 600,
          color: '#fff',
          letterSpacing: '-0.01em',
        }}>
          {exp.title}
        </h3>

        <p style={{
          margin: '0 0 1rem',
          fontSize: '13px',
          color: 'rgba(255,255,255,0.45)',
          letterSpacing: '0.02em',
        }}>
          {exp.company}
        </p>

        <ul style={{ margin: 0, paddingLeft: '1.1rem', listStyle: 'none' }}>
          {exp.bullets.map((b, i) => (
            <li key={i} style={{
              fontSize: '13px',
              color: 'rgba(255,255,255,0.65)',
              lineHeight: 1.6,
              marginBottom: '0.4rem',
              paddingLeft: '0.75rem',
              position: 'relative',
            }}>
              <span style={{
                position: 'absolute',
                left: 0,
                color: '#fdba74',
                opacity: 0.6,
              }}>›</span>
              {b}
            </li>
          ))}
        </ul>

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '1rem' }}>
          {exp.tags.map(tag => (
            <span key={tag} style={{
              fontSize: '11px',
              padding: '2px 10px',
              borderRadius: '999px',
              border: '1px solid rgba(253,186,116,0.3)',
              color: 'rgba(253,186,116,0.7)',
              letterSpacing: '0.05em',
            }}>
              {tag}
            </span>
          ))}
        </div>

        {/* Connector dot */}
        <div style={{
          position: 'absolute',
          top: '2rem',
          [isLeft ? 'right' : 'left']: '-2.85rem',
          width: '12px',
          height: '12px',
          borderRadius: '50%',
          background: '#fdba74',
          boxShadow: '0 0 12px rgba(253,186,116,0.6)',
          zIndex: 2,
        }} />
      </div>
    </div>
  );
};

const Timeline = () => {
  return (
    <section style={{ padding: '4rem 1.5rem', maxWidth: '900px', margin: '0 auto' }}>

      <h2 style={{
        textAlign: 'center',
        fontSize: '13px',
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        color: '#fdba74',
        marginBottom: '0.5rem',
        fontWeight: 400,
      }}>
        Experience
      </h2>
      <p style={{
        textAlign: 'center',
        fontSize: '32px',
        fontWeight: 300,
        color: '#fff',
        margin: '0 0 3.5rem',
        letterSpacing: '-0.02em',
      }}>
        Where I've worked
      </p>

      {/* Central line */}
      <div style={{ position: 'relative' }}>
        <div style={{
          position: 'absolute',
          left: '50%',
          top: 0,
          bottom: 0,
          width: '1px',
          background: 'linear-gradient(to bottom, transparent, rgba(253,186,116,0.3) 10%, rgba(253,186,116,0.3) 90%, transparent)',
          transform: 'translateX(-50%)',
        }} />

        {experiences.map((exp, i) => (
          <TimelineEntry key={i} exp={exp} index={i} />
        ))}
      </div>
    </section>
  );
};

export default Timeline;