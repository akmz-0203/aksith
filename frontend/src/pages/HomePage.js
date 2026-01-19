// frontend/src/pages/HomePage.js
import { useEffect, useMemo, useState } from "react";
import api from "../api";
import FeaturedRow from "../components/FeaturedRow";

function HomePage() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // category counts response shape: { total: number, byCategory: { [id]: number } }
  const [categoryCounts, setCategoryCounts] = useState({ total: 0, byCategory: {} });
  const [countsError, setCountsError] = useState("");
  const [countsLoading, setCountsLoading] = useState(false);

  const [filters, setFilters] = useState({
    category: "all",
    q: "",
    minPrice: "",
    maxPrice: "",
  });

  const categoryCards = useMemo(
    () => [
      {
        id: "all",
        label: "All ads",
        desc: "See everything in one place",
        icon: "✨",
        color: "bg-sky-50 border-sky-100 text-sky-900",
      },
      {
        id: "vehicles",
        label: "Vehicles",
        desc: "Cars, bikes & more",
        icon: "🚗",
        color: "bg-orange-50 border-orange-100 text-orange-900",
      },
      {
        id: "property",
        label: "Property",
        desc: "Houses, land & rentals",
        icon: "🏠",
        color: "bg-emerald-50 border-emerald-100 text-emerald-900",
      },
      {
        id: "mobiles",
        label: "Mobiles",
        desc: "Phones & accessories",
        icon: "📱",
        color: "bg-indigo-50 border-indigo-100 text-indigo-900",
      },
      {
        id: "electronics",
        label: "Electronics",
        desc: "Laptops, TV & gadgets",
        icon: "💻",
        color: "bg-violet-50 border-violet-100 text-violet-900",
      },
      {
        id: "home_garden",
        label: "Home & Garden",
        desc: "Furniture & home items",
        icon: "🛋️",
        color: "bg-amber-50 border-amber-100 text-amber-900",
      },
      {
        id: "jobs",
        label: "Jobs",
        desc: "Find work near you",
        icon: "💼",
        color: "bg-blue-50 border-blue-100 text-blue-900",
      },
      {
        id: "services",
        label: "Services",
        desc: "Repairs, tuition & more",
        icon: "🛠️",
        color: "bg-teal-50 border-teal-100 text-teal-900",
      },
      {
        id: "agriculture",
        label: "Agriculture",
        desc: "Farming tools & inputs",
        icon: "🌾",
        color: "bg-lime-50 border-lime-100 text-lime-900",
      },
      {
        id: "animals",
        label: "Animals",
        desc: "Pets & livestock",
        icon: "🐄",
        color: "bg-rose-50 border-rose-100 text-rose-900",
      },
      {
        id: "fashion_beauty",
        label: "Fashion & Beauty",
        desc: "Clothing & accessories",
        icon: "⌚",
        color: "bg-pink-50 border-pink-100 text-pink-900",
      },
    ],
    []
  );

  const buildParams = (override = {}) => {
    const f = { ...filters, ...override };
    const params = {};
    if (f.category && f.category !== "all") params.category = f.category;
    if (f.q) params.q = f.q;
    if (f.minPrice) params.minPrice = f.minPrice;
    if (f.maxPrice) params.maxPrice = f.maxPrice;
    return params;
  };

  const fetchListings = async (override = {}) => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/listings", { params: buildParams(override) });
      setListings(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load listings");
    } finally {
      setLoading(false);
    }
  };

  const fetchCategoryCounts = async () => {
    setCountsLoading(true);
    setCountsError("");
    try {
      const res = await api.get("/listings/category-counts");
      setCategoryCounts(res.data || { total: 0, byCategory: {} });
    } catch (err) {
      console.error(err);
      setCountsError("Failed to load category counts");
    } finally {
      setCountsLoading(false);
    }
  };

  // initial load
  useEffect(() => {
    fetchListings();
    fetchCategoryCounts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // auto refresh counts every 10 seconds
  useEffect(() => {
    const t = setInterval(() => fetchCategoryCounts(), 10000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFilterChange = (e) => {
    setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    fetchListings();
  };

  const handleCategoryCardClick = (catId) => {
    setFilters((prev) => ({ ...prev, category: catId }));
    fetchListings({ category: catId });
  };

  const latestFour = listings.slice(0, 4);

  return (
    <div className="space-y-6">
      {/* HERO + SEARCH */}
      <div className="bg-gradient-to-r from-sky-600 to-blue-500 text-white rounded-2xl px-6 py-5 shadow-md">
        <h1 className="text-2xl sm:text-3xl font-bold">
          Find your next deal on Aksith
        </h1>
        <p className="text-sm sm:text-base text-sky-100 mt-1">
          Browse vehicles, electronics and more across Sri Lanka.
        </p>

        <form
          onSubmit={handleFilterSubmit}
          className="mt-4 flex flex-wrap gap-2 bg-white/10 p-2 rounded-xl backdrop-blur-sm"
        >
          <select
            name="category"
            value={filters.category}
            onChange={handleFilterChange}
            className="px-3 py-2 rounded-lg bg-white text-slate-800 text-sm border border-slate-200 min-w-[130px]"
          >
            {categoryCards.map((c) => (
              <option key={c.id} value={c.id}>
                {c.id === "all" ? "All categories" : c.label}
              </option>
            ))}
          </select>

          <input
            name="q"
            value={filters.q}
            onChange={handleFilterChange}
            placeholder="What are you looking for?"
            className="flex-1 min-w-[160px] px-3 py-2 rounded-lg bg-white text-slate-800 text-sm border border-slate-200"
          />

          <input
            type="number"
            name="minPrice"
            value={filters.minPrice}
            onChange={handleFilterChange}
            placeholder="Min price"
            className="w-28 px-3 py-2 rounded-lg bg-white text-slate-800 text-sm border border-slate-200"
          />

          <input
            type="number"
            name="maxPrice"
            value={filters.maxPrice}
            onChange={handleFilterChange}
            placeholder="Max price"
            className="w-28 px-3 py-2 rounded-lg bg-white text-slate-800 text-sm border border-slate-200"
          />

          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-amber-400 text-sky-900 text-sm font-semibold shadow hover:bg-amber-300"
          >
            Search
          </button>
        </form>
      </div>

      {/* CATEGORY CARDS */}
      <div>
        <div className="flex items-center justify-between gap-3 mb-2">
          <h3 className="text-sm font-semibold text-slate-800">
            Browse by category
          </h3>

          <button
            type="button"
            onClick={fetchCategoryCounts}
            className="text-xs text-sky-700 hover:underline"
          >
            Refresh counts
          </button>
        </div>

        {countsError && (
          <p className="text-xs text-amber-700 mb-2">{countsError}</p>
        )}

        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {categoryCards.map((cat) => {
            const active = filters.category === cat.id;

            const count =
              cat.id === "all"
                ? Number(categoryCounts?.total || 0)
                : Number(categoryCounts?.byCategory?.[cat.id] || 0);

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryCardClick(cat.id)}
                className={[
                  "text-left rounded-xl border px-3 py-2.5 flex items-start gap-2 transition shadow-sm hover:shadow-md hover:-translate-y-0.5",
                  active ? "ring-2 ring-sky-400" : "ring-0",
                  cat.color,
                ].join(" ")}
              >
                <span className="text-xl">{cat.icon}</span>

                <div className="flex-1">
                  <p className="text-sm font-semibold">{cat.label}</p>
                  <p className="text-[11px] text-slate-600/80">{cat.desc}</p>

                  {countsLoading ? (
                    <div className="mt-1 h-3 w-16 rounded bg-slate-300/60 animate-pulse" />
                  ) : (
                    <p className="mt-1 text-[11px] font-medium text-slate-700/80">
                      {count.toLocaleString()} ads
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* LATEST 4 */}
      <FeaturedRow featured={latestFour} loading={loading} />

      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
}

export default HomePage;