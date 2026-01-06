🌱 Productivity Garden

Productivity Garden is a gamified task management web application where tasks grow into plants over time. Completing tasks rewards the user with collectible items, encouraging consistent productivity through visual feedback and rewards.

The project is built with React and uses the HTML Canvas API for rendering an animated garden.

✨ Features

🌿 Growing Tasks
Tasks are represented as plants that visually grow over time.

🎨 Animated Garden Canvas
A custom-rendered garden using <canvas> with grass, fences, and plant growth stages.

🌱 Seed Bank
Add (plant) new tasks into the garden.

🎁 Surprise Box System
Completing tasks adds them to a surprise box that grants random collectibles.

🧺 Collectibles & Rarity System
35 unique collectible items with rarity levels:

Common

Uncommon

Rare

Epic

📊 Plant Growth Stages

Seed

Seedling

Growing

Mature

Flowering

📖 Plantdex & Inventory

View harvested plants

Track collected and missing collectibles

💾 Persistent State

All data is saved in localStorage

Versioned storage with automatic reset on schema change

🧱 Project Structure
src/
├── canvas/
│   └── GardenCanvas.jsx        # Canvas rendering logic for the garden
├── components/
│   ├── TodoList.jsx
│   ├── SeedBank.jsx
│   ├── SurpriseBox.jsx
│   ├── MissingCollectibles.jsx
│   ├── TodoDetailModal.jsx
│   ├── Collectible.jsx
│   ├── CollectibleNotification.jsx
│   ├── Inventory.jsx
│   ├── Plantdex.jsx
│   └── UI components
├── data/
│   └── collectibles.js        # Collectible definitions & random generator
├── hooks/
│   └── useLocalStorage.js     # Versioned localStorage hook
├── context/
│   └── AppStateContext.js
├── App.jsx
└── index.jsx

🖼️ Garden Rendering

The garden is rendered using the Canvas API:

Dynamic background with gradients and texture

Fence drawn around the garden

Fixed grid layout (5×3, max 15 plants)

Click detection based on calculated plant positions

Plants rendered based on growth value (0–8)

Plant positions are calculated consistently for both:

Rendering

Mouse click detection

🎮 Game Mechanics
Plant Growth

Plants automatically grow every 2 seconds

Growth is capped at stage 8

Visual representation updates dynamically

Task Completion

Completing a task:

Removes it from the garden

Adds it to the Surprise Box

Surprise Box

Each completed task can be opened

Opening grants a random collectible

Randomness is weighted by rarity

🎁 Collectibles

35 total collectibles

Weighted drop chances:

Common: 40%

Uncommon: 30%

Rare: 20%

Epic: 10%

Users can:

View collected items

Track missing collectibles

See rarity statistics

🛠️ Technologies Used

React

HTML Canvas API

CSS

LocalStorage

JavaScript (ES6+)

🚀 Running the Project
npm install
npm run dev


Then open the app in your browser (usually at http://localhost:5173).

📌 Notes

Maximum of 15 active plants at a time

Data is persisted locally per browser

No backend required

📄 License

This project is for educational purposes.