// run-seed.js
const { PrismaClient } = require('@prisma/client')
const { hash } = require('bcryptjs')
const dotenv = require('dotenv')

dotenv.config({ path: '.env.local' })

const prisma = new PrismaClient()

async function main() {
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
    
    console.log('✅ Admin user created successfully.')
    console.log(`Email: ${adminEmail}`)
    console.log(`Password: ${adminPassword}`)
  } else {
    console.log('⚠️ Admin user already exists.')
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
