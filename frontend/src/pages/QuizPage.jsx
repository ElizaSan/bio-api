import { useEffect, useState } from 'react';
import api from '../services/api';

function QuizPage() {
  const [animal, setAnimal] = useState(null);

  async function fetchRandomAnimal() {
    const response = await api.get('/animals/random');
    setAnimal(response.data);
  }

  useEffect(() => {
    fetchRandomAnimal();
  }, []);

  if (!animal) {
    return <main>Cargando...</main>;
  }

  return (
    <main>
      <h1>Juego: Adivina el animal</h1>

      <section className="quiz-card">
        <img
          src={`http://localhost:3000${animal.imageUrl}`}
          alt="Animal para adivinar"
          className="quiz-image"
        />

        <h2>¿Qué animal es?</h2>

        <button onClick={() => alert(`Es: ${animal.commonNames?.es}`)}>
          Ver respuesta
        </button>

        <button onClick={fetchRandomAnimal}>
          Otro animal
        </button>
      </section>
    </main>
  );
}

export default QuizPage;