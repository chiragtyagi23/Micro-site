import { type FormEvent } from 'react'
import { useSiteSection } from '../lib/siteApi'

type TitleParts = { before: string; italic: string; after: string }

type SelectField = {
  label: string
  id: string
  name: string
  options: { value: string; label: string }[]
}

type EnquiryPayload = {
  left: {
    sectionLabel: string
    title: TitleParts
    lead: string
    contacts: { icon: string; text: string }[]
  }
  right: {
    formTitle: string
    formSub: string
    nameField: { label: string; placeholder: string; id: string; name: string }
    phoneField: { label: string; placeholder: string; id: string; name: string }
    bhkField: SelectField
    budgetField: SelectField
    submitLabel: string
    disclaimerLine1: string
    disclaimerLine2: string
  }
}

export function Enquiry() {
  const { data, error } = useSiteSection<EnquiryPayload>('VITE_ENQUIRY_API_URL', '/demo-api/enquiry.json')

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    window.alert('Thank you! Our team will contact you within 24 hours.')
  }

  if (error) {
    return (
      <section id="enquiry">
        <div className="site-api-error">Enquiry: {error}</div>
      </section>
    )
  }

  if (!data) {
    return <section id="enquiry" style={{ minHeight: 400 }} aria-busy="true" />
  }

  const L = data.left
  const R = data.right

  return (
    <section id="enquiry">
      <div className="enquiry-wrap">
        <div className="enq-left">
          <div className="sec-label sec-label-light">{L.sectionLabel}</div>
          <h2 className="sec-h sec-h-light">
            {L.title.before}
            <em>{L.title.italic}</em>
            {L.title.after}
          </h2>
          <p className="sec-body-light enq-lead">{L.lead}</p>
          <div className="enq-info">
            {L.contacts.map((c) => (
              <div key={c.text} className="enq-info-item">
                <i>{c.icon}</i> {c.text}
              </div>
            ))}
          </div>
        </div>

        <div className="enq-right">
          <div className="form-title">{R.formTitle}</div>
          <div className="form-sub">{R.formSub}</div>

          <form onSubmit={onSubmit}>
            <div className="frow">
              <label htmlFor={R.nameField.id}>{R.nameField.label}</label>
              <input
                id={R.nameField.id}
                type="text"
                placeholder={R.nameField.placeholder}
                name={R.nameField.name}
                autoComplete="name"
              />
            </div>
            <div className="frow">
              <label htmlFor={R.phoneField.id}>{R.phoneField.label}</label>
              <input
                id={R.phoneField.id}
                type="tel"
                placeholder={R.phoneField.placeholder}
                name={R.phoneField.name}
                autoComplete="tel"
              />
            </div>
            <div className="frow-two">
              <div className="frow">
                <label htmlFor={R.bhkField.id}>{R.bhkField.label}</label>
                <select id={R.bhkField.id} name={R.bhkField.name} defaultValue="">
                  {R.bhkField.options.map((o) => (
                    <option key={o.value || 'empty'} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="frow">
                <label htmlFor={R.budgetField.id}>{R.budgetField.label}</label>
                <select id={R.budgetField.id} name={R.budgetField.name} defaultValue="">
                  {R.budgetField.options.map((o) => (
                    <option key={o.value || 'empty-b'} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <button type="submit" className="fsubmit">
              {R.submitLabel}
            </button>
            <div className="fdisclaim">
              {R.disclaimerLine1}
              <br />
              {R.disclaimerLine2}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
