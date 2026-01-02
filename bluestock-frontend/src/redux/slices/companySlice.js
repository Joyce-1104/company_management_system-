import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  company: null,
  loading: false,
  error: null,
};

const companySlice = createSlice({
  name: "company",
  initialState,
  reducers: {
    setCompany(state, action) {
      state.company = action.payload;
    },
    updateCompany(state, action) {
      state.company = { ...state.company, ...action.payload };
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
    setError(state, action) {
      state.error = action.payload;
    },
  },
});

export const { setCompany, updateCompany, setLoading, setError } =
  companySlice.actions;

export default companySlice.reducer;
