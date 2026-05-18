import { useRef, useState, useEffect } from 'react';

const ImageSlider = ({ images, title }) => {
  const [current, setCurrent] = useState(0);
  const scrollRef = useRef(null);

  if (!images?.length) return null;

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const index = Math.round(el.scrollLeft / el.offsetWidth);
    setCurrent(index);
  };

  return (
    <div style={{
      width: '100%',
      marginBottom: '2.5rem',
      borderRadius: '12px',
      overflow: 'hidden',
      border: '1px solid rgba(255,255,255,0.08)',
    }}>
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        style={{
          display: 'flex',
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          scrollbarWidth: 'thin',
          scrollbarColor: 'rgba(253,186,116,0.3) transparent',
        }}
      >
        {images.map((img, i) => (
          <div key={i} style={{ flex: '0 0 100%', scrollSnapAlign: 'start' }}>
            <img
              src={img}
              alt={`${title} ${i + 1}`}
              style={{
                width: '100%',
                maxHeight: '500px',
                objectFit: 'contain',
                background: 'rgba(0,0,0,0.4)',
                display: 'block',
              }}
            />
          </div>
        ))}
      </div>

      {images.length > 1 && (
        <div style={{
          display: 'flex', justifyContent: 'center',
          gap: '6px', padding: '10px 0',
          background: 'rgba(0,0,0,0.3)',
        }}>
          {images.map((_, i) => (
            <div key={i} style={{
              width: '6px', height: '6px', borderRadius: '50%',
              background: i === current ? '#fdba74' : 'rgba(255,255,255,0.25)',
              transition: 'background 0.2s',
            }} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageSlider;