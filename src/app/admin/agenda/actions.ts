"use server"

import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { z } from "zod"

const EventoSchema = z.object({
  titulo: z.string().min(3, "El título debe tener al menos 3 caracteres"),
  descripcion: z.string().optional().or(z.literal("")),
  fecha: z.coerce.date(),
  hora: z.string().min(1, "La hora es obligatoria"),
  lugar: z.string().min(3, "El lugar es obligatorio"),
})

export async function getEventos() {
  try {
    return await prisma.evento.findMany({
      orderBy: { fecha: "asc" },
    })
  } catch (error) {
    console.error("Error obteniendo eventos:", error)
    throw new Error("No se pudieron cargar los eventos")
  }
}

export async function getEventoById(id: string) {
  try {
    return await prisma.evento.findUnique({
      where: { id },
    })
  } catch (error) {
    console.error("Error obteniendo evento:", error)
    return null
  }
}

export async function createEvento(data: FormData) {
  try {
    const parsedData = EventoSchema.parse({
      titulo: data.get("titulo"),
      descripcion: data.get("descripcion"),
      fecha: data.get("fecha"),
      hora: data.get("hora"),
      lugar: data.get("lugar"),
    })

    await prisma.evento.create({
      data: parsedData,
    })

    revalidatePath("/admin/agenda")
    revalidatePath("/")
    revalidatePath("/agenda")
    return { success: true }
  } catch (error) {
    console.error("Error creando evento:", error)
    return { success: false, error: "Error al guardar el evento. Valide los campos." }
  }
}

export async function updateEvento(id: string, data: FormData) {
  try {
    const parsedData = EventoSchema.parse({
      titulo: data.get("titulo"),
      descripcion: data.get("descripcion"),
      fecha: data.get("fecha"),
      hora: data.get("hora"),
      lugar: data.get("lugar"),
    })

    await prisma.evento.update({
      where: { id },
      data: parsedData,
    })

    revalidatePath("/admin/agenda")
    revalidatePath("/")
    revalidatePath("/agenda")
    return { success: true }
  } catch (error) {
    console.error("Error actualizando evento:", error)
    return { success: false, error: "Error al actualizar el evento." }
  }
}

export async function deleteEvento(id: string) {
  try {
    await prisma.evento.delete({
      where: { id },
    })

    revalidatePath("/admin/agenda")
    revalidatePath("/")
    revalidatePath("/agenda")
    return { success: true }
  } catch (error) {
    console.error("Error borrando evento:", error)
    return { success: false, error: "Error al eliminar el evento." }
  }
}
