import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { CheckCircle2, Send } from 'lucide-react'
import { contactSchema, type ContactFormValues } from './schema'
import { Button } from '@/components/ui/Button'

const fieldClasses =
  'w-full rounded-xl border border-forest-900/15 bg-white px-4 py-3 text-sm text-jagua-900 placeholder:text-jagua-900/40 focus:border-forest-700 focus:outline-none'

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({ resolver: zodResolver(contactSchema) })

  const onSubmit = async (_values: ContactFormValues) => {
    // TODO: conectar a un endpoint real (ej. Resend/Formspree) cuando exista backend.
    await new Promise((resolve) => setTimeout(resolve, 600))
    setSubmitted(true)
    reset()
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-3 rounded-2xl border border-forest-900/10 bg-forest-50 p-10 text-center"
      >
        <CheckCircle2 aria-hidden="true" className="text-forest-700" size={32} />
        <p className="font-semibold text-forest-900">¡Mensaje enviado!</p>
        <p className="text-sm text-jagua-900/70">
          Gracias por escribirnos. Te responderemos a la brevedad.
        </p>
        <Button variant="ghost" onClick={() => setSubmitted(false)}>
          Enviar otro mensaje
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-jagua-900">
          Nombre completo
        </label>
        <input
          id="name"
          type="text"
          autoComplete="name"
          className={fieldClasses}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'name-error' : undefined}
          {...register('name')}
        />
        {errors.name && (
          <p id="name-error" role="alert" className="mt-1.5 text-sm text-achiote-700">
            {errors.name.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-jagua-900">
          Correo electrónico
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          className={fieldClasses}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
          {...register('email')}
        />
        {errors.email && (
          <p id="email-error" role="alert" className="mt-1.5 text-sm text-achiote-700">
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-jagua-900">
          Asunto
        </label>
        <input
          id="subject"
          type="text"
          className={fieldClasses}
          aria-invalid={!!errors.subject}
          aria-describedby={errors.subject ? 'subject-error' : undefined}
          {...register('subject')}
        />
        {errors.subject && (
          <p id="subject-error" role="alert" className="mt-1.5 text-sm text-achiote-700">
            {errors.subject.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-jagua-900">
          Mensaje
        </label>
        <textarea
          id="message"
          rows={5}
          className={fieldClasses}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
          {...register('message')}
        />
        {errors.message && (
          <p id="message-error" role="alert" className="mt-1.5 text-sm text-achiote-700">
            {errors.message.message}
          </p>
        )}
      </div>

      <Button type="submit" disabled={isSubmitting} size="lg" icon={<Send size={16} aria-hidden="true" />}>
        {isSubmitting ? 'Enviando…' : 'Enviar mensaje'}
      </Button>
    </form>
  )
}
