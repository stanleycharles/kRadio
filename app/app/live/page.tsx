import Header from '@/components/Header';
import Logo from '@/components/Logo';
import AudioPlayer from '@/components/AudioPlayer';

export default function LivePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 md:px-8 py-8 flex flex-col items-center justify-center">
        <Logo />
        <div className="mt-8 text-center">
          <p className="text-red-600 font-normal text-2xl md:text-3xl mb-4">
            LIVE NOW
          </p>
          <p className="text-gray-600 text-sm md:text-base">
            Streaming 24/7 Alternative Radio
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
