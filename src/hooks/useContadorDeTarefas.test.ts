import { useContadordeTarefas } from "./useContadorDeTarefas";
import { renderHook } from "@testing-library/react";

describe ("useContadordeTarefas", () => {

    test("Deve contar o total de tarefas", () => {

        const listaTeste = [
            {
                id: 1,
                titulo: "Estudar TypeScript",
                concluida: false
            } ,
            {
                id: 2,
                titulo: "Aprender Next-js",
                concluida : true
            },
            {
                id: 3,
                titulo: "Organizar o PortFólio",
                concluida: true
            }
        ]

        const { result } = renderHook(() => useContadordeTarefas(listaTeste));

        expect(result.current.total).toBe(3);
        expect(result.current.concluidas).toBe(2);
        expect(result.current.pendentes).toBe(1);
    });
})