import { useEffect, useRef, useState } from 'react'
import { I, Link, getUser, signOut } from './ui.jsx'

const PUBLIC = [['Home', '/', 'home'], ['Doctors', '/patient/doctors', 'users'], ['About Us', '/about', 'info'], ['Meditation Counselor', '/counselor', 'benzi'], ['Resources', '/resources', 'report'], ['Subscription', '/subscription', 'crown'], ['FAQs', '/faqs', 'help'], ['Contact Us', '/contact', 'mail']]

// shared off-canvas behaviour: Escape closes, page scroll locked, focus moves in and back out
export function useDrawer(open, setOpen, firstRef, returnRef) {
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    firstRef.current?.focus()
    const onKey = e => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', onKey)
    const back = returnRef.current
    return () => { document.body.style.overflow = prev; removeEventListener('keydown', onKey); back?.focus({ preventScroll: true }) }
  }, [open]) // eslint-disable-line
}

export function Header({ path }) {
  const user = getUser()
  const [open, setOpen] = useState(false)
  const closeRef = useRef(null), burgerRef = useRef(null)
  useEffect(() => setOpen(false), [path])
  useDrawer(open, setOpen, closeRef, burgerRef)
  const go = () => setOpen(false)
  return (
    <>
      <div className="topbar"><div><span><I.phone s={14} />+123 456789</span><span><I.mail s={14} />Benzi@gmail.com</span></div>{!user && <Link to="/auth">Login/Signup</Link>}</div>
      <header className="nav">
        <Link className="logo" to="/" aria-label="Benzi home" />
        <ul>{PUBLIC.map(([l, to]) => <li key={l}><Link to={to} aria-current={path === to ? 'page' : undefined}>{l}</Link></li>)}</ul>
        {user
          ? <div className="me on"><span className="bell" aria-label="4 notifications"><I.bell s={24} /><b>4</b></span><Link to={'/' + user.role + '/profile'} className="who"><i>{user.name[0]}</i><span><strong>{user.name.toUpperCase()}</strong><small>{user.email}</small></span></Link></div>
          : <Link className="trial" to="/register">Free Trial</Link>}
        <button ref={burgerRef} type="button" className="burger" aria-expanded={open} aria-controls="site-drawer" aria-label="Open menu" onClick={() => setOpen(true)}><I.menu s={24} /></button>
      </header>
      <div className={`drawer-scrim ${open ? 'on' : ''}`} onClick={go} aria-hidden="true" />
      <aside id="site-drawer" className={`drawer ${open ? 'on' : ''}`} role="dialog" aria-modal="true" aria-label="Site menu" inert={!open}>
        <div className="drawer-head"><Link className="logo" to="/" aria-label="Benzi home" onClick={go} /><button ref={closeRef} type="button" className="drawer-x" aria-label="Close menu" onClick={go}><I.close s={22} /></button></div>
        {user && <Link to={'/' + user.role} className="drawer-me" onClick={go}><i>{user.name[0]}</i><span><b>{user.full || user.name}</b><small>{user.email}</small></span><I.arrow s={18} /></Link>}
        <nav aria-label="Main"><ul className="drawer-links">{PUBLIC.map(([l, to, ic], k) => { const Ic = I[ic]; return <li key={l} style={{ '--i': k }}><Link to={to} aria-current={path === to ? 'page' : undefined} onClick={go}><span className="ic"><Ic s={20} /></span>{l}<I.chev s={16} /></Link></li> })}</ul></nav>
        <div className="drawer-cta">
          {user
            ? <><Link className="btn primary" to={'/' + user.role} onClick={go}>My Dashboard</Link><button type="button" className="btn secondary" onClick={() => { go(); signOut() }}><I.out s={18} />Logout</button></>
            : <><Link className="btn primary" to="/register" onClick={go}>Start Free Trial<I.arrow s={18} /></Link><Link className="btn secondary" to="/login" onClick={go}>Login</Link></>}
        </div>
        <div className="drawer-foot"><a href="tel:+123456789"><I.phone s={16} />+123 456789</a><a href="mailto:Benzi@gmail.com"><I.mail s={16} />Benzi@gmail.com</a><p>Need urgent help? Call <a href="tel:1122">1122</a>.</p></div>
      </aside>
    </>
  )
}

