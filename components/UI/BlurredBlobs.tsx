export default function BlurredBlobs() {
  return (
    <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
      <div className="absolute top-[-35%] left-[5%] w-175 h-175 bg-[#FAA020] rounded-full blur-[60px] animate-blob-1"></div>
      <div
        className="absolute top-[-35%] right-[-15%] w-175 h-175 bg-[#FAA020] rounded-full blur-[60px] animate-blob-2"
      ></div>
    </div>
  );
}
