import { useEffect, useState } from "react";


function PeopleList() {

  const [people, setPeople] = useState([]);

  useEffect(() => {
    fetch("https://swapi.dev/api/people")
      .then((response) => response.json())
      .then((data) => setPeople(data.results))
      .catch((error) => {
        console.error("Error fetching data:", error);
        // setError(true);
      })
  }, []); // Esto cargara solo una vez al carga
  // 
  let listPeople = null;

  if (people.length > 0) {
    listPeople = people.map(person => (
      <div className="person">
        <h3>{person.name}</h3>
        <p>Año Nacimiento: {person.birth_year}</p>
        <p>Núm. Películas: {person.films.length}</p>
      </div>
      )
    )
}
  return (
    <div className="people">
      {listPeople}
    </div>
  );
    

}

export default PeopleList;