import { motion } from 'framer-motion';

export default function ZoomIn({ children, delay = 0.3, className }) {

  const isMobile = window.innerWidth <= 490;

  if (isMobile) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.7 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{duration: 0.7, delay, ease: [0.175, 0.885, 0.32, 1.275]}}
    >
      {children}
    </motion.div>
  );
}