export default function Logo() {
  return (
    <div className="flex items-center justify-center my-8 md:my-12">
      <div className="relative w-64 h-64 md:w-96 md:h-96 rounded-full bg-black flex flex-col items-center justify-center">
        <div className="text-white text-center">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter">
            KRKDL
          </h1>
          <div className="w-48 md:w-72 h-0.5 bg-white my-2 md:my-4"></div>
          <p className="text-2xl md:text-4xl font-light tracking-wide">
            крокодил
          </p>
        </div>
      </div>
    </div>
  );
}
