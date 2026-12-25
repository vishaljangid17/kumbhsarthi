import { Children, useEffect, useRef, useState } from "react";

const timeline = [
  ["31", "October 2026", "Dhwajarohan (Flag Hoisting)", "Ramkund, Nashik and Kushavart, Trimbakeshwar", "done", "✓ Completed"],
  ["29", "July 2027", "Nagar Pradakshina", "Nashik city", "event", "🚩 Procession"],
  ["2", "August 2027", "First Amrit Snan", "Nashik and Trimbakeshwar", "snan", "🌊 Amrit Snan"],
  ["31", "August 2027", "Second Amrit Snan", "Nashik and Trimbakeshwar", "snan", "🌊 Amrit Snan"],
  ["11", "September 2027", "Third Amrit Snan", "Ramkund, Nashik", "snan", "🌊 Amrit Snan"],
  ["12", "September 2027", "Third Amrit Snan", "Kushavart, Trimbakeshwar", "snan", "🌊 Amrit Snan"],
  ["24", "July 2028", "Simhastha Samapti", "Trimbakeshwar", "end", "🪔 Closing"],
  ["29", "July 2028", "Simhastha Samapti", "Nashik", "end", "🪔 Closing"],
];

const about = [
  ["🕉️", "Once in 12 years ", "नासिक-त्र्यंबकेश्वर सिंहस्थ कुंभ मेला महाराष्ट्र के नासिक और त्र्यंबकेश्वर में पवित्र गोदावरी नदी के तट पर हर 12 साल में आयोजित होने वाला एक विशाल हिंदू धार्मिक संगम है।  पौराणिक मान्यता के अनुसार, समुद्र मंथन से निकले अमृत की कुछ बूंदें पृथ्वी पर जिन चार स्थानों पर गिरी थीं, उनमें नासिक भी शामिल है, और इसी आध्यात्मिक महत्व के कारण देश-विदेश से करोड़ों श्रद्धालु यहाँ पुण्य कमाने आते हैं।"],
  ["🛕", "Two holy places ", "नासिक कुंभ की सबसे अनूठी परंपरा यह है कि यहाँ स्नान लगभग 30 किलोमीटर दूर स्थित दो अलग-अलग केंद्रों पर होता है। ऐतिहासिक व्यवस्था के तहत, वैष्णव संप्रदाय के अखाड़े नासिक शहर के पंचवटी स्थित रामकुंड (रामतीर्थ) में स्नान करते हैं, जबकि शैव और उदासीन अखाड़े त्र्यंबकेश्वर के कुशावर्त तीर्थ में अमृत स्नान (शाही स्नान) करते हैं।"],
  ["🦁", "Why Simhastha? ", "जब बृहस्पति ग्रह सिंह राशि में प्रवेश करता है, तब यह ऐतिहासिक पर्व मनाया जाता है, जिसके कारण इसे 'सिंहस्थ' भी कहा जाता है।"],
];

const css = `
.sk{padding:48px 6%;background:linear-gradient(180deg,#fff3df,#fff)}
.sk-wrap{max-width:1180px;margin:auto}
.sk-head{text-align:center;margin-bottom:24px}
.sk-head h2 span{background:linear-gradient(90deg,#ea580c,#db2777);-webkit-background-clip:text;background-clip:text;color:transparent}
.sk-boxes{display:grid;gap:18px;max-width:760px;margin:auto;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))}
.sk-box{display:flex;flex-direction:column;min-width:0;padding:12px;border-radius:18px;background:#fff;border:1px solid #f3e2cd;box-shadow:0 16px 30px rgba(120,53,15,.12)}
.sk-box>h3{margin:0 0 10px;font-size:18px;text-align:center}
.sk-window{flex:1;display:flex;overflow:hidden;border-radius:14px}
.sk-track{display:flex;width:100%;transition:transform .6s ease}
.sk-slide{display:flex;flex:0 0 100%;min-width:0}
.sk-about,.sk-card{width:100%;border-radius:14px;overflow:hidden}
.sk-about{padding:16px;color:#fff;background:var(--c)}
.sk-about b{font-size:28px}
.sk-about h4{margin:6px 0;font-size:16px;color:#fff}
.sk-about p{margin:0;font-size:13px;line-height:1.6;color:#fff}
.sk-card{display:flex;flex-direction:column;border:2px solid #f3e2cd}
.sk-top{padding:18px 16px;color:#fff;background:var(--c)}
.sk-top strong{font-size:48px;line-height:1;margin-right:8px}
.sk-top span{display:inline-block;font-size:15px;white-space:nowrap}
.sk-body{padding:14px 16px}
.sk-tag{display:inline-block;padding:3px 10px;border-radius:99px;font-size:12px;font-weight:700;background:#fff3df;color:#9a3412}
.sk-body h4{margin:10px 0 4px;font-size:17px}
.sk-body p{margin:0;font-size:14px}
.sk-controls{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:10px}
.sk-arrow{flex:none;width:30px;height:30px;border-radius:50%;border:0;cursor:pointer;font-size:18px;line-height:1;color:#fff;background:#ea580c}
.sk-dots{display:flex;flex-wrap:wrap;justify-content:center;gap:5px}
.sk-dots button{width:7px;height:7px;padding:0;border:0;border-radius:99px;cursor:pointer;background:#f3d3b0;transition:width .25s}
.sk-dots button.on{width:18px;background:#ea580c}
.sk-done{--c:linear-gradient(135deg,#16a34a,#166534)}
.sk-event{--c:linear-gradient(135deg,#f59e0b,#b45309)}
.sk-snan{--c:linear-gradient(135deg,#ea580c,#be123c)}
.sk-end{--c:linear-gradient(135deg,#7c3aed,#4c1d95)}
.sk .date-notice{text-align:center}
@media (prefers-reduced-motion:reduce){.sk-track{transition:none}}
`;

