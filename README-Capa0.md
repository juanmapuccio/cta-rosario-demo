# Capa 0: Fundación del proyecto

Esta capa establece la infraestructura base para el sitio web y el panel de administración de CTA Rosario.

## Tecnologías Configuradas
- Next.js 14 (App Router)
- TypeScript estricto
- Tailwind CSS 4 con variables y esquema de colores de CTA Rosario.
- Prisma (ORM) conectado a Supabase PostgreSQL usando pgBouncer y connection_limit=1.
- Clientes SSR de Supabase listos (`src/utils/supabase/server.ts` y `client.ts`).
- Auth.js / NextAuth beta estructurado (`src/lib/auth.ts`).
- Middleware configurado para proteger la ruta `/admin`.

## Comandos Útiles
- `npm run dev`: Inicia el servidor de desarrollo.
- `npx prisma db push`: Sincroniza el esquema de Prisma con Supabase.
- `npx prisma studio`: Explora la base de datos visualmente.
