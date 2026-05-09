import { useEffect, useState } from 'react';
import { createSocket } from '../services/socket.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';

export function useCatalogSocket({ onCatalogUpdated, onRowTouched }) {
  const { user, isAuthenticated } = useAuth();
  const { notify } = useToast();
  const [connected, setConnected] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState(0);

  useEffect(() => {
    if (!isAuthenticated) return undefined;
    const socket = createSocket(user);
    socket.on('connect', () => setConnected(true));
    socket.on('disconnect', () => setConnected(false));
    socket.on('online_users', setOnlineUsers);
    socket.on('catalog_updated', onCatalogUpdated);
    socket.on('row_added', (row) => {
      onRowTouched(row.id);
      notify(`Added ${row.serviceCatalog}`);
    });
    socket.on('row_updated', (row) => {
      onRowTouched(row.id);
      notify(`Updated ${row.serviceCatalog}`);
    });
    socket.on('row_deleted', (id) => {
      onRowTouched(id);
      notify('Catalog row deleted');
    });
    return () => socket.disconnect();
  }, [isAuthenticated, user, onCatalogUpdated, onRowTouched, notify]);

  return { connected, onlineUsers };
}
