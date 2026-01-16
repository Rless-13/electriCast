/**
 * ElectriCast Main JavaScript
 * Entry point - conditionally loads modules based on page content
 */

import '../scss/main.scss';

// Import Bootstrap JS components as needed
import 'bootstrap/js/dist/collapse';
import 'bootstrap/js/dist/carousel';

// Import modules
import { initNavbar } from './modules/navbar.js';
import { initScrollAnimations } from './modules/scroll-animations.js';
import { initParallax } from './modules/parallax.js';
import { initFormValidation } from './modules/form-validation.js';

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  // Always initialize navbar
  initNavbar();

  // Always initialize scroll animations
  initScrollAnimations();

  // Initialize parallax if elements exist
  if (document.querySelector('[data-parallax]')) {
    initParallax();
  }

  // Initialize form validation if forms exist
  if (document.querySelector('form[data-validate]')) {
    initFormValidation();
  }

  console.log('ElectriCast initialized');
});
