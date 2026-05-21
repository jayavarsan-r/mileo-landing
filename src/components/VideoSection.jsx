export default function VideoSection() {
  return (
    <section className="video-section">
      <div className="video-bg">
        {/* Replace the video ID below with your preferred motorcycle riding video */}
        <iframe
          src="https://www.youtube.com/embed/IHiLAIr2s_4?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&iv_load_policy=3&start=30&playlist=IHiLAIr2s_4"
          title="riding background"
          allow="autoplay; encrypted-media"
          allowFullScreen={false}
        />
        <div className="video-bg-fallback" />
      </div>
      <div className="video-scrim" />

      <div className="video-content">
        <blockquote className="video-quote" data-animate>
          "Your bike has taken you to places you have half-forgotten.
          RoadClaim remembers every one of them."
        </blockquote>
        <p className="video-attr" data-animate data-delay="160">
          RoadClaim Beta Rider · Chennai
        </p>
      </div>
    </section>
  )
}
