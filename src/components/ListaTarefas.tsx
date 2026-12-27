'use client'
import { useState, useRef } from "react";
import { NovaTarefa } from "./NovaTarefa";
import { useContadordeTarefas } from "@/hooks/useContadorDeTarefas";
import type { Tarefa } from "@/data/tarefas";

interface ListaTarefasProps {
    tarefasIniciais: Tarefa[];
}

export function ListaTarefas({tarefasIniciais}: ListaTarefasProps) {

    const [lista ,setLista] = useState(tarefasIniciais);
    const proximoId = useRef(
    Math.max(0, ...tarefasIniciais.map((tarefa) => tarefa.id)) + 1
);
    const contagem = useContadordeTarefas(lista);

    function adicionarTarefa(titulo: string){

        const id = proximoId.current;
        proximoId.current += 1;

        setLista((listaAtual) =>[
            ...listaAtual,
            {
            id: id, titulo, concluida: false
            }
        ])
    }

    function concluirTarefa(id: number){

    setLista((listaAtual) => listaAtual.map((tarefa) => {

    if(tarefa.id === id){
        return {...tarefa, concluida: !tarefa.concluida};
    }
    else{
        return tarefa
    };
    })
    );
   }

   function excluirTarefa(id: number){
    setLista((listaAtual) => listaAtual.filter((tarefa) => tarefa.id !== id))
   }

    return(
        <div>
            <h2>Minhas tarefas</h2>

            <p>Total de Tarefas = {contagem.total}</p>

            <p>Tarefas Concluidas = {contagem.concluidas}</p>

            <p>Tarefas Pendentes = {contagem.pendentes}</p>

            <NovaTarefa onAdicionar = {adicionarTarefa}/>
            <ul>
                {lista.map((tarefa) => {
             return <li key={tarefa.id}
                    onClick={() => concluirTarefa(tarefa.id)}
                    style={{cursor: "pointer",
                        textDecoration: tarefa.concluida ? "line-through" : "none"
                    }}
                    >{tarefa.titulo}
                    <button type="button"
                    onClick={(e) =>{ 
                        e.stopPropagation();
                        excluirTarefa(tarefa.id);
                    }}
                    >Excluir</button>
                    </li>
                })}
            </ul>
        </div>

    )

}

