'use client'

import { Check, MessageCircle, Send } from 'lucide-react'
import { useRef, useState, type FormEvent, type ReactNode } from 'react'
import type { Content } from '@/content/types'
import { goldLabel } from '@/lib/typography'
import { cn } from '@/lib/utils'

type FieldName = 'name' | 'contact' | 'subject' | 'message'
type Values = Record<FieldName, string>
type Status = 'idle' | 'mail' | 'whatsapp'

const EMPTY: Values = { name: '', contact: '', subject: '', message: '' }
const FIELD_ORDER: FieldName[] = ['name', 'contact', 'subject', 'message']

interface FieldProps {
  id: string
  label: string
  error?: string
  children: ReactNode
}

/** Hoisted so its identity is stable: a field declared inside ContactForm would remount on every keystroke. */
function Field({ id, label, error, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-[13px] text-ivory/85">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

export function ContactForm({ content }: { content: Content }) {
  const form = content.contact.form
  const [values, setValues] = useState<Values>(EMPTY)
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const formRef = useRef<HTMLFormElement>(null)

  function update(field: FieldName, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }))
  }

  function validate(): boolean {
    const next: Partial<Record<FieldName, string>> = {}
    const contact = values.contact.trim()

    if (values.name.trim().length < 2) next.name = form.errors.name
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contact) && !/^[+\d][\d\s()-]{6,}$/.test(contact)) {
      next.contact = form.errors.contact
    }
    if (values.subject.trim().length < 2) next.subject = form.errors.subject
    if (values.message.trim().length < 10) next.message = form.errors.message

    setErrors(next)
    const firstInvalid = FIELD_ORDER.find((field) => next[field])
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return false
    }
    return true
  }

  function buildBody() {
    return [
      form.mailIntro,
      '',
      `${form.fields.name.label}: ${values.name.trim()}`,
      `${form.fields.contact.label}: ${values.contact.trim()}`,
      `${form.fields.subject.label}: ${values.subject.trim()}`,
      '',
      values.message.trim(),
    ].join('\n')
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!validate()) return
    const href = `mailto:${content.profile.email}?subject=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(buildBody())}`
    window.location.href = href
    setStatus('mail')
  }

  function handleWhatsApp() {
    if (!validate()) return
    const href = `${content.profile.whatsapp}?text=${encodeURIComponent(buildBody())}`
    window.open(href, '_blank', 'noopener,noreferrer')
    setStatus('whatsapp')
  }

  const inputClass = (field: FieldName) =>
    cn(
      'mt-2 w-full border bg-background px-4 text-sm text-foreground outline-none transition-colors duration-300 placeholder:text-ash focus:border-gold',
      errors[field] ? 'border-destructive' : 'border-border',
    )

  return (
    <div className="border border-border bg-surface p-6 sm:p-9">
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-gold" aria-hidden />
        <span className={goldLabel(content.locale)}>{form.eyebrow}</span>
      </div>
      <h2 className="mt-4 text-2xl font-semibold leading-[1.5] text-ivory">{form.title}</h2>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">{form.note}</p>

      <form ref={formRef} onSubmit={handleSubmit} noValidate className="mt-8 grid gap-5 sm:grid-cols-2">
        <Field id="contact-name" label={form.fields.name.label} error={errors.name}>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(event) => update('name', event.target.value)}
            placeholder={form.fields.name.placeholder}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className={cn(inputClass('name'), 'h-12')}
          />
        </Field>

        <Field id="contact-contact" label={form.fields.contact.label} error={errors.contact}>
          <input
            id="contact-contact"
            name="contact"
            type="text"
            autoComplete="email"
            required
            dir="ltr"
            value={values.contact}
            onChange={(event) => update('contact', event.target.value)}
            placeholder={form.fields.contact.placeholder}
            aria-invalid={Boolean(errors.contact)}
            aria-describedby={errors.contact ? 'contact-contact-error' : undefined}
            className={cn(inputClass('contact'), 'h-12 text-start')}
          />
        </Field>

        <div className="sm:col-span-2">
          <Field id="contact-subject" label={form.fields.subject.label} error={errors.subject}>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              required
              value={values.subject}
              onChange={(event) => update('subject', event.target.value)}
              placeholder={form.fields.subject.placeholder}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
              className={cn(inputClass('subject'), 'h-12')}
            />
          </Field>
        </div>

        <div className="sm:col-span-2">
          <Field id="contact-message" label={form.fields.message.label} error={errors.message}>
            <textarea
              id="contact-message"
              name="message"
              rows={6}
              required
              value={values.message}
              onChange={(event) => update('message', event.target.value)}
              placeholder={form.fields.message.placeholder}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              className={cn(inputClass('message'), 'resize-y py-3 leading-7')}
            />
          </Field>
        </div>

        <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
          <button
            type="submit"
            className="group inline-flex h-12 items-center justify-center gap-2.5 bg-primary px-7 text-sm font-semibold text-primary-foreground transition-colors duration-300 hover:bg-primary/85"
          >
            <Send className="size-4 rtl:-scale-x-100" aria-hidden />
            {form.submit}
          </button>
          <button
            type="button"
            onClick={handleWhatsApp}
            className="group inline-flex h-12 items-center justify-center gap-2.5 border border-border px-7 text-sm font-medium text-foreground transition-colors duration-300 hover:border-gold/70 hover:text-gold"
          >
            <MessageCircle className="size-4" aria-hidden />
            {form.whatsapp}
          </button>
        </div>

        <div aria-live="polite" className="sm:col-span-2">
          {status === 'mail' && (
            <p className="flex items-start gap-2 text-sm leading-7 text-gold">
              <Check className="mt-1 size-4 shrink-0" aria-hidden />
              {form.status.mail}
            </p>
          )}
          {status === 'whatsapp' && (
            <p className="flex items-start gap-2 text-sm leading-7 text-gold">
              <Check className="mt-1 size-4 shrink-0" aria-hidden />
              {form.status.whatsapp}
            </p>
          )}
        </div>

        <p className="text-xs leading-6 text-ash sm:col-span-2">{form.privacyNote}</p>
      </form>
    </div>
  )
}
