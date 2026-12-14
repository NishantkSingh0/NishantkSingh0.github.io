import { useEffect, useState } from "react";

/**
 * typed.js clone: typeSpeed 60, backSpeed 30, backDelay 500, loop.
 */
export default function useTyping(strings, { typeSpeed = 60, backSpeed = 30, backDelay = 500 } = {}) {
  const [text, setText] = useState("");

  useEffect(() => {
    let cancelled = false;
    let i = 0;
    let pos = 0;
    let deleting = false;
    let timer;

    const tick = () => {
      if (cancelled) return;
      const current = strings[i];

      if (!deleting) {
        pos++;
        setText(current.slice(0, pos));
        if (pos === current.length) {
          deleting = true;
          timer = setTimeout(tick, backDelay);
          return;
        }
        timer = setTimeout(tick, typeSpeed);
      } else {
        pos--;
        setText(current.slice(0, pos));
        if (pos === 0) {
          deleting = false;
          i = (i + 1) % strings.length;
        }
        timer = setTimeout(tick, backSpeed);
      }
    };

    timer = setTimeout(tick, typeSpeed);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [strings, typeSpeed, backSpeed, backDelay]);

  return text;
}
