import animals from "./data";
import AnimalCard from "./Component/AnimalCard";
import "./App.css";

function App() {
  const showAdditionalData = (additional) => {
    const alertInformation = Object.entries(additional)
      .map(([key, value]) => `${key}: ${value}`)
      .join("\n");

    alert(alertInformation);
  };

  return (
    <div className="app">
      <h1>Animals</h1>

      <div className="animal-list">
        {animals.map((animal) => (
          <AnimalCard
            key={animal.name}
            name={animal.name}
            scientificName={animal.scientificName}
            size={animal.size}
            diet={animal.diet}
            image={animal.image}
            additional={animal.additional}
            showAdditional={showAdditionalData}
          />
        ))}
      </div>
    </div>
  );
}

export default App;