import type { Metadata } from 'next';
import IPhoneScroll from '@/components/iPhoneScroll';

export const metadata: Metadata = {
  title: 'iPhone Pro | Forged in Titanium',
  description: 'Experience the most powerful iPhone ever. Aerospace-grade titanium. A17 Pro chip. Revolutionary camera system.',
  keywords: ['iPhone', 'Pro', 'Titanium', 'Apple', 'A17 Pro', 'Camera'],
  openGraph: {
    title: 'iPhone Pro | Forged in Titanium',
    description: 'Experience the most powerful iPhone ever.',
    type: 'website',
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <IPhoneScroll />

      {/* Footer Section */}
      <footer className="relative z-10 bg-black py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 border-t border-white/10" />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
            <div>
              <h3 className="mb-4 text-sm font-semibold text-heading">
                Shop and Learn
              </h3>
              <ul className="space-y-3 text-sm text-body">
                <li><a href="#" className="hover:text-white/80 transition-colors">Store</a></li>
                <li><a href="#" className="hover:text-white/80 transition-colors">iPhone</a></li>
                <li><a href="#" className="hover:text-white/80 transition-colors">iPad</a></li>
                <li><a href="#" className="hover:text-white/80 transition-colors">Mac</a></li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-semibold text-heading">
                Services
              </h3>
              <ul className="space-y-3 text-sm text-body">
                <li><a href="#" className="hover:text-white/80 transition-colors">Apple Music</a></li>
                <li><a href="#" className="hover:text-white/80 transition-colors">Apple TV+</a></li>
                <li><a href="#" className="hover:text-white/80 transition-colors">iCloud</a></li>
                <li><a href="#" className="hover:text-white/80 transition-colors">Apple One</a></li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-semibold text-heading">
                Support
              </h3>
              <ul className="space-y-3 text-sm text-body">
                <li><a href="#" className="hover:text-white/80 transition-colors">iPhone Support</a></li>
                <li><a href="#" className="hover:text-white/80 transition-colors">AppleCare+</a></li>
                <li><a href="#" className="hover:text-white/80 transition-colors">Contact Us</a></li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-semibold text-heading">
                About
              </h3>
              <ul className="space-y-3 text-sm text-body">
                <li><a href="#" className="hover:text-white/80 transition-colors">Newsroom</a></li>
                <li><a href="#" className="hover:text-white/80 transition-colors">Leadership</a></li>
                <li><a href="#" className="hover:text-white/80 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white/80 transition-colors">Environment</a></li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-white/10 pt-8">
            <p className="text-xs text-body">
              Copyright © 2024 Apple Inc. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
