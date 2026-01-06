import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function FadeOut({ children, delay = 0, className }) {

  const [shouldAnimate, setShouldAnimate] = useState(true);
  const isMobile = window.innerWidth <= 490;

  // useEffect(()=>{
  //   const handleResize = ()=>{
  //     setShouldAnimate(window.innerWidth >= 490);
  //   }

  //   handleResize();

  //   window.addEventListener('resize', handleResize);
  //   return () => window.removeEventListener('resize', handleResize);
  // }, []);

  // if (!shouldAnimate) {
  if (isMobile) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 1 }}
      // animate={{ opacity: 1 }}
      // exit={{ opacity: 0 }}

      // sinitial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 0 }}
      // viewport={{ once: true }}
      // transitiosn={{ duration: 0.7, delay, ease: "easeOut" }}
      // duration: 1.2
      transition={{ duration: 1.2, delay, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
}