export function Footer() {
  return (
    <footer className="site-foot">
      <div className="cols">
        <div><span className="logo cream" role="img" aria-label="Benzi" /><p>Empowering mental wellness through personalized care and evidence-based therapies. Take the first step towards a brighter future with us.</p>
          <h5 style={{ margin: '22px 0 0' }}>Social Links</h5>
          <div className="social">
            <a href="#/" aria-label="Facebook"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z" /></svg></a>
            <a href="#/" aria-label="LinkedIn"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" /></svg></a>
            <a href="#/" aria-label="X"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4l16 16M20 4 4 20" /></svg></a>
            <a href="#/" aria-label="Instagram"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5v.01" /></svg></a>
          </div></div>
        <div><h5>Quick Links</h5><ul>{[['Home', '/'], ['Subscriptions', '/subscription'], ['About Us', '/about'], ['Blogs', '/resources'], ['Virtual Counselor', '/counselor'], ["FAQ's", '/faqs'], ['Resources', '/resources'], ['Contact Us', '/contact']].map(([l, to]) => <li key={l}><Link to={to}>{l}</Link></li>)}</ul></div>
        <div className="contact"><h5 style={{ margin: 0 }}>Contact Links</h5>
          <div><I.pin s={18} />Building number 81, G3 Johar Town, Lhr</div>
          <div><I.mail s={18} /><a href="mailto:benzi@example.com">benzi@example.com</a></div>
          <div><I.phone s={18} /><a href="tel:+92234567890">+92 234 567 890</a></div></div>
        <div><h5>Subscribe to Our Newsletter</h5><p style={{ fontSize: 13, margin: 0 }}>Wellness tips and new resources, about once a month.</p>
          <form className="news" onSubmit={e => { e.preventDefault(); e.target.reset() }}><label className="sr-only" htmlFor="nl">Email</label><input id="nl" type="email" required placeholder="email@example.com" /><button>Subscribe</button></form></div>
      </div>
      <div className="copy">©2025 University of Central Punjab All Rights Reserved.</div>
    </footer>
  )
}

/* menus copy the Figma side panels per role */
const MENUS = {
  patient: [['Dashboard', '', I.home], ['Conversations', '/conversation', I.chat], ['Goals', '/goals', I.goal], ['Progress', '/progress', I.progress], ['Appointment', '/appointment', I.cal], ['Help & Support', '/help', I.help], ['Reports', '/reports', I.report], ['Profile', '/profile', I.user]],
  therapist: [['Dashboard', '', I.home], ['Appointment', '/appointment', I.cal], ['Clients', '/clients', I.users], ['Services', '/services', I.service], ['Payment', '/payments', I.card], ['Subscription', '/subscription', I.crown], ['About Benzi', '/about', I.benzi], ['Profile', '/profile', I.user]],
  admin: [['Dashboard', '', I.home], ['Doctors', '/doctors', I.users], ['Subscriptions', '/subscriptions', I.crown], ['Patients', '/patients', I.help], ['Revenue', '/revenue', I.card], ['Send Credentials', '/credentials', I.key], ['Customer Support', '/support', I.support], ['Profile', '/profile', I.user], ['About Benzi', '/about', I.benzi]],
}
const TIPS = {
  patient: ['Set Realistic Goals', 'Set realistic and achievable goals for yourself, both short-term and long-term. Break larger goals into smaller, manageable steps to avoid feeling overwhelmed.'],
  therapist: ['Set Realistic Goals', 'Review today’s sessions and leave notes while they’re fresh. Small, steady habits keep your practice calm.'],
  admin: ['Set Realistic Goals', 'Track admin tasks consistently for steady growth.'],
}

/* signed-in page: welcome title, content, teal menu on the right (drawer on small screens) */
export function Dash({ role, path, title, children, wide }) {
  const user = getUser() || { name: 'Fiza' }
  const base = '/' + role
  const [open, setOpen] = useState(false)
  const closeRef = useRef(null), btnRef = useRef(null)
  useEffect(() => setOpen(false), [path])
  useDrawer(open && matchMedia('(max-width:1100px)').matches, setOpen, closeRef, btnRef)
  const items = MENUS[role]
  return (
    <div className="dash-page">
      <div className="dash-top">
        {title !== false && <h1 className="welcome">{title || `Welcome ${user.name}!`}</h1>}
        <button ref={btnRef} type="button" className="btn secondary dash-burger" aria-expanded={open} aria-controls="dash-menu" onClick={() => setOpen(!open)}><I.menu s={18} />Menu</button>
      </div>
      <div className={`dash ${wide ? 'wide' : ''}`}>
        <div className="dash-main">{children}</div>
        <nav id="dash-menu" className={`menu ${open ? 'open' : ''}`} aria-label={`${role} menu`}>
          <button ref={closeRef} type="button" className="toggle" aria-label="Close menu" onClick={() => setOpen(false)}><I.close s={20} /></button>
          {role === 'admin' && <div className="menu-me"><span>B</span>Benzi Admin</div>}
          {items.map(([l, to, Ic]) => {
            const href = base + to
            const cur = path === href || (to && path.startsWith(href + '/'))
            return <Link key={l} to={href} aria-current={cur ? 'page' : undefined}><Ic s={24} />{l}</Link>
          })}
          <div className="goal"><span className="bulb"><svg width="26" height="26" viewBox="0 0 24 24" fill="#f5d547" stroke="#0b0c0d" strokeWidth="1.2" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z" /></svg></span><h6>{TIPS[role][0]}</h6><p>{TIPS[role][1]}</p></div>
          <a href="#/" className="out" onClick={e => { e.preventDefault(); signOut() }}><I.out s={24} />Logout</a>
        </nav>
        <div className={`scrim ${open ? 'on' : ''}`} aria-hidden="true" onClick={() => setOpen(false)} />
      </div>
    </div>
  )
}
