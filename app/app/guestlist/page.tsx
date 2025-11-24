import Header from '@/components/Header';
import Logo from '@/components/Logo';
import AudioPlayer from '@/components/AudioPlayer';
import Link from 'next/link';

export default function GuestlistPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 md:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Sidebar - Guestlist Info */}
          <aside className="lg:col-span-3">
            <h2 className="text-xl md:text-2xl font-normal mb-6">Guestlist</h2>
            <ul className="space-y-2 text-sm md:text-base list-disc list-inside">
              <li>One Guest / Month</li>
              <li>10 Tracks</li>
              <li>Do Your Best</li>
              <li>RIP Muxtape † 2008</li>
            </ul>
            <div className="mt-8 space-y-2">
              <Link
                href="/tape10"
                className="block text-blue-600 hover:text-blue-800 transition-colors text-lg"
              >
                TAPE10
              </Link>
              <Link
                href="/contact"
                className="block text-blue-600 hover:text-blue-800 transition-colors"
              >
                Contact
              </Link>
            </div>
          </aside>

          {/* Center - Logo */}
          <div className="lg:col-span-9 flex flex-col items-center justify-start">
            <Logo />
            <p className="text-red-600 font-normal text-lg md:text-xl mt-8">
              On Air
            </p>
          </div>
        </div>
      </main>

      {/* Footer - Audio Player */}
      <AudioPlayer />

      {/* Copyright */}
      <footer className="text-right px-4 md:px-8 py-4 text-xs text-gray-600">
        © KRKDL copyright 2018
      </footer>
    </div>
  );
}
