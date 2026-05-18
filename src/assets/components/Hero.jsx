import Spline from '@splinetool/react-spline';
import { useState } from 'react';

const Hero = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="w-full h-full">
      {!isLoaded && (
        <div className="w-full h-full flex items-center justify-center">
          <p className="text-gray-400 tracking-widest text-sm animate-pulse">LOADING...</p>
        </div>
      )}
      <Spline
        scene="https://prod.spline.design/lFnp7GfgUwiQqrf5/scene.splinecode"
        onLoad={() => setIsLoaded(true)}
        style={{ opacity: isLoaded ? 1 : 0, width: '100%', height: '100%' }}
      />
    </div>
  );
};

export default Hero;