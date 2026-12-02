'use client'

import { useState } from 'react'
import { Form, Link, PhoneField, Select, SubmitButton, TextField, useStorefront } from '@dripfunnel/storefront-core/theme'
import { WhatsAppIcon } from '../Icons'
import { account } from '../styles/account'
import { contact as styles } from '../styles/contact'
import { shop } from '../styles/shop'

type Topic = 'scan' | 'visit' | 'order' | 'product' | 'other'
type Field = 'name' | 'phone' | 'email' | 'message'

const emailShape = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const hex = '0123456789ABCDEF'
const keep = /^[A-Za-z0-9\-_.~]$/

/** Percent-encodes words as UTF-8 for a query value, so the message travels in the WhatsApp link. */
const encodeQueryValue = (words: string): string => {
  let out = ''
  for (const ch of words) {
    if (keep.test(ch)) {
      out += ch
      continue
    }
    const c = ch.codePointAt(0) ?? 0
    const bytes =
      c < 0x80
        ? [c]
        : c < 0x800
          ? [0xc0 | (c >> 6), 0x80 | (c & 63)]
          : c < 0x10000
            ? [0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63)]
            : [0xf0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63)]
    for (const b of bytes) out += `%${hex.charAt(b >> 4)}${hex.charAt(b & 15)}`
  }
  return out
}

/**
 * The contact page's enquiry form. Core posts no forms, so a filled-in enquiry becomes a WhatsApp message to the
 * store's own number, written out for the shopper to send; without a WhatsApp, it is shown to call or email.
 */
export const EnquiryForm = ({ whatsapp }: { whatsapp: string | null }) => {
  const { store, locale, t } = useStorefront()
  const [topic, setTopic] = useState<Topic>('scan')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [city, setCity] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const [ready, setReady] = useState(false)

  const topics: readonly { value: Topic; label: string }[] = [
    { value: 'scan', label: t('pages.contact.form.topics.scan') },
    { value: 'visit', label: t('pages.contact.form.topics.visit') },
    { value: 'order', label: t('pages.contact.form.topics.order') },
    { value: 'product', label: t('pages.contact.form.topics.product') },
    { value: 'other', label: t('pages.contact.form.topics.other') },
  ]
  const topicLabel = topics.find((o) => o.value === topic)?.label ?? ''

  const text = [
    t('pages.contact.form.greeting', { store: store.name }),
    t('pages.contact.form.lineTopic', { value: topicLabel }),
    t('pages.contact.form.lineName', { value: name.trim() }),
    t('pages.contact.form.linePhone', { value: phone.trim() }),
    email.trim() ? t('pages.contact.form.lineEmail', { value: email.trim() }) : null,
    city.trim() ? t('pages.contact.form.lineCity', { value: city.trim() }) : null,
    t('pages.contact.form.lineMessage', { value: message.trim() }),
  ]
    .filter(Boolean)
    .join('\n')
  const sendHref = whatsapp ? `${whatsapp}${whatsapp.includes('?') ? '&' : '?'}text=${encodeQueryValue(text)}` : null

  const submit = () => {
    const found: Partial<Record<Field, string>> = {}
    if (!name.trim()) found.name = t('pages.contact.form.required')
    if (phone.replace(/\D/g, '').length < 8) found.phone = t('pages.contact.form.required')
    if (email.trim() && !emailShape.test(email.trim())) found.email = t('pages.contact.form.invalidEmail')
    if (!message.trim()) found.message = t('pages.contact.form.required')
    setErrors(found)
    if (Object.keys(found).length === 0) setReady(true)
  }

  if (ready) {
    return (
      <div className={account.form} role="status">
        <h3 className={styles.cardTitle}>{t('pages.contact.form.readyTitle')}</h3>
        <p className={account.note}>{sendHref ? t('pages.contact.form.readyLead') : t('pages.contact.form.noWhatsapp')}</p>
        <p className={styles.summary}>{text}</p>
        <div className={styles.actions}>
          {sendHref ? (
            <Link href={sendHref} className={styles.whatsappAction}>
              <WhatsAppIcon className="h-5 w-5 fill-current" />
              {t('pages.contact.form.send')}
            </Link>
          ) : null}
          <button type="button" className={styles.secondaryAction} onClick={() => setReady(false)}>
            {t('pages.contact.form.edit')}
          </button>
        </div>
      </div>
    )
  }

  return (
    <Form className={account.form} label={t('pages.contact.form.title')} onSubmit={submit}>
      <Select label={t('pages.contact.form.topic')} value={topic} options={topics} onChange={setTopic} className={account.field} />
      <div className={styles.row}>
        <TextField label={t('pages.contact.form.name')} autoComplete="name" value={name} onChange={setName} required error={errors.name} className={account.field} />
        <PhoneField
          label={t('pages.contact.form.phone')}
          codeLabel={t('pages.contact.form.countryCode')}
          country={store.address?.country ?? 'IN'}
          locale={locale}
          autoComplete="tel"
          value={phone}
          onChange={setPhone}
          required
          error={errors.phone}
          className={account.field}
          groupClassName={account.phone}
        />
      </div>
      <div className={styles.row}>
        <TextField label={t('pages.contact.form.email')} type="email" inputMode="email" autoComplete="email" note={t('pages.contact.form.optional')} value={email} onChange={setEmail} error={errors.email} className={account.field} />
        <TextField label={t('pages.contact.form.city')} autoComplete="address-level2" note={t('pages.contact.form.optional')} value={city} onChange={setCity} className={account.field} />
      </div>
      <TextField label={t('pages.contact.form.message')} hint={t('pages.contact.form.messageHint')} maxLength={500} value={message} onChange={setMessage} required error={errors.message} className={account.field} />
      <SubmitButton className={shop.primary}>{t('pages.contact.form.submit')}</SubmitButton>
    </Form>
  )
}
