const arr = 
    [
  {
    title: "El Secreto de la Montaña",
    author: "Sofía López",
    year: 1998,
    price: 18.50
  },
  {
    title: "Sombras del Pasado",
    author: "Lucía Martínez",
    year: 2005,
    price: 22.99
  },
  {
    title: "Cuentos del Ocaso",
    author: "Javier Rodríguez",
    year: 2020,
    price: 25.00
  },
  {
    title: "La Última Puerta",
    author: "Elena Pérez",
    year: 2018,
    price: 13.00
  },
  {
    title: "Vientos del Desierto",
    author: "Fernando García",
    year: 2015,
    price: 20.75
  },
  {
    title: "El Viaje Infinito",
    author: "Miguel Sánchez",
    year: 2021,
    price: 30.00
  },
  {
    title: "El Secreto de la Montaña",
    author: "Sofía López",
    year: 1998,
    price: 16.99
  },
  {
    title: "Ecos de la Ciudad Perdida",
    author: "Manuel Díaz",
    year: 2008,
    price: 19.50
  },
  {
    title: "El Laberinto de Cristal",
    author: "Ana Fernández",
    year: 2000,
    price: 22.30
  },
  {
    title: "La Última Estrella",
    author: "Carlos Ramírez",
    year: 2012,
    price: 24.99
  },
  {
    title: "La Última Puerta",
    author: "Elena Pérez",
    year: 2018,
    price: 12.80
  },
  {
    title: "Vientos del Desierto",
    author: "Fernando García",
    year: 2015,
    price: 21.99
  },
  {
    title: "Ecos de la Ciudad Perdida",
    author: "Manuel Díaz",
    year: 2008,
    price: 18.00
  },
  {
    title: "El Laberinto de Cristal",
    author: "Ana Fernández",
    year: 2000,
    price: 23.50
  },
  {
    title: "Cuentos del Ocaso",
    author: "Javier Rodríguez",
    year: 2020,
    price: 26.20
  },
  {
    title: "El Viaje Infinito",
    author: "Miguel Sánchez",
    year: 2021,
    price: 28.99
  },
  {
    title: "Sombras del Pasado",
    author: "Lucía Martínez",
    year: 2005,
    price: 21.50
  },
  {
    title: "La Última Estrella",
    author: "Carlos Ramírez",
    year: 2012,
    price: 23.30
  },
  {
    title: "El Jardín Secreto",
    author: "Isabel Herrera",
    year: 2011,
    price: 17.80
  },
  {
    title: "El Jardín Secreto",
    author: "Isabel Herrera",
    year: 2011,
    price: 15.40
  }
]

function filterAndSort(books, ...titleBook) {
  return books.filter(value => titleBook.includes(value.title))
  .sort((book1, book2) => book1.price - book2.price)
  .map(libro => ({
    title: libro.title,
    author: libro.author
    })
  );
}