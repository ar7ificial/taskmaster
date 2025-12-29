import { prisma } from "@/lib/prisma"; 
import { createTask, deleteTask, toggleTask } from "./actions";

export default async function Home() {
  // 1. Busca as tarefas no banco de dados (ordenadas por data)
  const tasks = await prisma.task.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    // Fundo escuro (gray-950) que ocupa toda a altura da tela (min-h-screen)
    <main className="min-h-screen bg-gray-950 text-gray-100 flex flex-col items-center py-10 px-4">
      
      {/* --- CABEÇALHO --- */}
      <h1 className="text-4xl font-extrabold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">
        TaskMaster
      </h1>

      {/* --- FORMULÁRIO DE ADICIONAR --- */}
      <div className="w-full max-w-lg bg-gray-900 p-6 rounded-2xl shadow-xl border border-gray-800 mb-8">
        <form action={createTask} className="flex gap-3">
          <input
            type="text"
            name="title"
            placeholder="Qual a próxima missão?"
            className="flex-1 bg-gray-800 text-white placeholder-gray-500 p-4 rounded-xl border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            required
            autoComplete="off"
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-4 rounded-xl transition-colors shadow-lg shadow-blue-900/20"
          >
            Adicionar
          </button>
        </form>
      </div>

      {/* --- LISTA DE TAREFAS --- */}
      <ul className="w-full max-w-lg space-y-3">
        {tasks.map((task) => (
          <li
            key={task.id}
            className={`flex items-center justify-between p-4 rounded-xl border transition-all duration-300 ${
              task.isCompleted
                ? "bg-gray-900/50 border-gray-800 opacity-50"
                : "bg-gray-900 border-gray-700 hover:border-gray-600"
            }`}
          >
            {/* Lado Esquerdo: Checkbox + Texto */}
            <div className="flex items-center gap-4">
              <form action={toggleTask}>
                <input type="hidden" name="id" value={task.id} />
                <input
                  type="hidden"
                  name="isCompleted"
                  value={String(task.isCompleted)}
                />
                <button
                  type="submit"
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                    task.isCompleted
                      ? "bg-green-500 border-green-500 text-black"
                      : "border-gray-500 hover:border-blue-400"
                  }`}
                >
                  {task.isCompleted && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="w-4 h-4"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </button>
              </form>

              <span
                className={`text-lg ${
                  task.isCompleted ? "line-through text-gray-500" : "text-gray-200"
                }`}
              >
                {task.title}
              </span>
            </div>

            {/* Lado Direito: Botão Deletar */}
            <form action={deleteTask}>
              <input type="hidden" name="id" value={task.id} />
              <button
                type="submit"
                className="text-gray-500 hover:text-red-400 p-2 rounded-lg hover:bg-red-900/20 transition-colors"
                title="Excluir tarefa"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                  />
                </svg>
              </button>
            </form>
          </li>
        ))}

        {/* Mensagem se lista vazia */}
        {tasks.length === 0 && (
          <div className="text-center text-gray-600 mt-10">
            <p className="text-xl mb-2">Nada por aqui... 😴</p>
            <p className="text-sm">Adicione uma tarefa para começar!</p>
          </div>
        )}
      </ul>
    </main>
  );
}
