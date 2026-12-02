// A picture that has a light and a dark version. The current theme's version
// shows; the other one is fetched once the page has loaded, so switching theme
// crossfades between two pictures that are both already decoded.
import { useEffect, useState } from "react";
import { useMode, type Mode } from "../theme";

const VERSION = import.meta.env.VITE_ART ?? "1";
const WIDTHS = [800, 1600];

const srcSet = (name: string, mode: Mode, format: string, widths: number[]) =>
  widths.map((w) => `/art/${name}-${mode}-${w}.${format}?v=${VERSION} ${w}w`).join(", ");

interface ThemedArtProps {
  /** The picture's name in public/art, such as `hero`. */
  name: string;
  /** What the picture shows, for people who can't see it. */
  alt: string;
  width: number;
  height: number;
  /** The `sizes` the browser picks a width with. */
  sizes: string;
  className?: string;
  /** The widths the picture is published at, smallest first. A small picture (a card's) has its own. */
  widths?: number[];
}

export function ThemedArt({ name, alt, width, height, sizes, className, widths = WIDTHS }: ThemedArtProps) {
  const { mode } = useMode();
  const [loaded, setLoaded] = useState<Mode[]>([mode]);

  // A theme the reader switches to joins the set straight away.
  if (!loaded.includes(mode)) setLoaded([...loaded, mode]);

  // The other theme's picture: after the page has loaded, when the browser is idle.
  useEffect(() => {
    let idle = 0;
    const fetchOther = () => {
      idle = window.setTimeout(() => setLoaded(["light", "dark"]), 300);
    };
    if (document.readyState === "complete") fetchOther();
    else window.addEventListener("load", fetchOther, { once: true });
    return () => {
      window.removeEventListener("load", fetchOther);
      window.clearTimeout(idle);
    };
  }, []);

  return (
    <div className={`art ${className ?? ""}`} style={{ aspectRatio: `${width} / ${height}` }}>
      {loaded.map((m) => (
        <picture key={m} className="art-layer" data-active={m === mode} aria-hidden={m === mode ? undefined : true}>
          <source type="image/avif" srcSet={srcSet(name, m, "avif", widths)} sizes={sizes} />
          <source type="image/webp" srcSet={srcSet(name, m, "webp", widths)} sizes={sizes} />
          <img
            src={`/art/${name}-${m}-${widths[widths.length - 1]}.webp?v=${VERSION}`}
            alt={m === mode ? alt : ""}
            width={width}
            height={height}
            decoding={m === mode ? "sync" : "async"}
            fetchPriority={m === mode ? "high" : "low"}
          />
        </picture>
      ))}
    </div>
  );
}
