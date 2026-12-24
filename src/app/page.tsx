import { ListaTarefas } from "@/components/ListaTarefas";
import { tarefas } from "@/data/tarefas";


export default function Home() {
  return (
    <main>
      <h1>Minha Lista de Tarefas</h1>

      <ListaTarefas tarefasIniciais={tarefas}/>
      
    </main>
  );
}
