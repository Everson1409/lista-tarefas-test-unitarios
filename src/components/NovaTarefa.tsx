'use client'
import {useState} from 'react';

interface NovaTarefaProps {
    onAdicionar: (titulo: string) => void;
    }

export function NovaTarefa({onAdicionar} : NovaTarefaProps){

    const [novaTarefa ,setNovaTarefa] = useState("");

    

    return(
    <div>
        <form onSubmit={(e) => {e.preventDefault();
            if(!novaTarefa.trim()){
        return;
        }

        onAdicionar(novaTarefa);
        setNovaTarefa("");
    
        }}>

            <input type="text" placeholder="Digite uma nova tarefa"
            value={novaTarefa}
            onChange={(e) => setNovaTarefa(e.target.value)}
            />

            <button type='submit'>Adicionar tarefa</button>
        </form>
    </div>
    );
   
}