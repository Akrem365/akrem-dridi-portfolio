import { getImageProps } from "next/image";
import square from "../../public/akrem.webp";
import portrait from "../../public/akrem-portrait.webp";

// Art direction: a small square avatar beside the name on mobile, a larger
// 4:5 portrait next to the hero text on desktop. The browser downloads only one.
export default function HeroPhoto({ alt, className }: { alt: string; className?: string }) {
  const {
    props: { srcSet: desktop },
  } = getImageProps({ alt, src: portrait, width: 300, height: 375, sizes: "300px" });
  const {
    props: { srcSet: mobile, ...rest },
  } = getImageProps({ alt, src: square, width: 80, height: 80, sizes: "80px", fetchPriority: "high" });

  return (
    <picture className={className}>
      <source media="(min-width: 768px)" srcSet={desktop} sizes="300px" width={300} height={375} />
      <source srcSet={mobile} sizes="80px" />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
      <img
        {...rest}
        loading="eager"
        className="h-20 w-20 rounded-2xl border border-line object-cover shadow-sm md:h-[375px] md:w-[300px] md:rounded-3xl"
      />
    </picture>
  );
}