const aboutColors = [
  "linear-gradient(135deg,#f97316,#c2410c)",
  "linear-gradient(135deg,#db2777,#831843)",
  "linear-gradient(135deg,#0891b2,#164e63)",
];

function Slider({ title, delay, children }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(null);
  const slides = Children.toArray(children);
  const count = slides.length;
  const move = (step) => setIndex((i) => (i + step + count) % count);

  // Auto-slide. The timer restarts after every change, including manual ones.
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % count), delay);
    return () => clearTimeout(timer);
  }, [index, paused, delay, count]);

  return (
    <div
      className="sk-box"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <h3>{title}</h3>

      <div
        className="sk-window"
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
          setPaused(true);
        }}
        onTouchEnd={(e) => {
          const moved = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(moved) > 40) move(moved < 0 ? 1 : -1);
          setPaused(false);
        }}
      >
        <div className="sk-track" style={{ transform: `translateX(-${index * 100}%)` }}>
          {slides.map((slide, i) => (
            <div className="sk-slide" key={slide.key} inert={i !== index}>
              {slide}
            </div>
          ))}
        </div>
      </div>

      <div className="sk-controls">
        <button type="button" className="sk-arrow" onClick={() => move(-1)} aria-label={`Previous: ${title}`}>
          ‹
        </button>
        <div className="sk-dots">
          {slides.map((slide, i) => (
            <button
              type="button"
              key={slide.key}
              className={i === index ? "on" : ""}
              onClick={() => setIndex(i)}
              aria-label={`Slide ${i + 1} of ${count}`}
            />
          ))}
        </div>
        <button type="button" className="sk-arrow" onClick={() => move(1)} aria-label={`Next: ${title}`}>
          ›
        </button>
      </div>
    </div>
  );
}

export default function SnanDates() {
  return (
    <section className="sk" id="snan-dates">
      <style>{css}</style>
      <div className="sk-wrap">
        <div className="sk-head">
          <h2>Simhastha Kumbh Mela, <span>Nashik 2027</span></h2>
          <p>About the sacred gathering and its important dates.</p>
        </div>

        <div className="sk-boxes">
          <Slider title="About the Kumbh" delay={12000}>
            {about.map(([icon, title, text], i) => (
              <div className="sk-about" key={title} style={{ "--c": aboutColors[i] }}>
                <b aria-hidden="true">{icon}</b>
                <h4>{title}</h4>
                <p lang="hi">{text}</p>
              </div>
            ))}
          </Slider>

          <Slider title="Important Dates" delay={4000}>
            {timeline.map(([day, month, name, place, type, tag]) => (
              <article className={`sk-card sk-${type}`} key={day + month}>
                <div className="sk-top">
                  <strong>{day}</strong>
                  <span>{month}</span>
                </div>
                <div className="sk-body">
                  <span className="sk-tag">{tag}</span>
                  <h4>{name}</h4>
                  <p>{place}</p>
                </div>
              </article>
            ))}
          </Slider>
        </div>

        <p className="date-notice">
          Check <a href="https://nashik.gov.in/" target="_blank" rel="noreferrer">official notices</a> for timings, routes and changes before you travel.
        </p>
      </div>
    </section>
  );
}