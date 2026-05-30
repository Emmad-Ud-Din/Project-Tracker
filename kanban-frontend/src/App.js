import React, { useState, useEffect } from 'react';
import AddTicketForm from './components/AddTicketForm';
import Board from './components/Board';
import AuthForm from './components/AuthForm';

const BASE = process.env.REACT_APP_API_URL
const LIMIT = 3

function App() {
  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const [tickets, setTickets] = useState([]);
  const [newTask, setNewTask] = useState({ title: '', description: '', status: 'To Do' });
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [loadingMore, setLoadingMore] = useState(false)

  const authHeaders = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  }

  const handleAuth = (newToken) => {
    localStorage.setItem('token', newToken)
    setToken(newToken)
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    setToken(null)
    setTickets([])
    setTotal(0)
    setPage(1)
  }

  const authFetch = async (url, options = {}) => {
    const res = await fetch(url, { ...options, headers: { ...authHeaders, ...options.headers } })
    if (res.status === 401) {
      handleLogout()
      throw new Error('Session expired, please sign in again')
    }
    return res
  }

  useEffect(() => {
    if (!token) { setLoading(false); return }
    authFetch(`${BASE}/tickets?page=1&limit=${LIMIT}`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to load tickets')
        return res.json()
      })
      .then(data => {
        setTickets(data.tickets ?? data)
        setTotal(data.total ?? 0)
        setPage(1)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [token]);

  const handleLoadMore = async () => {
    const nextPage = page + 1
    setLoadingMore(true)
    try {
      const res = await authFetch(`${BASE}/tickets?page=${nextPage}&limit=${LIMIT}`)
      if (!res.ok) throw new Error('Failed to load more tickets')
      const data = await res.json()
      setTickets(prev => [...prev, ...(data.tickets ?? [])])
      setPage(nextPage)
      setTotal(data.total ?? total)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoadingMore(false)
    }
  }

  const fetchPage1 = async () => {
    const res = await authFetch(`${BASE}/tickets?page=1&limit=${LIMIT}`)
    if (!res.ok) throw new Error('Failed to load tickets')
    const data = await res.json()
    setTickets(data.tickets ?? data)
    setTotal(data.total ?? 0)
    setPage(1)
  }

  const handleCreateTicket = async (e) => {
    e.preventDefault();
    if (!newTask.title.trim()) return
    setSubmitting(true)
    try {
      const response = await authFetch(`${BASE}/tickets`, {
        method: 'POST',
        body: JSON.stringify(newTask)
      });
      if (!response.ok) throw new Error('Failed to create ticket')
      await response.json();
      setNewTask({ title: '', description: '', status: 'To Do' });
      await fetchPage1()
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  };

  const onDragEnd = async (result) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    const newStatus = destination.droppableId;
    const snapshot = tickets
    setTickets(tickets.map(t => t._id === draggableId ? { ...t, status: newStatus } : t));

    try {
      const res = await authFetch(`${BASE}/tickets/${draggableId}`, {
        method: 'PUT',
        body: JSON.stringify({ status: newStatus })
      });
      if (!res.ok) throw new Error('Failed to update ticket')
    } catch (err) {
      setTickets(snapshot)
      setError(err.message)
    }
  };

  const handleDeleteTicket = async (id) => {
    setTickets(prev => prev.filter(t => t._id !== id));
    try {
      await authFetch(`${BASE}/tickets/${id}`, { method: 'DELETE' });
      await fetchPage1()
    } catch (err) {
      setError(err.message)
    }
  };

  const hasMore = tickets.length < total

  if (!token) return <AuthForm onAuth={handleAuth} />

  if (loading) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f0f2f5', fontFamily: "'Segoe UI', sans-serif" }}>
      <p style={{ color: '#666', fontSize: '16px' }}>Loading tickets...</p>
    </div>
  )

  return (
    <div role="main" style={{ height: '100vh', display: 'flex', flexDirection: 'column', background: '#f0f2f5', fontFamily: "'Segoe UI', sans-serif" }}>
      {/* Header */}
      <div style={{ flexShrink: 0, background: '#1976d2', padding: '0 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '56px', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}>
        <h1 style={{ margin: 0, color: 'white', fontSize: '20px', fontWeight: '600', letterSpacing: '0.3px' }}>Project Tracker</h1>
        <button
          onClick={handleLogout}
          style={{ padding: '6px 16px', background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.4)', borderRadius: '4px', cursor: 'pointer', color: 'white', fontSize: '14px' }}
        >
          Sign out
        </button>
      </div>

      {/* Sidebar + Board */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* Sidebar */}
        <div style={{ flexShrink: 0, width: '280px', background: 'white', borderRight: '1px solid #e8e8e8', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', overflowY: 'auto' }}>
          {error && (
            <div style={{ background: '#fff2f0', border: '1px solid #ffccc7', color: '#cf1322', padding: '10px 12px', borderRadius: '6px', fontSize: '13px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>{error}</span>
              <button onClick={() => setError(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontWeight: 'bold', color: '#cf1322', padding: 0 }}>✕</button>
            </div>
          )}
          <AddTicketForm
            newTask={newTask}
            onChange={setNewTask}
            onSubmit={handleCreateTicket}
            submitting={submitting}
          />
          {hasMore && (
            <button
              onClick={handleLoadMore}
              disabled={loadingMore}
              style={{ padding: '8px', background: loadingMore ? '#90caf9' : 'white', color: loadingMore ? 'white' : '#1976d2', border: '1px solid #1976d2', borderRadius: '4px', cursor: loadingMore ? 'not-allowed' : 'pointer', fontWeight: '500', fontSize: '13px' }}
            >
              {loadingMore ? 'Loading...' : `Load more (${total - tickets.length} remaining)`}
            </button>
          )}
        </div>

        {/* Board */}
        <div style={{ flex: 1, padding: '24px', overflowX: 'auto', overflowY: 'auto' }}>
          <Board
            tickets={tickets}
            onDragEnd={onDragEnd}
            onDelete={handleDeleteTicket}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
