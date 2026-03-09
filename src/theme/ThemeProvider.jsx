import { createContext, useLayoutEffect, useRef } from 'react';
import defaultTheme from './defaultTheme';

export const ThemeContext = createContext(defaultTheme);

export function ThemeProvider({
  theme = {},
  as: Tag = 'div',
  className,
  style,
  children,
}) {
  const merged = { ...defaultTheme, ...theme };
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    Object.entries(merged).forEach(([key, value]) => {
      el.style.setProperty(`--${key}`, value);
    });
  }, [merged]);

  return (
    <ThemeContext.Provider value={merged}>
      <Tag ref={ref} className={className} style={style}>
        {children}
      </Tag>
    </ThemeContext.Provider>
  );
}
