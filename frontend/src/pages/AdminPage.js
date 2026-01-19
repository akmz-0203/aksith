// frontend/src/pages/AdminPage.js
import { useEffect, useState } from "react";
import api from "../api";

function AdminPage() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const res = await api.get("/admin/listings");
        setListings(res.data);
      } catch (err) {
        setError("Failed to load listings");
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, []);

  const handleDelete = async (id) => {
    const ok = window.confirm(
      "Are you sure you want to delete this listing as admin?"
    );
    if (!ok) return;

    try {
      await api.delete(`/admin/listings/${id}`);
      setListings((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      alert("Failed to delete listing");
    }
  };

  if (loading) {
    return <p className="text-sm text-slate-500">Loading all listings...</p>;
  }

  if (error) {
    return <p className="text-sm text-red-500">{error}</p>;
  }

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold text-slate-900 mb-1">
        Admin – All Listings
      </h2>

      {listings.length === 0 && (
        <p className="text-sm text-slate-500">No listings in the system.</p>
      )}

      {listings.map((item) => (
        <div
          key={item._id}
          className="bg-white rounded-xl border border-slate-200 shadow-sm px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div>
            <p className="text-xs text-slate-400 mb-0.5">
              ID: {item._id.substring(0, 8)}…
            </p>
            <h3 className="text-base font-semibold text-slate-900">
              {item.title}
            </h3>
            <p className="text-sm text-slate-700 truncate">
              {item.description}
            </p>
            <p className="mt-1 text-sm font-bold text-slate-900">
              Rs. {item.price.toLocaleString()}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-500">
              Category: {item.category}{" "}
              {item.user &&
                `| User: ${item.user.name} (${item.user.email} / ${item.user.phone}) [${item.user.role}]`}
            </p>
          </div>

          <div className="flex gap-2 sm:flex-col">
            <button
              onClick={() => handleDelete(item._id)}
              className="px-3 py-1.5 rounded-md bg-red-50 text-red-700 text-xs font-medium border border-red-200 hover:bg-red-100"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default AdminPage;