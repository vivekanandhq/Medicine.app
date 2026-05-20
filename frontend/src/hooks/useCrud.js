import { useState, useEffect, useCallback } from 'react';
import api from '../api';
import { useToast } from '../components/Toast';

export function useCrud(endpoint) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const toast = useToast();

  const fetch = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get(endpoint);
      setRows(data);
    } catch (e) {
      toast(e.response?.data?.error || 'Failed to load data', 'error');
    } finally {
      setLoading(false);
    }
  }, [endpoint]);

  useEffect(() => { fetch(); }, [fetch]);

  const create = async (body) => {
    const { data } = await api.post(endpoint, body);
    setRows(r => [...r, data]);
    toast('Record created successfully');
    return data;
  };

  const update = async (id, body) => {
    const { data } = await api.put(`${endpoint}/${id}`, body);
    setRows(r => r.map(row => (row[Object.keys(row)[0]] === id ? data : row)));
    toast('Record updated successfully');
    return data;
  };

  const remove = async (id) => {
    await api.delete(`${endpoint}/${id}`);
    setRows(r => r.filter(row => row[Object.keys(row)[0]] !== id));
    toast('Record deleted');
  };

  return { rows, loading, error, setError, create, update, remove, refetch: fetch };
}
