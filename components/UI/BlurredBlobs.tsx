export default function BlurredBlobs() {
  return (
    <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
      <div className="absolute top-[-20%] left-[-10%] w-96 h-96 bg-linear-to-br from-primary via-primary/80 to-foreground rounded-full opacity-25 blur-3xl animate-blob-1"></div>
      <div className="absolute top-[-10%] right-[-5%] w-80 h-80 bg-linear-to-br from-primary via-primary/80 to-foreground rounded-full opacity-25 blur-3xl animate-blob-2"></div>
      <div className="absolute bottom-[-15%] left-[20%] w-72 h-72 bg-linear-to-br from-primary via-primary/80 to-foreground rounded-full opacity-20 blur-3xl animate-blob-3"></div>
      <div className="absolute top-[40%] right-[10%] w-64 h-64 bg-linear-to-br from-primary via-primary/80 to-foreground rounded-full opacity-20 blur-3xl animate-blob-4"></div>
    </div>
  );
}
