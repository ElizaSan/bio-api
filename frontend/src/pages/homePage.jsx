import { useEffect, useState } from 'react';
import api from '../services/api';
import AnimalCard from '../components/AnimalCard';

function HomePage() {
  const [animals, setAnimals] = useState([]);
  const [search, setSearch] = useState('');
  const [group, setGroup] = useState('');
  const [status, setStatus] = useState('');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function fetchAnimals() {
    try {
      setLoading(true);
      setError('');

      const response = await api.get('/animals', {
        params: {
          search: search || undefined,
          group: group || undefined,
          status: status || undefined
        }
      });

      setAnimals(response.data);
    } catch (error) {
      setError('No se pudieron cargar los animales.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchAnimals();
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    fetchAnimals();
  }

  function handleClear() {
    setSearch('');
    setGroup('');
    setStatus('');

    api.get('/animals').then((response) => {
      setAnimals(response.data);
    });
  }

  return (
    <main>
      <header className="hero">
        <p className="eyebrow">API educativa de biodiversidad</p>
        <h1>Enciclopedia de Animales</h1>
        <p>
          Explora animales, hábitats, nombres científicos y estados de conservación.
        </p>
      </header>

      <form className="filters" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Buscar animal..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select value={group} onChange={(event) => setGroup(event.target.value)}>
          <option value="">Todos los grupos</option>
          <option value="Mamífero">Mamíferos</option>
          <option value="Ave">Aves</option>
          <option value="Reptil">Reptiles</option>
          <option value="Anfibio">Anfibios</option>
          <option value="Insecto">Insectos</option>
          <option value="Molusco">Moluscos</option>
        </select>

        <select value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="">Todos los estados</option>
          <option value="LC">Preocupación Menor</option>
          <option value="VU">Vulnerable</option>
          <option value="EN">En Peligro</option>
          <option value="CR">En Peligro Crítico</option>
          <option value="NE">No Evaluado</option>
        </select>

        <button type="submit">Filtrar</button>
        <button type="button" onClick={handleClear}>Limpiar</button>
      </form>

      <p className="results-count">
        Resultados: {animals.length}
      </p>

      {loading && (
        <p className="state-message">
          Cargando animales...
        </p>
      )}

      {error && (
        <p className="error-message">
          {error}
        </p>
      )}

      {!loading && !error && animals.length === 0 && (
        <p className="state-message">
          No se encontraron animales con esos filtros.
        </p>
      )}

      {!loading && !error && (
        <section className="animals-grid">

          {animals.map((animal) => (
            <AnimalCard
              key={animal.id}
              animal={animal}
            />
          ))}

        </section>
      )}
    </main>
  );
}

export default HomePage;