import { useContadordeTarefas } from "./useContadordeTarefas";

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

        const resultado = useContadordeTarefas(listaTeste);

        expect(resultado.total).toBe(3);

        expect(resultado.concluidas).toBe(2);

        expect(resultado.pendentes).toBe(1);
    });
})