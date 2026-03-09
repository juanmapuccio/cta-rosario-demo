"use server"

import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { z } from "zod"
import bcrypt from "bcryptjs"
import { auth } from "@/lib/auth"
import { Role } from "@prisma/client"

// We need to protect these actions to be ADMIN only
async function checkAdmin() {
  const session = await auth()
  if (!session || session.user.role !== "ADMIN") {
    throw new Error("No autorizado. Se requiere rol de Administrador.")
  }
}

const UserSchema = z.object({
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  email: z.string().email("Correo electrónico inválido"),
  role: z.nativeEnum(Role),
  password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres").optional().or(z.literal("")),
})

export async function getUsuarios() {
  try {
    await checkAdmin()
    return await prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      }
      // Omitir password en la respuesta por seguridad
    })
  } catch (error) {
    console.error("Error obteniendo usuarios:", error)
    throw new Error("No se pudieron cargar los usuarios")
  }
}

export async function getUsuarioById(id: string) {
  try {
    await checkAdmin()
    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      }
    })
    return user
  } catch (error) {
    console.error("Error obteniendo usuario:", error)
    return null
  }
}

export async function createUsuario(data: FormData) {
  try {
    await checkAdmin()
    const rawPassword = data.get("password") as string
    
    if (!rawPassword || rawPassword.length < 6) {
      return { success: false, error: "La contraseña es obligatoria y debe tener al menos 6 caracteres" }
    }

    const parsedData = UserSchema.parse({
      name: data.get("name"),
      email: data.get("email"),
      role: data.get("role"),
      password: rawPassword, // Passed validation
    })

    // Check if email already exists
    const existing = await prisma.user.findUnique({ where: { email: parsedData.email } })
    if (existing) {
      return { success: false, error: "Ya existe un usuario con este correo electrónico" }
    }

    const hashedPassword = await bcrypt.hash(parsedData.password!, 10)

    await prisma.user.create({
      data: {
        name: parsedData.name,
        email: parsedData.email,
        role: parsedData.role,
        password: hashedPassword,
      },
    })

    revalidatePath("/admin/usuarios")
    return { success: true }
  } catch (error) {
    console.error("Error creando usuario:", error)
    if (error instanceof z.ZodError) {
       return { success: false, error: error.issues[0].message }
    } else if (error instanceof Error) {
      return { success: false, error: error.message }
    }
  }
}

export async function updateUsuario(id: string, data: FormData) {
  try {
    await checkAdmin()
    const rawPassword = data.get("password") as string
    
    const parsedData = UserSchema.parse({
      name: data.get("name"),
      email: data.get("email"),
      role: data.get("role"),
      password: rawPassword,
    })

    // Check if email already exists for ANOTHER user
    const existingEmail = await prisma.user.findUnique({ where: { email: parsedData.email } })
    if (existingEmail && existingEmail.id !== id) {
      return { success: false, error: "El correo electrónico ya está en uso por otro usuario" }
    }

    const updateData: { name: string; email: string; role: Role; password?: string } = {
      name: parsedData.name,
      email: parsedData.email,
      role: parsedData.role,
    }

    // Only update password if a new one was provided
    if (parsedData.password && parsedData.password.length >= 6) {
      updateData.password = await bcrypt.hash(parsedData.password, 10)
    }

    await prisma.user.update({
      where: { id },
      data: updateData,
    })

    revalidatePath("/admin/usuarios")
    return { success: true }
  } catch (error) {
    console.error("Error actualizando usuario:", error)
    if (error instanceof z.ZodError) {
       return { success: false, error: error.issues[0].message }
    } else if (error instanceof Error) {
      return { success: false, error: error.message }
    }
  }
}

export async function deleteUsuario(id: string) {
  try {
    await checkAdmin()
    
    // Prevent deleting the currently logged in admin so they don't lock themselves out
    const session = await auth()
    if (session?.user?.id === id) {
      return { success: false, error: "No puedes eliminar tu propia cuenta de administrador actual." }
    }
    await prisma.user.delete({
      where: { id },
    })

    revalidatePath("/admin/usuarios")
    return { success: true }
  } catch (error) {
    console.error("Error borrando usuario:", error)
    return { success: false, error: "Error al eliminar la cuenta." }
  }
}
