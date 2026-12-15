import { useEffect } from 'react'
import './site.css'
import { useRoute, getUser, DEMO } from './ui.jsx'
import { Header, Footer, Dash } from './layout.jsx'
import Onboarding from './onboarding.jsx'
import * as Pub from './pages/public.jsx'
import * as Pat from './pages/patient.jsx'
import * as Th from './pages/therapist.jsx'
import * as Ad from './pages/admin.jsx'

const PUBLIC = { '/': Pub.Home, '/about': Pub.About, '/counselor': Pub.Counselor, '/resources': Pub.Resources, '/subscription': Pub.Subscription, '/faqs': Pub.Faqs, '/contact': Pub.Contact, '/auth': Pub.Auth, '/login': Pub.Login, '/forgot': Pub.Forgot, '/register': Onboarding }
const DASH = {
  patient: { '': Pat.Dashboard, '/conversation': Pat.Conversation, '/goals': Pat.Goals, '/progress': Pat.Progress, '/appointment': Pat.Appointment, '/doctors': Pat.Doctors, '/help': Pat.Help, '/reports': Pat.Reports, '/profile': Pat.Profile },
  therapist: { '': Th.Dashboard, '/appointment': Th.Appointment, '/clients': Th.Clients, '/services': Th.Services, '/payments': Th.Payments, '/subscription': Th.Subscription, '/about': Th.AboutBenzi, '/profile': Th.ProfileForm, '/setup': () => <Th.ProfileForm setup /> },
  admin: { '': Ad.Dashboard, '/doctors': Ad.Doctors, '/subscriptions': Ad.Subscriptions, '/patients': Ad.Patients, '/revenue': Ad.Revenue, '/credentials': Ad.Credentials, '/support': Ad.Support, '/profile': Ad.Profile, '/about': Th.AboutBenzi },
}

export default function App() {
  const path = useRoute()
  const [, role, ...rest] = path.split('/')
  const sub = rest.length ? '/' + rest.join('/') : ''
  const Page = DASH[role]?.[sub]
  const user = getUser()
  // demo: opening any dashboard link signs in that role's demo user, so every screen can be shown directly
  if (Page && user?.role !== role) localStorage.setItem('benzi-user', JSON.stringify(DEMO[role]))
  useEffect(() => { document.body.classList.toggle('in', !!getUser()) })
  const Pub_ = PUBLIC[path]
  return (
    <>
      <Header path={path} />
      {Page ? <Dash role={role} path={path} title={role === 'admin' && sub ? false : undefined} wide={sub === '/doctors' && role === 'patient'}><Page /></Dash>
        : Pub_ === Onboarding ? <Onboarding /> : Pub_ ? <main className={path === '/' ? 'home' : 'pub'}><Pub_ /></main>
          : <main className="sec wrap" style={{ textAlign: 'center' }}><h1 className="h2">Page not found</h1><p><a href="#/">Back to home</a></p></main>}
      <Footer />
    </>
  )
}
