// src/features/enrichments/EnrichmentSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../../api/axiosInstance";
import { ENDPOINTS } from "../../api/endPoints";

export const uploadCsv = createAsyncThunk(
  "enrich/uploadCsv",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axios.post(ENDPOINTS.enrichCsv, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const apiEnrich = createAsyncThunk(
  "enrich/apiEnrich",
  async (payload, { rejectWithValue }) => {
    try {
      const res = await axios.post(ENDPOINTS.enrichApi, payload);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

const enrichSlice = createSlice({
  name: "enrichments",
  initialState: { history: [], uploading: false, error: null },
  extraReducers: (b) => {
    b.addCase(uploadCsv.pending, (s) => {
      s.uploading = true;
      s.error = null;
    })
      .addCase(uploadCsv.fulfilled, (s, a) => {
        s.uploading = false;
        s.history.unshift(a.payload);
      })
      .addCase(uploadCsv.rejected, (s, a) => {
        s.uploading = false;
        s.error = a.payload || a.error.message;
      });

    b.addCase(apiEnrich.pending, (s) => {
      s.error = null;
    })
      .addCase(apiEnrich.fulfilled, (s, a) => {
        s.history.unshift(a.payload);
      })
      .addCase(apiEnrich.rejected, (s, a) => {
        s.error = a.payload || a.error.message;
      });
  },
});

export default enrichSlice.reducer;
