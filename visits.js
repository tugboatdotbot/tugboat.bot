// Visit counter: one row per page view in the Google Form "Tugboat visits" (Sheet of the same name).
// Sends the page, where the visitor came from, phone or computer, and a random number kept in this browser.
// No cookies, no IP address, nothing personal. Skipped for robots (see below).
;(() => {
	if (location.origin !== 'https://tugboat.bot' || navigator.webdriver || /bot|crawl|spider|slurp|inspectiontool|lighthouse|headless|preview/i.test(navigator.userAgent)) return
	let visitor = ''
	try { visitor = localStorage.getItem('tb-v') || ''; if (!visitor) { visitor = Math.random().toString(36).slice(2, 12); localStorage.setItem('tb-v', visitor) } } catch {}
	const q = new URLSearchParams(location.search)
	let source = q.get('utm_source') || q.get('ref') || q.get('from') || ''
	if (!source && document.referrer) { try { const h = new URL(document.referrer).hostname.replace(/^www\./, ''); if (h !== location.hostname) source = h } catch {} }
	const d = new FormData()
	d.append('entry.1834262139', location.pathname || '/')
	d.append('entry.1310039105', source || 'direct')
	d.append('entry.1872699160', visitor || 'unknown')
	d.append('entry.765420817', matchMedia('(max-width: 760px)').matches ? 'phone' : 'computer')
	// Count the visit only once a person does something (scroll, mouse, touch, key). Link checkers and
	// previewers load the page and run it, but never do these, so they are not counted.
	// It also waits until the page has been open 2 seconds: on Nov 19 LinkedIn's link checker sent 4 "visits"
	// in the same second, each with a new browser number.
	const events = ['scroll', 'pointermove', 'pointerdown', 'touchstart', 'keydown']
	const t0 = Date.now()
	const send = () => {
		events.forEach(e => removeEventListener(e, send, true))
		setTimeout(() => {
			if (document.visibilityState === 'hidden') return
			try { fetch('https://docs.google.com/forms/d/e/1FAIpQLSfNrJhDmcocQgchXlww7f_4qbJp6adWWpwGg-5LMCxfqk2dkA/formResponse', { method: 'POST', mode: 'no-cors', body: d, keepalive: true }) } catch {}
		}, Math.max(0, 2000 - (Date.now() - t0)))
	}
	events.forEach(e => addEventListener(e, send, { capture: true, passive: true }))
})()
// Keep the homepage beacon on the published site only.
if (location.origin === 'https://tugboat.bot' && document.querySelector('.products')) {
  const beacon = document.createElement('script')
  beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js'
  beacon.dataset.cfBeacon = '{"token": "ef85ecb2f5f54a8eaa55469e5325b684"}'
  document.head.append(beacon)
}
