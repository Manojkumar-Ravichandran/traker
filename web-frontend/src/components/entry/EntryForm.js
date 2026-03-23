// components/entry/EntryForm.js
"use client";

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addEntry, updateEntry } from "../../redux/slices/entrySlice";
import { clearEditing } from "../../redux/slices/entrySlice";
import Input from "../ui/Input";
import Button from "../ui/Button";

const emptyForm = {
  date: "",
  fromKm: "",
  toKm: "",
  petrol: "",
  otherExpenses: "",
  earning: "",
  totalHours: "",
};

export default function EntryForm() {
  const dispatch = useDispatch();
  const { editing, loading } = useSelector((state) => state.entries);

  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editing) {
      setForm({
        date: editing.date ? editing.date.slice(0, 10) : "",
        fromKm: editing.fromKm ?? "",
        toKm: editing.toKm ?? "",
        petrol: editing.petrol ?? "",
        otherExpenses: editing.otherExpenses ?? "",
        earning: editing.earning ?? "",
        totalHours: editing.totalHours ?? "",
      });
    } else {
      setForm(emptyForm);
    }
  }, [editing]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Convert numeric strings to numbers
    const payload = {
      ...form,
      fromKm: Number(form.fromKm),
      toKm: form.toKm !== "" ? Number(form.toKm) : null,
      petrol: Number(form.petrol) || 0,
      otherExpenses: Number(form.otherExpenses) || 0,
      earning: Number(form.earning) || 0,
      totalHours: Number(form.totalHours) || 0,
    };

    if (editing) {
      dispatch(updateEntry({ id: editing._id, data: payload }));
    } else {
      dispatch(addEntry(payload));
    }

    setForm(emptyForm);
  };

  const handleCancel = () => {
    dispatch(clearEditing());
    setForm(emptyForm);
  };

  return (
    <form onSubmit={handleSubmit} className="entry-form">
      <div className="form-grid">
        <div className="form-group full-width">
          <label className="form-label">Date</label>
          <Input
            id="entry-date"
            name="date"
            type="date"
            value={form.date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">From KM</label>
          <Input
            id="entry-fromKm"
            name="fromKm"
            type="number"
            placeholder="e.g. 1200"
            value={form.fromKm}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">To KM <span className="optional">(optional)</span></label>
          <Input
            id="entry-toKm"
            name="toKm"
            type="number"
            placeholder="e.g. 1380"
            value={form.toKm}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Petrol (₹)</label>
          <Input
            id="entry-petrol"
            name="petrol"
            type="number"
            placeholder="0"
            value={form.petrol}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Other Expenses (₹)</label>
          <Input
            id="entry-otherExpenses"
            name="otherExpenses"
            type="number"
            placeholder="0"
            value={form.otherExpenses}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Earning (₹)</label>
          <Input
            id="entry-earning"
            name="earning"
            type="number"
            placeholder="0"
            value={form.earning}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Total Hours</label>
          <Input
            id="entry-totalHours"
            name="totalHours"
            type="number"
            placeholder="0"
            value={form.totalHours}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form-actions">
        {editing && (
          <Button type="button" variant="secondary" onClick={handleCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" disabled={loading}>
          {loading ? "Saving…" : editing ? "Update Entry" : "Add Entry"}
        </Button>
      </div>
    </form>
  );
}