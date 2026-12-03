export function createAuditEmailHref(recipient, subject, body) {
  const href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  return href.length <= 1800 ? href : ''
}
