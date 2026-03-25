import Link from "next/link";
import { categories } from "@/lib/categories";
import { ThemeLogo } from "@/components/ui/theme-logo";

export function Footer() {
  return (
    <footer className="border-t border-border mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block mb-3">
              <ThemeLogo height={48} />
            </Link>
            <p className="text-sm text-muted leading-relaxed">
              Learn anything in 30 seconds. A free, visual encyclopedia for the
              curious mind.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-semibold mb-3">Categories</h3>
            <ul className="space-y-2">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="text-sm text-muted hover:text-foreground transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold mb-3">Explore</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/explore"
                  className="text-sm text-muted hover:text-foreground transition-colors"
                >
                  All Topics
                </Link>
              </li>
              <li>
                <Link
                  href="/search"
                  className="text-sm text-muted hover:text-foreground transition-colors"
                >
                  Search
                </Link>
              </li>
            </ul>
          </div>

          {/* Credits */}
          <div>
            <h3 className="text-sm font-semibold mb-3">Credits</h3>
            <ul className="space-y-2 text-sm text-muted">
              <li>Data from NASA & Wikipedia</li>
              <li>Images from Unsplash & Wikimedia</li>
              <li>Built with Next.js</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border text-center text-sm text-muted">
          Made with curiosity. Free & open source.
        </div>
      </div>
    </footer>
  );
}
