document.addEventListener('DOMContentLoaded', () => {
  // 1. Navegación entre secciones
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.page-section');

  navLinks.forEach(button => {
    button.addEventListener('click', () => {
      const targetPage = button.getAttribute('data-page');

      sections.forEach(section => section.classList.remove('active'));
      navLinks.forEach(btn => btn.classList.remove('active'));

      const activeSection = document.getElementById(targetPage);
      if (activeSection) {
        activeSection.classList.add('active');
      }
      button.classList.add('active');

      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // 2. Modo claro / oscuro con guardado automático
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const themeLabel = document.getElementById('themeLabel');
  const root = document.documentElement;

  function applyTheme(theme) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
      themeIcon.textContent = '🌙';
      themeLabel.textContent = 'Oscuro';
    } else {
      root.removeAttribute('data-theme');
      themeIcon.textContent = '☀️';
      themeLabel.textContent = 'Claro';
    }
  }

  const savedTheme = localStorage.getItem('blog-theme') || 'light';
  applyTheme(savedTheme);

  themeToggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    localStorage.setItem('blog-theme', next);
    applyTheme(next);
  });

  // 3. Manejo limpio de respaldo si alguna imagen no carga
  document.querySelectorAll('.photo-frame img').forEach(img => {
    img.addEventListener('error', () => {
      img.style.display = 'none';
      const fallback = img.nextElementSibling;
      if (fallback && fallback.classList.contains('photo-fallback')) {
        fallback.style.display = 'block';
      }
    });
  });
});
