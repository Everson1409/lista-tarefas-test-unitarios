

     export interface Tarefa {
    id: number,
    titulo: string,
    concluida: boolean
}

export const tarefas: Tarefa[] = [
    {
        id: 1,
        titulo: "Praticar TypeScript",
        concluida: false
    },
    {
        id: 2,
        titulo: "Estudar JavaScript",
        concluida: false
    },
    {
        id: 3,
        titulo: "Assistir aula de Next.js",
        concluida: false
    },
    {
        id: 4, 
        titulo: "Organizar o portfólio",
        concluida: true
    }
];

