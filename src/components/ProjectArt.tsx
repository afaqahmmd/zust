import type { Project } from "@/lib/data";

/** Generative SVG "cover art" so the portfolio needs no image assets. */
export default function ProjectArt({ art, tone }: Pick<Project, "art" | "tone">) {
  const style = { "--tone": tone } as React.CSSProperties;

  switch (art) {
    case "orbit":
      return (
        <svg className="art art--orbit" viewBox="0 0 400 500" style={style} aria-hidden>
          {Array.from({ length: 9 }).map((_, i) => (
            <circle key={i} cx="200" cy="250" r={30 + i * 22} className="art__ring" />
          ))}
          <g className="art__spin">
            <circle cx="200" cy="74" r="14" fill="var(--tone)" />
          </g>
          <g className="art__spin art__spin--slow">
            <circle cx="200" cy="140" r="7" fill="var(--tone)" />
          </g>
          <circle cx="200" cy="250" r="44" fill="var(--tone)" />
        </svg>
      );
    case "grid":
      return (
        <svg className="art art--grid" viewBox="0 0 400 500" style={style} aria-hidden>
          {Array.from({ length: 8 * 10 }).map((_, i) => {
            const x = i % 8;
            const y = Math.floor(i / 8);
            const on = (x * 7 + y * 3) % 5 === 0 || (x + y) % 9 === 0;
            return (
              <rect
                key={i}
                x={20 + x * 46}
                y={20 + y * 46}
                width="36"
                height="36"
                rx={on ? 18 : 2}
                className={on ? "art__cell is-on" : "art__cell"}
                style={{ animationDelay: `${((x + y) % 7) * 0.18}s` }}
              />
            );
          })}
        </svg>
      );
    case "wave":
      return (
        <svg className="art art--wave" viewBox="0 0 400 500" style={style} aria-hidden>
          {Array.from({ length: 22 }).map((_, i) => {
            const y = 40 + i * 20;
            const a = 14 + Math.sin(i * 0.6) * 22;
            return (
              <path
                key={i}
                d={`M -20 ${y} C 80 ${y - a}, 160 ${y + a}, 220 ${y} S 360 ${y - a}, 420 ${y}`}
                className="art__wave"
                style={{ animationDelay: `${i * -0.15}s`, opacity: 0.25 + (i / 22) * 0.75 }}
              />
            );
          })}
        </svg>
      );
    case "shards":
      return (
        <svg className="art art--shards" viewBox="0 0 400 500" style={style} aria-hidden>
          {Array.from({ length: 14 }).map((_, i) => (
            <rect
              key={i}
              x={60 + ((i * 53) % 260)}
              y={40 + ((i * 89) % 400)}
              width={20 + ((i * 37) % 90)}
              height={6 + ((i * 13) % 26)}
              className="art__shard"
              fill={i % 4 === 0 ? "var(--tone)" : "#ff5b2e"}
              style={{
                transformOrigin: "200px 250px",
                transform: `rotate(${i * 27}deg)`,
                animationDelay: `${i * -0.4}s`,
              }}
            />
          ))}
          <polygon points="214,170 168,262 198,262 186,330 236,232 204,232" className="art__glyph" />
        </svg>
      );
    case "bloom":
      return (
        <svg className="art art--bloom" viewBox="0 0 400 500" style={style} aria-hidden>
          <g className="art__petals">
            {Array.from({ length: 12 }).map((_, i) => (
              <ellipse
                key={i}
                cx="200"
                cy="160"
                rx="34"
                ry="90"
                className="art__petal"
                transform={`rotate(${i * 30} 200 250)`}
              />
            ))}
          </g>
          <circle cx="200" cy="250" r="26" fill="#0b0b0a" />
        </svg>
      );
  }
}
