import { useCallback, useState } from "react";

export default function useShowFormAndScroll (ref) {
  const [showForm, setShowForm] = useState(false);

  const openForm = useCallback(() => {
    setShowForm(true);
    ref.current?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }, [ref]);

  const toggleForm = useCallback(() => {
    setShowForm(prev => !prev);
  }, []);

  return { showForm, openForm, toggleForm };
};