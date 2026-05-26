
import { UsersContext } from '@/contexts/users/usersContext';
import { useContext } from 'react';


export function useUsersContext() {
  const ctx = useContext(UsersContext);
  if (!ctx) throw new Error('useUsersContext must be inside <UsersProvider>');
  return ctx;
}
