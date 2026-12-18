import { useEffect, useMemo, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../../services/supabase';
import { toast } from '../../utils/toast';

/* ============================================================
   TYPES
============================================================ */

type MessageStatus = 'new' | 'read' | 'archived' | 'spam';

interface MessageRow {
  id: string;
  full_name: string;
  email: string;
  subject: string;
  service: string | null;
  message: string;
  status: MessageStatus;
  created_at: string;
}

const STATUS_LABELS: Record<MessageStatus, string> = {
  new: 'New',
  read: 'Read',
  archived: 'Archived',
  spam: 'Spam'
};

const STATUS_STYLES: Record<MessageStatus, string> = {
  new: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  read: 'border-slate-200 bg-slate-100 text-slate-600',
  archived: 'border-[#A5EEFB] bg-[#E6FAFE] text-[#0092BC]',
  spam: 'border-rose-200 bg-rose-50 text-rose-700'
};

const STATUS_DOTS: Record<MessageStatus, string> = {
  new: 'bg-emerald-500',
  read: 'bg-slate-400',
  archived: 'bg-[#00A9D6]',
  spam: 'bg-rose-500'
};

/* ============================================================
   ICONS
============================================================ */

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <path d="M3 6h18" />
      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
    </svg>
  );
}

function MailIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function ReplyIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M9 17H7A5 5 0 0 1 7 7h10" />
      <path d="m13 3 4 4-4 4" />
    </svg>
  );
}

function CheckIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

/* ============================================================
   PAGE
============================================================ */

