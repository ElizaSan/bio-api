const express = require('express');
const cors = require('cors');

const {
  getAllAnimals,
  getAnimalById,
  getRandomAnimal,
  searchAnimals,
  filterAnimals,
} = require('./services/animalService');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/images', express.static('public/images'));

app.get('/', (req, res) => {
  res.json({
    message: 'API Enciclopedia de Seres Vivos',
    version: '1.0.0'
  });
});

app.get('/api/v1/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'bio-api'
  });
});

app.get('/api/v1/animals', (req, res) => {
  try {

    const { search, group, status } = req.query;

    let animals = getAllAnimals();

    if (search) {
      animals = animals.filter((animal) =>
        animal.commonNames.es
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    }

    if (group) {
      animals = animals.filter((animal) =>
        animal.group.toLowerCase() === group.toLowerCase()
      );
    }

    if (status) {
      animals = animals.filter((animal) =>
        animal.conservationStatus.code.toLowerCase() === status.toLowerCase()
      );
    }

    res.json(animals);

  } catch (error) {

    res.status(500).json({
      error: 'Error leyendo animales'
    });

  }
});

app.get('/api/v1/animals/random', (req, res) => {
  try {
    const animal = getRandomAnimal();
    res.json(animal);
  } catch (error) {
    res.status(500).json({
      error: 'Error obteniendo animal aleatorio'
    });
  }
});

app.get('/api/v1/animals/:id', (req, res) => {
  try {
    const { id } = req.params;
    const animal = getAnimalById(id);

    if (!animal) {
      return res.status(404).json({
        error: 'Animal no encontrado'
      });
    }

    res.json(animal);
  } catch (error) {
    res.status(500).json({
      error: 'Error obteniendo animal'
    });
  }
});


app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});