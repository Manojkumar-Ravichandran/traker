// redux/slices/entrySlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../services/api";

// GET ALL
export const fetchEntries = createAsyncThunk(
  "entries/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const res = await API.get("/entries");
      return res.data.data; // backend: { data: [...] }
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

// ADD
export const addEntry = createAsyncThunk(
  "entries/add",
  async (data, { rejectWithValue }) => {
    try {
      const res = await API.post("/entries", data);
      return res.data.data; // backend: { message, data }
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

// UPDATE
export const updateEntry = createAsyncThunk(
  "entries/update",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await API.put(`/entries/${id}`, data);
      return res.data.data; // backend: { message, data }
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

// DELETE
export const deleteEntry = createAsyncThunk(
  "entries/delete",
  async (id, { rejectWithValue }) => {
    try {
      await API.delete(`/entries/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

const entrySlice = createSlice({
  name: "entries",
  initialState: {
    list: [],
    loading: false,
    error: null,
    editing: null,
  },
  reducers: {
    setEditing: (state, action) => {
      state.editing = action.payload;
    },
    clearEditing: (state) => {
      state.editing = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetch
      .addCase(fetchEntries.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEntries.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload || [];
      })
      .addCase(fetchEntries.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // add
      .addCase(addEntry.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addEntry.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload) state.list.unshift(action.payload);
      })
      .addCase(addEntry.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // update
      .addCase(updateEntry.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateEntry.fulfilled, (state, action) => {
        state.loading = false;
        state.editing = null;
        if (action.payload) {
          const index = state.list.findIndex(
            (e) => e._id === action.payload._id
          );
          if (index !== -1) state.list[index] = action.payload;
        }
      })
      .addCase(updateEntry.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // delete
      .addCase(deleteEntry.fulfilled, (state, action) => {
        state.list = state.list.filter((e) => e._id !== action.payload);
      });
  },
});

export const { setEditing, clearEditing } = entrySlice.actions;
export default entrySlice.reducer;