export function AdminMessages() {
  const [messages, setMessages] = useState<MessageRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | MessageStatus>('all');
  const [sort, setSort] = useState<'newest' | 'oldest'>('newest');

  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [bulkBusy, setBulkBusy] = useState(false);

  const [openId, setOpenId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);

  async function fetchMessages() {
    const { data } = await supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false });
    if (data) setMessages(data as MessageRow[]);
  }

  useEffect(() => {
    let alive = true;
    (async () => {
      if (!isSupabaseConfigured) { setLoading(false); return; }
      const { data } = await supabase
        .from('contact_messages')
        .select('*')
        .order('created_at', { ascending: false });
      if (!alive) return;
      if (data) setMessages(data as MessageRow[]);
      setLoading(false);
    })();
    return () => { alive = false; };
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = messages.filter((m) => {
      const matchStatus = statusFilter === 'all' || m.status === statusFilter;
      const matchSearch =
        !q ||
        m.full_name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.subject.toLowerCase().includes(q) ||
        m.message.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
    if (sort === 'oldest') {
      list = [...list].sort(
        (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
      );
    } else {
      list = [...list].sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
    }
    return list;
  }, [messages, search, statusFilter, sort]);

  const counts = useMemo(
    () => ({
      all: messages.length,
      new: messages.filter((m) => m.status === 'new').length,
      read: messages.filter((m) => m.status === 'read').length,
      archived: messages.filter((m) => m.status === 'archived').length,
      spam: messages.filter((m) => m.status === 'spam').length
    }),
    [messages]
  );

  /* ============ STATUS OPERATIONS ============ */

  async function updateStatus(id: string, status: MessageStatus) {
    setMessages((list) => list.map((m) => (m.id === id ? { ...m, status } : m)));
    const { error } = await supabase.from('contact_messages').update({ status }).eq('id', id);
    if (error) {
      toast('Could not update status', 'err');
      await fetchMessages();
    } else {
      toast(`Marked as ${STATUS_LABELS[status]}`);
    }
  }

  async function remove(id: string, name: string) {
    if (!confirm(`Delete message from "${name}"?`)) return;
    setDeleting(id);
    try {
      const { error } = await supabase.from('contact_messages').delete().eq('id', id);
      if (error) throw error;
      setMessages((list) => list.filter((m) => m.id !== id));
      setSelectedIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
      if (openId === id) setOpenId(null);
      toast('Message deleted');
    } catch {
      toast('Delete failed', 'err');
    } finally {
      setDeleting(null);
    }
  }

  /* ============ BULK ============ */

  function toggleSelect(id: string) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function selectAllVisible() {
    setSelectedIds(new Set(filtered.map((m) => m.id)));
  }

  function clearSelection() {
    setSelectedIds(new Set());
  }

  async function bulkStatus(status: MessageStatus) {
    if (selectedIds.size === 0) return;
    setBulkBusy(true);
    try {
      const ids = Array.from(selectedIds);
      const { error } = await supabase
        .from('contact_messages')
        .update({ status })
        .in('id', ids);
      if (error) throw error;
      await fetchMessages();
      setSelectedIds(new Set());
      toast(`${ids.length} message(s) → ${STATUS_LABELS[status]}`);
    } catch {
      toast('Bulk update failed', 'err');
    } finally {
      setBulkBusy(false);
    }
  }

  async function bulkDelete() {
    if (selectedIds.size === 0) return;
    if (!confirm(`Delete ${selectedIds.size} message(s)?`)) return;
    setBulkBusy(true);
    try {
      const ids = Array.from(selectedIds);
      const { error } = await supabase.from('contact_messages').delete().in('id', ids);
      if (error) throw error;
      await fetchMessages();
      setSelectedIds(new Set());
      toast(`Deleted ${ids.length} message(s)`);
    } catch {
      toast('Bulk delete failed', 'err');
    } finally {
      setBulkBusy(false);
    }
  }

  const openMessage = openId ? messages.find((m) => m.id === openId) ?? null : null;

  function openMessageAndMarkRead(m: MessageRow) {
    setOpenId(m.id);
    if (m.status === 'new') {
      updateStatus(m.id, 'read');
    }
  }

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#00A9D6]">
            Inbox
          </p>
          <h1 className="font-display mt-1 text-2xl font-black tracking-tight text-[#0B1220] sm:text-3xl">
            Contact Enquiries
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">
            Messages submitted through your public contact form.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        <StatBox label="All" value={counts.all} accent />
        <StatBox label="New" value={counts.new} />
        <StatBox label="Read" value={counts.read} />
        <StatBox label="Archived" value={counts.archived} />
        <StatBox label="Spam" value={counts.spam} />
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {(['all', 'new', 'read', 'archived', 'spam'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatusFilter(s)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                statusFilter === s
                  ? 'border-[#00D2FF] bg-[#00D2FF] text-[#0B1220]'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-[#00D2FF]/60'
              }`}
            >
              {s === 'all' ? 'All' : STATUS_LABELS[s]}
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-black ${
                  statusFilter === s
                    ? 'bg-[#0B1220]/10 text-[#0B1220]'
                    : 'bg-slate-100 text-slate-500'
                }`}
              >
                {counts[s]}
              </span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as 'newest' | 'oldest')}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
            aria-label="Sort messages"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>

          <div className="relative w-full sm:w-64">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              <SearchIcon />
            </span>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search messages…"
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-[#0B1220] placeholder-slate-400 focus:border-[#00D2FF] focus:outline-none"
              aria-label="Search messages"
            />
          </div>
        </div>
      </div>

      {/* Select-all row */}
      {filtered.length > 0 && (
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
          <button
            type="button"
            onClick={selectAllVisible}
            className="font-bold text-[#00A9D6] hover:underline"
          >
            Select all visible ({filtered.length})
          </button>
          {selectedIds.size > 0 && (
            <button
              type="button"
              onClick={clearSelection}
              className="font-bold text-slate-500 hover:underline"
            >
              Clear selection
            </button>
          )}
        </div>
      )}

      {/* List */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        {loading ? (
          <div className="space-y-3 p-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-16 animate-pulse rounded-xl bg-slate-100" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-10 text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#E6FAFE] text-[#00A9D6]">
              <CheckIcon className="h-5 w-5" />
            </div>
            <p className="font-display mt-3 text-lg font-black text-[#0B1220]">
              {messages.length === 0 ? 'No messages yet' : 'No messages match'}
            </p>
            <p className="mt-1 text-sm text-slate-500">
              {messages.length === 0
                ? 'New enquiries from the contact form will appear here.'
                : 'Try clearing filters or the search box.'}
            </p>
            {messages.length > 0 && (
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => { setSearch(''); setStatusFilter('all'); }}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-[#0B1220] transition hover:border-[#00D2FF]"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {filtered.map((m) => (
              <MessageRowItem
                key={m.id}
                message={m}
                selected={selectedIds.has(m.id)}
                onToggleSelect={() => toggleSelect(m.id)}
                onOpen={() => openMessageAndMarkRead(m)}
                onDelete={() => remove(m.id, m.full_name)}
                deleting={deleting === m.id}
              />
            ))}
          </ul>
        )}
      </div>

      {/* Bulk action bar */}
      {selectedIds.size > 0 && (
        <div className="fixed inset-x-0 bottom-4 z-40 mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3 shadow-2xl">
          <p className="text-sm font-black text-[#0B1220]">
            {selectedIds.size} selected
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => bulkStatus('read')}
              disabled={bulkBusy}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-black text-slate-600 transition hover:border-slate-300 disabled:opacity-50"
            >
              Mark read
            </button>
            <button
              type="button"
              onClick={() => bulkStatus('archived')}
              disabled={bulkBusy}
              className="rounded-lg border border-[#00D2FF]/50 bg-[#E6FAFE] px-3 py-1.5 text-xs font-black text-[#0092BC] transition hover:bg-[#d3f5fd] disabled:opacity-50"
            >
              Archive
            </button>
            <button
              type="button"
              onClick={() => bulkStatus('spam')}
              disabled={bulkBusy}
              className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-black text-amber-800 transition hover:bg-amber-100 disabled:opacity-50"
            >
              Spam
            </button>
            <button
              type="button"
              onClick={bulkDelete}
              disabled={bulkBusy}
              className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-black text-rose-700 transition hover:bg-rose-100 disabled:opacity-50"
            >
              Delete
            </button>
            <button
              type="button"
              onClick={clearSelection}
              disabled={bulkBusy}
              className="rounded-lg px-3 py-1.5 text-xs font-bold text-slate-500 hover:text-[#0B1220]"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Detail drawer */}
      {openMessage && (
        <MessageDrawer
          message={openMessage}
          onClose={() => setOpenId(null)}
          onStatus={(status) => updateStatus(openMessage.id, status)}
          onDelete={() => remove(openMessage.id, openMessage.full_name)}
        />
      )}
    </div>
  );
}

/* ============================================================
   ROW
============================================================ */

function MessageRowItem({
  message,
  selected,
  onToggleSelect,
  onOpen,
  onDelete,
  deleting
}: {
  message: MessageRow;
  selected: boolean;
  onToggleSelect: () => void;
  onOpen: () => void;
  onDelete: () => void;
  deleting: boolean;
}) {
  return (
    <li className={`flex items-start gap-3 px-5 py-4 sm:px-6 ${selected ? 'bg-[#E6FAFE]/50' : ''}`}>
      <input
        type="checkbox"
        checked={selected}
        onChange={onToggleSelect}
        aria-label={`Select message from ${message.full_name}`}
        className="mt-1 h-4 w-4 shrink-0 rounded accent-[#00A9D6]"
      />

      <button
        type="button"
        onClick={onOpen}
        className="flex min-w-0 flex-1 items-start gap-3 text-left"
      >
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E6FAFE] text-xs font-black text-[#00A9D6]">
          {initials(message.full_name)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p
              className={`truncate text-sm ${
                message.status === 'new'
                  ? 'font-black text-[#0B1220]'
                  : 'font-semibold text-slate-700'
              }`}
            >
              {message.subject}
            </p>
            <span
              className={`shrink-0 rounded-full border px-2 py-0.5 text-[9px] font-black uppercase tracking-wider ${STATUS_STYLES[message.status]}`}
            >
              {STATUS_LABELS[message.status]}
            </span>
          </div>
          <p className="mt-0.5 truncate text-xs text-slate-500">
            {message.full_name} · {message.email}
            {message.service ? ` · ${message.service}` : ''}
          </p>
          <p className="mt-0.5 line-clamp-1 text-xs text-slate-400">
            {message.message}
          </p>
        </div>
        <span className="hidden shrink-0 whitespace-nowrap text-[11px] font-medium text-slate-400 sm:block">
          {formatRelative(message.created_at)}
        </span>
      </button>

      <button
        type="button"
        onClick={onDelete}
        disabled={deleting}
        aria-label="Delete"
        className="shrink-0 rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-rose-300 hover:text-rose-600 disabled:opacity-50"
      >
        {deleting ? (
          <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-rose-300 border-t-rose-600" />
        ) : (
          <TrashIcon />
        )}
      </button>
    </li>
  );
}

/* ============================================================
   DRAWER
============================================================ */

function MessageDrawer({
  message,
  onClose,
  onStatus,
  onDelete
}: {
  message: MessageRow;
  onClose: () => void;
  onStatus: (s: MessageStatus) => void;
  onDelete: () => void;
}) {
  const mailtoHref = `mailto:${message.email}?subject=${encodeURIComponent(
    'Re: ' + message.subject
  )}&body=${encodeURIComponent(`Hi ${message.full_name.split(' ')[0]},\n\n\n\n—\nVincent Stanley Azubuike`)}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Message details"
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <aside
        className="fade-up relative flex h-full w-full max-w-xl flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-200 px-6 py-4">
          <div className="min-w-0">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#00A9D6]">
              Message
            </p>
            <h2 className="font-display mt-1 truncate text-xl font-black tracking-tight text-[#0B1220]">
              {message.subject}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Received {formatAbsolute(message.created_at)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="ml-3 rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-[#0B1220]"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {/* Sender block */}
          <div className="rounded-2xl border border-slate-200 bg-[#F9FBFE] p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E6FAFE] text-sm font-black text-[#00A9D6]">
                {initials(message.full_name)}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-black text-[#0B1220]">
                  {message.full_name}
                </p>
                <a
                  href={`mailto:${message.email}`}
                  className="truncate text-xs font-semibold text-[#00A9D6] hover:underline"
                >
                  {message.email}
                </a>
              </div>
            </div>

            {message.service && (
              <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                <span className="font-bold uppercase tracking-wider text-slate-400">
                  Service:
                </span>
                <span className="rounded-full border border-[#A5EEFB] bg-[#E6FAFE] px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-[#0092BC]">
                  {message.service}
                </span>
              </div>
            )}

            <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
              <span className="font-bold uppercase tracking-wider text-slate-400">
                Status:
              </span>
              <span
                className={`rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wider ${STATUS_STYLES[message.status]}`}
              >
                {STATUS_LABELS[message.status]}
              </span>
            </div>
          </div>

          {/* Message body */}
          <div className="mt-5">
            <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">
              Message
            </p>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-slate-700">
              {message.message}
            </p>
          </div>

          {/* Quick status changes */}
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4">
            <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">
              Mark as
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {(['new', 'read', 'archived', 'spam'] as MessageStatus[]).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => onStatus(s)}
                  disabled={message.status === s}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition disabled:opacity-50 ${
                    message.status === s
                      ? STATUS_STYLES[s]
                      : 'border-slate-200 bg-white text-slate-600 hover:border-[#00D2FF]'
                  }`}
                >
                  {STATUS_LABELS[s]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-slate-200 bg-[#F9FBFE] px-6 py-4">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0B1220] px-4 py-2.5 text-sm font-extrabold text-white transition hover:bg-[#00A9D6]"
            >
              <ReplyIcon />
              Reply by email
            </a>
            <a
              href={`mailto:${message.email}`}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-[#0B1220] transition hover:border-[#00D2FF]"
            >
              <MailIcon />
              Email sender
            </a>
            <button
              type="button"
              onClick={onDelete}
              className="ml-auto rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-black text-rose-700 transition hover:bg-rose-100"
            >
              Delete
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}

/* ============================================================
   STAT BOX + HELPERS
============================================================ */

function StatBox({ label, value, accent = false }: { label: string; value: number; accent?: boolean }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
      <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">
        {label}
      </p>
      <p
        className={`font-display mt-1 text-2xl font-black ${
          accent ? 'text-[#00A9D6]' : 'text-[#0B1220]'
        }`}
      >
        {value}
      </p>
    </div>
  );
}

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function formatRelative(iso: string): string {
  const d = new Date(iso);
  const diff = Date.now() - d.getTime();
  const min = Math.floor(diff / 60000);
  if (min < 1) return 'just now';
  if (min < 60) return `${min}m ago`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr}h ago`;
  const day = Math.floor(hr / 24);
  if (day < 7) return `${day}d ago`;
  return d.toLocaleDateString();
}

function formatAbsolute(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}