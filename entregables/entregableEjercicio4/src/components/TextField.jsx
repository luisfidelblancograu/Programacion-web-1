function TextField({ name = "", 
        placeHolder = "", 
        form, 
        requerido = true, 
        maxLongitud = 20,
        type = "text" 
        }) {

  const fieldKey = name // normalizar el name a una key válida para el registro (sin espacios)
  .toLowerCase() // a minúsculas
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '') // quitar acentos
  .replace(/\s+/g, '_') // reemplaza uno o más espacios en blanco por un guion bajo en una cadena.
  .replace(/[^a-z0-9_]/g, ''); // eliminar caracteres no alfanuméricos ni guiones bajos

  const { register, formState } = form;

  // Reglas de validación con mensajes para mostrar directamente
  // NOTA: La IA me ha sugerido esta mejora para facilitar la lectura del código y resulta mas facil de mantener asi.
  const validation = {
    required: {value: requerido, message: `El campo ${name} no puede estar vacío` },
    maxLength: { value: maxLongitud, message: `Ha sobrepasado el total de caracteres (${maxLongitud})` },
  };

  return (
    <div className="containerLabel">
      <label htmlFor={fieldKey}>{name}</label>
      <input
      type={type}
        id={fieldKey}
        placeholder={placeHolder}
        {...register(fieldKey, validation)}
      />

      {/* Mostrar mensaje de error específico si existe */}
      {formState.errors?.[fieldKey] && (
        <span style={{ color: 'red' }}>{formState.errors[fieldKey].message}</span>
      )}
    </div>
  );
}

export default TextField;
