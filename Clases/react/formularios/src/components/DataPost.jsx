
function DataPost() {
  const handleClick = () => {

    const body = {
      title: 'Prueba de título',
      body: 'Cuerpo del post',
      author: 'Antonio Robles'
    }

    fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {"Content-Type" : "application/json"},
      body: JSON.stringify(body)
    })
      .then((response) => response.json())
      .then((data) => console.log(data))
      .catch((error) => console.error(error));
  }

  return(
    <button onClick={handleClick}>Pulsa para POST</button>
  );
}

export default DataPost;