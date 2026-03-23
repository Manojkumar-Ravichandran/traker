// app/page.js
"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchEntries } from "../redux/slices/entrySlice";
import EntryForm from "../components/entry/EntryForm";
import EntryList from "../components/entry/EntryList";

export default function Home() {
  const dispatch = useDispatch();
  const { list } = useSelector((state) => state.entries);

  useEffect(() => {
    dispatch(fetchEntries());
  }, [dispatch]);

  const totalEarning = list.reduce((s, e) => s + (e.earning || 0), 0);
  const totalProfit = list.reduce((s, e) => s + (e.profit || 0), 0);
  const totalKm = list.reduce((s, e) => s + (e.totalKm || 0), 0);

  return (
    <main className="app-shell">
      {/* Header */}
      <header className="app-header">
        <div className="header-inner">
          <div className="header-logo">
            <span className="logo-icon">🚗</span>
            <span className="logo-text">Traker</span>
          </div>
          <p className="header-subtitle">Daily Ride Tracker</p>
        </div>
      </header>

      <div className="page-content">
        {/* Summary cards */}
        <section className="summary-grid">
          <div className="summary-card">
            <span className="summary-icon">📍</span>
            <div>
              <p className="summary-label">Total KM</p>
              <p className="summary-value">{totalKm.toFixed(1)}</p>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon">💰</span>
            <div>
              <p className="summary-label">Total Earning</p>
              <p className="summary-value">₹{totalEarning}</p>
            </div>
          </div>
          <div className={`summary-card ${totalProfit >= 0 ? "summary-profit" : "summary-loss"}`}>
            <span className="summary-icon">{totalProfit >= 0 ? "📈" : "📉"}</span>
            <div>
              <p className="summary-label">Net Profit</p>
              <p className="summary-value">{totalProfit >= 0 ? "+" : ""}₹{totalProfit}</p>
            </div>
          </div>
        </section>

        {/* Form section */}
        <section className="section">
          <h2 className="section-title">New Entry</h2>
          <EntryForm />
        </section>

        {/* List section */}
        <section className="section">
          <h2 className="section-title">
            Entries <span className="entry-count">{list.length}</span>
          </h2>
          <EntryList />
        </section>
      </div>
    </main>
  );
}