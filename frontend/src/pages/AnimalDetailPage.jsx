import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../services/api';

function AnimalDetailPage() {

  const { id } = useParams();

  const [animal, setAnimal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

    useEffect(() => {
    async function fetchAnimal() {
        try {
        setLoading(true);
        setError('');

        const response = await api.get(`/animals/${id}`);
        setAnimal(response.data);
        } catch (error) {
        setError('No se encontró el animal solicitado.');
        } finally {
        setLoading(false);
        }
    }

    fetchAnimal();
    }, [id]);


    if (loading) {
    return (
        <main>
        <p className="state-message">Cargando animal...</p>
        </main>
    );
    }

    if (error) {
    return (
        <main>
        <Link to="/" className="back-link">← Volver</Link>

        <section className="error-card">
            <h1>Animal no encontrado</h1>
            <p>{error}</p>
        </section>
        </main>
    );
    }

  return (
    <main>

      <Link to="/" className="back-link">
        ← Volver
      </Link>

      <section className="detail-layout">

        <div className="detail-image-container">

          <img
            src={`http://localhost:3000${animal.imageUrl}`}
            alt={animal.commonNames?.es}
            className="detail-image"
          />

        </div>

        <div className="detail-info">

          <h1>{animal.commonNames?.es}</h1>

          <p className="scientific-name">
            {animal.scientificName}
          </p>

          <div className="detail-badges">

            <span className="badge">
              {animal.group}
            </span>

            <span className="badge">
              {animal.conservationStatus?.name}
            </span>

          </div>

          <div className="detail-section">
            <h2>Hábitat</h2>
            <p>{animal.habitat}</p>
          </div>

          <div className="detail-section">
            <h2>Dieta</h2>
            <p>{animal.diet}</p>
          </div>

          <div className="detail-section">
            <h2>Descripción</h2>
            <p>{animal.description}</p>
          </div>

          <div className="detail-section">
            <h2>Curiosidades</h2>
            <p>{animal.childFriendlyDescription}</p>
          </div>

        </div>

      </section>

    </main>
  );

}

export default AnimalDetailPage;