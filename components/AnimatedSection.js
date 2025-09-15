// components/AnimatedSection.js

import React from 'react';
import { useInView } from 'react-intersection-observer';

const AnimatedSection = ({ children, animationType = 'fadeIn', delay = 0, className = '' }) => {
  const { ref, inView } = useInView({
    triggerOnce: true, // Animation ek baar hi trigger hogi
    threshold: 0.1,    // Jab component ka 10% dikhega, tab trigger hoga
  });

  const getAnimationClasses = () => {
    switch (animationType) {
      case 'fadeIn':
        return 'opacity-0 transform translate-y-4';
      case 'fadeInUp':
        return 'opacity-0 transform translate-y-12';
      case 'zoomIn':
        return 'opacity-0 transform scale-90';
      // Aap yahan aur animations add kar sakte hain
      default:
        return 'opacity-0';
    }
  };

  const getAnimatedClasses = () => {
    switch (animationType) {
      case 'fadeIn':
        return 'opacity-100 translate-y-0';
      case 'fadeInUp':
        return 'opacity-100 translate-y-0';
      case 'zoomIn':
        return 'opacity-100 scale-100';
      default:
        return 'opacity-100';
    }
  };

  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-1000 ease-out ${getAnimationClasses()} ${inView ? getAnimatedClasses() : ''}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
};

export default AnimatedSection;