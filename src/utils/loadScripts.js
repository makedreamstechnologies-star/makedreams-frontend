const loadedScripts = {};

export const loadScripts = (scripts) => {

  const promises = scripts.map(src => {
    if (loadedScripts[src]) return Promise.resolve(); // Already loaded and tracked

    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.type = 'text/javascript';
      script.src = src;
      script.async = false;
      script.defer = false;
      script.onload = () => {
        loadedScripts[src] = script;
        resolve();
      };
      script.onerror = () => reject(new Error(`Failed to load ${src}`));
      document.body.appendChild(script);
    });
  });
  return Promise.all(promises);
};

export const unloadScripts = () => {
  Object.keys(loadedScripts).forEach(src => {
    const script = loadedScripts[src];
    if (script && script.parentNode) {
      script.parentNode.removeChild(script);
      delete loadedScripts[src];
    }
  });
};

export const reloadScript = async (src) => {
  // Remove if loaded
  const script = loadedScripts[src];
  if (script && script.parentNode) {
    script.parentNode.removeChild(script);
    delete loadedScripts[src];
  }
  return loadScripts([src]);
};