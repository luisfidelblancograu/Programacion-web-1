import {useState} from "react";
import TextField from "./TextField";

import FormInfoPersonal from "./FormInfoPersonal";
import FormPreferences from "./FormPreferences";
import FormBank from "./FormBank";

function FormularioRegistro() {
  // Opción B: guardar el objeto completo y pasarlo a componentes hijos
  const [formData, setFormData] = useState({});
  const [step, setStep] = useState(1);

  const nextStep = () => {
    setStep(step + 1);
  };

  const prevStep = () => {
    setStep(step - 1);
  }


  return (
    <>
      {step === 1 && <FormInfoPersonal setFormData={setFormData} nextStep={nextStep} />}
      {step === 2 && <FormPreferences setFormData={setFormData} nextStep={nextStep} prevStep={prevStep}/>}
      {step === 3 && <FormBank formData={formData} prevStep={prevStep}/>}
    </>
  );
}

export default FormularioRegistro;
