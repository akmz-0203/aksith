// frontend/src/pages/MyAdsPage.js
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

function MyAdsPage() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const stored = localStorage.getItem("user");
  const user = stored ? JSON.parse(stored) : null;

  const navigate = useNavigate();

  useEffect(() => {
    const fetchMyListings = async () => {
      if (!user) {
        setLoading(false);
        return;
      }
      try {
        const res = await api.get("/listings/mine");
        setListings(res.data);
      } catch (err) {
        setError("Failed to load your ads");
      } finally {
        setLoading(false);
      }
    };

    fetchMyListings();
  }, [user]);

  const handleDelete = async (id) => {
    const ok = window.confirm("Are you sure you want to delete this ad?");
    if (!ok) return;

    try {
      await api.delete(`/listings/${id}`);
      setListings((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      alert("Failed to delete ad");
    }
  };

  const handleEdit = (id) => {
    navigate(`/edit-listing/${id}`);
  };

  const handleMarkSold = async (id) => {
    try {
      const res = await api.patch(`/listings/${id}/status`, {
        status: "sold",
      });
      const updated = res.data;

      setListings((prev) =>
        prev.map((item) => (item._id === id ? updated : item))
      );
    } catch (err) {
      alert("Failed to mark as sold");
    }
  };

  if (!user) {
    return (
      <div className="max-w-xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 px-6 py-5">
        <p className="text-sm text-slate-700">Please login to see your ads.</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="max-w-xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 px-6 py-5">
        <p className="text-sm text-slate-500">Loading your ads...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 px-6 py-5">
        <p className="text-sm text-red-500">{error}</p>
      </div>
    );
  }

  if (listings.length === 0) {
    return (
      <div className="max-w-xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 px-6 py-5">
        <h2 className="text-lg font-semibold text-slate-900 mb-2">My Ads</h2>
        <p className="text-sm text-slate-600">
          You haven't posted any ads yet.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold text-slate-900 mb-1">My Ads</h2>

      {listings.map((item) => {
        const isSold = item.status === "sold";

        return (
          <div
            key={item._id}
            className="bg-white rounded-xl border border-slate-200 shadow-sm px-4 py-3
                       flex flex-col sm:flex-row sm:items-stretch gap-3"
          >
            {/* LEFT CONTENT */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="text-base font-semibold text-slate-900">
                  {item.title}
                </h3>

                {isSold && (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-medium">
                    SOLD
                  </span>
                )}
              </div>

              {/* Description: wrap கீழே வர */}
              <p className="text-sm text-slate-700 whitespace-normal break-words mt-1">
                {item.description}
              </p>

              <p className="mt-2 text-sm font-bold text-slate-900">
                Rs. {item.price.toLocaleString()}
              </p>
            </div>

            {/* RIGHT BUTTONS */}
            <div className="flex gap-2 sm:flex-col sm:items-end sm:justify-start sm:self-stretch sm:w-40">
              {!isSold && (
                <button
                  onClick={() => handleMarkSold(item._id)}
                  className="px-3 py-1.5 rounded-md bg-emerald-600 text-white text-xs font-medium hover:bg-emerald-700 sm:w-full"
                >
                  Mark as Sold
                </button>
              )}

              <button
                onClick={() => handleEdit(item._id)}
                className="px-3 py-1.5 rounded-md bg-brand-accent text-white text-xs font-medium hover:bg-blue-600 sm:w-full"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(item._id)}
                className="px-3 py-1.5 rounded-md bg-red-50 text-red-700 text-xs font-medium border border-red-200 hover:bg-red-100 sm:w-full"
              >
                Delete
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default MyAdsPage;