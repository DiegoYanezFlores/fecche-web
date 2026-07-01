import { FileText, Download } from 'lucide-react'
import type { TransparencyDocument } from '@/types/content'
import { PlaceholderNote } from './PlaceholderNote'
import { Card } from './Card'

export function DocumentCard({
  title,
  description,
  fileUrl,
  fileSize,
  date,
  isPlaceholder,
}: TransparencyDocument) {
  const isAvailable = !isPlaceholder && fileUrl !== '#'

  return (
    <Card className="flex items-start gap-4">
      <span className="rounded-xl bg-forest-100 p-3 text-forest-900">
        <FileText aria-hidden="true" size={22} />
      </span>
      <div className="flex-1">
        <h3 className="font-semibold text-jagua-900">
          {title}
          {isPlaceholder && <PlaceholderNote />}
        </h3>
        <p className="mt-1 text-sm text-jagua-900/70">{description}</p>
        <div className="mt-2 flex flex-wrap gap-x-3 text-xs text-jagua-900/50">
          {date && <span>{date}</span>}
          {fileSize && <span>{fileSize}</span>}
        </div>
        {isAvailable && (
          <a
            href={fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-achiote-600 hover:text-achiote-700"
          >
            <Download aria-hidden="true" size={16} />
            Descargar PDF
          </a>
        )}
      </div>
    </Card>
  )
}
