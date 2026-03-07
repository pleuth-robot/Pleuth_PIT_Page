import React from "react";
import { LogoIcon } from "./atoms/Icons";
import Link from "next/link";

const FOOTER_LINKS = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Use", href: "#" },
  { label: "Contact", href: "mailto:pleuth@operatorassistantkit.com" },
] as const;

type Props = {};

function Footer({}: Props) {
  return (
    <footer className="w-full bg-pleuth-dark">
      <div className="content-wrap pt-14 pb-10 sm:pt-16 sm:pb-12 md:pt-20 md:pb-14">
        <LogoIcon className="w-full max-w-md h-20 sm:h-24 md:h-28 opacity-95" />
      </div>

      {/* Full-width divider edge to edge */}
      <div className="w-full border-t border-white/15" />

      <div className="content-wrap py-8 sm:py-10 md:py-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <p className="text-white/80 text-sm sm:text-base order-2 sm:order-1">
            © Pleuth Robotics. All Rights Reserved.
          </p>
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-1 order-1 sm:order-2" aria-label="Footer">
            {FOOTER_LINKS.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="text-white/80 text-sm sm:text-base hover:text-white transition-colors"
              >
                {label}
              </Link>
            ))}
          </nav>
      </div>
    </footer>
  );
}

export default Footer;
