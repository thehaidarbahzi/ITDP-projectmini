"use client";

import Image from "next/image";

export default function Logo() {
  return (
    <Image
      src="/assets/logo-elok.png"
      alt="eLOK"
      width={120}
      height={32}
      className="h-8 w-auto"
      priority
    />
  );
}