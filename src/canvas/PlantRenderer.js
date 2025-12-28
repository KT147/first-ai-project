// Calculate plant positions (used for both rendering and click detection)
export function getPlantPositions(canvasWidth, canvasHeight) {
  const cols = 5;
  const rows = 3;
  const fenceWidth = 15;
  const padding = 20;
  const spacing = 15;
  
  const availableWidth = canvasWidth - (fenceWidth * 2) - (padding * 2);
  const availableHeight = canvasHeight - (fenceWidth * 2) - (padding * 2);
  
  const cellWidth = (availableWidth - (spacing * (cols - 1))) / cols;
  const cellHeight = (availableHeight - (spacing * (rows - 1))) / rows;
  const maxPlants = cols * rows;
  
  const positions = [];
  for (let i = 0; i < maxPlants; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = fenceWidth + padding + (col * cellWidth) + (col * spacing) + (cellWidth / 2);
    const y = fenceWidth + padding + (row * cellHeight) + (row * spacing) + (cellHeight / 2);
    const soilRadius = Math.min(cellWidth, cellHeight) * 0.35;
    positions.push({ x, y, radius: soilRadius });
  }
  
  return positions;
}

export function renderPlants(ctx, plants) {
  const cols = 5;
  const rows = 3;
  const fenceWidth = 15;
  const padding = 20; // Space from fence
  const spacing = 15; // Space between soil patches
  
  const availableWidth = ctx.canvas.width - (fenceWidth * 2) - (padding * 2);
  const availableHeight = ctx.canvas.height - (fenceWidth * 2) - (padding * 2);
  
  const cellWidth = (availableWidth - (spacing * (cols - 1))) / cols;
  const cellHeight = (availableHeight - (spacing * (rows - 1))) / rows;
  const maxPlants = cols * rows;
  
  const positions = getPlantPositions(ctx.canvas.width, ctx.canvas.height);
  
  // Draw subtle grid lines for plant slots (optional, lighter)
  ctx.strokeStyle = "rgba(139, 195, 74, 0.15)";
  ctx.lineWidth = 1;
  for (let i = 1; i < cols; i++) {
    const x = fenceWidth + padding + (i * cellWidth) + ((i - 1) * spacing);
    ctx.beginPath();
    ctx.moveTo(x, fenceWidth + padding);
    ctx.lineTo(x, ctx.canvas.height - fenceWidth - padding);
    ctx.stroke();
  }
  for (let i = 1; i < rows; i++) {
    const y = fenceWidth + padding + (i * cellHeight) + ((i - 1) * spacing);
    ctx.beginPath();
    ctx.moveTo(fenceWidth + padding, y);
    ctx.lineTo(ctx.canvas.width - fenceWidth - padding, y);
    ctx.stroke();
  }
  
  plants.slice(0, maxPlants).forEach((plant, index) => {
    const pos = positions[index];
    const x = pos.x;
    const y = pos.y;
    const soilRadius = pos.radius;
    
    // Shadow
    ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
    ctx.beginPath();
    ctx.ellipse(x + 2, y + 2, soilRadius, soilRadius * 0.9, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Main soil patch with gradient
    const soilGradient = ctx.createRadialGradient(x, y, 0, x, y, soilRadius);
    soilGradient.addColorStop(0, "#A0522D");
    soilGradient.addColorStop(0.7, "#8B4513");
    soilGradient.addColorStop(1, "#654321");
    ctx.fillStyle = soilGradient;
    ctx.beginPath();
    ctx.arc(x, y, soilRadius, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw soil border with highlight
    ctx.strokeStyle = "#654321";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, soilRadius, 0, Math.PI * 2);
    ctx.stroke();
    
    // Inner highlight
    ctx.strokeStyle = "rgba(160, 82, 45, 0.5)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(x, y, soilRadius - 2, 0, Math.PI * 2);
    ctx.stroke();
    
    // Render plant based on growth stage
    const growth = plant.growth || 0;
    
    if (growth === 0) {
      // Empty plot - show as soil only with seed
      ctx.fillStyle = "#8B4513";
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fill();
    } else if (growth <= 2) {
      // Seedling stage - small sprout with detailed leaves
      // Stem
      ctx.fillStyle = "#2E7D32";
      ctx.fillRect(x - 1.5, y + 2, 3, 8);
      
      // First two leaves with gradient effect
      const leafGradient1 = ctx.createLinearGradient(x - 8, y - 2, x - 2, y + 2);
      leafGradient1.addColorStop(0, "#90EE90");
      leafGradient1.addColorStop(1, "#66BB6A");
      ctx.fillStyle = leafGradient1;
      ctx.beginPath();
      ctx.ellipse(x - 6, y + 1, 5, 7, -0.4, 0, Math.PI * 2);
      ctx.fill();
      
      const leafGradient2 = ctx.createLinearGradient(x + 2, y - 2, x + 8, y + 2);
      leafGradient2.addColorStop(0, "#90EE90");
      leafGradient2.addColorStop(1, "#66BB6A");
      ctx.fillStyle = leafGradient2;
      ctx.beginPath();
      ctx.ellipse(x + 6, y + 1, 5, 7, 0.4, 0, Math.PI * 2);
      ctx.fill();
      
      // Small center leaf
      ctx.fillStyle = "#7CFC00";
      ctx.beginPath();
      ctx.ellipse(x, y - 2, 3, 5, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (growth <= 4) {
      // Growing stage - medium plant with layered leaves
      // Main stem
      ctx.fillStyle = "#1B5E20";
      ctx.fillRect(x - 2, y + 3, 4, 12);
      
      // Base foliage with gradient
      const baseGradient = ctx.createRadialGradient(x, y + 5, 0, x, y + 5, 12);
      baseGradient.addColorStop(0, "#66BB6A");
      baseGradient.addColorStop(1, "#2E7D32");
      ctx.fillStyle = baseGradient;
      ctx.beginPath();
      ctx.arc(x, y + 5, 12, 0, Math.PI * 2);
      ctx.fill();
      
      // Individual leaves with highlights
      ctx.fillStyle = "#4CAF50";
      for (let i = 0; i < 5; i++) {
        const angle = (i / 5) * Math.PI * 2;
        const leafX = x + Math.cos(angle) * 8;
        const leafY = y + 3 + Math.sin(angle) * 8;
        ctx.beginPath();
        ctx.ellipse(leafX, leafY, 6, 9, angle, 0, Math.PI * 2);
        ctx.fill();
        // Leaf highlight
        ctx.fillStyle = "#81C784";
        ctx.beginPath();
        ctx.ellipse(leafX - Math.cos(angle) * 2, leafY - Math.sin(angle) * 2, 3, 5, angle, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#4CAF50";
      }
    } else if (growth <= 6) {
      // Mature stage - full bushy plant
      // Stem
      ctx.fillStyle = "#1B5E20";
      ctx.fillRect(x - 2.5, y + 5, 5, 15);
      
      // Main foliage with depth
      const matureGradient = ctx.createRadialGradient(x, y, 0, x, y, 18);
      matureGradient.addColorStop(0, "#81C784");
      matureGradient.addColorStop(0.5, "#4CAF50");
      matureGradient.addColorStop(1, "#2E7D32");
      ctx.fillStyle = matureGradient;
      ctx.beginPath();
      ctx.arc(x, y, 18, 0, Math.PI * 2);
      ctx.fill();
      
      // Detailed leaves
      ctx.fillStyle = "#388E3C";
      for (let i = 0; i < 7; i++) {
        const angle = (i / 7) * Math.PI * 2;
        const leafX = x + Math.cos(angle) * 12;
        const leafY = y + Math.sin(angle) * 12;
        ctx.beginPath();
        ctx.ellipse(leafX, leafY, 7, 11, angle, 0, Math.PI * 2);
        ctx.fill();
        // Leaf veins
        ctx.strokeStyle = "#2E7D32";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(leafX, leafY);
        ctx.lineTo(leafX + Math.cos(angle) * 5, leafY + Math.sin(angle) * 5);
        ctx.stroke();
      }
    } else {
      // Flowering stage - beautiful plant with detailed flower
      // Stem
      ctx.fillStyle = "#1B5E20";
      ctx.fillRect(x - 3, y + 5, 6, 18);
      
      // Main foliage
      const flowerGradient = ctx.createRadialGradient(x, y, 0, x, y, 20);
      flowerGradient.addColorStop(0, "#A5D6A7");
      flowerGradient.addColorStop(0.4, "#66BB6A");
      flowerGradient.addColorStop(1, "#2E7D32");
      ctx.fillStyle = flowerGradient;
      ctx.beginPath();
      ctx.arc(x, y, 20, 0, Math.PI * 2);
      ctx.fill();
      
      // Large detailed leaves
      ctx.fillStyle = "#388E3C";
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2;
        const leafX = x + Math.cos(angle) * 15;
        const leafY = y + Math.sin(angle) * 15;
        ctx.beginPath();
        ctx.ellipse(leafX, leafY, 8, 13, angle, 0, Math.PI * 2);
        ctx.fill();
        // Leaf highlight
        ctx.fillStyle = "#66BB6A";
        ctx.beginPath();
        ctx.ellipse(leafX - Math.cos(angle) * 3, leafY - Math.sin(angle) * 3, 4, 7, angle, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#388E3C";
      }
      
      // Beautiful flower
      // Outer petals
      const petalColors = ["#FF69B4", "#FFB6C1", "#FFC0CB", "#FF91A4"];
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2;
        const petalX = x + Math.cos(angle) * 9;
        const petalY = y - 5 + Math.sin(angle) * 9;
        const petalGradient = ctx.createRadialGradient(petalX, petalY, 0, petalX, petalY, 6);
        petalGradient.addColorStop(0, petalColors[i % petalColors.length]);
        petalGradient.addColorStop(1, "#FF1493");
        ctx.fillStyle = petalGradient;
        ctx.beginPath();
        ctx.ellipse(petalX, petalY, 6, 8, angle, 0, Math.PI * 2);
        ctx.fill();
      }
      
      // Center of flower
      const centerGradient = ctx.createRadialGradient(x, y - 5, 0, x, y - 5, 7);
      centerGradient.addColorStop(0, "#FFD700");
      centerGradient.addColorStop(0.7, "#FFA500");
      centerGradient.addColorStop(1, "#FF8C00");
      ctx.fillStyle = centerGradient;
      ctx.beginPath();
      ctx.arc(x, y - 5, 7, 0, Math.PI * 2);
      ctx.fill();
      
      // Center dots
      ctx.fillStyle = "#FF8C00";
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2;
        const dotX = x + Math.cos(angle) * 4;
        const dotY = y - 5 + Math.sin(angle) * 4;
        ctx.beginPath();
        ctx.arc(dotX, dotY, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  });
}
