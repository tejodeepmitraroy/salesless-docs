import Image from "next/image"
import { Link } from "lib/transition"

import { Settings } from "@/lib/meta"

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <Image
        src={"/icon.png"}
        alt={`${Settings.title} main logo`}
        width={34}
        height={34}
        loading="lazy"
        decoding="async"
      />
      {/* <span className="text-md font-semibold">{Settings.title}</span> */}
      <span className="text-md font-semibold">Salesless</span>
    </Link>
  )
}
