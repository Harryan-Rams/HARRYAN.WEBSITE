import { useState } from 'react'
import { Loader2, Mail, MapPin, Phone, Send } from 'lucide-react'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useContent } from '@/context/ContentContext'
import { insertRow } from '@/lib/db'
import { isValidEmail } from '@/lib/utils'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SocialIcon } from '@/components/ui/SocialIcon'
import { useToast } from '@/components/ui/Toast'

const EMPTY_FORM = { name: '', email: '', subject: '', message: '' }

export function Contact() {
  usePageMeta('Contact Me', 'Get in touch with Harryan Rams.')
  const { profile, socialLinks } = useContent()
  const { success, error } = useToast()
  const [form, setForm] = useState(EMPTY_FORM)
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  const update = (key: keyof typeof EMPTY_FORM, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }))

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      error('Please fill in your name, email and message.')
      return
    }
    if (!isValidEmail(form.email)) {
      error('Please enter a valid email address.')
      return
    }
    setSending(true)
    try {
      await insertRow('contact_messages', {
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim() || 'New message from website',
        message: form.message.trim(),
        read: false,
        created_at: new Date().toISOString(),
      }, { returning: false })
      setForm(EMPTY_FORM)
      setSent(true)
      success('Thank you — your message has been sent.')
    } catch (err) {
      error(err instanceof Error ? err.message : 'Could not send your message. Please try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Contact Me"
          title="Let's talk"
          description="Whether it's a project, a collaboration or simply a hello — I would love to hear from you."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr,1.1fr]">
          {/* Details */}
          <Reveal className="space-y-5">
            <div className="card space-y-5 p-6">
              {profile?.email && (
                <a href={`mailto:${profile.email}`} className="flex items-start gap-4 group">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold-light">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-widest text-white/45">Email</span>
                    <span className="text-sm text-white/85 transition group-hover:text-gold-light">
                      {profile.email}
                    </span>
                  </span>
                </a>
              )}
              {profile?.phone && (
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold-light">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-widest text-white/45">Phone</span>
                    <span className="text-sm text-white/85">{profile.phone}</span>
                  </span>
                </div>
              )}
              {profile?.location && (
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold-light">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-widest text-white/45">Location</span>
                    <span className="text-sm text-white/85">{profile.location}</span>
                  </span>
                </div>
              )}
            </div>

            {socialLinks.length > 0 && (
              <div className="card p-6">
                <p className="text-xs uppercase tracking-widest text-white/45">Elsewhere</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {socialLinks.map((link) => (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={link.label}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white/70 transition hover:-translate-y-0.5 hover:border-gold/50 hover:text-gold-light"
                    >
                      <SocialIcon name={link.icon} className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit} className="card space-y-5 p-6 sm:p-8">
              {sent && (
                <div className="rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-4 text-sm text-emerald-200">
                  Your message has been received. Thank you for reaching out.
                </div>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="label" htmlFor="name">
                    Your name <span className="text-gold">*</span>
                  </label>
                  <input
                    id="name"
                    className="field"
                    value={form.name}
                    onChange={(event) => update('name', event.target.value)}
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="label" htmlFor="email">
                    Email <span className="text-gold">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    className="field"
                    value={form.email}
                    onChange={(event) => update('email', event.target.value)}
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="label" htmlFor="subject">
                  Subject
                </label>
                <input
                  id="subject"
                  className="field"
                  value={form.subject}
                  onChange={(event) => update('subject', event.target.value)}
                  placeholder="What is this about?"
                />
              </div>

              <div>
                <label className="label" htmlFor="message">
                  Message <span className="text-gold">*</span>
                </label>
                <textarea
                  id="message"
                  rows={6}
                  className="field resize-y"
                  value={form.message}
                  onChange={(event) => update('message', event.target.value)}
                  placeholder="Write your message here…"
                />
              </div>

              <button type="submit" className="btn-gold w-full sm:w-auto" disabled={sending}>
                {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                {sending ? 'Sending…' : 'Send message'}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
