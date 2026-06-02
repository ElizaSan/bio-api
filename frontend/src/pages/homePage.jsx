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
    <main className="min-h-screen bg-slate-100 px-6 py-8 text-slate-900">
      <section className="mx-auto max-w-7xl">
        <header className="mb-8 rounded-3xl bg-gradient-to-br from-emerald-100 via-sky-100 to-white p-8 shadow-sm">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-emerald-700">
            API educativa de biodiversidad
          </p>

          <h1 className="mb-3 text-4xl font-black tracking-tight md:text-5xl">
            Enciclopedia de Animales
          </h1>

          <p className="max-w-3xl text-lg text-slate-600">
            Explora animales, hábitats, nombres científicos, alimentación y estados de conservación.
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="mb-6 grid gap-3 rounded-2xl bg-white p-4 shadow-sm md:grid-cols-[1fr_220px_220px_auto_auto]"
        >
          <input
            type="text"
            placeholder="Buscar animal..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500"
          />

          <select
            value={group}
            onChange={(event) => setGroup(event.target.value)}
            className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500"
          >
            <option value="">Todos los grupos</option>
            <option value="Mamífero">Mamíferos</option>
            <option value="Ave">Aves</option>
            <option value="Reptil">Reptiles</option>
            <option value="Anfibio">Anfibios</option>
            <option value="Insecto">Insectos</option>
            <option value="Molusco">Moluscos</option>
          </select>

          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500"
          >
            <option value="">Todos los estados</option>
            <option value="LC">Preocupación Menor</option>
            <option value="VU">Vulnerable</option>
            <option value="EN">En Peligro</option>
            <option value="CR">En Peligro Crítico</option>
            <option value="NE">No Evaluado</option>
          </select>

          <button
            type="submit"
            className="rounded-xl bg-slate-900 px-5 py-3 font-bold text-white hover:bg-slate-700"
          >
            Filtrar
          </button>

          <button
            type="button"
            onClick={handleClear}
            className="rounded-xl bg-slate-200 px-5 py-3 font-bold text-slate-700 hover:bg-slate-300"
          >
            Limpiar
          </button>
        </form>

        <p className="mb-5 font-bold text-slate-700">
          Resultados: {animals.length}
        </p>

        {loading && (
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            Cargando animales...
          </div>
        )}

        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 font-bold text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && animals.length === 0 && (
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            No se encontraron animales con esos filtros.
          </div>
        )}

        {!loading && !error && (
          <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {animals.map((animal) => (
              <AnimalCard key={animal.id} animal={animal} />
            ))}
          </section>
        )}
      </section>
    </main>
  );
}

export default HomePage;