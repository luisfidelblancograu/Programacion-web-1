import {useForm} from "react-hook-form";
import TextField from "./TextField";

function FormInfoPersonal({setFormData, nextStep}) {

  const infoPersonalForm = useForm();

  const onSubmit = (data) => {
    console.log("Datos del formulario:", data);
    // data tiene { nombre: "...", apellidos: "...", email: "...", telefono: "...", password: "...", ... }
    setFormData(prev => ({ ...prev, ...data })); // mergea los valores del paso en formData global
    nextStep(); // avanzar al siguiente paso
  };

  return (
    <form onSubmit={infoPersonalForm.handleSubmit(onSubmit)}>
      <h2>Informacion Personal</h2>

      <TextField name="Nombre" form={infoPersonalForm} />
      <TextField name="Apellidos" form={infoPersonalForm} maxLongitud={30}/>
      <TextField name="Email" form={infoPersonalForm} />
      <TextField name="Telefono" form={infoPersonalForm} placeHolder="+34 600 000 000"/>
      <TextField name="Password" form={infoPersonalForm} maxLongitud={10} type="password"></TextField>

      <h2>Dirección</h2>

      <TextField name="Calle" form={infoPersonalForm} />
      <TextField name="Ciudad" form={infoPersonalForm} />
      <TextField name="Código Postal" form={infoPersonalForm} />
    

      <button type="submit">Siguiente</button>
      
    </form>
  );

}

export default FormInfoPersonal;