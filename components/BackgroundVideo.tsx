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
        className="fixed inset-0 -z-10 bg-[radial-gradient(120%_80%_at_50%_0%,rgba(10,10,11,0.2)_0%,rgba(10,10,11,0.85)_70%),linear-gradient(180deg,rgba(10,10,11,0.35)_0%,rgba(10,10,11,0.92)_100%)]"
      />
    </>
  );
}
