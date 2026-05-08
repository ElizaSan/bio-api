const fs = require('fs');
const path = require('path');
const { XMLParser } = require('fast-xml-parser');

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@_'
});

const animalsPath = path.join(__dirname, '../data/animals');

function getAllAnimals() {
  const files = fs.readdirSync(animalsPath);

  const animals = files.map((file) => {
    const xmlData = fs.readFileSync(
      path.join(animalsPath, file),
      'utf-8'
    );

    const parsed = parser.parse(xmlData);

    return normalizeAnimal(parsed.animal);
  });

  return animals;
}

function getAnimalById(id) {
  const animals = getAllAnimals();

  return animals.find((animal) => animal.id === id);
}

function getRandomAnimal() {
  const animals = getAllAnimals();

  const randomIndex = Math.floor(Math.random() * animals.length);

  return animals[randomIndex];
}

function normalizeAnimal(animal) {
  return {
    id: animal['@_id'],
    scientificName: animal.scientificName,
    commonNames: {
      es: Array.isArray(animal.commonNames.name)
        ? animal.commonNames.name.find((name) => name['@_lang'] === 'es')?.['#text']
        : animal.commonNames.name?.['#text'],
      en: Array.isArray(animal.commonNames.name)
        ? animal.commonNames.name.find((name) => name['@_lang'] === 'en')?.['#text']
        : null
    },
    group: animal.group,
    habitat: animal.habitat,
    conservationStatus: {
      code: animal.conservationStatus?.['@_code'],
      name: animal.conservationStatus?.['#text'] || animal.conservationStatus
    },
    diet: animal.diet,
    description: animal.description,
    childFriendlyDescription: animal.childFriendlyDescription,
    imageUrl: animal.imageUrl
  };
}


function searchAnimals(query) {
  const animals = getAllAnimals();
  const normalizedQuery = query.toLowerCase();

  return animals.filter((animal) => {
    return (
      animal.scientificName?.toLowerCase().includes(normalizedQuery) ||
      animal.commonNames?.es?.toLowerCase().includes(normalizedQuery) ||
      animal.commonNames?.en?.toLowerCase().includes(normalizedQuery) ||
      animal.group?.toLowerCase().includes(normalizedQuery)
    );
  });
}

function filterAnimals(filters) {
  const animals = getAllAnimals();

  return animals.filter((animal) => {
    const matchesGroup = filters.group
      ? animal.group?.toLowerCase() === filters.group.toLowerCase()
      : true;

    const matchesStatus = filters.status
      ? animal.conservationStatus?.code?.toLowerCase() === filters.status.toLowerCase()
      : true;

    return matchesGroup && matchesStatus;
  });
}


module.exports = {
  getAllAnimals,
  getAnimalById,
  getRandomAnimal,
  searchAnimals,
  filterAnimals,
};