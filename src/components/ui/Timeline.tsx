import { motion } from 'framer-motion'
import type { TimelineEvent } from '@/types/content'
import { PlaceholderNote } from './PlaceholderNote'

interface TimelineProps {
  events: TimelineEvent[]
}

export function Timeline({ events }: TimelineProps) {
  return (
    <ol className="relative border-l border-forest-900/15 pl-8">
      {events.map((event, index) => (
        <motion.li
          key={`${event.year}-${event.title}`}
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: index * 0.05 }}
          className="mb-10 last:mb-0"
        >
          <span className="absolute -left-[9px] mt-1.5 h-4 w-4 rounded-full border-2 border-bone-50 bg-achiote-600" />
          <p className="font-serif text-lg font-semibold text-forest-900">{event.year}</p>
          <h3 className="mt-1 text-base font-semibold text-jagua-900">
            {event.title}
            {event.isPlaceholder && <PlaceholderNote />}
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-jagua-900/70">
            {event.description}
          </p>
        </motion.li>
      ))}
    </ol>
  )
}
