import type { Directive } from 'vue';

const observerOptions: IntersectionObserverInit = { threshold: 0.16 };

let observer: IntersectionObserver | undefined;

const getObserver = () => {
  if (!observer) {
    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer?.unobserve(entry.target);
        }
      });
    }, observerOptions);
  }

  return observer;
};

export const reveal: Directive<HTMLElement> = {
  mounted(element) {
    element.classList.add('reveal');
    getObserver().observe(element);
  },
  unmounted(element) {
    observer?.unobserve(element);
  },
};
