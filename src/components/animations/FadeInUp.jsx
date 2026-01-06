import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function FadeInUp({ children, delay = 0.3, className }) {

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
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}