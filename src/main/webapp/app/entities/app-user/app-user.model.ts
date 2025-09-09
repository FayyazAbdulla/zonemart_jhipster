import { UserRole } from 'app/entities/enumerations/user-role.model';

export interface IAppUser {
  id: number;
  name?: string | null;
  email?: string | null;
  password?: string | null;
  phoneNumber?: string | null;
  role?: keyof typeof UserRole | null;
}

export type NewAppUser = Omit<IAppUser, 'id'> & { id: null };
