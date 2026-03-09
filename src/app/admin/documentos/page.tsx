import { getDocumentos } from "./actions"
import Link from "next/link"
import { Edit, Plus, FileText, Download } from "lucide-react"
import { DeleteDocumentoButton } from "@/components/admin/DeleteDocumentoButton"

export default async function AdminDocumentosPage() {
  const documentos = await getDocumentos()

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-900 font-serif">Archivo Oficial</h1>
          <p className="text-slate-500 mt-1">Gestión de balances, actas paritarias y documentos públicos.</p>
        </div>
        <Link 
          href="/admin/documentos/crear" 
          className="bg-cta-rojo hover:bg-cta-rojo-hover text-white px-6 py-2.5 rounded-lg font-bold flex items-center transition-colors shadow-lg shadow-red-500/20"
        >
          <Plus className="w-5 h-5 mr-2" />
          Subir Archivo
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        {documentos.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            <FileText className="w-16 h-16 mx-auto mb-4 text-slate-300" />
            <p className="text-lg">No hay documentos cargados en el sistema.</p>
            <Link href="/admin/documentos/crear" className="text-cta-rojo hover:underline font-medium mt-2 inline-block">
              Subir el primer documento
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="p-4 font-bold text-slate-700">Documento / Título</th>
                  <th className="p-4 font-bold text-slate-700">Categoría</th>
                  <th className="p-4 font-bold text-slate-700">Fecha de Carga</th>
                  <th className="p-4 font-bold text-slate-700 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {documentos.map((doc) => (
                  <tr key={doc.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <td className="p-4">
                      <div className="font-bold text-slate-900 line-clamp-1">{doc.titulo}</div>
                      {doc.descripcion && (
                        <div className="text-xs text-slate-500 mt-1 line-clamp-1">{doc.descripcion}</div>
                      )}
                    </td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-blue-50 text-blue-700 border border-blue-100 uppercase tracking-wider">
                        {doc.categoria}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="text-sm text-slate-700">
                        {new Date(doc.creadoEn).toLocaleDateString('es-AR')}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-end gap-2">
                        <a 
                          href={doc.archivo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Descargar / Ver PDF"
                        >
                          <Download className="w-5 h-5" />
                        </a>
                        <Link 
                          href={`/admin/documentos/${doc.id}`}
                          className="p-2 text-slate-400 hover:text-cta-rojo hover:bg-red-50 rounded-lg transition-colors"
                          title="Editar"
                        >
                          <Edit className="w-5 h-5" />
                        </Link>
                        <DeleteDocumentoButton id={doc.id} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
