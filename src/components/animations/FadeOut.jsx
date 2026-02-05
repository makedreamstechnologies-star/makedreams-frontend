import { motion } from 'framer-motion';

export default function FadeOut({ children, delay = 0, className }) {

  const isMobile = window.innerWidth <= 490;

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