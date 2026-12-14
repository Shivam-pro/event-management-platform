import { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../../context/AuthContext.jsx';
import { EventContext } from '../../context/EventContext.jsx'

// Sample data shaped like the Event model. Replace with your API response.
const sample = [
    { _id: '1', name: 'TechFest 2027', status: 'published', date: '2027-01-22', location: 'Main Auditorium', mode: 'offline', registrationCount: 132, maxRegistrations: 150 },
    { _id: '2', name: 'Intro to Open Source', status: 'draft', date: '2027-02-05', location: 'Google Meet', mode: 'online', registrationCount: 0, maxRegistrations: 80 },
    { _id: '3', name: 'Winter Hack Night', status: 'closed', date: '2026-11-28', location: 'Lab 3', mode: 'offline', registrationCount: 60, maxRegistrations: 60 },
]

const sampleRegistrations = [
    { _id: 'r1', attendeeEmail: 'rahul@example.com', registrationCode: 'REG-8A3F21C9D0', eventId: { name: 'TechFest 2027' }, createdAt: '2026-12-09T10:30:00Z' },
    { _id: 'r2', attendeeEmail: 'priya@example.com', registrationCode: 'REG-1BC47E90AF', eventId: { name: 'TechFest 2027' }, createdAt: '2026-12-08T15:10:00Z' },
]

const filters = ['all', 'published', 'draft', 'closed'];

const statusStyle = {
    published: 'bg-emerald-100 text-emerald-800',
    draft: 'bg-amber-100 text-amber-800',
    closed: 'bg-slate-200 text-slate-700',
}

const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500'

export default function Dashboard({ recentRegistrations = sampleRegistrations, onCreate, onOpen }) {
    const {navigate, authUser} = useContext(AuthContext);
    const {events, getEvents} = useContext(EventContext)
    const [filter, setFilter] = useState('all')
    const [search, setSearch] = useState('')

    const shown = events.filter((e) =>
        (filter === 'all' || e.status === filter) &&
        e.name.toLowerCase().includes(search.trim().toLowerCase())
    )
    const total = events.reduce((sum, e) => sum + (e.registrationCount || 0), 0)
    const live = events.filter((e) => e.status === 'published').length

    const today = new Date().toLocaleDateString('en-CA') // local YYYY-MM-DD
    const isPast = (e) => Boolean(e.date) && e.date.slice(0, 10) < today
    const time = (e) => (e.date ? new Date(e.date).getTime() : Infinity)
    const groups = [
        { title: 'Upcoming events', items: shown.filter((e) => !isPast(e)).sort((a, b) => time(a) - time(b)) },
        { title: 'Past events', items: shown.filter(isPast).sort((a, b) => time(b) - time(a)) },
    ]
    const stats = [
        ['Total events created', events.length],
        ['Active events', live],
        ['Total registrations', total],
    ]
    console.log("groups: ",groups)

    useEffect(()=>{
        if(authUser){
            getEvents()
        }
    },[authUser])
    // console.log(events)

    return (
        <main className="min-h-screen bg-slate-100 px-5 py-8 text-indigo-950">
            <div className="mx-auto max-w-4xl">
                <header className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-extrabold">{authUser?.orgname}</h1>
                    </div>
                    <button onClick={()=>navigate('/dashboard/createevent')} className={`rounded-lg bg-amber-400 px-4 py-2 font-semibold hover:bg-amber-300 ${focus} cursor-pointer`}>
                        Create event
                    </button>
                </header>

                <dl className="mt-6 grid gap-3 sm:grid-cols-3">
                    {stats.map(([label, value]) => (
                        <div key={label} className="rounded-2xl bg-white p-5">
                            <dt className="text-slate-600">{label}</dt>
                            <dd className="text-4xl font-extrabold">{value}</dd>
                        </div>
                    ))}
                </dl>

                <div className="mb-4 mt-7 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                        {filters.map((f) => (
                            <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}
                                className={`rounded-lg border cursor-pointer border-indigo-950 px-3 py-2 capitalize ${focus} ${filter === f ? 'bg-indigo-950 text-white' : 'bg-white'}`}>
                                {f}
                            </button>
                        ))}
                    </div>
                    <input type="search" aria-label="Search events" placeholder="Search events"
                        value={search} onChange={(e) => setSearch(e.target.value)}
                        className={`rounded-lg border border-slate-300 bg-white px-3 py-2 ${focus}`} />
                </div>

                {shown.length === 0 && (
                    <p className="py-6 text-slate-600">
                        {events.length ? 'No events match. Try another filter or search.' : 'No events yet. Create your first event to start taking registrations.'}
                    </p>
                )}

                {groups.map((group) => group.items.length > 0 && (
                    <section key={group.title} className="mt-6">
                        <h2 className="mb-3 text-2xl font-bold">{group.title}</h2>
                        <ul className="space-y-4">
                            {group.items.map((e) => {
                                const date = e.date ? new Date(e.date) : null
                                const count = e.registrationCount || 0
                                const max = e.maxRegistrations
                                return (
                                    <li key={e._id} className="grid grid-cols-[90px_1fr] overflow-hidden rounded-2xl bg-white sm:grid-cols-[110px_1fr_210px]">
                                        <div className="flex flex-col items-center justify-center border-r-4 border-slate-100 bg-indigo-950 p-3 text-center text-white">
                                            <strong className="text-4xl text-amber-400">{date ? date.getUTCDate() : '?'}</strong>
                                            <span className="text-sm">{date ? date.toLocaleString('en-IN', { month: 'short', year: 'numeric', timeZone: 'UTC' }) : 'No date'}</span>
                                        </div>
                                        <div className="flex flex-col items-start justify-center gap-1 px-5 py-4">
                                            <h2 className="text-xl font-bold">{e.name}</h2>
                                            <p className="text-slate-600">{e.location || 'Location not set'} ({e.mode})</p>
                                            <span className={`rounded-full px-3 py-0.5 text-sm capitalize ${statusStyle[e.status]}`}>{e.status}</span>
                                        </div>
                                        <div className="col-span-2 flex flex-col items-start justify-center gap-2 border-t border-slate-100 px-5 py-4 sm:col-span-1 sm:border-t-0">
                                            <p className="text-slate-600">{max ? `${count} of ${max} seats filled` : `${count} registered`}</p>
                                            {max && <progress value={count} max={max} aria-label={`Seats filled for ${e.name}`} className="w-full accent-indigo-950" />}
                                            <button onClick={() => navigate(`/dashboard/events/${e._id}/landing`)} className={`rounded-lg border border-indigo-950 px-3 py-1.5 hover:bg-slate-100 ${focus} cursor-pointer`}>
                                                Manage
                                            </button>
                                        </div>
                                    </li>
                                )
                            })}
                        </ul>
                    </section>
                ))}

                <section className="mt-10">
                    <h2 className="mb-3 text-2xl font-bold">Recent registrations</h2>
                    <div className="overflow-x-auto rounded-2xl bg-white">
                        {recentRegistrations.length === 0 ? (
                            <p className="p-5 text-slate-600">No registrations yet. Publish an event and share its link.</p>
                        ) : (
                            <table className="w-full whitespace-nowrap text-left">
                                <thead className="border-b border-slate-200 text-slate-600">
                                    <tr>
                                        {['Attendee', 'Event', 'Code', 'Registered on'].map((h) => (
                                            <th key={h} className="px-5 py-3 font-medium">{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {recentRegistrations.map((r) => (
                                        <tr key={r._id}>
                                            <td className="px-5 py-3">{r.attendeeEmail}</td>
                                            <td className="px-5 py-3">{r.eventId?.name}</td>
                                            <td className="px-5 py-3">{r.registrationCode}</td>
                                            <td className="px-5 py-3">{new Date(r.createdAt).toLocaleDateString('en-IN', { dateStyle: 'medium' })}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </section>
            </div>
        </main>
    )
}