"use server"

import prisma from '@/lib/prisma'
import { hash } from 'bcryptjs'

export async function runAdminSeedAction() {
  try {
    const adminEmail = 'admin@ctarosario.org.ar'
    const adminPassword = 'admin'

    const existingAdmin = await prisma.user.findUnique({
      where: { email: adminEmail }
    })

    if (!existingAdmin) {
      const hashedPassword = await hash(adminPassword, 10)
      
      await prisma.user.create({
        data: {
          email: adminEmail,
          name: 'Administrador CTA',
          password: hashedPassword,
          role: 'ADMIN'
        }
      })
      
      return { success: true, message: '✅ Admin user created successfully.' }
    } else {
      return { success: true, message: '⚠️ Admin user already exists.' }
    }
  } catch (error) {
    console.error(error)
    return { success: false, message: String(error) }
  }
}
