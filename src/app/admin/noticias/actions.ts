"use server"

import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { z } from "zod"
import fs from "fs"
import path from "path"
import { v4 as uuidv4 } from "uuid"

const NoticiaSchema = z.object({
  titulo: z.string().min(3, "El título debe tener al menos 3 caracteres"),
  extracto: z.string().min(10, "El extracto es obligatorio"),
  contenido: z.string().min(10, "El contenido principal es obligatorio"),
  categoria: z.string().min(2, "La categoría es obligatoria"),
  imagen: z.string().url("Debe ser una URL válida").optional().or(z.literal("")),
  publicada: z.boolean().default(false),
  destacada: z.boolean().default(false),
})

function generateSlug(title: string) {
  return title
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "")
}

export async function getNoticias() {
  try {
    return await prisma.noticia.findMany({
      orderBy: { creadaEn: "desc" },
    })
  } catch (error) {
    console.error("Error obteniendo noticias:", error)
    throw new Error("No se pudieron cargar las noticias")
  }
}

export async function getNoticiaById(id: string) {
  try {
    return await prisma.noticia.findUnique({
      where: { id },
    })
  } catch (error) {
    console.error("Error obteniendo noticia:", error)
    return null
  }
}

export async function createNoticia(data: FormData) {
  try {
    const parsedData = NoticiaSchema.parse({
      titulo: data.get("titulo"),
      extracto: data.get("extracto"),
      contenido: data.get("contenido"),
      categoria: data.get("categoria"),
      publicada: data.get("publicada") === "true",
      destacada: data.get("destacada") === "true",
      imagen: undefined, // We will handle imagen manually
    })

    let imageUrl = ""
    const file = data.get("imagenFile") as File | null
    if (file && file.size > 0) {
      const buffer = Buffer.from(await file.arrayBuffer())
      const filename = `${uuidv4()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "")}`
      const uploadDir = path.join(process.cwd(), "public", "uploads")
      
      // Ensure directory exists
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true })
      }
      
      const filepath = path.join(uploadDir, filename)
      fs.writeFileSync(filepath, buffer)
      imageUrl = `/uploads/${filename}`
    }

    const baseSlug = generateSlug(parsedData.titulo)
    let slug = baseSlug
    let counter = 1

    // Asegurar slug único
    while (await prisma.noticia.findUnique({ where: { slug } })) {
      slug = `${baseSlug}-${counter}`
      counter++
    }

    await prisma.noticia.create({
      data: {
        ...parsedData,
        slug,
        imagen: imageUrl || null,
      },
    })

    revalidatePath("/admin/noticias")
    revalidatePath("/")
    revalidatePath("/noticias")
    return { success: true }
  } catch (error) {
    console.error("Error creando noticia:", error)
    return { success: false, error: "Error al guardar la noticia. Valide los campos." }
  }
}

export async function updateNoticia(id: string, data: FormData) {
  try {
    const parsedData = NoticiaSchema.parse({
      titulo: data.get("titulo"),
      extracto: data.get("extracto"),
      contenido: data.get("contenido"),
      categoria: data.get("categoria"),
      publicada: data.get("publicada") === "true",
      destacada: data.get("destacada") === "true",
      imagen: undefined, // handled manually
    })

    const existingNoticia = await getNoticiaById(id)
    if (!existingNoticia) {
      return { success: false, error: "Noticia no encontrada" }
    }

    let imageUrl = existingNoticia.imagen

    const file = data.get("imagenFile") as File | null
    const removeImagen = data.get("removeImagen") === "true"

    if (removeImagen) {
      imageUrl = null
      // We could optionally delete the old file from system here using fs.unlinkSync
    } else if (file && file.size > 0) {
      const buffer = Buffer.from(await file.arrayBuffer())
      const filename = `${uuidv4()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "")}`
      const uploadDir = path.join(process.cwd(), "public", "uploads")
      
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true })
      }
      
      const filepath = path.join(uploadDir, filename)
      fs.writeFileSync(filepath, buffer)
      imageUrl = `/uploads/${filename}`
    }

    await prisma.noticia.update({
      where: { id },
      data: {
        ...parsedData,
        imagen: imageUrl,
      },
    })

    revalidatePath("/admin/noticias")
    revalidatePath("/")
    revalidatePath("/noticias")
    return { success: true }
  } catch (error) {
    console.error("Error actualizando noticia:", error)
    return { success: false, error: "Error al actualizar la noticia." }
  }
}

export async function deleteNoticia(id: string) {
  try {
    await prisma.noticia.delete({
      where: { id },
    })

    revalidatePath("/admin/noticias")
    revalidatePath("/")
    revalidatePath("/noticias")
    return { success: true }
  } catch (error) {
    console.error("Error borrando noticia:", error)
    return { success: false, error: "Error al eliminar la noticia." }
  }
}
