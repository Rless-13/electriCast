/**
 * Navbar Module
 * Handles navbar behavior: scroll effects, active links, mobile toggle
 */

export function initNavbar() {
  const navbar = document.querySelector('.navbar');

  if (!navbar) return;

  // Add scrolled class on scroll
  let ticking = false;

  function handleScroll() {
    const scrolled = window.pageYOffset > 50;

    if (scrolled) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(handleScroll);
      ticking = true;
    }
  }, { passive: true });

  // Initial check
  handleScroll();

  // Set active link based on current page
  const currentPath = window.location.pathname;
  const navLinks = navbar.querySelectorAll('.nav-link');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');

    // Normalize paths for comparison
    const linkPath = href.replace(/^\.\.\//, '/').replace(/^\.\//, '/');
    const normalizedCurrent = currentPath.replace(/\/index\.html$/, '/');

    if (linkPath === normalizedCurrent ||
        (currentPath.includes(linkPath) && linkPath !== '/')) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  // Close mobile menu when clicking a link
  const navbarCollapse = navbar.querySelector('.navbar-collapse');
  const navbarToggler = navbar.querySelector('.navbar-toggler');

  if (navbarCollapse && navbarToggler) {
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (navbarCollapse.classList.contains('show')) {
          navbarToggler.click();
        }
      });
    });
  }
}
