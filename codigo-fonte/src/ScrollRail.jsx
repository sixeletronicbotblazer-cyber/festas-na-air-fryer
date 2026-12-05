import { Children, useEffect, useRef } from 'react';

// Continuous illustration at 2x the base 60 CSS pixels per second.
export default function ScrollRail({ children, label, speed = 2 }) {
  const groupRef = useRef(null);
  const trackRef = useRef(null);
  const items = Children.toArray(children);

  useEffect(() => {
    const group = groupRef.current;
    const updateDuration = () => {
      const width = group.getBoundingClientRect().width;
      if (width > 0) {
        trackRef.current.style.setProperty('--cycle-duration', `${width / (60 * speed)}s`);
      }
    };
    updateDuration();
    const observer = new ResizeObserver(updateDuration);
    observer.observe(group);
    return () => observer.disconnect();
  }, [speed, items.length]);

  return (
    <div className="continuous-rail" aria-label={label}>
      <div className="continuous-track" ref={trackRef}>
        <div className="continuous-group" ref={groupRef}>{items}</div>
        <div className="continuous-group continuous-group--copy" aria-hidden="true">{items}</div>
      </div>
    </div>
  );
}
