import { useEffect, useState } from 'react'
import { I, Link, getUser, signOut } from './ui.jsx'

const PUBLIC = [['Home', '/'], ['Doctors', '/patient/doctors'], ['About Us', '/about'], ['Meditation Counselor', '/counselor'], ['Resources', '/resources'], ['Subscription', '/subscription'], ['FAQs', '/faqs'], ['Contact Us', '/contact']]

export function Header({ path }) {
  const user = getUser()
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [path])
  return (
    <>
      <div className="topbar"><div><span><I.phone s={14} />+123 456789</span><span><I.mail s={14} />Benzi@gmail.com</span></div>{!user && <Link to="/auth">Login/Signup</Link>}</div>
      <header className={`nav ${open ? 'open' : ''}`}>
        <Link className="logo" to="/" aria-label="Benzi home" />
        <ul id="site-links">{PUBLIC.map(([l, to]) => <li key={l}><Link to={to} aria-current={path === to ? 'page' : undefined}>{l}</Link></li>)}</ul>
        {user
          ? <div className="me on"><span className="bell" aria-label="4 notifications"><I.bell s={24} /><b>4</b></span><Link to={'/' + user.role + '/profile'} className="who"><i>{user.name[0]}</i><span><strong>{user.name.toUpperCase()}</strong><small>{user.email}</small></span></Link></div>
          : <Link className="trial" to="/register">Free Trial</Link>}
        <button type="button" className="burger" aria-expanded={open} aria-controls="site-links" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <I.close s={24} /> : <I.menu s={24} />}</button>
      </header>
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
  useEffect(() => setOpen(false), [path])
  const items = MENUS[role]
  return (
    <div className="dash-page">
      <div className="dash-top">
        {title !== false && <h1 className="welcome">{title || `Welcome ${user.name}!`}</h1>}
        <button type="button" className="btn secondary dash-burger" aria-expanded={open} aria-controls="dash-menu" onClick={() => setOpen(!open)}><I.menu s={18} />Menu</button>
      </div>
      <div className={`dash ${wide ? 'wide' : ''}`}>
        <div className="dash-main">{children}</div>
        <nav id="dash-menu" className={`menu ${open ? 'open' : ''}`} aria-label={`${role} menu`}>
          <button type="button" className="toggle" aria-label="Close menu" onClick={() => setOpen(false)}><I.close s={20} /></button>
          {role === 'admin' && <div className="menu-me"><span>B</span>Benzi Admin</div>}
          {items.map(([l, to, Ic]) => {
            const href = base + to
            const cur = path === href || (to && path.startsWith(href + '/'))
            return <Link key={l} to={href} aria-current={cur ? 'page' : undefined}><Ic s={24} />{l}</Link>
          })}
          <div className="goal"><span className="bulb"><svg width="26" height="26" viewBox="0 0 24 24" fill="#f5d547" stroke="#0b0c0d" strokeWidth="1.2" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z" /></svg></span><h6>{TIPS[role][0]}</h6><p>{TIPS[role][1]}</p></div>
          <a href="#/" className="out" onClick={e => { e.preventDefault(); signOut() }}><I.out s={24} />Logout</a>
        </nav>
        {open && <button type="button" className="scrim" aria-label="Close menu" onClick={() => setOpen(false)} />}
      </div>
    </div>
  )
}
