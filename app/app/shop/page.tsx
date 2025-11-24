import Header from '@/components/Header';
import Logo from '@/components/Logo';
import AudioPlayer from '@/components/AudioPlayer';

export default function ShopPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 md:px-8 py-8 flex flex-col items-center justify-center">
        <Logo />
        <div className="mt-8 text-center">
          <h1 className="text-2xl md:text-3xl font-normal mb-4">Shop</h1>
          <p className="text-gray-600 text-sm md:text-base">
            Coming Soon
          </p>
        </div>
      </main>

      {/* Footer - Audio Player */}
      <AudioPlayer />

      {/* Copyright */}
      <footer className="text-right px-4 md:px-8 py-4 text-xs text-gray-600">
        © KRKDL copyright 2017
      </footer>
    </div>
  );
}
