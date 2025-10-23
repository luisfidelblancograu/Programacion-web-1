function MyButton({name, message}) {

  const interaccion = () => {
    alert(message);
  }

  // const interaccion2 = (message) => { alert(message); }

  return (<button onClick={interaccion}>{name}</button>);

}



export default MyButton;