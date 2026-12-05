import { api } from "./api";
import { type User, type CreateUserInput } from "@/types/user";

export type UpdateUserInput = Partial<CreateUserInput>;

// ─── GET /users ────────────────────────────────────────
export const getUsers = (signal?: AbortSignal) =>
  api<User[]>("/users", { signal });

// ─── GET /users/:id ────────────────────────────────────
export const getUser = (id: number | string, signal?: AbortSignal) =>
  api<User>(`/users/${id}`, { signal });

// ─── POST /users ───────────────────────────────────────

export const createUser = (data: CreateUserInput) =>
  api<User>("/users", {
    method: "POST",
    body: JSON.stringify(data),
  });

// ─── PUT /users/:id (full update) ──────────────────────

export const updateUser = (id: number | string, data: UpdateUserInput) =>
  api<User>(`/users/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });

// ─── PATCH /users/:id (partial update) ─────────────────
// export const patchUser = (id: number | string, data: UpdateUserInput) =>
//   api<User>(`/users/${id}`, {
//     method: "PATCH",
//     body: JSON.stringify(data),
//   });

// ─── DELETE /users/:id ─────────────────────────────────
export const deleteUser = (id: number | string) =>
  api<void>(`/users/${id}`, { method: "DELETE" });
