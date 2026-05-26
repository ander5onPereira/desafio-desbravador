'use client';

import { GlobalContext } from '@/contexts/global/globalContext';
import { useContext } from 'react';


export function useGlobalContext() {
  const ctx = useContext(GlobalContext);
  if (!ctx) throw new Error('useGlobalContext must be inside <GlobalProvider>');
  return ctx;
}
