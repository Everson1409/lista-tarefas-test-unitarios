import { render, screen, fireEvent, within } from "@testing-library/react";
import { ListaTarefas } from "./ListaTarefas";
import { tarefas } from "@/data/tarefas";

test("Verificar se a tarefa adicionada aparece na lista" , () =>{

    render(<ListaTarefas tarefasIniciais={tarefas}/>);

    fireEvent.change(
        screen.getByPlaceholderText("Digite uma nova tarefa"),
        {target:{value:"Aprender React"}}
    );

    fireEvent.click(
        screen.getByRole("button" , {name: "Adicionar tarefa"})
    );

    expect(
        screen.getByText("Aprender React")).toBeInTheDocument();
});

test("Verificar se uma tarefa desaparece da lista depois que clicamos em Excluir." , () => {

    render(<ListaTarefas tarefasIniciais={tarefas}/>);

    const tarefa = screen.getByText("Praticar TypeScript").closest("li");

    if (!tarefa) {
    throw new Error("Tarefa não encontrada");
}

    const botaoExcluir = within(tarefa).getByRole("button" , {name: "Excluir"});

    fireEvent.click(botaoExcluir);

    expect(screen.queryByText("Praticar TypeScript")).not.toBeInTheDocument();
})

test("Verificar se assim que o usuário clicar na tarefa, ela ficará riscada como concluida", () => {

    render(<ListaTarefas tarefasIniciais={tarefas}/>);

    const tarefa = screen.getByText("Praticar TypeScript");

    fireEvent.click(tarefa);

    expect(tarefa).toHaveStyle({ textDecoration: "line-through" });

})

test("Verificar se depois que o usuário realizar um novo click, a tarefa deixa de ser riscada", () => {

    render(<ListaTarefas tarefasIniciais={tarefas}/>);

    const tarefa = screen.getByText("Praticar TypeScript");

    fireEvent.click(tarefa);

    expect(tarefa).toHaveStyle({textDecoration: "line-through"});

    fireEvent.click(tarefa);

    expect(tarefa).toHaveStyle({textDecoration: "none"});

})

test("Verificar se os contadores são atualizados depois de concluir uma tarefa", () => {

    render(<ListaTarefas tarefasIniciais={tarefas}/>);

    const tarefa = screen.getByText("Praticar TypeScript");

    fireEvent.click(tarefa);

    expect(screen.getByText("Tarefas Concluidas = 2")).toBeInTheDocument();

    expect(screen.getByText("Tarefas Pendentes = 2")).toBeInTheDocument();

    expect(screen.getByText("Total de Tarefas = 4")).toBeInTheDocument();
})

test("Verificar se os contadores são atualizados depois de excluir uma tarefa", () => {

    render(<ListaTarefas tarefasIniciais={tarefas}/>);

    const tarefa = screen.getByText("Praticar TypeScript").closest("li");

    if (!tarefa) {
    throw new Error("Tarefa não encontrada");
}

    const botaoExcluir = within(tarefa).getByRole("button", {name: "Excluir"});

    fireEvent.click(botaoExcluir);

    expect(screen.queryByText("Praticar TypeScript")).not.toBeInTheDocument();

    expect(screen.getByText("Tarefas Concluidas = 1")).toBeInTheDocument();

    expect(screen.getByText("Tarefas Pendentes = 2")).toBeInTheDocument();

    expect(screen.getByText("Total de Tarefas = 3")).toBeInTheDocument();
})

test("Verificar se os contadores apresentam os valores corretos ao carregar a lista de tarefas", () => {

    render(<ListaTarefas tarefasIniciais={tarefas}/>);

    expect(screen.getByText("Tarefas Concluidas = 1")).toBeInTheDocument();
    expect(screen.getByText("Tarefas Pendentes = 3")).toBeInTheDocument();
    expect(screen.getByText("Total de Tarefas = 4")).toBeInTheDocument();
})

test("Não deve afetar outras tarefas ao concluir uma nova tarefa depois de excluir outra", () => {

    render(<ListaTarefas tarefasIniciais={tarefas}/>);

    const tarefa = screen.getByText("Praticar TypeScript").closest("li");

       if (!tarefa) {
    throw new Error("Tarefa não encontrada");
    }

    const botaoExcluir = within(tarefa).getByRole("button" , {name: "Excluir"});

    fireEvent.click(botaoExcluir);

    fireEvent.change(
    screen.getByPlaceholderText("Digite uma nova tarefa"),
    { target: { value: "Estudar Next.js" } }
    );

    fireEvent.click(
    screen.getByRole("button", { name: "Adicionar tarefa" })
    );

    const novaTarefa = screen.getByText("Estudar Next.js");

    fireEvent.click(novaTarefa);

    expect(novaTarefa).toHaveStyle({ textDecoration: "line-through" });

    expect(screen.getByText("Organizar o portfólio"))
    .toHaveStyle({ textDecoration: "line-through" });

}); 