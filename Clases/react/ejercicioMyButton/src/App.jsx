import './App.css'
import MyButton from './components/myButton.jsx'

function App() {

  return (
    <div>
      <MyButton name="Choose" message="Has seleccionado escoger" />
      <MyButton name="One" message="Has seleccionado 1" />
      <MyButton name="Option" message="Has seleccionado opcion" />
    </div>
  );

}

export default App;
