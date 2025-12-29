// app/actions.ts
'use server' // Obrigatório para dizer que isso roda no servidor

import { revalidatePath } from 'next/cache'
import { prisma } from '@/lib/prisma' // <--- Importamos do nosso novo arquivo

// 1. Criar Tarefa
export async function createTask(formData: FormData) {
  const title = formData.get('title') as string

  // Se o usuário tentar enviar vazio, a gente ignora
  if (!title || title.trim() === "") return

  await prisma.task.create({
    data: {
      title: title,
    },
  })

  // Avisa a página inicial para recarregar a lista
  revalidatePath('/')
}

// 2. Apagar Tarefa
export async function deleteTask(formData: FormData) {
  const id = formData.get('id') as string

  await prisma.task.delete({
    where: { id },
  })

  revalidatePath('/')
}

// 3. Marcar como Feito/Não Feito
export async function toggleTask(formData: FormData) {
  const id = formData.get('id') as string
  const isCompletedString = formData.get('isCompleted') as string
  
  // O HTML manda "true" ou "false" como texto, precisamos converter
  const isCompleted = isCompletedString === 'true'

  await prisma.task.update({
    where: { id },
    data: { isCompleted: !isCompleted }, // Inverte o valor
  })

  revalidatePath('/')
}