import Header from '@/components/Header';
import AudioPlayer from '@/components/AudioPlayer';
import { guestMixes } from '@/lib/data';

export default function Tape10Page() {
  const guest = guestMixes[0]; // Get the first guest mix

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      {/* Guest Header */}
      <div className="bg-black text-white py-3 px-4 md:px-8">
        <div className="container mx-auto">
          <h1 className="text-sm md:text-base">
            <span className="font-bold">Guest:</span> {guest.name} |{' '}
            {guest.month}
          </h1>
          <p className="text-xs md:text-sm text-gray-400">
            {guest.location} | {guest.soundcloudUrl}
          </p>
        </div>
      </div>

      <main className="flex-1 container mx-auto px-4 md:px-8 py-8">
        {/* Tracklist */}
        <div className="max-w-4xl">
          <div className="space-y-0">
            {guest.tracks.map((track, index) => (
              <div
                key={track.id}
                className="py-4 border-b border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-base md:text-lg font-normal">
                      {track.artist} - {track.title}
                    </h3>
                  </div>
                  <div className="text-sm md:text-base text-gray-600 ml-4">
                    {track.duration}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-12 text-right">
          <p className="text-xs text-gray-600">
            This is{' '}
            <a
              href="https://github.com/opentape/opentape"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              Opentape 0.12
            </a>
            . ∞ Admin
          </p>
        </div>
      </main>

      {/* Footer - Audio Player */}
      <AudioPlayer />
    </div>
  );
}
