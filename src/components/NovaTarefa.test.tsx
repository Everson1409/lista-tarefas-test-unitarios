import { NovaTarefa } from "./NovaTarefa";
import { render, screen, fireEvent } from "@testing-library/react";

test("Deve adicionar uma tarefa ao clicar no botão" , () => {
 
    const adicionar = jest.fn();

    render( <NovaTarefa onAdicionar ={adicionar}/>);

    fireEvent.change(
        screen.getByPlaceholderText("Digite uma nova tarefa"),
        { target: {value: "Estudar TypeScript"} }
    );

    fireEvent.click(
        screen.getByRole("button", {name: "Adicionar tarefa"})
    ); 

    expect(adicionar).toHaveBeenCalledWith("Estudar TypeScript");
})

test("Não deve adicionar uma tarefa quando o campo estiver vazio" , () => {

    const adicionar = jest.fn();

    render(<NovaTarefa onAdicionar={adicionar}/>);

    fireEvent.click(
        screen.getByRole("button", {name: "Adicionar tarefa"})
    );

    expect(adicionar).not.toHaveBeenCalled();
})

test("Não deve adicionar uma tarefa contendo apenas espaços" , () => {

    const adicionar = jest.fn();

    render(<NovaTarefa onAdicionar={adicionar}/>);

    fireEvent.change(
        screen.getByPlaceholderText("Digite uma nova tarefa"),
       { target: {value: "     "} }
    );

    fireEvent.click(
        screen.getByRole("button", {name: "Adicionar tarefa"})
    );

    expect(adicionar).not.toHaveBeenCalled();

})

test("Deve limpar o campo depois de adicionar uma tarefa" , () => {

    const adicionar = jest.fn();

    render(<NovaTarefa onAdicionar={adicionar}/>)

    fireEvent.change(
        screen.getByPlaceholderText("Digite uma nova tarefa"),
        {target:{value: "Aprender React"}}
    );

    
    fireEvent.click(
        screen.getByRole("button", {name: "Adicionar tarefa"})
    );

    expect(screen.getByPlaceholderText("Digite uma nova tarefa")).toHaveValue("");
})

test("Deve exibir o botão de adicionar tarefa" ,() =>{

    const adicionarTarefa = jest.fn();

    render(<NovaTarefa onAdicionar={adicionarTarefa}/>)

    expect(screen.getByRole("button", {name: "Adicionar tarefa"})).toBeInTheDocument();

})

test("Verificar se o botão Adicionar tarefa esta habilitado" , () => {

    const adicionarTarefa = jest.fn();

    render(<NovaTarefa onAdicionar={adicionarTarefa}/>)

    expect(
        screen.getByRole("button", {name: "Adicionar tarefa"})).toBeEnabled()
    
});
