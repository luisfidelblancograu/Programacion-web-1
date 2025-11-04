function DataDelete() {
  async function deleteData() {
    try {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/posts/1',
        { 
          method: 'DELETE', 
        }
      );
      const data = await response.json();
      console.log(data);
    } 
    catch (error) {
      console.error('Error deleting data:', error); 
    }
  }
  const handleClick = () => deleteData();
  return (
    <div>
      <button onClick={handleClick}>Pulsa para DELETE</button>
    </div>
  );
}
export default DataDelete;