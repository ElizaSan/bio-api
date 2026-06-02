import { Link } from 'react-router-dom';

function AnimalCard({ animal }) {
  return (
    <article className="overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="bg-slate-50 p-4">
        <img
          src={`http://localhost:3000${animal.imageUrl}`}
          alt={animal.commonNames?.es}
          className="h-80 w-full rounded-2xl object-contain"
        />
      </div>

      <div className="p-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
            {animal.group}
          </span>

          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
            {animal.conservationStatus?.code}
          </span>
        </div>

        <h2 className="text-2xl font-black text-slate-900">
          {animal.commonNames?.es}
        </h2>

        <p className="mt-1 italic text-slate-500">
          {animal.scientificName}
        </p>

        <p className="mt-3 text-sm text-slate-600">
          Estado: {animal.conservationStatus?.name}
        </p>

        <Link
          to={`/animals/${animal.id}`}
          className="mt-5 inline-flex rounded-xl bg-slate-900 px-4 py-2 font-bold text-white hover:bg-slate-700"
        >
          Ver detalle
        </Link>
      </div>
    </article>
  );
}

export default AnimalCard;