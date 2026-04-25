import Image from "next/image";

type Props = {
  size?: number;
  className?: string;
  /**
   * Whether the logo is being placed on a dark surface — when true, the logo
   * is wrapped in a soft cream plate so the leaf-green mark stays legible.
   */
  onDark?: boolean;
  priority?: boolean;
};

/**
 * Brand mark — uses the actual hulyo_trese.jpg logo. The logo file has a
 * cream background, so on dark surfaces we frame it in a champagne-edged
 * cream plate; on light surfaces we let it float.
 */
export function Logo({
  size = 44,
  className = "",
  onDark = false,
  priority = false,
}: Props) {
  const dim = `${size}px`;
  if (onDark) {
    return (
      <span
        className={`relative inline-flex items-center justify-center overflow-hidden rounded-sm bg-bone shadow-gilded-sm ring-1 ring-verde/40 ${className}`}
        style={{ width: dim, height: dim }}
      >
        <Image
          src="/images/logo/hulyo_trese.jpg"
          alt="Hulyo Trese"
          width={size * 2}
          height={size * 2}
          className="h-full w-full object-cover"
          priority={priority}
        />
      </span>
    );
  }
  return (
    <span
      className={`relative inline-flex items-center justify-center overflow-hidden rounded-sm ring-1 ring-verde/30 ${className}`}
      style={{ width: dim, height: dim }}
    >
      <Image
        src="/images/logo/hulyo_trese.jpg"
        alt="Hulyo Trese"
        width={size * 2}
        height={size * 2}
        className="h-full w-full object-cover"
        priority={priority}
      />
    </span>
  );
}
