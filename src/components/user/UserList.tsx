import { useEffect, useState } from "react";
import { getUsers, deleteUser } from "@/services/users";
import { type User } from "@/types/user";
import Spinner from "@/components/common/Spinner";
import EmptyState from "@/components/common/EmptyState";
import toast from "react-hot-toast";

const UserList = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const load = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getUsers(controller.signal);
        setUsers(data);
      } catch (e) {
        if (e instanceof DOMException && e.name === "AbortError") return;
        setError(e instanceof Error ? e.message : String(e));
      } finally {
        setLoading(false);
      }
    };

    load();
    return () => controller.abort();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm("Do you want to Delete this user?")) return;
    try {
      await deleteUser(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
      toast.success("User deleted");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Delete failed");
    }
  };

  if (loading) return <Spinner />;

  if (error)
    return (
      <EmptyState
        icon="⚠️"
        title="Failed to load data"
        description={error}
        action={<button onClick={() => location.reload()}>Retry</button>}
      />
    );

  if (users.length === 0)
    return <EmptyState icon="📭" title="No users found" />;

  return (
    <ul style={{ listStyle: "none", display: "grid", gap: 12 }}>
      {users.map((u) => (
        <li
          key={u.id}
          style={{
            padding: 12,
            border: "1px solid #333",
            borderRadius: 8,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div>
            <strong>{u.name}</strong>
            <div style={{ fontSize: 14, opacity: 0.7 }}>
              {u.email} · {u.phone}
            </div>
          </div>
          <button
            onClick={() => handleDelete(u.id)}
            style={{ color: "crimson", cursor: "pointer" }}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
};

export default UserList;
