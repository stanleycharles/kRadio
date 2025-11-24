import Header from '@/components/Header';
import Logo from '@/components/Logo';
import AudioPlayer from '@/components/AudioPlayer';

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 md:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Sidebar */}
          <aside className="lg:col-span-3">
            <h2 className="text-xl md:text-2xl font-normal mb-6">Contact</h2>
            <div className="space-y-4 text-sm md:text-base">
              <p>Get in touch with us for guest mixes, collaborations, or any inquiries.</p>
              <div>
                <p className="font-semibold">Email:</p>
                <a
                  href="mailto:contact@krkdl.club"
                  className="text-blue-600 hover:underline"
                >
                  contact@krkdl.club
                </a>
              </div>
            </div>
          </aside>

          {/* Center - Logo */}
          <div className="lg:col-span-9 flex flex-col items-center justify-start">
            <Logo />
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
