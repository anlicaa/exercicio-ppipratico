import {useState} from 'react';

function Contador(){
    const [numero, SetNumero] = useState(0);

    return (
        <div><h3>Contador:{numero}</h3>
        <button onClick={() => SetNumero(numero + 1)}>+1
            </button>
        
        </div>
        )

}