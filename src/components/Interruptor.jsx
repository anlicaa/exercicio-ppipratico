import { useState } from "react";

function Interruptor() {
  const [ligado, setLigado] = useState(false);

  return (
    <div>
      <h3>{ligado ? "Ligado" : "Desligado"}</h3>
      <button onClick={() => setLigado(!ligado)}>
        Alternar
      </button>
    </div>
  );
}

export default Interruptor;