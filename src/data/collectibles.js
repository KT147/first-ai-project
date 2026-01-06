// 35 collectible items with emojis
export const COLLECTIBLES = [
  { id: 1, name: "Golden Seed", emoji: "🌰", rarity: "common" },
  { id: 2, name: "Magic Flower", emoji: "🌸", rarity: "common" },
  { id: 3, name: "Crystal Gem", emoji: "💎", rarity: "rare" },
  { id: 4, name: "Shiny Coin", emoji: "🪙", rarity: "common" },
  { id: 5, name: "Star Fragment", emoji: "⭐", rarity: "uncommon" },
  { id: 6, name: "Rainbow Leaf", emoji: "🍃", rarity: "uncommon" },
  { id: 7, name: "Mystic Orb", emoji: "🔮", rarity: "rare" },
  { id: 8, name: "Golden Apple", emoji: "🍎", rarity: "uncommon" },
  { id: 9, name: "Treasure Chest", emoji: "📦", rarity: "rare" },
  { id: 10, name: "Butterfly", emoji: "🦋", rarity: "common" },
  { id: 11, name: "Firefly", emoji: "✨", rarity: "common" },
  { id: 12, name: "Lucky Clover", emoji: "🍀", rarity: "uncommon" },
  { id: 13, name: "Moon Stone", emoji: "🌙", rarity: "rare" },
  { id: 14, name: "Sun Crystal", emoji: "☀️", rarity: "rare" },
  { id: 15, name: "Rainbow", emoji: "🌈", rarity: "epic" },
  { id: 16, name: "Comet", emoji: "☄️", rarity: "epic" },
  { id: 17, name: "Dragon Scale", emoji: "🐉", rarity: "epic" },
  { id: 18, name: "Phoenix Feather", emoji: "🔥", rarity: "epic" },
  { id: 19, name: "Pearl", emoji: "🫧", rarity: "uncommon" },
  { id: 20, name: "Coral", emoji: "🪸", rarity: "uncommon" },
  { id: 21, name: "Mushroom", emoji: "🍄", rarity: "common" },
  { id: 22, name: "Acorn", emoji: "🌰", rarity: "common" },
  { id: 23, name: "Honey", emoji: "🍯", rarity: "uncommon" },
  { id: 24, name: "Feather", emoji: "🪶", rarity: "common" },
  { id: 25, name: "Shell", emoji: "🐚", rarity: "common" },
  { id: 26, name: "Fossil", emoji: "🦴", rarity: "rare" },
  { id: 27, name: "Amber", emoji: "🟠", rarity: "rare" },
  { id: 28, name: "Quartz", emoji: "💠", rarity: "uncommon" },
  { id: 29, name: "Topaz", emoji: "💛", rarity: "rare" },
  { id: 30, name: "Emerald", emoji: "💚", rarity: "rare" },
  { id: 31, name: "Ruby", emoji: "❤️", rarity: "rare" },
  { id: 32, name: "Sapphire", emoji: "💙", rarity: "rare" },
  { id: 33, name: "Diamond", emoji: "💍", rarity: "epic" },
  { id: 34, name: "Crown", emoji: "👑", rarity: "epic" },
  { id: 35, name: "Trophy", emoji: "🏆", rarity: "epic" },
];

// Get random collectible based on rarity weights
export function getRandomCollectible() {
  const weights = {
    common: 40,
    uncommon: 30,
    rare: 20,
    epic: 10
  };
  
  // Calculate total weight
  const totalWeight = COLLECTIBLES.reduce((sum, item) => {
    const weight = weights[item.rarity] || 10;
    return sum + weight;
  }, 0);
  
  // Random number
  let random = Math.random() * totalWeight;
  
  // Select based on weighted random
  for (const item of COLLECTIBLES) {
    const weight = weights[item.rarity] || 10;
    random -= weight;
    if (random <= 0) {
      return item;
    }
  }
  
  // Fallback to first item
  return COLLECTIBLES[0];
}




