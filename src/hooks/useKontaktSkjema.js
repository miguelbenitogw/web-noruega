import { useEffect, useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { trackEvent } from '../lib/analytics'

/**
 * Lógica del formulario de /kontakt (estado, validación, antibot, EmailJS y
 * eventos de analítica). Es la misma de siempre, solo que sacada del
 * componente para que el diseño del jefe pueda pintarla a su manera.
 */

const EMAILJS_SERVICE = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
export const isEmailConfigured = Boolean(EMAILJS_SERVICE && EMAILJS_TEMPLATE && EMAILJS_PUBLIC)
const BOT_GUARD_KEY = 'gw_contact_rate_limit_v1'
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const RATE_LIMIT_MAX = 3
const MIN_FORM_FILL_MS = 3000

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const EMPTY_FORM = {
  from_name: '',
  from_email: '',
  phone: '',
  message: '',
  type: 'arbeidsgiver',
  website: '',
}

const validate = (f) => {
  const next = {}
  if (!f.from_name.trim()) next.from_name = 'Fyll inn navnet ditt.'
  if (!f.from_email.trim()) next.from_email = 'Fyll inn e-postadressen din.'
  else if (!EMAIL_PATTERN.test(f.from_email.trim())) next.from_email = 'Skriv inn en gyldig e-postadresse.'
  if (!f.message.trim()) next.message = 'Skriv en kort melding til oss.'
  return next
}

export default function useKontaktSkjema() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const formOpenedAtRef = useRef(0)

  useEffect(() => {
    formOpenedAtRef.current = Date.now()
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    setErrors(prev => (prev[name] ? { ...prev, [name]: undefined } : prev))
    // El aviso de «revisá los campos marcados» desaparece en cuanto se corrige.
    setStatus(s => (s === 'invalid' ? 'idle' : s))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Honeypot: real users never fill this hidden field.
    if (form.website.trim()) {
      setStatus('sent')
      trackEvent('contact_blocked_bot', { reason: 'honeypot' })
      return
    }

    // Bots often submit unrealistically fast.
    if (Date.now() - formOpenedAtRef.current < MIN_FORM_FILL_MS) {
      setStatus('rate_limited')
      trackEvent('contact_blocked_bot', { reason: 'too_fast' })
      return
    }

    // Validación propia: el formulario lleva `noValidate`, así que sin esto
    // el navegador no comprobaba nada y `required` era decorativo.
    // Va después de las trampas antibot y antes del rate limit, para no
    // gastarle un intento a quien solo se dejó un campo sin rellenar.
    const nextErrors = validate(form)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setStatus('invalid')
      return
    }
    setErrors({})

    try {
      const now = Date.now()
      const saved = localStorage.getItem(BOT_GUARD_KEY)
      const entries = saved ? JSON.parse(saved) : []
      const recent = entries.filter(ts => now - ts < RATE_LIMIT_WINDOW_MS)

      if (recent.length >= RATE_LIMIT_MAX) {
        setStatus('rate_limited')
        trackEvent('contact_blocked_bot', { reason: 'rate_limit' })
        return
      }

      recent.push(now)
      localStorage.setItem(BOT_GUARD_KEY, JSON.stringify(recent))
    } catch (storageError) {
      console.warn('Bot guard storage unavailable:', storageError)
    }

    setStatus('sending')

    if (!isEmailConfigured) {
      setStatus('error')
      trackEvent('contact_error', { reason: 'missing_emailjs_config' })
      return
    }

    try {
      await emailjs.send(
        EMAILJS_SERVICE,
        EMAILJS_TEMPLATE,
        {
          from_name: form.from_name,
          from_email: form.from_email,
          phone: form.phone,
          message: form.message,
          type: form.type,
        },
        EMAILJS_PUBLIC,
      )
      setStatus('sent')
      trackEvent('contact_submit', { contact_type: form.type })
      trackEvent('generate_lead', {
        lead_type: form.type,
        method: 'contact_form',
      })
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('error')
      trackEvent('contact_error', { reason: 'send_failed', contact_type: form.type })
    }
  }

  const reset = () => {
    setStatus('idle')
    setErrors({})
    setForm(EMPTY_FORM)
    formOpenedAtRef.current = Date.now()
  }

  return { form, errors, status, handleChange, handleSubmit, reset }
}
