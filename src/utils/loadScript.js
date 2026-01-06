export const loadScript = (src) =>
  new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) return resolve(); // Prevent duplicates
    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = src;
    script.async = false;
    script.id = 'newScript'
    script.onload =()=> resolve(script);
    script.onerror = reject;
    document.body.appendChild(script);
});

export const unloadScript = () =>{
  const scriptToRemove = document.getElementById('newScript');
  if (scriptToRemove) {
    scriptToRemove.remove();
  }
}