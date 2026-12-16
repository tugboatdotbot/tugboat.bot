const FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSf3JxR7iO508jhFGac97qVxDzu4M6jKduvyRZ_2dze88w8mRw/formResponse'

// Local previews link to the existing live list and never submit a signup.
if (location.origin === 'https://tugboat.bot') {
  const signup = document.querySelector('[data-join]')
  const status = signup.querySelector('[role=status]')
  const button = signup.querySelector('button')
  signup.hidden = false
  signup.addEventListener('submit', async event => {
    event.preventDefault()
    if (signup.elements.website.value || button.disabled) return
    const data = new FormData()
    data.append('entry.1082021681', signup.elements.email.value.trim())
    if (signup.elements.want.value) data.append('entry.2037070946', signup.elements.want.value)
    data.append('entry.1092229435', signup.elements.slips.value.trim())
    button.disabled = true
    try {
      await fetch(FORM_URL, { method: 'POST', mode: 'no-cors', body: data })
      // The form endpoint gives the browser no receipt.
      signup.querySelector('.row').hidden = true
      signup.querySelector('label').hidden = true
      status.textContent = 'Request sent. Thank you!'
    } catch {
      button.disabled = false
      status.textContent = 'Couldn’t reach the signup form. Please try again.'
    }
  })
} else {
  document.querySelector('#join .live').hidden = false
}
