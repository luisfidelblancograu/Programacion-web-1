import { useEffect, useState } from "react";

fucntion Mensaje() {

  const [num, setNum] = useState(0);
  const [mensaje, setMensaje] = useState("Mensaje inicial");


  useEffect(() => {
    console.log(`${num} useEffect`);
  }, [mensaje, num]); // Esto se ejecutara cuando cambie mensaje o num

  /*
  useEffect(() => {
    console.log(`${num} useEffect`);
  }, []); // Esto cargara solo una vez al cargar la pagina
  
  */

  return(
    <></>
  );

}