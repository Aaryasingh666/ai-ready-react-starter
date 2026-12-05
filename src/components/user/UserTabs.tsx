import { useState } from "react";
import UserList from "./UserList";
import UserEditForm from "./UserEditForm";
import UserCreateForm from "./UserCreateForm";

type Tab = "list" | "create" | "edit";

const TABS: { key: Tab; label: string }[] = [
  { key: "list", label: "List" },
  { key: "create", label: "Create" },
  { key: "edit", label: "Edit" },
];

const UserTabs = () => {
  const [active, setActive] = useState<Tab>("list");

  return (
    <div>
      {/* Tab bar */}
      <div
        style={{
          display: "flex",
          gap: 4,
          borderBottom: "1px solid #333",
          marginBottom: 16,
        }}
      >
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setActive(t.key)}
            style={{
              padding: "8px 16px",
              cursor: "pointer",
              border: "none",
              borderBottom:
                active === t.key
                  ? "2px solid dodgerblue"
                  : "2px solid transparent",
              background: "transparent",
              color: "inherit",
              fontWeight: active === t.key ? 600 : 400,
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Active tab content */}
      <div>
        {active === "list" && <UserList />}
        {active === "create" && <UserCreateForm />}
        {active === "edit" && <UserEditForm />}
      </div>
    </div>
  );
};

export default UserTabs;
