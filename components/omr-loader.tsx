export function OMRLoader() {
  return (
    <div className="flex items-center justify-center">
      <div className="relative w-40 h-40 flex items-center justify-center">
        {/* Pulsing background circle */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full animate-pulse opacity-20 blur-xl"></div>

        {/* OMR Logo GIF */}
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Vanilla%401x-1.0s-280px-250px-g6VRFTVJENnT479nYBhNKilKgHSpMe.gif"
          alt="OMR Loading"
          className="w-32 h-32 drop-shadow-2xl animate-scale-in"
        />

        {/* Rotating border ring */}
        <div
          className="absolute inset-0 rounded-full border-2 border-transparent border-t-blue-500 border-r-indigo-500 animate-spin"
          style={{ animationDuration: "3s" }}
        ></div>
      </div>
    </div>
  )
}
