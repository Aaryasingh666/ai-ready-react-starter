import { useState, type FormEvent } from "react";
import { updateUser, type UpdateUserInput } from "@/services/users";
import toast from "react-hot-toast";

const UserEditForm = () => {
  const [id, setId] = useState("");
  const [form, setForm] = useState<UpdateUserInput>({});
  const [submitting, setSubmitting] = useState(false);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!id) return toast.error("ID required");
    setSubmitting(true);
    try {
      const updated = await updateUser(id, form);
      toast.success(`User ${updated.id} updated`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      style={{ display: "grid", gap: 12, maxWidth: 400 }}
    >
      <input
        placeholder="User ID (e.g. 1)"
        value={id}
        onChange={(e) => setId(e.target.value)}
        required
        style={inputStyle}
      />
      <input
        name="name"
        placeholder="New name (optional)"
        value={form.name ?? ""}
        onChange={onChange}
        style={inputStyle}
      />
      <input
        name="email"
        placeholder="New email (optional)"
        value={form.email ?? ""}
        onChange={onChange}
        style={inputStyle}
      />
      <input
        name="phone"
        placeholder="New phone (optional)"
        value={form.phone ?? ""}
        onChange={onChange}
        style={inputStyle}
      />
      <button type="submit" disabled={submitting} style={{ padding: 8 }}>
        {submitting ? "Updating…" : "Update User"}
      </button>
    </form>
  );
};

const inputStyle = {
  padding: 8,
  border: "1px solid #444",
  borderRadius: 6,
  background: "transparent",
  color: "inherit",
};

export default UserEditForm;
