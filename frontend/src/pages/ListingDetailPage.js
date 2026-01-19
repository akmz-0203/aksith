// frontend/src/pages/ListingDetailPage.js
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";

function ListingDetailPage() {
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchListing = async () => {
      try {
        const res = await api.get(`/listings/${id}`);
        setListing(res.data);
      } catch (err) {
        setError("Failed to load listing");
      } finally {
        setLoading(false);
      }
    };

    fetchListing();
  }, [id]);

  if (loading) {
    return <p className="text-sm text-slate-500">Loading listing...</p>;
  }

  if (error) {
    return <p className="text-sm text-red-500">{error}</p>;
  }

  if (!listing) {
    return <p className="text-sm text-slate-600">Listing not found</p>;
  }

  const isSold = listing.status === "sold";

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 px-6 py-5 space-y-4">
      {/* Title + SOLD badge */}
      <div className="flex items-center gap-2">
        <h2 className="text-xl font-semibold text-slate-900">
          {listing.title}
        </h2>
        {isSold && (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-medium">
            SOLD
          </span>
        )}
      </div>

      {/* Description */}
      <p className="text-sm text-slate-700">{listing.description}</p>

      {/* Price + meta */}
      <div className="flex flex-wrap gap-4 items-center">
        <p className="text-lg font-bold text-slate-900">
          Rs. {listing.price.toLocaleString()}
        </p>

        <p className="text-sm text-slate-600">
          <span className="font-semibold">Category:</span> {listing.category}
        </p>

        {listing.user && (
          <p className="text-sm text-slate-600">
            <span className="font-semibold">Seller:</span> {listing.user.name} (
            {listing.user.phone})
          </p>
        )}
      </div>

      {/* Images */}
      {listing.images && listing.images.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-slate-800">Images</h4>

          {/* Main image (first) */}
          <div className="w-full h-64 bg-white rounded-lg border border-slate-200 flex items-center justify-center overflow-hidden">
            <img
              src={listing.images[0]}
              alt="main"
              className="max-h-64 w-auto object-contain"
            />
          </div>

          {/* Thumbnails (if more than one) */}
          {listing.images.length > 1 && (
            <div className="flex flex-wrap gap-2 mt-1">
              {listing.images.slice(1).map((url, index) => (
                <div
                  key={index}
                  className="w-20 h-16 bg-white rounded-md border border-slate-200 flex items-center justify-center overflow-hidden"
                >
                  <img
                    src={url}
                    alt={`img-${index + 1}`}
                    className="max-h-16 w-auto object-contain"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default ListingDetailPage;