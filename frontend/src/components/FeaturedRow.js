// frontend/src/components/FeaturedRow.js
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

function FeaturedRow({ featured, loading }) {
  const containerRef = useRef(null);
  const navigate = useNavigate();

  // Auto-scroll (optional)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (!featured || featured.length <= 1) return;

    let scrollAmount = 0;
    const cardWidth = 280;
    const interval = setInterval(() => {
      if (scrollAmount >= el.scrollWidth - el.clientWidth - 10) {
        el.scrollTo({ left: 0, behavior: "smooth" });
        scrollAmount = 0;
      } else {
        scrollAmount += cardWidth;
        el.scrollBy({ left: cardWidth, behavior: "smooth" });
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [featured]);

  const scrollLeft = () => {
    const el = containerRef.current;
    if (!el) return;
    el.scrollBy({ left: -280, behavior: "smooth" });
  };

  const scrollRight = () => {
    const el = containerRef.current;
    if (!el) return;
    el.scrollBy({ left: 280, behavior: "smooth" });
  };

  const openDetail = (id) => {
    navigate(`/listing/${id}`);
  };

  if (!featured || featured.length === 0) return null;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-800">
          Featured ads
        </h3>
        {loading && (
          <span className="text-[11px] text-slate-400">Loading…</span>
        )}
      </div>

      <div className="relative">
        {/* LEFT ARROW */}
        <button
          type="button"
          onClick={scrollLeft}
          className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 w-7 h-7 items-center justify-center rounded-full bg-white/80 border border-slate-200 shadow hover:bg-white"
        >
          <span className="text-xs text-slate-700">{"<"}</span>
        </button>

        {/* RIGHT ARROW */}
        <button
          type="button"
          onClick={scrollRight}
          className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 w-7 h-7 items-center justify-center rounded-full bg-white/80 border border-slate-200 shadow hover:bg-white"
        >
          <span className="text-xs text-slate-700">{">"}</span>
        </button>

        {/* CARDS CONTAINER */}
        <div
          ref={containerRef}
          className="flex gap-3 overflow-x-auto pb-2 no-scrollbar scroll-smooth"
        >
          {featured.map((item) => {
            const thumb =
              item.images && item.images.length > 0 ? item.images[0] : null;

            return (
              <div
                key={item._id}
                onClick={() => openDetail(item._id)}
                className="min-w-[260px] max-w-[260px] bg-amber-50 border border-amber-200 rounded-xl shadow-sm hover:shadow-md transition flex-shrink-0 cursor-pointer"
              >
                {/* Featured label */}
                <div className="px-3 pt-2">
                  <span className="inline-block px-2 py-0.5 text-[10px] font-semibold rounded-sm bg-amber-500 text-white">
                    FEATURED
                  </span>
                </div>

                {/* Image */}
                {thumb && (
                  <div className="mt-2 w-full h-36 bg-white flex items-center justify-center overflow-hidden">
                    <img
                      src={thumb}
                      alt={item.title}
                      className="max-h-36 w-auto object-contain"
                    />
                  </div>
                )}

                {/* Content */}
                <div className="px-3 py-2 space-y-1">
                  <h4 className="text-sm font-semibold text-slate-900">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-slate-600 truncate">
                    {item.description}
                  </p>
                  <p className="text-sm font-bold text-emerald-700">
                    Rs. {item.price.toLocaleString()}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {item.category}
                    {item.user && ` • ${item.user.name}`}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default FeaturedRow;