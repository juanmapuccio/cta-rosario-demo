import { NoticiaForm } from "@/components/admin/NoticiaForm"
import { getNoticiaById } from "@/app/admin/noticias/actions"
import { notFound } from "next/navigation"

export default async function EditarNoticiaPage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const { id } = await params
  
  const noticia = await getNoticiaById(id)

  if (!noticia) {
    notFound()
  }

  return <NoticiaForm initialData={noticia} />
}
