export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
}

export type CreateUserInput = Omit<User, "id">;
