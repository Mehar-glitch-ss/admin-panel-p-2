// src/features/enrichments/CsvEnrichment.jsx
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { uploadCsv } from "./EnrichmentSlice";

const CsvEnrichment = () => {
  const dispatch = useDispatch();
  const { uploading, history, error } = useSelector((s) => s.enrichments);
  const [file, setFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    dispatch(uploadCsv(fd));
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-semibold mb-3">CSV Enrichment</h3>
      <form onSubmit={handleSubmit} className="flex gap-3 items-center">
        <input
          type="file"
          accept=".csv"
          onChange={(e) => setFile(e.target.files?.[0])}
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-3 py-1 rounded"
        >
          {uploading ? "Uploading..." : "Upload & Enrich"}
        </button>
      </form>

      {error && <p className="text-red-500 mt-3">{error}</p>}

      <div className="mt-4">
        <h4 className="font-medium">Recent Enrichments</h4>
        <ul className="mt-2">
          {history.slice(0, 5).map((h, i) => (
            <li key={i} className="text-sm text-slate-600">
              {h.fileName || JSON.stringify(h)}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default CsvEnrichment;
