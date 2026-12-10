import { Link } from 'react-router-dom';

// const fallbacks = ['#3B5BDB', '#2FBF9B', '#7048E8', '#E8590C', '#1C7ED6'];
// const hash = (s = '') => [...s].reduce((a, c) => a + c.charCodeAt(0), 0);

// const status = {
//   open: null, // seats text is shown instead
//   full: { text: 'Sold out', cls: 'bg-[#FDECEF] text-[#9E2A40]' },
//   not_started: { text: 'Registration not open yet', cls: 'bg-[#FFF4E0] text-[#8A5A00]' },
//   ended: { text: 'Registration ended', cls: 'bg-[#EEF0F8] text-[#5A6080]' },
//   closed: { text: 'Registration closed', cls: 'bg-[#EEF0F8] text-[#5A6080]' },
// };

export default function EventCard({ event }) {
//   const d = new Date(event.date);
//   const month = d.toLocaleString('en-IN', { month: 'short' });
//   const day = d.getDate();
//   const color = fallbacks[hash(event.name) % fallbacks.length];
//   const st = status[event.registrationState];
//   const lowSeats = event.registrationState === 'open' && event.seatsLeft <= 10;

  return (
    <Link
      to={`/event/${event.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#E1E4F0] bg-white transition hover:border-[#3B5BDB] focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B5BDB]"
    >
      <div className="relative aspect-video overflow-hidden" style={{ background: color }}>
        {event.bannerUrl ? (
          <img src={event.bannerUrl} alt="" loading="lazy" className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
        ) : (
          <div className="grid h-full place-items-center text-5xl font-bold text-white/80 font-['Bricolage_Grotesque',sans-serif]">
            {event.name.charAt(0)}
          </div>
        )}

        {/* Date stub */}
        <div className="absolute left-3 top-3 w-14 overflow-hidden rounded-lg bg-white text-center shadow">
          <p className="bg-[#1B1F3B] py-0.5 text-xs font-medium text-white">{month}</p>
          <p className="py-1 text-xl font-bold leading-none font-['Bricolage_Grotesque',sans-serif]">{day}</p>
        </div>

        <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-medium">
          {event.mode === 'online' ? 'Online' : 'In person'}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm font-medium text-[#3B5BDB]">{event.category}</p>
        <h3 className="mt-1 text-lg font-bold leading-snug font-['Bricolage_Grotesque',sans-serif]">{event.name}</h3>

        <p className="mt-2 text-sm text-[#5A6080]">
          {event.startTime}
          {event.endTime ? ` to ${event.endTime}` : ''}, {event.location}
        </p>
        {event.organizerName && <p className="mt-1 text-sm text-[#7A809F]">By {event.organizerName}</p>}

        <div className="mt-auto pt-4">
          {st ? (
            <span className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${st.cls}`}>{st.text}</span>
          ) : (
            <span
              className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
                lowSeats ? 'bg-[#FFF4E0] text-[#8A5A00]' : 'bg-[#E3F7F1] text-[#157A60]'
              }`}
            >
              {event.seatsLeft} {event.seatsLeft === 1 ? 'seat' : 'seats'} left
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}