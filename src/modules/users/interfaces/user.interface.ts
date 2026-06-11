export interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  password: string;
  phone?: string;
  createdAt: Date;
  updatedAt: Date;
}
