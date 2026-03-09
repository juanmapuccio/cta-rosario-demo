<div align="center">
  <img src="public/images/logo-cta-a-blanco-borde-01.png" alt="CTA Autónoma Regional Rosario Logo" width="200" height="auto" />
  
  # CTA Autónoma Regional Rosario - Sitio Web
  
  **Plataforma Institucional y Panel de Administración Gremial**
  
  [![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
  [![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
  [![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)](https://prisma.io/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

</div>

---

## 📋 Sobre el Proyecto

Este es el repositorio oficial del nuevo sitio web de la **Central de Trabajadores de la Argentina (CTA) Autónoma - Regional Rosario**. 
La plataforma ha sido completamente rediseñada apuntando a la **velocidad, accesibilidad y seguridad**.

Incluye:
- 🌍 **Sitio Web Público:** Portal de noticias, comunicados, autoridades y agenda gremial con diseño *mobile-first*.
- 🔒 **Panel de Administración (CMS):** Acceso seguro para el equipo de prensa, permitiendo crear, editar y subir contenido (noticias, imágenes, documentos) de forma autogestionada.

---

## 🛠️ Stack Tecnológico

- **Frontend:** [Next.js 15 (App Router)](https://nextjs.org/) con React.
- **Estilos:** [Tailwind CSS v4](https://tailwindcss.com/) para estilos ágiles e integración de componentes accesibles.
- **Backend/API:** Server Actions de Next.js.
- **Base de Datos & Storage:** [Supabase](https://supabase.com/) (PostgreSQL).
- **ORM:** [Prisma](https://prisma.io/) para tipeado seguro y migraciones.
- **Despliegue (Recomendado):** Docker o Vercel.

---

## 🚀 Instalación y Desarrollo Local

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/cta-rosario.git
cd cta-rosario
```

### 2. Variables de Entorno

Copiar el archivo de ejemplo y configurar las credenciales:

```bash
cp .env.example .env.local
```

Rellena `.env.local` y `.env` con las claves de **Supabase**, la URL de conexión a la base de datos (PostgreSQL), y el **Auth Secret** para las sesiones.

### 3. Instalar dependencias

```bash
npm install
```

### 4. Configurar Base de Datos (Prisma)

Asegúrate de que tus variables de entorno apuntan a la base de datos correcta y ejecuta:

```bash
npx prisma generate
npx prisma db push
```

### 5. Iniciar Servidor de Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver la página web y [http://localhost:3000/admin](http://localhost:3000/admin) para el acceso al panel.

---

## 🐳 Puesta a Producción (Docker)

El proyecto está preparado para ejecutarse en contenedores Docker mediante el modo `standalone` de Next.js, lo cual minimiza drásticamente el tamaño de la imagen.

1. **Construir la imagen:**
   ```bash
   docker build -t cta-web-app .
   ```

2. **Ejecutar el contenedor:**
   ```bash
   docker run -p 3000:3000 --env-file .env.local cta-web-app
   ```

---

## 📂 Estructura del Proyecto

El proyecto sigue una arquitectura **Atomic Design** simplificada dentro de `src/`:

```
cta-rosario/
├── prisma/                 # Esquema ORM (schema.prisma) y migraciones
├── public/                 # Assets estáticos (imágenes, favicons)
└── src/
    ├── actions/            # Server Actions (Mutaciones y lógica de negocio backend)
    ├── app/                # Rutas de la aplicación (Next.js App Router)
    │   ├── (admin)/        # Rutas protegidas (Panel CMS)
    │   └── (public)/       # Rutas públicas (Web principal)
    ├── components/         # Componentes React
    │   ├── ui/             # Elementos atómicos (Botones, Inputs, etc.)
    │   ├── layout/         # Componentes estructurales (Navbar, Footer, Sidebar)
    │   └── features/       # Componentes complejos (Carouseles, Feed, Formularios)
    ├── lib/                # Utilidades, configuración global y clientes (Prisma)
    └── types/              # Definiciones de TypeScript
```

---

<div align="center">
  Hecho con ❤️ para la defensa de los derechos de los trabajadores.
</div>