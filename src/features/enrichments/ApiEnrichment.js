// src/features/enrichments/ApiEnrichment.jsx
import { useState } from "react";
import { useDispatch } from "react-redux";
import { apiEnrich } from "./EnrichmentSlice";

const ApiEnrichment = () => {
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");

  const handleCall = () => {
    if (!email) return;
    dispatch(apiEnrich({ email }));
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-semibold mb-3">API Enrichment (test)</h3>
      <div className="flex gap-2">
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="email@example.com"
          className="border p-2 rounded"
        />
        <button
          onClick={handleCall}
          className="bg-blue-600 text-white px-3 py-1 rounded"
        >
          Enrich
        </button>
      </div>
    </div>
  );
};

export default ApiEnrichment;
