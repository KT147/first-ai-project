import { useEffect, useState } from "react";

export default function CollectibleNotification({ collectible, onClose }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onClose, 300);
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  if (!collectible) return null;

  return (
    <div className={`collectible-notification ${visible ? 'visible' : ''}`}>
      <div className="notification-content">
        <div className="notification-emoji">{collectible.emoji}</div>
        <div className="notification-text">
          <div className="notification-title">You got a {collectible.name}!</div>
          <div className={`notification-rarity ${collectible.rarity}`}>
            {collectible.rarity.toUpperCase()}
          </div>
        </div>
      </div>
    </div>
  );
}




