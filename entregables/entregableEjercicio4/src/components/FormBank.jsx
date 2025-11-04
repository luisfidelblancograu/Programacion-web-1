import {useForm} from "react-hook-form";
import TextField from "./TextField";

function FormBank({formData, prevStep}) {

  const bankForm = useForm();

  const onSubmit = async (data) => {
    // Merge de todos los campos (padre + paso actual)
    const payload = { ...formData, ...data };
    console.log("Payload a enviar:", payload);

    try {
      // Ejemplo de URL random / de prueba:
      const url = 'https://jsonplaceholder.typicode.com/posts';

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const result = await res.json();
      console.log('Respuesta del servidor:', result);

      alert('Formulario enviado correctamente.');
    } catch (err) {
      console.error('Error enviando formulario:', err);
      alert('Error al enviar el formulario. Revisa la consola.');
    }
  };

  return (
    <form onSubmit={bankForm.handleSubmit(onSubmit)}>
      
      <h2>Cuenta Bancaria</h2>
      <TextField name="Número de Tarjeta" form={bankForm} placeHolder="XXXX XXXX XXXX XXXX"/>
      <TextField name="Fecha de Vencimiento" form={bankForm} placeHolder="MM/YY"/>
      <TextField name="CVV" form={bankForm} placeHolder="XXX"/>

        <div className="button-group">
          <button type="button" onClick={prevStep} className="btn-secondary">
            Atrás
          </button>
          <button type="submit" className="btn-primary">
            Enviar
          </button>
        </div>
    
    </form>
  );

}

export default FormBank;