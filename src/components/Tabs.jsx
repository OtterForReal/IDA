import { useState } from "react";

export default function Tabs({ tabs = [] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="tabs">
      <div className="tabs__list" role="tablist">
        {tabs.map((tab, index) => (
          <button key={tab.label} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{tab.label}</button>
        ))}
      </div>
      <div className="tabs__panel" role="tabpanel">{tabs[active]?.content}</div>
    </div>
  );
}
