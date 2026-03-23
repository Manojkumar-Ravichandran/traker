// components/entry/EntryList.js
"use client";

import { useDispatch, useSelector } from "react-redux";
import { setEditing, deleteEntry } from "../../redux/slices/entrySlice";
import Card from "../ui/Card";

export default function EntryList() {
  const { list, loading, error } = useSelector((state) => state.entries);
  const dispatch = useDispatch();

  if (loading) {
    return (
      <div className="empty-state">
        <div className="spinner" />
        <p>Loading entries…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="empty-state error-state">
        <p>⚠️ {error}</p>
      </div>
    );
  }

  if (!list.length) {
    return (
      <div className="empty-state">
        <p className="empty-icon">📋</p>
        <p>No entries yet. Add your first ride above!</p>
      </div>
    );
  }

  return (
    <div className="entry-list">
      {list.map((e) => (
        <Card key={e._id}>
          {/* Header row */}
          <div className="card-header">
            <div className="card-date">
              {new Date(e.date).toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </div>
            <span className={`status-badge ${e.status === "COMPLETED" ? "status-completed" : "status-progress"}`}>
              {e.status === "COMPLETED" ? "Completed" : "In Progress"}
            </span>
          </div>

          {/* Stats grid */}
          <div className="card-stats">
            <div className="stat">
              <span className="stat-label">Distance</span>
              <span className="stat-value">{e.totalKm} km</span>
            </div>
            <div className="stat">
              <span className="stat-label">Petrol</span>
              <span className="stat-value">₹{e.petrol}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Earning</span>
              <span className="stat-value">₹{e.earning}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Hours</span>
              <span className="stat-value">{e.totalHours}h</span>
            </div>
          </div>

          {/* Profit bar */}
          <div className="profit-row">
            <span className="profit-label">Net Profit</span>
            <span className={`profit-value ${e.profit >= 0 ? "profit-positive" : "profit-negative"}`}>
              {e.profit >= 0 ? "+" : ""}₹{e.profit}
            </span>
          </div>

          {/* Actions */}
          <div className="card-actions">
            <button
              className="btn-action btn-edit"
              onClick={() => dispatch(setEditing(e))}
            >
              ✏️ Edit
            </button>
            <button
              className="btn-action btn-delete"
              onClick={() => {
                if (confirm("Delete this entry?")) {
                  dispatch(deleteEntry(e._id));
                }
              }}
            >
              🗑️ Delete
            </button>
          </div>
        </Card>
      ))}
    </div>
  );
}