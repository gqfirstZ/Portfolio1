import { motion, useScroll, useSpring } from 'motion/react';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[2.5px] bg-[#DCE2D4]/40 pointer-events-none"
    >
      <motion.div
        style={{ scaleX }}
        className="h-full w-full origin-left bg-[#2E5A44]"
      />
    </div>
  );
}
