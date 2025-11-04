import { useForm } from 'react-hook-form';

function FormBank({setFormData, nextStep, prevStep}){
  const preferencesForm = useForm();

  const onSubmit = (data) => {
    console.log("Datos del formulario:", data);
    setFormData(prev => ({ ...prev, ...data })); // mergea los valores del paso en formData global
    nextStep(); // avanzar al siguiente paso
  };

  return (
    <form onSubmit={preferencesForm.handleSubmit(onSubmit)}>
      <div className="clase-ejercicio">
        <label>Tipo</label>
        <select
          {...preferencesForm.register("tipo", {
            required: "Tipo es requerido",
          })}
        >
          <option value="">Selecciona una opción</option>
          <option value="cardio">Cardio</option>
          <option value="fuerza">Fuerza</option>
          <option value="funcional">Funcional</option>
          <option value="yoga">Yoga y Pilates</option>
          <option value="mixto">Mixto</option>
        </select>
        {preferencesForm.errors?.tipo && <p>{preferencesForm.errors.tipo.message}</p>}
      </div>

      <label>Horario Preferido</label>
      <div className="checkbox-group">
        <label className="checkbox-label">
          <input type="checkbox" value="mañana" {...preferencesForm.register('horarios')} />
          <span>Mañana (6:00 - 12:00)</span>
        </label>
        <label className="checkbox-label">
          <input type="checkbox" value="tarde" {...preferencesForm.register('horarios')} />
          <span>Tarde (12:00 - 18:00)</span>
        </label>
        <label className="checkbox-label">
          <input type="checkbox" value="noche" {...preferencesForm.register('horarios')} />
          <span>Noche (18:00 - 22:00)</span>
        </label>
      </div>

      <div className="button-group">
        <button type="button" onClick={prevStep} className="btn-secondary">
          Atrás
        </button>
        <button type="submit" className="btn-primary">
          Siguiente
        </button>
      </div>
    </form>
  );
};

export default FormBank;