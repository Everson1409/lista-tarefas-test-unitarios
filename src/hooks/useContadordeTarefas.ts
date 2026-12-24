import type { Tarefa } from "@/data/tarefas";

 export function useContadordeTarefas(lista: Tarefa[]){

    const total = lista.length;

    const concluidas = lista.filter((tarefa) => tarefa.concluida === true).length;

    const pendentes = lista.filter((tarefa) => tarefa.concluida === false).length;

    return { total, concluidas, pendentes};

}
