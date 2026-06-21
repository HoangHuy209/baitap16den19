import PropTypes from "prop-types";
import "./AnimalCard.css";

export default function AnimalCard({
  name,
  scientificName,
  size,
  diet,
  image,
  additional,
  showAdditional,
}) {
  return (
    <div className="animal-card">
      <img className="animal-image" src={image} alt={name} />

      <div className="animal-content">
        <h2>{name}</h2>

        <div className="animal-info">
          <p>Scientific Name: {scientificName}</p>
          <p>{size} kg</p>
          <p>{diet.join(", ")}.</p>
        </div>

        <button className="more-button" onClick={() => showAdditional(additional)}>
          More Info
        </button>
      </div>
    </div>
  );
}

AnimalCard.propTypes = {
  additional: PropTypes.shape({
    link: PropTypes.string,
    notes: PropTypes.string,
  }),
  diet: PropTypes.arrayOf(PropTypes.string).isRequired,
  image: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  scientificName: PropTypes.string.isRequired,
  showAdditional: PropTypes.func.isRequired,
  size: PropTypes.number.isRequired,
};

AnimalCard.defaultProps = {
  additional: {
    notes: "No Additional Information",
    link: "No Additional Information",
  },
};