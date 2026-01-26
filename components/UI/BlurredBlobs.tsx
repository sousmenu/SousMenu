export default function BlurredBlobs() {
  return (
    <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
      <div className="absolute top-[-10%] left-[5%] w-125 h-125 bg-[#FAA02055] rounded-full blur-[60px] animate-blob"></div>
      <div
        className="absolute top-[-10%] right-[-15%] w-125 h-125 bg-[#FAA02055] rounded-full blur-[60px] animate-blob"
        style={{ animationDelay: "2s" }}
      ></div>
    </div>
  );
}
