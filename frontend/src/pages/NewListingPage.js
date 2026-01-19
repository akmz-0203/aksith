// frontend/src/pages/NewListingPage.js
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

const CATEGORY_OPTIONS = [
  { value: "vehicles", label: "Vehicles" },
  { value: "property", label: "Property" },
  { value: "mobiles", label: "Mobiles" },
  { value: "electronics", label: "Electronics" },
  { value: "home_garden", label: "Home & Garden" },
  { value: "jobs", label: "Jobs" },
  { value: "services", label: "Services" },
  { value: "agriculture", label: "Agriculture" },
  { value: "animals", label: "Animals" },
  { value: "fashion_beauty", label: "Fashion & Beauty" },
];

function NewListingPage() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    category: "vehicles",
    images: "", // comma separated URLs
  });

  const [imageFile, setImageFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const stored = localStorage.getItem("user");
  const user = stored ? JSON.parse(stored) : null;

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileChange = (e) => {
    setImageFile(e.target.files?.[0] || null);
    setUploadError("");
  };

  const handleUpload = async () => {
    if (!imageFile) {
      setUploadError("Please choose an image file first");
      return;
    }

    setUploading(true);
    setUploadError("");

    try {
      const data = new FormData();
      data.append("image", imageFile);

      const res = await api.post("/upload/image", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const url = res.data.url;

      setForm((prev) => ({
        ...prev,
        images: prev.images ? `${prev.images}, ${url}` : url,
      }));
    } catch (err) {
      setUploadError(
        err.response?.data?.message || "Image upload failed. Try again."
      );
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      setError("Please login to post an ad");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const payload = {
        title: form.title,
        description: form.description,
        price: Number(form.price),
        category: form.category,
        images: form.images
          ? form.images
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
          : [],
      };

      await api.post("/listings", payload);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create listing");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 px-6 py-5">
      <h2 className="text-lg font-semibold text-slate-900 mb-1">
        Post New Listing
      </h2>

      {!user && (
        <p className="text-sm text-amber-600 mb-2">
          You must be logged in to post an ad.
        </p>
      )}

      {error && <p className="text-sm text-red-500 mb-3">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block text-sm text-slate-700 mb-1">Title</label>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent"
          />
        </div>

        <div>
          <label className="block text-sm text-slate-700 mb-1">
            Description
          </label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            required
            rows={3}
            className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm text-slate-700 mb-1">
              Price (LKR)
            </label>
            <input
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent"
            />
          </div>

          <div>
            <label className="block text-sm text-slate-700 mb-1">
              Category
            </label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent"
            >
              {CATEGORY_OPTIONS.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Image upload section */}
        <div className="space-y-2">
          <label className="block text-sm text-slate-700">
            Upload Image (optional)
          </label>
          <div className="flex flex-wrap gap-2 items-center">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="text-sm"
            />
            <button
              type="button"
              onClick={handleUpload}
              disabled={uploading || !imageFile}
              className="px-3 py-1.5 rounded-md bg-slate-800 text-white text-xs font-medium hover:bg-slate-900 disabled:opacity-60"
            >
              {uploading ? "Uploading..." : "Upload image"}
            </button>
          </div>
          {uploadError && <p className="text-xs text-red-500">{uploadError}</p>}
        </div>

        <div>
          <label className="block text-sm text-slate-700 mb-1">
            Image URLs (comma separated)
          </label>
          <input
            name="images"
            value={form.images}
            onChange={handleChange}
            placeholder="https://image1.jpg, https://image2.jpg"
            className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent"
          />
          <p className="text-[11px] text-slate-500 mt-1">
            You can paste URLs manually or use the upload button above – uploaded
            image URLs will appear here automatically.
          </p>
        </div>

        <button
          type="submit"
          disabled={loading || !user}
          className="w-full mt-1 px-3 py-2 rounded-md bg-brand-accent text-white text-sm font-medium hover:bg-blue-600 disabled:opacity-60"
        >
          {loading ? "Posting..." : "Post Ad"}
        </button>
      </form>
    </div>
  );
}

export default NewListingPage;