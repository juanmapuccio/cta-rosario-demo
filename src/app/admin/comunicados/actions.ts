"use server"

import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { z } from "zod"

const ComunicadoSchema = z.object({
  texto: z.string().min(5, "El texto debe tener al menos 5 caracteres"),
  activo: z.boolean().default(true),
})

export async function getComunicados() {
  try {
    return await prisma.comunicado.findMany({
      orderBy: { creadoEn: "desc" },
    })
  } catch (error) {
    console.error("Error obteniendo comunicados:", error)
    throw new Error("No se pudieron cargar los comunicados")
  }
}

export async function getComunicadoById(id: string) {
  try {
    return await prisma.comunicado.findUnique({
      where: { id },
    })
  } catch (error) {
    console.error("Error obteniendo comunicado:", error)
    return null
  }
}

export async function createComunicado(data: FormData) {
  try {
    const parsedData = ComunicadoSchema.parse({
      texto: data.get("texto"),
      activo: data.get("activo") === "true",
    })

    // Optional: if you only want ONE active comunicado at a time, we could set others to false
    // if (parsedData.activo) {
    //   await prisma.comunicado.updateMany({ data: { activo: false } })
    // }

    await prisma.comunicado.create({
      data: parsedData,
    })

    revalidatePath("/admin/comunicados")
    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Error creando comunicado:", error)
    return { success: false, error: "Error al guardar. Verifique los campos." }
  }
}

export async function updateComunicado(id: string, data: FormData) {
  try {
    const parsedData = ComunicadoSchema.parse({
      texto: data.get("texto"),
      activo: data.get("activo") === "true",
    })

    await prisma.comunicado.update({
      where: { id },
      data: parsedData,
    })

    revalidatePath("/admin/comunicados")
    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Error actualizando comunicado:", error)
    return { success: false, error: "Error al actualizar." }
  }
}

export async function deleteComunicado(id: string) {
  try {
    await prisma.comunicado.delete({
      where: { id },
    })

    revalidatePath("/admin/comunicados")
    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Error borrando comunicado:", error)
    return { success: false, error: "Error al eliminar." }
  }
}
