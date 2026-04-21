/**
 * FutureScope Component
 * Read-only card displaying planned India-friendly features.
 */
const FutureScope = () => {
  return (
    <div className="glass-card future-card animate-in" id="future-scope">
      <h3>🇮🇳 India-Friendly Future Scope</h3>

      <div className="future-item">
        <span className="future-item-icon">🎙️</span>
        <span>Voice-based interaction in regional languages (Hindi, Tamil, Telugu, etc.)</span>
      </div>

      <div className="future-item">
        <span className="future-item-icon">📞</span>
        <span>Missed call confirmation system — elderly can confirm by giving a missed call</span>
      </div>

      <div className="future-item">
        <span className="future-item-icon">🌐</span>
        <span>Multi-language UI support for elderly-friendly interaction</span>
      </div>

      <div className="future-item">
        <span className="future-item-icon">📲</span>
        <span>WhatsApp / SMS integration for reminders</span>
      </div>

      <div className="future-item">
        <span className="future-item-icon">🏥</span>
        <span>Doctor appointment tracking & health record management</span>
      </div>
    </div>
  );
};

export default FutureScope;
