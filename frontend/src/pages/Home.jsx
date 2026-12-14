import { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import EventCard from '../components/EventCard';
import { AuthContext } from '../../context/AuthContext';
import { EventContext } from '../../context/EventContext';
// import { useAuth } from '../context/AuthContext';

// const PAGE_SIZE = 9;

// function useDebounced(value, ms = 350) {
//   const [v, setV] = useState(value);
//   useEffect(() => {
//     const t = setTimeout(() => setV(value), ms);
//     return () => clearTimeout(t);
//   }, [value, ms]);
//   return v;
// }

function Skeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-2xl border border-[#E1E4F0] bg-white">
      <div className="aspect-video bg-[#E6E9F4]" />
      <div className="space-y-3 p-5">
        <div className="h-3 w-1/3 rounded bg-[#E6E9F4]" />
        <div className="h-5 w-3/4 rounded bg-[#E6E9F4]" />
        <div className="h-3 w-1/2 rounded bg-[#E6E9F4]" />
      </div>
    </div>
  );
}

export default function Home() {
  const { authUser } = useContext(AuthContext);
  const { allEvents, getAllEvents } = useContext(EventContext)
  const [search, setSearch] = useState('');
  // const q = useDebounced(search);
  const [category, setCategory] = useState('');
  const [when, setWhen] = useState('upcoming'); // upcoming | past

  const [categories, setCategories] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    getAllEvents().finally(() => setLoading(false));
  }, []);

  // // Reload from page 1 whenever a filter changes
  // useEffect(() => {
  //   const ctrl = new AbortController();
  //   setLoading(true);
  //   setError('');
  //   api
  //     .get('/public/events', { params: { search: q, category, when, page: 1, limit: PAGE_SIZE }, signal: ctrl.signal })
  //     .then(({ data }) => {
  //       setEvents(data.events);
  //       setTotal(data.total);
  //       setCategories(data.categories);
  //       setPage(1);
  //     })
  //     .catch((err) => {
  //       if (err.name !== 'CanceledError') setError('We could not load events. Check your connection and try again.');
  //     })
  //     .finally(() => {
  //       if (!ctrl.signal.aborted) setLoading(false);
  //     });
  //   return () => ctrl.abort();
  // }, [q, category, when, reloadKey]);

  // const loadMore = async () => {
  //   setLoadingMore(true);
  //   try {
  //     const { data } = await api.get('/public/events', {
  //       params: { search: q, category, when, page: page + 1, limit: PAGE_SIZE },
  //     });
  //     setEvents((prev) => [...prev, ...data.events]);
  //     setPage(page + 1);
  //   } catch {
  //     setError('Could not load more events. Try again.');
  //   } finally {
  //     setLoadingMore(false);
  //   }
  // };

  // const clearFilters = () => {
  //   setSearch('');
  //   setCategory('');
  // };
  // const hasFilters = q || category;

  return (
    <div className="min-h-screen bg-[#F6F7FB] font-['DM_Sans',sans-serif] text-[#1B1F3B]">
      {/* Top bar + hero */}
      <header className="bg-[#1B1F3B] text-white">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <Link to="/" className="flex items-center gap-2 text-lg font-semibold font-['Bricolage_Grotesque',sans-serif]">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#3B5BDB] text-sm">E</span>
            EventHub
          </Link>
          <div className="flex items-center gap-2 text-sm font-medium">
            {authUser ? (
              <Link to="/dashboard" className="rounded-lg bg-white px-4 py-2 text-[#1B1F3B] hover:bg-[#E6E9F4]">
                Go to dashboard
              </Link>
            ) : (
              <>
                <Link to="/login" className="rounded-lg px-4 py-2 hover:bg-white/10">
                  Log in
                </Link>
                <Link to="/signup" className="rounded-lg bg-[#3B5BDB] px-4 py-2 hover:bg-[#2F4CC0]">
                  Organize an event
                </Link>
              </>
            )}
          </div>
        </nav>

        <div className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:pt-14">
          <h1 className="max-w-2xl text-4xl font-bold leading-[1.1] font-['Bricolage_Grotesque',sans-serif] sm:text-5xl">
            Find an event and register in a minute.
          </h1>
          <p className="mt-4 max-w-xl text-lg text-[#B8BEDA]">
            Workshops, fests, talks and meetups from organizations near you. All registrations are free.
          </p>

          <div className="mt-8 max-w-xl">
            <label htmlFor="search" className="sr-only">Search events</label>
            <input
              id="search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by event name, venue or organizer"
              className="w-full rounded-xl border-0 bg-white px-5 py-3.5 text-[15px] text-[#1B1F3B] outline-none placeholder:text-[#9AA0BE] focus:ring-4 focus:ring-[#3B5BDB]/50"
            />
          </div>
        </div>
      </header>

      {/* Filters + results */}
      <main className="mx-auto max-w-6xl px-5 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div role="tablist" aria-label="Event time" className="inline-flex rounded-xl bg-[#E6E9F4] p-1 text-sm font-medium">
            {[
              ['upcoming', 'Upcoming'],
              ['past', 'Past'],
            ].map(([val, label]) => (
              <button
                key={val}
                role="tab"
                aria-selected={when === val}
                onClick={() => setWhen(val)}
                className={`rounded-lg px-4 py-1.5 transition ${when === val ? 'bg-white shadow-sm' : 'text-[#5A6080] hover:text-[#1B1F3B]'
                  }`}
              >
                {label}
              </button>
            ))}
          </div>

          {!loading && <p className="text-sm text-[#5A6080]">{allEvents.length} {allEvents.length === 1 ? 'event' : 'events'}</p>}
        </div>

        {categories.length > 0 && (
          <div className="-mx-5 mt-5 flex gap-2 overflow-x-auto px-5 pb-1">
            {['', ...categories].map((c) => (
              <button
                key={c || 'all'}
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={`shrink-0 rounded-full border px-4 py-1.5 text-sm transition ${category === c
                  ? 'border-[#3B5BDB] bg-[#3B5BDB] text-white'
                  : 'border-[#C9CEE3] bg-white hover:border-[#3B5BDB]'
                  }`}
              >
                {c || 'All categories'}
              </button>
            ))}
          </div>
        )}

        <section className="mt-8" aria-busy={loading}>
          {error ? (
            <div role="alert" className="rounded-2xl border border-[#F2B8C2] bg-[#FDECEF] p-8 text-center">
              <p className="text-[#9E2A40]">{error}</p>
              <button
                onClick={() => setReloadKey((k) => k + 1)}
                className="mt-4 rounded-lg bg-[#3B5BDB] px-4 py-2 text-sm font-semibold text-white hover:bg-[#2F4CC0]"
              >
                Try again
              </button>
            </div>
          ) : loading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} />
              ))}
            </div>
          ) : allEvents.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#C9CEE3] bg-white p-12 text-center">
              <p className="text-lg font-semibold font-['Bricolage_Grotesque',sans-serif]">
                {hasFilters ? 'No events match your search' : `No ${when} events yet`}
              </p>
              <p className="mx-auto mt-2 max-w-md text-[#5A6080]">
                {hasFilters
                  ? 'Try a different keyword or clear the filters.'
                  : 'Check back soon, or create your own event and share the link.'}
              </p>
              {hasFilters ? (
                <button onClick={clearFilters} className="mt-5 rounded-lg border border-[#C9CEE3] px-4 py-2 text-sm font-medium hover:border-[#3B5BDB]">
                  Clear filters
                </button>
              ) : (
                <Link to="/signup" className="mt-5 inline-block rounded-lg bg-[#3B5BDB] px-4 py-2 text-sm font-semibold text-white hover:bg-[#2F4CC0]">
                  Create an event
                </Link>
              )}
            </div>
          ) : (
            <>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {allEvents.map((ev) => (
                  <EventCard key={ev._id} event={ev} />
                ))}
              </div>
              {allEvents.length < total && (
                <div className="mt-10 text-center">
                  <button
                    onClick={loadMore}
                    disabled={loadingMore}
                    className="rounded-lg border border-[#C9CEE3] bg-white px-6 py-2.5 text-sm font-semibold hover:border-[#3B5BDB] disabled:opacity-60"
                  >
                    {loadingMore ? 'Loading...' : 'Show more events'}
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </main>

      <footer className="border-t border-[#E1E4F0] py-8 text-center text-sm text-[#5A6080]">
        Running an event?{' '}
        <Link to="/signup" className="font-semibold text-[#3B5BDB] hover:underline">
          Create a free organization account
        </Link>
      </footer>
    </div>
  );
}
