import Image from "next/image";
import { site } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="container-page flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-3">
          <div className="relative h-9 w-9 overflow-hidden rounded-full border border-line bg-bg-raised">
            <Image
              src={site.photo}
              alt={`${site.name} avatar`}
              fill
              sizes="36px"
              className="object-cover object-center"
            />
          </div>
          <p className="font-mono text-xs text-text-secondary">
            © {new Date().getFullYear()} {site.name}. Built with Next.js.
          </p>
        </div>
        <p className="font-mono text-xs text-text-secondary">{site.domain}</p>
      </div>
    </footer>
  );
}
