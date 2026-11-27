(() => {
  if (window.matchMedia('(max-width: 768px)').matches) return;

  const load = () => {
    const script = document.createElement('script');
    script.src = '/live2d/autoload.js';
    script.defer = true;
    document.body.appendChild(script);
  };

  const schedule = () => {
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(load, { timeout: 2000 });
    } else {
      window.setTimeout(load, 800);
    }
  };

  if (document.readyState === 'complete') {
    schedule();
  } else {
    window.addEventListener('load', schedule, { once: true });
  }
})();
