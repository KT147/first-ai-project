// GardenCanvas.jsx
import { useRef, useEffect, useContext } from 'react';
import { AppStateContext } from '../context/AppStateContext';
import { renderPlants } from './PlantRenderer';

const GardenCanvas = () => {
  const canvasRef = useRef(null);
  const { plants } = useContext(AppStateContext); // Consume plants from context

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');

    const renderLoop = () => {
      context.clearRect(0, 0, canvas.width, canvas.height);
      if (plants) {
        renderPlants(context, plants); // Check if plants is defined before rendering
      }
      requestAnimationFrame(renderLoop);
    };

    renderLoop();
  }, [plants]);

  return <canvas ref={canvasRef} width={800} height={600} />;
};

export default GardenCanvas;