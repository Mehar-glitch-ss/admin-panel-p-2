// src/features/analytics/AnalyticsSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../../api/axiosInstance";
import { ENDPOINTS } from "../../api/endPoints";

export const fetchSummary = createAsyncThunk(
  "analytics/fetchSummary",
  async () => {
    const res = await axios.get(ENDPOINTS.analytics);
    return res.data;
  }
);

const analyticsSlice = createSlice({
  name: "analytics",
  initialState: { summary: null, loading: false, error: null },
  extraReducers: (b) => {
    b.addCase(fetchSummary.pending, (s) => {
      s.loading = true;
      s.error = null;
    })
      .addCase(fetchSummary.fulfilled, (s, a) => {
        s.loading = false;
        s.summary = a.payload;
      })
      .addCase(fetchSummary.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload || a.error.message;
      });
  },
});

export default analyticsSlice.reducer;
