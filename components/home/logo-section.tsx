import LogoLoop from "../logoLoop";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
} from "react-icons/si";

const techLogos = [
  { node: <SiReact />, title: "React", href: "https://react.dev" },
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
  {
    node: <SiTypescript />,
    title: "TypeScript",
    href: "https://www.typescriptlang.org",
  },
  {
    node: <SiTailwindcss />,
    title: "Tailwind CSS",
    href: "https://tailwindcss.com",
  },
];

// Alternative with image sources
const imageLogos = [
  {
    src: "/logos/brother.png",
    alt: "Company 1",
  },
  {
    src: "/logos/Canon.png",
    alt: "Company 2",
  },
  {
    src: "/logos/intel.png",
    alt: "Company 3",
  },
  {
    src: "/logos/Logitech.png",
    alt: "Company 4",
  },
  {
    src: "/logos/microsoft.png",
    alt: "Company 5",
  },
  {
    src: "/logos/hp.png",
    alt: "Company 6",
  },
  {
    src: "/logos/Ricoh.png",
    alt: "Company 7",
  },
  {
    src: "/logos/samsung2.png",
    alt: "Company 8",
  },
  {
    src: "/logos/Sharp.png",
    alt: "Company 9",
  },
  {
    src: "/logos/Toshiba.png",
    alt: "Company 10",
  },
  {
    src: "/logos/Xerox.png",
    alt: "Company 12",
  },
  {
    src: "/logos/dell.png",
    alt: "Company 11",
  },
  {
    src: "/logos/Kyocera.png",
    alt: "Company 13",
  },
];

function LogoSection() {
  return (
    <div
      style={{
        height: "100px",
        marginTop: "2px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <LogoLoop
        logos={imageLogos}
        speed={120}
        direction="left"
        logoHeight={78}
        gap={40}
        pauseOnHover
        scaleOnHover
        fadeOut
        fadeOutColor="#ffffff"
        ariaLabel="Technology partners"
      />
    </div>
  );
}

export default LogoSection;
