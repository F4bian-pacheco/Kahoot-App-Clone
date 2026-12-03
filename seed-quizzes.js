// Script para insertar quizzes de ejemplo en la base "quiz"
// Ejecutar: docker exec -i kahoot-mongodb mongosh quiz < seed-quizzes.js

use("quiz");

db.quizzes.drop();
print("Colección 'quizzes' limpiada.");

const quizzes = [
  {
    name: "Programación Básica",
    questions: [
      {
        id: "prog-q1",
        name: "¿Qué lenguaje se usa más en desarrollo web frontend?",
        time: 30,
        choices: [
          { id: "prog-q1-c1", name: "JavaScript", correct: true },
          { id: "prog-q1-c2", name: "C++", correct: false },
          { id: "prog-q1-c3", name: "Rust", correct: false },
          { id: "prog-q1-c4", name: "COBOL", correct: false },
        ],
      },
      {
        id: "prog-q2",
        name: "¿Qué significa 'HTML'?",
        time: 20,
        choices: [
          { id: "prog-q2-c1", name: "HyperText Markup Language", correct: true },
          { id: "prog-q2-c2", name: "High Tech Modern Language", correct: false },
          { id: "prog-q2-c3", name: "Home Tool Markup Language", correct: false },
          { id: "prog-q2-c4", name: "Hyperlink Text Management Language", correct: false },
        ],
      },
      {
        id: "prog-q3",
        name: "¿Qué método agrega un elemento al final de un array en JavaScript?",
        time: 25,
        choices: [
          { id: "prog-q3-c1", name: "push()", correct: true },
          { id: "prog-q3-c2", name: "pop()", correct: false },
          { id: "prog-q3-c3", name: "shift()", correct: false },
          { id: "prog-q3-c4", name: "append()", correct: false },
        ],
      },
    ],
  },
  {
    name: "Geografía Mundial",
    questions: [
      {
        id: "geo-q1",
        name: "¿Cuál es la capital de Australia?",
        time: 20,
        choices: [
          { id: "geo-q1-c1", name: "Canberra", correct: true },
          { id: "geo-q1-c2", name: "Sídney", correct: false },
          { id: "geo-q1-c3", name: "Melbourne", correct: false },
          { id: "geo-q1-c4", name: "Perth", correct: false },
        ],
      },
      {
        id: "geo-q2",
        name: "¿Cuál es el río más largo del mundo?",
        time: 25,
        choices: [
          { id: "geo-q2-c1", name: "Amazonas", correct: true },
          { id: "geo-q2-c2", name: "Nilo", correct: false },
          { id: "geo-q2-c3", name: "Yangtsé", correct: false },
          { id: "geo-q2-c4", name: "Misisipi", correct: false },
        ],
      },
      {
        id: "geo-q3",
        name: "¿Qué país tiene más habitantes?",
        time: 20,
        choices: [
          { id: "geo-q3-c1", name: "India", correct: true },
          { id: "geo-q3-c2", name: "China", correct: false },
          { id: "geo-q3-c3", name: "Estados Unidos", correct: false },
          { id: "geo-q3-c4", name: "Indonesia", correct: false },
        ],
      },
    ],
  },
  {
    name: "Ciencia General",
    questions: [
      {
        id: "cien-q1",
        name: "¿Cuál es el elemento químico más abundante en el universo?",
        time: 25,
        choices: [
          { id: "cien-q1-c1", name: "Hidrógeno", correct: true },
          { id: "cien-q1-c2", name: "Oxígeno", correct: false },
          { id: "cien-q1-c3", name: "Carbono", correct: false },
          { id: "cien-q1-c4", name: "Helio", correct: false },
        ],
      },
      {
        id: "cien-q2",
        name: "¿Cuántos planetas hay en el Sistema Solar?",
        time: 20,
        choices: [
          { id: "cien-q2-c1", name: "8", correct: true },
          { id: "cien-q2-c2", name: "9", correct: false },
          { id: "cien-q2-c3", name: "7", correct: false },
          { id: "cien-q2-c4", name: "10", correct: false },
        ],
      },
      {
        id: "cien-q3",
        name: "¿Qué parte de la célula contiene el material genético?",
        time: 25,
        choices: [
          { id: "cien-q3-c1", name: "Núcleo", correct: true },
          { id: "cien-q3-c2", name: "Mitocondria", correct: false },
          { id: "cien-q3-c3", name: "Ribosoma", correct: false },
          { id: "cien-q3-c4", name: "Membrana", correct: false },
        ],
      },
    ],
  },
  {
    name: "Cultura Pop",
    questions: [
      {
        id: "pop-q1",
        name: "¿Quién pintó la Mona Lisa?",
        time: 20,
        choices: [
          { id: "pop-q1-c1", name: "Leonardo da Vinci", correct: true },
          { id: "pop-q1-c2", name: "Miguel Ángel", correct: false },
          { id: "pop-q1-c3", name: "Rafael", correct: false },
          { id: "pop-q1-c4", name: "Donatello", correct: false },
        ],
      },
      {
        id: "pop-q2",
        name: "¿En qué año se estrenó la primera película de Harry Potter?",
        time: 25,
        choices: [
          { id: "pop-q2-c1", name: "2001", correct: true },
          { id: "pop-q2-c2", name: "1999", correct: false },
          { id: "pop-q2-c3", name: "2003", correct: false },
          { id: "pop-q2-c4", name: "1997", correct: false },
        ],
      },
      {
        id: "pop-q3",
        name: "¿Qué banda lanzó el álbum 'Abbey Road'?",
        time: 20,
        choices: [
          { id: "pop-q3-c1", name: "The Beatles", correct: true },
          { id: "pop-q3-c2", name: "The Rolling Stones", correct: false },
          { id: "pop-q3-c3", name: "Queen", correct: false },
          { id: "pop-q3-c4", name: "Pink Floyd", correct: false },
        ],
      },
    ],
  },
];

db.quizzes.insertMany(quizzes);

print(`Se insertaron ${quizzes.length} quizzes.`);
print("Quizzes creados:");
db.quizzes.find({}, { name: 1, "questions": 1 }).forEach(q => {
  print(`- ${q.name} (${q.questions.length} preguntas)`);
});
