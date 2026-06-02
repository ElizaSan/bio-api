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
      <main className="min-h-screen bg-slate-100 p-8">
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          Cargando animal...
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-slate-100 p-8">
        <Link to="/" className="mb-6 inline-block font-bold text-blue-600">
          ← Volver
        </Link>

        <section className="rounded-3xl border-l-8 border-red-600 bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-black">Animal no encontrado</h1>
          <p className="mt-3 text-slate-600">{error}</p>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 px-6 py-8 text-slate-900">
      <section className="mx-auto max-w-7xl">
        <Link to="/" className="mb-6 inline-block font-bold text-blue-600 hover:text-blue-800">
          ← Volver
        </Link>

        <section className="grid gap-8 lg:grid-cols-[420px_1fr]">
          <div className="rounded-3xl bg-white p-5 shadow-sm">
            <img
              src={`http://localhost:3000${animal.imageUrl}`}
              alt={animal.commonNames?.es}
              className="w-full rounded-2xl object-contain"
            />
          </div>

          <article className="rounded-3xl bg-white p-8 shadow-sm">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-emerald-700">
              Ficha del animal
            </p>

            <h1 className="text-5xl font-black tracking-tight">
              {animal.commonNames?.es}
            </h1>

            <p className="mt-2 text-xl italic text-slate-500">
              {animal.scientificName}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-full bg-emerald-100 px-4 py-2 font-bold text-emerald-700">
                {animal.group}
              </span>

              <span className="rounded-full bg-amber-100 px-4 py-2 font-bold text-amber-700">
                {animal.conservationStatus?.name}
              </span>

              <span className="rounded-full bg-sky-100 px-4 py-2 font-bold text-sky-700">
                {animal.diet}
              </span>
            </div>

            <div className="mt-8 grid gap-6">
              <section>
                <h2 className="text-2xl font-black">Hábitat</h2>
                <p className="mt-2 leading-7 text-slate-600">{animal.habitat}</p>
              </section>

              <section>
                <h2 className="text-2xl font-black">Descripción</h2>
                <p className="mt-2 leading-7 text-slate-600">{animal.description}</p>
              </section>

              <section className="rounded-2xl bg-emerald-50 p-5">
                <h2 className="text-2xl font-black text-emerald-900">Curiosidades</h2>
                <p className="mt-2 leading-7 text-emerald-800">
                  {animal.childFriendlyDescription}
                </p>
              </section>
            </div>
          </article>
        </section>
      </section>
    </main>
  );
}

export default AnimalDetailPage;