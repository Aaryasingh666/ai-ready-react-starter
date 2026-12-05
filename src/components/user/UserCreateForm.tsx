import { useState, type SubmitEvent } from "react";
import { createUser } from "@/services/users";
import { type CreateUserInput } from "@/types/user";
import Spinner from "@/components/common/Spinner";
import toast from "react-hot-toast";

const empty: CreateUserInput = { name: "", email: "", phone: "" };

const UserCreateForm = () => {
  const [form, setForm] = useState<CreateUserInput>(empty);
  const [submitting, setSubmitting] = useState(false);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmit = async (e: SubmitEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const created = await createUser(form);
      toast.success(`User created (id: ${created.id})`);
      setForm(empty);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Create failed");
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
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={onChange}
        required
        style={inputStyle}
      />
      <input
        name="email"
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={onChange}
        required
        style={inputStyle}
      />
      <input
        name="phone"
        placeholder="Phone"
        value={form.phone}
        onChange={onChange}
        required
        style={inputStyle}
      />
      <button type="submit" disabled={submitting} style={{ padding: 8 }}>
        {submitting ? "Creating…" : "Create User"}
      </button>
      {submitting && <Spinner size={16} />}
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

export default UserCreateForm;
