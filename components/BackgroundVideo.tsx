/** Full-screen looping video behind the page, with a dark veil for legibility. */
export default function BackgroundVideo() {
  return (
    <>
      <video
        className="fixed inset-0 -z-10 h-full w-full object-cover saturate-[0.9] contrast-[1.05]"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      >
        <source src="/bg-video.mp4" type="video/mp4" />
      </video>
      <div
        aria-hidden="true"
        className="theme-veil fixed inset-0 -z-10 transition-all duration-300"
      />
    </>
  );
}
