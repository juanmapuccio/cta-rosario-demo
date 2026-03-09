"use server"

import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { z } from "zod"
import fs from "fs"
import path from "path"
import { v4 as uuidv4 } from "uuid"

const AutoridadSchema = z.object({
  nombre: z.string().min(3, "El nombre debe tener al menos 3 caracteres"),
  cargo: z.string().min(2, "El cargo es obligatorio"),
  sector: z.string().min(2, "El sector/secretaría es obligatorio"),
  foto: z.string().optional().nullable(),
  orden: z.coerce.number().default(0),
  activa: z.boolean().default(true),
})

export async function getAutoridades() {
  try {
    return await prisma.autoridad.findMany({
      orderBy: [
        { orden: 'asc' },
        { nombre: 'asc' }
      ],
    })
  } catch (error) {
    console.error("Error obteniendo autoridades:", error)
    throw new Error("No se pudieron cargar las autoridades")
  }
}

export async function getAutoridadById(id: string) {
  try {
    return await prisma.autoridad.findUnique({
      where: { id },
    })
  } catch (error) {
    console.error("Error obteniendo autoridad:", error)
    return null
  }
}

export async function createAutoridad(data: FormData) {
  try {
    const parsedData = AutoridadSchema.parse({
      nombre: data.get("nombre"),
      cargo: data.get("cargo"),
      sector: data.get("sector"),
      orden: data.get("orden") || "0",
      activa: data.get("activa") === "true",
      foto: undefined,
    })

    let fotoUrl = ""
    const file = data.get("fotoFile") as File | null
    if (file && file.size > 0) {
      const buffer = Buffer.from(await file.arrayBuffer())
      const filename = `${uuidv4()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "")}`
      const uploadDir = path.join(process.cwd(), "public", "uploads", "autoridades")
      
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true })
      }
      
      const filepath = path.join(uploadDir, filename)
      fs.writeFileSync(filepath, buffer)
      fotoUrl = `/uploads/autoridades/${filename}`
    }

    await prisma.autoridad.create({
      data: {
        ...parsedData,
        foto: fotoUrl || null,
      },
    })

    revalidatePath("/admin/autoridades")
    revalidatePath("/")
    revalidatePath("/autoridades")
    return { success: true }
  } catch (error) {
    console.error("Error creando autoridad:", error)
    return { success: false, error: "Error al guardar la autoridad. Valide los campos." }
  }
}

export async function updateAutoridad(id: string, data: FormData) {
  try {
    const existing = await getAutoridadById(id)
    if (!existing) return { success: false, error: "Registro no encontrado" }

    const parsedData = AutoridadSchema.parse({
      nombre: data.get("nombre"),
      cargo: data.get("cargo"),
      sector: data.get("sector"),
      orden: data.get("orden") || "0",
      activa: data.get("activa") === "true",
      foto: undefined,
    })

    let fotoUrl = existing.foto
    const removeFoto = data.get("removeFoto") === "true"
    const file = data.get("fotoFile") as File | null

    if (removeFoto) {
      fotoUrl = null
    } else if (file && file.size > 0) {
      const buffer = Buffer.from(await file.arrayBuffer())
      const filename = `${uuidv4()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "")}`
      const uploadDir = path.join(process.cwd(), "public", "uploads", "autoridades")
      
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true })
      }
      
      const filepath = path.join(uploadDir, filename)
      fs.writeFileSync(filepath, buffer)
      fotoUrl = `/uploads/autoridades/${filename}`
    }

    await prisma.autoridad.update({
      where: { id },
      data: {
        ...parsedData,
        foto: fotoUrl,
      },
    })

    revalidatePath("/admin/autoridades")
    revalidatePath("/")
    revalidatePath("/autoridades")
    return { success: true }
  } catch (error) {
    console.error("Error actualizando autoridad:", error)
    return { success: false, error: "Error al actualizar la autoridad." }
  }
}

export async function deleteAutoridad(id: string) {
  try {
    await prisma.autoridad.delete({
      where: { id },
    })

    revalidatePath("/admin/autoridades")
    revalidatePath("/")
    revalidatePath("/autoridades")
    return { success: true }
  } catch (error) {
    console.error("Error borrando autoridad:", error)
    return { success: false, error: "Error al eliminar el registro." }
  }
}
