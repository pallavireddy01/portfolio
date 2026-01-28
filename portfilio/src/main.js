import { initNavigation } from './modules/navigation.js';
import { initAnimations } from './modules/animations.js';
import { initContactForm } from './modules/contact.js';

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initAnimations();
  initContactForm();
});
