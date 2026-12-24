import Home from "../page";
import { render, screen, fireEvent } from "@testing-library/react";


test("Verificar se o titulo e uma tarefa aparece quando a pagina é carregada", () => {

    render(<Home/>);

    expect(screen.getByText("Minha Lista de Tarefas")).toBeInTheDocument();
    expect(screen.getByText("Praticar TypeScript")).toBeInTheDocument();
})
