import { useState } from 'react';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [recentSearches, setRecentSearches] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const formatWeatherDate = (timestamp) => {
    if (!timestamp) return '';
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }).format(new Date(timestamp * 1000));
  };

  async function handleSearch(event) {
    event?.preventDefault();
    const query = city.trim();

    if (!query) {
      setError('Please enter a city name.');
      return;
    }

    if (!API_KEY) {
      setError('Missing OpenWeather API key. Add VITE_OPENWEATHER_API_KEY to .env and restart the server.');
      return;
    }

    setError('');
    setLoading(true);
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(query)}&appid=${API_KEY}&units=metric`
      );
      const data = await response.json();

      if (response.ok) {
        setWeather(data);
        setRecentSearches((prev) => {
          const nextList = [data.name, ...prev.filter((item) => item.toLowerCase() !== data.name.toLowerCase())];
          return nextList.slice(0, 5);
        });
      } else {
        setError(data.message || 'Unable to fetch weather.');
      }
    } catch (fetchError) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-50">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(99,102,241,0.24),_transparent_18%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.18),_transparent_25%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,_rgba(15,23,42,0.92),_rgba(15,23,42,0.72))]" />

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-10 sm:px-6 lg:px-8">
        <header className="mb-10 flex flex-col gap-3 text-center">
          <p className="mx-auto rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.32em] text-slate-300/90 shadow-sm shadow-slate-950/20 sm:text-sm">
            Weather dashboard
          </p>
          <div className="space-y-3">
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Find live weather in any city</h1>
            <p className="mx-auto max-w-2xl text-sm text-slate-300/80 sm:text-base">
              Enter a city name and get temperature, humidity, wind speed, and current conditions instantly.
            </p>
          </div>
        </header>

        <div className="relative z-10 mx-auto w-full rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-indigo-950/40 backdrop-blur-xl sm:p-8">
          <form onSubmit={handleSearch} className="mb-8 grid gap-4 sm:grid-cols-[1fr_auto]">
            <input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Search city — e.g. San Francisco"
              className="w-full rounded-3xl border border-white/10 bg-white/10 px-5 py-4 text-base text-white outline-none transition focus:border-sky-300/80 focus:bg-white/15"
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center rounded-3xl bg-sky-500 px-6 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Searching...' : 'Search'}
            </button>
          </form>

          {error && (
            <div className="mb-6 rounded-3xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-100">
              {error}
            </div>
          )}

          <section className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-inner shadow-slate-950/30">
              <div className="flex h-40 items-center justify-center rounded-3xl bg-slate-950/50">
                {weather ? (
                  <img
                    src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
                    alt={weather.weather[0].description}
                    className="h-36 w-36 object-contain"
                  />
                ) : (
                  <div className="flex h-36 w-36 items-center justify-center rounded-3xl border border-dashed border-white/10 text-sm text-slate-400">
                    No weather selected
                  </div>
                )}
              </div>
              <div className="mt-8 space-y-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Location</p>
                  <p className="mt-2 text-2xl font-semibold text-white">{weather?.name || 'Welcome'}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Condition</p>
                  <p className="mt-2 text-lg text-slate-300">{weather ? weather.weather[0].description : 'Search a city to see current weather'}</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-6 shadow-inner shadow-slate-950/20">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Temperature</p>
                    <p className="mt-3 text-5xl font-semibold text-white">{weather ? `${Math.round(weather.main.temp)}°C` : '--'}</p>
                  </div>
                  <div className="rounded-3xl bg-slate-900/80 px-4 py-3 text-sm text-slate-300">Feels like {weather ? `${Math.round(weather.main.feels_like)}°C` : '--'}</div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-3xl bg-white/5 p-4 text-sm text-slate-200">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Wind</p>
                  <p className="mt-3 text-lg font-semibold">{weather ? `${Math.round(weather.wind.speed)} m/s` : '—'}</p>
                </div>
                <div className="rounded-3xl bg-white/5 p-4 text-sm text-slate-200">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Humidity</p>
                  <p className="mt-3 text-lg font-semibold">{weather ? `${weather.main.humidity}%` : '—'}</p>
                </div>
                <div className="rounded-3xl bg-white/5 p-4 text-sm text-slate-200">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Pressure</p>
                  <p className="mt-3 text-lg font-semibold">{weather ? `${weather.main.pressure} hPa` : '—'}</p>
                </div>
              </div>
            </div>
          </section>

          <div className="mt-10 rounded-[2rem] border border-white/10 bg-white/5 p-6 text-slate-300 shadow-inner shadow-slate-950/20">
            <h3 className="text-sm font-semibold text-white">Recent searches</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {recentSearches.length ? (
                recentSearches.map((s) => (
                  <button
                    key={s}
                    onClick={() => setCity(s)}
                    className="rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-2 text-sm text-slate-200 transition hover:border-sky-400/40 hover:bg-slate-900/90"
                  >
                    {s}
                  </button>
                ))
              ) : (
                <p className="text-sm text-slate-500">No recent searches yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
