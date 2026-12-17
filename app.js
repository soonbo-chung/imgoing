// Simple notepad. Notes are kept only in this browser's localStorage.
(() => {
  "use strict";

  const STORAGE_KEY = "notepad.notes.v1";
  const SAVE_DELAY_MS = 400;

  const $ = (id) => document.getElementById(id);
  const els = {
    list: $("note-list"),
    search: $("search"),
    empty: $("empty"),
    edit: $("edit"),
    title: $("title"),
    body: $("body"),
    status: $("status"),
  };

  let notes = load();
  let currentId = notes[0]?.id ?? null;
  let saveTimer = null;

  function load() {
    try {
      const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
      els.status.textContent = "저장됨 · " + formatTime(Date.now());
    } catch {
      els.status.textContent = "저장 실패: 브라우저 저장 공간을 확인하세요";
    }
  }

  function newId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  function formatTime(ts) {
    return new Date(ts).toLocaleString("ko-KR", {
      month: "short", day: "numeric", hour: "2-digit", minute: "2-digit",
    });
  }

  function current() {
    return notes.find((n) => n.id === currentId) ?? null;
  }

  function sorted() {
    return [...notes].sort((a, b) => b.updatedAt - a.updatedAt);
  }

  function renderList() {
    const q = els.search.value.trim().toLowerCase();
    const items = sorted().filter((n) =>
      !q || n.title.toLowerCase().includes(q) || n.body.toLowerCase().includes(q));

    els.list.replaceChildren(...items.map((n) => {
      const li = document.createElement("li");
      li.dataset.id = n.id;
      if (n.id === currentId) li.className = "active";

      const t = document.createElement("div");
      t.className = "note-title";
      t.textContent = n.title || "제목 없음";

      const m = document.createElement("div");
      m.className = "note-meta";
      m.textContent = formatTime(n.updatedAt);

      li.append(t, m);
      return li;
    }));
  }

  function renderEditor() {
    const note = current();
    els.empty.hidden = Boolean(note);
    els.edit.hidden = !note;
    if (!note) return;
    els.title.value = note.title;
    els.body.value = note.body;
    els.status.textContent = "수정 · " + formatTime(note.updatedAt);
  }

  function render() {
    renderList();
    renderEditor();
  }

  function createNote() {
    const now = Date.now();
    const note = { id: newId(), title: "", body: "", createdAt: now, updatedAt: now };
    notes.push(note);
    currentId = note.id;
    els.search.value = "";
    persist();
    render();
    els.title.focus();
  }

  function scheduleSave() {
    const note = current();
    if (!note) return;
    note.title = els.title.value;
    note.body = els.body.value;
    note.updatedAt = Date.now();
    els.status.textContent = "입력 중…";
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => { persist(); renderList(); }, SAVE_DELAY_MS);
  }

  function deleteNote() {
    const note = current();
    if (!note) return;
    if (!confirm(`"${note.title || "제목 없음"}" 메모를 삭제할까요?`)) return;
    notes = notes.filter((n) => n.id !== note.id);
    currentId = sorted()[0]?.id ?? null;
    persist();
    render();
  }

  function downloadNote() {
    const note = current();
    if (!note) return;
    const name = (note.title || "memo").replace(/[\\/:*?"<>|]/g, "_").slice(0, 60);
    const blob = new Blob([note.body], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name + ".txt";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  // Events
  $("new-note").addEventListener("click", createNote);
  $("empty-new").addEventListener("click", createNote);
  $("delete").addEventListener("click", deleteNote);
  $("download").addEventListener("click", downloadNote);
  els.title.addEventListener("input", scheduleSave);
  els.body.addEventListener("input", scheduleSave);
  els.search.addEventListener("input", renderList);

  els.list.addEventListener("click", (e) => {
    const li = e.target.closest("li");
    if (!li) return;
    currentId = li.dataset.id;
    render();
  });

  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey && e.altKey && e.key.toLowerCase() === "n") {
      e.preventDefault();
      createNote();
    }
  });

  // Keep tabs in sync when the same notepad is open twice.
  window.addEventListener("storage", (e) => {
    if (e.key !== STORAGE_KEY) return;
    notes = load();
    if (!current()) currentId = sorted()[0]?.id ?? null;
    render();
  });

  render();
})();
