function Designs() {
  return (
    <div className="page" style={{ maxWidth: 1000, margin: "0 auto", padding: "2rem" }}>
      <h1 className="heading" style={{ fontSize: 32, color: "var(--navy)", marginBottom: 24 }}>
        Design Alternatives
      </h1>

      <div style={{ display: "grid", gap: "2rem" }}>
        {/* Design 1 - Card-Based */}
        <div className="card" style={{ padding: 24 }}>
          <h2 className="heading" style={{ fontSize: 24, marginBottom: 12 }}>Design 1: Card-Based Interface</h2>
          <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            <img 
              src="/designs/card-interface.png"   // ← replace with your image path
              alt="Card-based doctor listing"
              style={{ width: 280, borderRadius: 12, border: "1px solid var(--border)" }}
              onError={(e) => e.target.src = "https://via.placeholder.com/280x180?text=Card+View"}
            />
            <div style={{ flex: 1 }}>
              <p>Displays doctors in cards with booking options.</p>
              <ul style={{ marginTop: 12, listStyle: "none", padding: 0 }}>
                <li>✔ Simple and familiar</li>
                <li>✔ Easy to scan information</li>
                <li>✖ Requires manual search</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Design 2 - Map-Based */}
        <div className="card" style={{ padding: 24 }}>
          <h2 className="heading" style={{ fontSize: 24, marginBottom: 12 }}>Design 2: Map-Based Interface</h2>
          <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            <img 
              src="/designs/map-interface.png"
              alt="Map showing nearby doctors"
              style={{ width: 280, borderRadius: 12, border: "1px solid var(--border)" }}
              onError={(e) => e.target.src = "https://via.placeholder.com/280x180?text=Map+View"}
            />
            <div style={{ flex: 1 }}>
              <p>Shows nearby doctors using an interactive map.</p>
              <ul style={{ marginTop: 12, listStyle: "none", padding: 0 }}>
                <li>✔ Location-based discovery</li>
                <li>✔ Good for mobile users</li>
                <li>✖ Requires GPS and map API</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Design 3 - Chatbot Interface */}
        <div className="card" style={{ padding: 24 }}>
          <h2 className="heading" style={{ fontSize: 24, marginBottom: 12 }}>Design 3: Chatbot Interface</h2>
          <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            <img 
              src="/designs/chatbot-interface.png"
              alt="AI chatbot for booking"
              style={{ width: 280, borderRadius: 12, border: "1px solid var(--border)" }}
              onError={(e) => e.target.src = "https://via.placeholder.com/280x180?text=Chatbot+View"}
            />
            <div style={{ flex: 1 }}>
              <p>Users interact with an AI assistant to book doctors.</p>
              <ul style={{ marginTop: 12, listStyle: "none", padding: 0 }}>
                <li>✔ Guided step-by-step experience</li>
                <li>✔ Conversational and engaging</li>
                <li>✖ More complex to build</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Final Choice */}
        <div className="card" style={{ padding: 24, background: "var(--cream)" }}>
          <h2 className="heading" style={{ fontSize: 24, marginBottom: 8, color: "var(--teal)" }}>✅ Final Choice</h2>
          <p style={{ fontSize: 16 }}>
            The <strong>card-based design</strong> was selected due to its simplicity, usability, and faster development.
            It provides a clear overview of doctors and all necessary actions without overwhelming the user.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Designs;