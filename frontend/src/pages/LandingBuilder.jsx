import { useContext } from 'react'
import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { EventContext } from '../../context/EventContext'
import toast from 'react-hot-toast'
import axios from "axios";
import { Camera } from "lucide-react";
import { AuthContext } from '../../context/AuthContext'


const FIELDS = {
    schedule: ['time', 'title'],
    speakers: ['name', 'role'],
    sponsors: ['name', 'website'],
    faq: ['question', 'answer'],
}

const button = 'rounded border border-slate-300 bg-white px-2 py-1 text-sm text-slate-900 disabled:opacity-40'

// Looks like normal page text, but can be typed into while editing
function Editable({ editing, value = '', onChange, label, multiline, className = '' }) {
    if (!editing) return <span className={`${className}`}>{value}</span>

    const props = {
        value,
        placeholder: label,
        'aria-label': label,
        onChange: (e) => onChange(e.target.value),
        className: `w-full min-w-0 rounded border border-dashed border-slate-300 bg-transparent px-2 py-1 ${className}`,
    }
    return multiline ? <textarea rows={3} {...props} /> : <input {...props} />
}

export default function LandingBuilder() {
    const [sections, setSections] = useState([])
    const [editing, setEditing] = useState(true)
    const [event, setEvent] = useState({});
    const { eventId } = useParams();
    const [publishing, setPublishing] = useState(false)
    const { publishEvent, saveSections } = useContext(EventContext);
    const {navigate} = useContext(AuthContext);

    const update = (type, changes) =>
        setSections(sections.map((s) => (s.type === type ? { ...s, ...changes } : s)))

    const sorted = [...sections].sort((a, b) => a.order - b.order)
    const visible = sorted.filter((s) => s.isVisible)
    const hidden = sorted.filter((s) => !s.isVisible)

    const handleBannerChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onloadend = () => {
            setEvent((prev) => ({
                ...prev,
                banner: reader.result
            }))
        }
        reader.readAsDataURL(file)
    }

    // Swap with the neighbouring visible section
    const move = (i, step) => {
        const current = visible[i]
        const other = visible[i + step]

        setSections(sections.map((s) => {
            if (s.type === current.type) return { ...s, order: other.order }
            if (s.type === other.type) return { ...s, order: current.order }
            return s
        }))
    }

    const heading = (key, label, className) => (
        <Editable editing={editing} label={label} className={className} value={event[key]}
            onChange={(val) => setEvent({ ...event, [key]: val })} />
    )

    const handlePublish = async () => {
        try {
            setPublishing(true)
            await saveSections(eventId, sorted)
            const updated = await publishEvent(eventId, event)
            setEvent(updated)
            navigate("/dashboard")
        } catch (error) {
            toast.error(error.message)
        } finally {
            setPublishing(false)
        }
    }

    useEffect(() => {
        if (!eventId) return;
        const getSections = async (eventId) => {
            try {
                const { data } = await axios.get(`/api/events/${eventId}/sections`);
                if (data.success) {
                    setEvent(data.event)
                    setSections(data.section);
                } else {
                    toast.error(data.message);
                }
            } catch (error) {
                toast.error(error.message);
            }
        }
        getSections(eventId);
    }, [eventId]);
    return (
        <div className="min-h-screen bg-white text-slate-900 pb-10">
            <header className="relative group mb-10 overflow-hidden rounded-b-xl">
                <img
                    src={event.banner}
                    alt=""
                    className="h-100 w-full object-cover object-center"
                />

                {editing && (
                    <>
                        <input
                            type="file"
                            id="banner-upload"
                            accept="image/*"
                            className="hidden"
                            onChange={handleBannerChange}
                        />

                        <label
                            htmlFor="banner-upload"
                            className="
                    absolute inset-0
                    flex items-center justify-center
                    bg-black/40
                    opacity-0
                    group-hover:opacity-100
                    transition-opacity duration-300
                    cursor-pointer
                "
                        >
                            <div className="flex flex-col items-center text-white">
                                <Camera size={36} />
                                <span className="mt-2 text-sm font-medium">
                                    Change Banner
                                </span>
                            </div>
                        </label>
                    </>
                )}
            </header>
            <div className="mx-auto max-w-3xl space-y-2 p-6">
                <h1>{heading('name', 'Event name', 'text-4xl font-bold')}</h1>
                <div>{heading('date', 'Date')}</div>
                <div>{heading('location', 'Location')}</div>

            </div>
            <main className="mx-auto max-w-3xl space-y-8 p-6">
                {visible.map((s, i) => {
                    const fields = FIELDS[s.type]
                    const items = s.content.items || []
                    const setItems = (next) => update(s.type, { content: { items: next } })

                    return (
                        <section key={s.type} className="space-y-2">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <h2 className="text-2xl font-bold capitalize">{s.type}</h2>
                                {editing && (
                                    <div className="flex gap-2">
                                        <button className={button} disabled={i === 0} onClick={() => move(i, -1)}>Up</button>
                                        <button className={button} disabled={i === visible.length - 1} onClick={() => move(i, 1)}>Down</button>
                                        <button className={button} onClick={() => update(s.type, { isVisible: false })}>Hide</button>
                                    </div>
                                )}
                            </div>

                            {!fields && (
                                <div>
                                    <Editable editing={editing} multiline label={s.type} value={s.content.text}
                                        onChange={(text) => update(s.type, { content: { text } })} />
                                </div>
                            )}

                            {fields && items.map((item, n) => (
                                <div key={n} className="flex gap-3">
                                    {fields.map((f) => (
                                        <Editable key={f} editing={editing} label={f} value={item[f]}
                                            onChange={(v) => setItems(items.map((x, k) => (k === n ? { ...x, [f]: v } : x)))} />
                                    ))}
                                    {editing && <button className={button} onClick={() => setItems(items.filter((_, k) => k !== n))}>Remove</button>}
                                </div>
                            ))}

                            {fields && editing && <button className={button} onClick={() => setItems([...items, {}])}>Add item</button>}
                        </section>
                    )
                })}

                {editing && hidden.length > 0 && (
                    <div className="flex flex-wrap gap-2 border-t border-slate-200 pt-4">
                        {hidden.map((s) => (
                            <button key={s.type} className={button} onClick={() => update(s.type, { isVisible: true })}>
                                Add {s.type}
                            </button>
                        ))}
                    </div>
                )}
                <button className="rounded-lg bg-amber-400 px-4 py-2 font-semibold text-slate-900 cursor-pointer">Register</button>
            </main>
            <div className='flex mx-auto gap-5 w-full justify-center items-center'>
                <button className=" block rounded-lg border border-slate-300 bg-white text-sm disabled:opacity-40 px-6 py-2 font-semibold text-slate-900 cursor-pointer" onClick={() => setEditing(!editing)}>
                    {editing ? 'View as visitor' : 'Back to editing'}
                </button>
                <button className=' block rounded-lg bg-amber-400 px-6 py-2 font-semibold text-slate-900 cursor-pointer' onClick={handlePublish} disabled={publishing}>Publish</button>
            </div>
        </div>
    )
}