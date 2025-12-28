// PlantRenderer.js
export const renderPlants = (context, plants) => {
  if (!plants || plants.length === 0) return; // Early return if plants is undefined or empty

  plants.forEach(plant => {
    // Logic to draw the plant based on its growth state
    context.fillStyle = 'green'; // Example color for the plant
    context.fillRect(plant.x, plant.y, 10, 10); // Example representation, adjust as necessary
  });
};