import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { EventContext } from '../../context/EventContext.jsx' // adjust path if needed

const initial = {
    name: '', description: '', category: '', date: '', startTime: '', endTime: '',
    location: '', mode: 'offline', organizerName: '', contactEmail: '', contactPhone: '',
    banner: '', maxRegistrations: '', regStart: '', regEnd: '',
}

const input = 'mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 focus:outline-2 focus:outline-amber-500'

function Field({ label, wide, children }) {
    return (
        <label className={`block text-sm font-medium ${wide ? 'sm:col-span-2' : ''}`}>
            {label}
            {children}
        </label>
    )
}

function Section({ title, children }) {
    return (
        <section className="rounded-2xl bg-white p-5">
            <h2 className="mb-4 text-xl font-bold">{title}</h2>
            <div className="grid gap-4 sm:grid-cols-2">{children}</div>
        </section>
    )
}

export default function CreateEvent() {
    const { createEvent } = useContext(EventContext)
    const navigate = useNavigate()
    const [form, setForm] = useState(initial)
    const [saving, setSaving] = useState(false)

    // shared props for every text-like input
    const bind = (name) => ({
        name,
        value: form[name],
        className: input,
        onChange: (e) => setForm((prev) => ({ ...prev, [name]: e.target.value })),
    })

    const handleBanner = (e) => {
        const file = e.target.files[0];
        if (!file.type.startsWith('image/')) {
            toast.error("Please upload an image");
            return
        };
        const reader = new FileReader();
        reader.onloadend = () => {
            setForm((prev) => ({
                ...prev,
                banner: reader.result
            }));
        };
        reader.readAsDataURL(file);
    };

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!form.name || !form.date || !form.location) return toast.error('Enter an event name, date and location')
        if (!/[a-z0-9]/i.test(form.name)) return toast.error('Event name needs at least one English letter or number')
        if (form.startTime && form.endTime && form.endTime <= form.startTime) return toast.error('End time must be after start time')
        if (form.regStart && form.regEnd && form.regEnd <= form.regStart) return toast.error('Registration must close after it opens')

        setSaving(true);
        const event = await createEvent({
            ...form,
            status: 'draft',
            maxRegistrations: form.maxRegistrations ? Number(form.maxRegistrations) : undefined,
        })
        console.log(event._id)
        setSaving(false)

        if (event) navigate(`/dashboard/events/${event._id}/landing`)
    }

    return (
        <main className="min-h-screen bg-slate-100 px-5 py-8 text-indigo-950">
            <form onSubmit={handleSubmit} className="mx-auto max-w-3xl space-y-5">
                <h1 className="text-3xl font-extrabold">Create event</h1>

                <Section title="Event details">
                    <Field label="Event name *" wide><input {...bind('name')} required /></Field>
                    <Field label="Description" wide><textarea {...bind('description')} rows="4" /></Field>
                    <Field label="Category"><input {...bind('category')} placeholder="Workshop, hackathon..." /></Field>
                    <Field label="Banner image">
                        <input type="file" accept="image/*" onChange={handleBanner} className={input} />
                    </Field>
                    {form.banner && <img src={form.banner} alt="Banner preview" className="max-h-56 w-full rounded-lg object-cover sm:col-span-2" />}
                </Section>

                <Section title="Date and venue">
                    <Field label="Date *"><input type="date" {...bind('date')} required /></Field>
                    <Field label="Mode">
                        <select {...bind('mode')}>
                            <option value="offline">Offline</option>
                            <option value="online">Online</option>
                        </select>
                    </Field>
                    <Field label="Start time"><input type="time" {...bind('startTime')} /></Field>
                    <Field label="End time"><input type="time" {...bind('endTime')} /></Field>
                    <Field label={form.mode === 'online' ? 'Meeting link or platform *' : 'Venue *'} wide>
                        <input {...bind('location')} required />
                    </Field>
                </Section>

                <Section title="Organizer contact">
                    <Field label="Organizer name" wide><input {...bind('organizerName')} /></Field>
                    <Field label="Contact email"><input type="email" {...bind('contactEmail')} /></Field>
                    <Field label="Contact phone"><input type="tel" {...bind('contactPhone')} /></Field>
                </Section>

                <Section title="Registration">
                    <Field label="Maximum registrations" wide>
                        <input type="number" min="1" step="1" {...bind('maxRegistrations')} placeholder="Leave empty for unlimited" />
                    </Field>
                    <Field label="Opens"><input type="datetime-local" {...bind('regStart')} /></Field>
                    <Field label="Closes"><input type="datetime-local" {...bind('regEnd')} /></Field>
                </Section>

                <div className="flex justify-end gap-3">
                    {/* <button type="submit" value="draft" disabled={saving} className="rounded-lg border border-indigo-950 bg-white px-4 py-2 disabled:opacity-50 cursor-pointer" onClick={() => handleSubmit("draft")}>
                        Save draft
                    </button> */}
                    <button type="submit" disabled={saving} className="rounded-lg bg-amber-400 px-4 py-2 font-semibold disabled:opacity-50 cursor-pointer">
                        {saving ? 'Saving...' : 'Save and Continue'}
                    </button>
                </div>
            </form>
        </main>
    )
}