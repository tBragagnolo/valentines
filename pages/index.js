import { useEffect, useMemo, useState } from 'react';

const noMessages = [
  'No 🙅‍♀️',
  'Not today 😝',
  'Try harder 😆',
  'Button escaped 🏃‍♀️',
  'Oops, missed me 🫣',
  'Hehe nope 😂',
];

export default function HomePage() {
  const [accepted, setAccepted] = useState(false);
  const [dodgeCount, setDodgeCount] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const updateSize = () => setIsMobile(window.innerWidth <= 480);
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  const noButtonStyle = useMemo(() => {
    if (accepted) return { display: 'none' };

    const radius = isMobile ? 58 : 100;
    const angle = (dodgeCount * 73) % 360;
    const x = Math.round(Math.cos((angle * Math.PI) / 180) * radius);
    const y = Math.round(Math.sin((angle * Math.PI) / 180) * radius);

    return {
      transform: `translate(${x}px, ${y}px) rotate(${dodgeCount * 6}deg)`,
    };
  }, [accepted, dodgeCount, isMobile]);

  const dodge = () => setDodgeCount((count) => count + 1);

  return (
    <main className="page">
      <section className="card">
        <p className="label">TOP SECRET LOVE POLL 💌</p>
        <h1>Will you be my Valentine?</h1>
        <p className="subtitle">
          Includes cuddles, snacks, forehead kisses, and one very happy boyfriend.
        </p>

        {!accepted ? (
          <div className="actions">
            <button className="yesButton" type="button" onClick={() => setAccepted(true)}>
              YES 💖
            </button>
            <button
              className="noButton"
              type="button"
              style={noButtonStyle}
              onMouseEnter={dodge}
              onPointerDown={dodge}
              onFocus={dodge}
              aria-label="No"
            >
              {noMessages[dodgeCount % noMessages.length]}
            </button>
          </div>
        ) : (
          <div className="success">
            <p>YAYYYY!!! 🎉</p>
            <p>Best decision ever. Valentine date unlocked 🌹</p>
          </div>
        )}
      </section>
    </main>
  );
}
