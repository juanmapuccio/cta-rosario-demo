"use server"

import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { z } from "zod"
import fs from "fs"
import path from "path"
import { v4 as uuidv4 } from "uuid"

const DocumentoSchema = z.object({
  titulo: z.string().min(3, "El título debe tener al menos 3 caracteres"),
  descripcion: z.string().optional().or(z.literal("")),
  categoria: z.string().min(2, "La categoría es obligatoria"),
})

export async function getDocumentos() {
  try {
    return await prisma.documento.findMany({
      orderBy: { creadoEn: "desc" },
    })
  } catch (error) {
    console.error("Error obteniendo documentos:", error)
    throw new Error("No se pudieron cargar los documentos")
  }
}

export async function getDocumentoById(id: string) {
  try {
    return await prisma.documento.findUnique({
      where: { id },
    })
  } catch (error) {
    console.error("Error obteniendo documento:", error)
    return null
  }
}

export async function createDocumento(data: FormData) {
  try {
    const parsedData = DocumentoSchema.parse({
      titulo: data.get("titulo"),
      descripcion: data.get("descripcion"),
      categoria: data.get("categoria"),
    })

    const file = data.get("archivoFile") as File | null
    if (!file || file.size === 0) {
      return { success: false, error: "El archivo es obligatorio" }
    }

    const buffer = Buffer.from(await file.arrayBuffer())
    const filename = `${uuidv4()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "")}`
    const uploadDir = path.join(process.cwd(), "public", "uploads", "docs")
    
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true })
    }
    
    const filepath = path.join(uploadDir, filename)
    fs.writeFileSync(filepath, buffer)
    const archivoUrl = `/uploads/docs/${filename}`

    await prisma.documento.create({
      data: {
        ...parsedData,
        archivo: archivoUrl,
      },
    })

    revalidatePath("/admin/documentos")
    revalidatePath("/institucional") // assuming we might list docs here
    return { success: true }
  } catch (error) {
    console.error("Error creando documento:", error)
    return { success: false, error: "Error al guardar el documento." }
  }
}

export async function updateDocumento(id: string, data: FormData) {
  try {
    const existing = await getDocumentoById(id)
    if (!existing) return { success: false, error: "Registro no encontrado" }

    const parsedData = DocumentoSchema.parse({
      titulo: data.get("titulo"),
      descripcion: data.get("descripcion"),
      categoria: data.get("categoria"),
    })

    let archivoUrl = existing.archivo
    const file = data.get("archivoFile") as File | null

    if (file && file.size > 0) {
      const buffer = Buffer.from(await file.arrayBuffer())
      const filename = `${uuidv4()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "")}`
      const uploadDir = path.join(process.cwd(), "public", "uploads", "docs")
      
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true })
      }
      
      const filepath = path.join(uploadDir, filename)
      fs.writeFileSync(filepath, buffer)
      archivoUrl = `/uploads/docs/${filename}`
    }

    await prisma.documento.update({
      where: { id },
      data: {
        ...parsedData,
        archivo: archivoUrl,
      },
    })

    revalidatePath("/admin/documentos")
    revalidatePath("/institucional")
    return { success: true }
  } catch (error) {
    console.error("Error actualizando documento:", error)
    return { success: false, error: "Error al actualizar." }
  }
}

export async function deleteDocumento(id: string) {
  try {
    await prisma.documento.delete({
      where: { id },
    })

    revalidatePath("/admin/documentos")
    revalidatePath("/institucional")
    return { success: true }
  } catch (error) {
    console.error("Error borrando documento:", error)
    return { success: false, error: "Error al eliminar." }
  }
}
