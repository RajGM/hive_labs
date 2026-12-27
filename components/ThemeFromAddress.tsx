'use client';
import { useEffect } from 'react';

/** Lets a link such as /research#f-co-design open with that filter chosen, and keeps the address in step so it can be shared. */
export function ThemeFromAddress() {
  useEffect(() => {
    const radios = [...document.querySelectorAll<HTMLInputElement>('input[name="theme"]')];
    const apply = () => {
      const chosen = radios.find((r) => `#${r.id}` === location.hash);
      if (chosen) chosen.checked = true;
    };
    const remember = (e: Event) => {
      const { id } = e.target as HTMLInputElement;
      history.replaceState(history.state, '', id === 'f-all' ? location.pathname : `#${id}`);
    };
    apply();
    radios.forEach((r) => r.addEventListener('change', remember));
    addEventListener('hashchange', apply);
    return () => {
      radios.forEach((r) => r.removeEventListener('change', remember));
      removeEventListener('hashchange', apply);
    };
  }, []);
  return null;
}
