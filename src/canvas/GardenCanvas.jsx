import { useRef, useEffect } from "react";
import { renderPlants, getPlantPositions } from "./PlantRenderer";

export default function GardenCanvas({ plants, todos, onPlantClick }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let animationFrame;

    function drawBackground() {
      // Clean grass background with gradient
      const grassGradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      grassGradient.addColorStop(0, "#A8E063");
      grassGradient.addColorStop(1, "#7CB342");
      ctx.fillStyle = grassGradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Add subtle texture with small dots
      ctx.fillStyle = "rgba(124, 179, 66, 0.2)";
      for (let i = 0; i < 300; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        ctx.beginPath();
        ctx.arc(x, y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function drawFence() {
      const fenceColor = "#8B4513";
      const fenceHighlight = "#A0522D";
      const fenceWidth = 15;
      const postWidth = 12;
      const postSpacing = 30;
      
      // Top fence
      ctx.fillStyle = fenceColor;
      ctx.fillRect(0, 0, canvas.width, fenceWidth);
      ctx.fillStyle = fenceHighlight;
      ctx.fillRect(0, 0, canvas.width, 3);
      
      // Bottom fence
      ctx.fillStyle = fenceColor;
      ctx.fillRect(0, canvas.height - fenceWidth, canvas.width, fenceWidth);
      ctx.fillStyle = fenceHighlight;
      ctx.fillRect(0, canvas.height - 3, canvas.width, 3);
      
      // Left fence
      ctx.fillStyle = fenceColor;
      ctx.fillRect(0, 0, fenceWidth, canvas.height);
      ctx.fillStyle = fenceHighlight;
      ctx.fillRect(0, 0, 3, canvas.height);
      
      // Right fence
      ctx.fillStyle = fenceColor;
      ctx.fillRect(canvas.width - fenceWidth, 0, fenceWidth, canvas.height);
      ctx.fillStyle = fenceHighlight;
      ctx.fillRect(canvas.width - 3, 0, 3, canvas.height);
      
      // Fence posts (vertical posts on top and bottom)
      for (let x = postSpacing; x < canvas.width; x += postSpacing) {
        // Top posts
        ctx.fillStyle = "#654321";
        ctx.fillRect(x - postWidth/2, 0, postWidth, fenceWidth + 5);
        ctx.fillStyle = fenceHighlight;
        ctx.fillRect(x - postWidth/2 + 1, 0, postWidth - 2, 2);
        
        // Bottom posts
        ctx.fillStyle = "#654321";
        ctx.fillRect(x - postWidth/2, canvas.height - fenceWidth - 5, postWidth, fenceWidth + 5);
        ctx.fillStyle = fenceHighlight;
        ctx.fillRect(x - postWidth/2 + 1, canvas.height - 2, postWidth - 2, 2);
      }
      
      // Fence posts (horizontal posts on left and right)
      for (let y = postSpacing; y < canvas.height; y += postSpacing) {
        // Left posts
        ctx.fillStyle = "#654321";
        ctx.fillRect(0, y - postWidth/2, fenceWidth + 5, postWidth);
        ctx.fillStyle = fenceHighlight;
        ctx.fillRect(0, y - postWidth/2 + 1, 2, postWidth - 2);
        
        // Right posts
        ctx.fillStyle = "#654321";
        ctx.fillRect(canvas.width - fenceWidth - 5, y - postWidth/2, fenceWidth + 5, postWidth);
        ctx.fillStyle = fenceHighlight;
        ctx.fillRect(canvas.width - 2, y - postWidth/2 + 1, 2, postWidth - 2);
      }
    }

    function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawBackground();
      drawFence();
      renderPlants(ctx, plants);
      animationFrame = requestAnimationFrame(loop);
    }

    loop();
    return () => cancelAnimationFrame(animationFrame);
  }, [plants]);

  function handleCanvasClick(e) {
    if (!onPlantClick) return;
    
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Get plant positions using the same calculation as renderPlants
    const positions = getPlantPositions(canvas.width, canvas.height);
    
    // Check if click is on any plant
    const clickedPlant = positions.find((pos, index) => {
      if (index >= plants.length) return false;
      const distance = Math.sqrt(
        Math.pow(x - pos.x, 2) + Math.pow(y - pos.y, 2)
      );
      return distance <= pos.radius;
    });
    
    if (clickedPlant) {
      const plantIndex = positions.indexOf(clickedPlant);
      if (plantIndex < plants.length) {
        const plant = plants[plantIndex];
        onPlantClick(plant.id);
      }
    }
  }

  return (
    <canvas 
      ref={canvasRef} 
      width={800} 
      height={480} 
      style={{ borderRadius: "8px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", cursor: "pointer" }}
      onClick={handleCanvasClick}
    />
  );
}
