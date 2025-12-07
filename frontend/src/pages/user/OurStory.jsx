import "../../styles/user/story.css";

export default function OurStory() {
  return (
    <>
      {/* HERO */}
      <section className="story-hero">
        <div className="container">
          <h1 className="section-title text-center">Our Story</h1>
          <p className="section-subtitle text-center">
            Born in Goa, crafted with passion, served with love
          </p>
        </div>
      </section>

      {/* STORY CONTENT */}
      <section className="section">
        <div className="container story-container">
          <div className="story-block">
            <div className="story-icon">🌴</div>
            <h2>Rooted in Goan Culture</h2>
            <p>
              Unique Bar Service was born from a simple idea: to bring the authentic spirit of Goa 
              to every celebration. Growing up surrounded by coconut groves, beach shacks, and the 
              warm Goan hospitality, our founder dreamed of sharing this magic with the world.
            </p>
            <p>
              What started as serving drinks at a friend's beach wedding has grown into Goa's most 
              trusted mobile bar service. But our heart remains the same - celebrating life, the Goan way.
            </p>
          </div>

          <div className="story-block">
            <div className="story-icon">🥥</div>
            <h2>Fresh & Authentic</h2>
            <p>
              Every morning, we source fresh coconuts from local farmers, ensuring that every coconut 
              cocktail we serve carries the authentic taste of Goa. Our Feni is sourced from traditional 
              distilleries that have been perfecting the craft for generations.
            </p>
            <p>
              We believe in supporting local - from our ingredients to our staff. When you choose us, 
              you're not just getting a bar service; you're getting a piece of Goa's heritage.
            </p>
          </div>

          <div className="story-block">
            <div className="story-icon">🍹</div>
            <h2>Craft & Creativity</h2>
            <p>
              Our bartenders aren't just mixologists - they're storytellers. Each drink is crafted with 
              care, blending traditional Goan flavors with modern techniques. From coconut-infused vodka 
              to Kokum coolers, every sip tells a story.
            </p>
            <p>
              We've served over 500 events across Goa - from intimate villa gatherings to grand beach 
              weddings. Each event teaches us something new, and we bring that experience to your celebration.
            </p>
          </div>

          <div className="story-block">
            <div className="story-icon">🌊</div>
            <h2>Sustainable & Responsible</h2>
            <p>
              Goa's beaches, forests, and natural beauty inspire us every day. That's why we're committed 
              to protecting it. We use biodegradable straws, minimize plastic waste, and source locally 
              to reduce our carbon footprint.
            </p>
            <p>
              Our bar setups use natural materials - bamboo, palm fronds, seashells - that celebrate 
              Goa's environment rather than harm it. Because the best way to honor this paradise is to 
              preserve it for future generations.
            </p>
          </div>

          <div className="story-block">
            <div className="story-icon">🎉</div>
            <h2>Your Celebration, Our Passion</h2>
            <p>
              Whether it's your destination wedding, a corporate team outing, or a birthday bash at your 
              villa, we treat every event as our own celebration. Our team brings energy, professionalism, 
              and that unmistakable Goan warmth to every setup.
            </p>
            <p>
              We don't just serve drinks - we create memories. The laughter around our coconut bar, the 
              sunset toasts with Feni cocktails, the late-night conversations over our signature mixes - 
              these are the moments that make your event unforgettable.
            </p>
          </div>

          <div className="story-values">
            <h2 className="section-title text-center">What We Stand For</h2>
            <div className="values-grid">
              <div className="value-card">
                <div className="value-emoji">❤️</div>
                <h3>Authenticity</h3>
                <p>Real Goan flavors, traditional recipes, genuine hospitality</p>
              </div>
              <div className="value-card">
                <div className="value-emoji">⭐</div>
                <h3>Excellence</h3>
                <p>Premium spirits, professional service, attention to detail</p>
              </div>
              <div className="value-card">
                <div className="value-emoji">🌱</div>
                <h3>Sustainability</h3>
                <p>Eco-friendly setups, local sourcing, waste reduction</p>
              </div>
              <div className="value-card">
                <div className="value-emoji">🤝</div>
                <h3>Community</h3>
                <p>Supporting local farmers, hiring local talent, giving back</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ background: 'rgba(255, 107, 74, 0.05)' }}>
        <div className="container text-center">
          <h2 className="section-title">Become Part of Our Story</h2>
          <p className="section-subtitle">
            Let's create unforgettable memories together at your next event
          </p>
          <a href="/contact" className="btn btn-primary">
            Plan Your Celebration
          </a>
        </div>
      </section>
    </>
  );
}
