import raw from "../assets/logo.svg?raw";

// Logo oficial do cliente (SVG), inline para herdar a cor e permitir desenhar o traço.
const svg = raw.replace(/\sfill="[^"]*"/, "").replace(/\srole="img"/, "").replace(/\saria-label="[^"]*"/, ' aria-hidden="true"');

export function Logo({ className = "" }: { className?: string }) {
  return <span className={className} dangerouslySetInnerHTML={{ __html: svg }} />;
}
