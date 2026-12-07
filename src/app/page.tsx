"use client";

import { useEffect, useState } from "react";

type Item = {
  id: string;
  text: string;
};

type Category = {
  id: string;
  title: string;
  items: Item[];
};

const CATEGORIES: Category[] = [
  {
    id: "medical",
    title: "1. Medical & First Aid",
    items: [
      { id: "med-1", text: "At least 7 days of any prescription medications you take, plus a few extra days" },
      { id: "med-2", text: "Copies of prescriptions and a list of medications with doses" },
      { id: "med-3", text: "Basic first-aid kit (bandages, antiseptic, pain relievers, gloves, etc.)" },
      { id: "med-4", text: "Medical alert card or bracelet, if you use one" },
      { id: "med-5", text: "Spare glasses, contacts, hearing aid batteries, or other personal medical items" },
      { id: "med-6", text: "Ask your doctor or pharmacist how to store your medications during an outage" },
    ],
  },
  {
    id: "water",
    title: "2. Water",
    items: [
      { id: "water-1", text: "Bottled or stored water: 1 gallon per person per day for at least 3 days (drinking + sanitation)" },
      { id: "water-2", text: "Water purification tablets or portable filter (backup)" },
      { id: "water-3", text: "Extra containers for filling if needed" },
    ],
  },
  {
    id: "food",
    title: "3. Food (Minimal Prep)",
    items: [
      { id: "food-1", text: "Several days of non-perishable food (canned tuna/chicken, rice, granola bars, nut butters, crackers, shelf-stable milk)" },
      { id: "food-2", text: "Manual can opener" },
      { id: "food-3", text: "High-calorie snacks that require no cooking" },
      { id: "food-4", text: "Comfort foods that are safe for you" },
    ],
  },
  {
    id: "light",
    title: "4. Light, Power & Communication",
    items: [
      { id: "light-1", text: "Flashlight or headlamp" },
      { id: "light-2", text: "Extra batteries (store separately or rotate)" },
      { id: "light-3", text: "Battery- or hand-crank NOAA weather radio with tone alert" },
      { id: "light-4", text: "Cell phone chargers + portable power bank(s)" },
      { id: "light-5", text: "Whistle (to signal for help)" },
      { id: "light-6", text: "Optional: small solar charger" },
    ],
  },
  {
    id: "shelter",
    title: "5. Shelter, Warmth & Clothing (Cold Weather)",
    items: [
      { id: "shelter-1", text: "Sleeping bag or warm blankets" },
      { id: "shelter-2", text: "Complete change of clothing (including warm layers, sturdy shoes)" },
      { id: "shelter-3", text: "Hat, gloves, thermal layers" },
      { id: "shelter-4", text: "Hand warmers" },
      { id: "shelter-5", text: "Plastic sheeting + duct tape + scissors (shelter-in-place)" },
      { id: "shelter-6", text: "Rain gear" },
    ],
  },
  {
    id: "sanitation",
    title: "6. Sanitation & Hygiene",
    items: [
      { id: "san-1", text: "Moist towelettes / wet wipes" },
      { id: "san-2", text: "Garbage bags + ties" },
      { id: "san-3", text: "Hand sanitizer" },
      { id: "san-4", text: "Soap" },
      { id: "san-5", text: "Toilet paper" },
      { id: "san-6", text: "Basic personal hygiene items" },
      { id: "san-7", text: "Dust masks" },
    ],
  },
  {
    id: "tools",
    title: "7. Tools & Misc",
    items: [
      { id: "tools-1", text: "Wrench or pliers (to turn off utilities)" },
      { id: "tools-2", text: "Multi-tool" },
      { id: "tools-3", text: "Local maps" },
      { id: "tools-4", text: "Matches in waterproof container or lighter" },
      { id: "tools-5", text: "Cash in small bills (waterproof pouch)" },
      { id: "tools-6", text: "Paper and pen" },
    ],
  },
  {
    id: "docs",
    title: "8. Documents (Waterproof Copies)",
    items: [
      { id: "docs-1", text: "ID, insurance policies, medical summary" },
      { id: "docs-2", text: "Bank/account info" },
      { id: "docs-3", text: "Emergency contact list (family and an out-of-area contact)" },
      { id: "docs-4", text: "Family communication plan notes (meeting points, how to check in)" },
    ],
  },
  {
    id: "vehicle",
    title: "9. Vehicle Kit",
    items: [
      { id: "veh-1", text: "Water and snacks" },
      { id: "veh-2", text: "Blanket" },
      { id: "veh-3", text: "Flashlight + batteries" },
      { id: "veh-4", text: "Basic tools, jumper cables or portable jump starter" },
      { id: "veh-5", text: "Ice scraper and small shovel" },
      { id: "veh-6", text: "Phone charger / power bank" },
      { id: "veh-7", text: "First-aid basics and any emergency meds" },
    ],
  },
  {
    id: "maint",
    title: "10. Maintenance",
    items: [
      { id: "maint-1", text: "Rotate food and water every 6 months" },
      { id: "maint-2", text: "Check batteries, medications, and power banks at the same time" },
      { id: "maint-3", text: "Update kit yearly or when needs change" },
      { id: "maint-4", text: "Review location of kit with anyone who might need to know" },
    ],
  },
];

const STORAGE_KEY = "emergency-checklist-v1";

export default function Home() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setChecked(JSON.parse(saved));
      } catch {}
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
    }
  }, [checked, mounted]);

  const toggle = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const reset = () => {
    if (confirm("Reset all progress? This cannot be undone.")) {
      setChecked({});
    }
  };

  const allItems = CATEGORIES.flatMap((c) => c.items);
  const total = allItems.length;
  const done = allItems.filter((item) => checked[item.id]).length;
  const percent = total ? Math.round((done / total) * 100) : 0;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Emergency Prep Checklist
        </h1>
        <p className="mt-2 text-slate-600">
          Winter outages, ice, flooding, severe weather. Start with medical and first-aid items. Progress saves automatically in this browser.
        </p>
        <div className="mt-6">
          <div className="flex justify-between text-sm font-medium text-slate-700 mb-1">
            <span>{done} of {total} items</span>
            <span>{percent}%</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2.5">
            <div
              className="bg-emerald-600 h-2.5 rounded-full transition-all"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
        <div className="mt-4 flex gap-3">
          <button
            onClick={reset}
            className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50"
          >
            Reset progress
          </button>
          <button
            onClick={() => window.print()}
            className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50"
          >
            Print checklist
          </button>
        </div>
      </header>

      <main className="space-y-8">
        {CATEGORIES.map((cat) => {
          const catDone = cat.items.filter((item) => checked[item.id]).length;
          return (
            <section key={cat.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
                <h2 className="font-semibold text-slate-900">{cat.title}</h2>
                <span className="text-sm text-slate-500">
                  {catDone}/{cat.items.length}
                </span>
              </div>
              <ul className="divide-y divide-slate-100">
                {cat.items.map((item) => (
                  <li key={item.id} className="flex items-start gap-3 px-5 py-3.5 hover:bg-slate-50">
                    <input
                      type="checkbox"
                      id={item.id}
                      checked={!!checked[item.id]}
                      onChange={() => toggle(item.id)}
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                    />
                    <label
                      htmlFor={item.id}
                      className={`text-sm leading-relaxed cursor-pointer select-none ${
                        checked[item.id] ? "line-through text-slate-400" : "text-slate-800"
                      }`}
                    >
                      {item.text}
                    </label>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </main>

      <footer className="mt-12 text-center text-xs text-slate-400">
        Built for practical use. Check supplies regularly and update the kit as needs change.
      </footer>
    </div>
  );
}
