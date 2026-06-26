import gsap from 'gsap';

export const animateCountUp = (element, target, duration = 2) => {
  if (!element) return;

  const obj = { value: 0 };

  gsap.to(obj, {
    value: target,
    duration,
    onUpdate: () => {
      element.textContent = Math.floor(obj.value).toLocaleString();
    },
    ease: 'power2.out',
  });
};

export const staggerReveal = (elements, delay = 0.1) => {
  if (!elements || elements.length === 0) return;

  gsap.to(elements, {
    opacity: 1,
    y: 0,
    duration: 0.6,
    stagger: delay,
    ease: 'back.out',
  });
};

export const parallaxScroll = (element, speed = 0.5) => {
  if (!element) return;

  gsap.set(element, { willChange: 'transform' });

  gsap.to(element, {
    y: () => window.innerHeight * speed,
    scrollTrigger: {
      trigger: element,
      start: 'top center',
      end: 'bottom center',
      scrub: 1,
      markers: false,
    },
  });
};

export const magneticButton = (element) => {
  if (!element) return;

  element.addEventListener('mousemove', (e) => {
    const rect = element.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(element, {
      x: x * 0.3,
      y: y * 0.3,
      duration: 0.3,
    });
  });

  element.addEventListener('mouseleave', () => {
    gsap.to(element, {
      x: 0,
      y: 0,
      duration: 0.3,
    });
  });
};

export const textReveal = (element) => {
  if (!element) return;

  const text = element.textContent;
  element.innerHTML = '';

  const chars = text.split('');
  chars.forEach((char) => {
    const span = document.createElement('span');
    span.textContent = char;
    span.style.opacity = '0';
    element.appendChild(span);
  });

  gsap.to(element.querySelectorAll('span'), {
    opacity: 1,
    duration: 0.6,
    stagger: 0.05,
    ease: 'back.out',
  });
};

export const gradientAnimationFrames = () => {
  return [
    { x1: '0%', y1: '0%', x2: '100%', y2: '100%' },
    { x1: '100%', y1: '0%', x2: '0%', y2: '100%' },
    { x1: '100%', y1: '100%', x2: '0%', y2: '0%' },
    { x1: '0%', y1: '100%', x2: '100%', y2: '0%' },
  ];
};
