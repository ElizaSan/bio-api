import { Link } from 'react-router-dom';

function AnimalCard({ animal }) {
  return (
    <article className="animal-card">
      <img
        src={`http://localhost:3000${animal.imageUrl}`}
        alt={animal.commonNames?.es}
        className="animal-card-image"
      />

      <h2>{animal.commonNames?.es}</h2>
      <p><em>{animal.scientificName}</em></p>
      <p>Grupo: {animal.group}</p>
      <p>Estado: {animal.conservationStatus?.name}</p>

      <Link to={`/animals/${animal.id}`}>
        Ver detalle
      </Link>
    </article>
  );
}

export default AnimalCard;