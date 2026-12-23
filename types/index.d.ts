export type Verdict = 'open' | 'right' | 'wrong'

export type Assumption = {
  id: string
  text: string
  why?: string
  verdict: Verdict
  correction?: string
  isSent: boolean
  // Time of the last change (ms); a merge with another session's save keeps the newer.
  at?: number
  // When it was logged (ms); drawn under the text so old rows stand out.
  createdAt?: number
  // The process (session) that logged it; its answer goes to that Claude while it runs.
  owner?: string
  // Told to the person on the phone (Remote Control), so it is not told again.
  told?: boolean
  // Send was pressed for it in another session's pane (when): its owner sends it.
  sendAsked?: number
  // Logged in a subsession (claude-sub): the pid of the session that started it
  // (CLAUDE_SUB_PARENT), whose pane also lists it, and the subsession's name.
  parent?: string
  from?: string
}

// A subsession's item shown in the pane of the session that started it: where
// it is saved (the subsession folder's store key) and when its owner last beat.
export type Kid = Assumption & { home: string; seen: number }

declare module 'claude-code' {
  interface PluginState {
    // queued: ids sent with the Send button that have not reached Claude yet
    // (a plugin prompt waits until the session is idle).
    // confirmClear: stamp of a first "Clear all" press waiting for "Yes, clear all" (0 = none).
    // storeKey: where the list is saved in $.store (`assumptions:<folder>`).
    // clearedAt: time of the last Clear all; removed: ids that left (sent, capped or cleared),
    // as id@owner for items that have an owner.
    // stacked: true while this plugin draws inside side-stack's pane (side-stack reads it).
    'assumptions-pane': {
      items: Assumption[]
      isExpanded: boolean | null
      // In the stack: every item is drawn, not only the first 6 ("Show N more").
      showsAll: boolean
      editing: string | null
      nextId: number
      queued: string[]
      confirmClear: number
      storeKey: string | null
      clearedAt: number
      removed: string[]
      stacked: boolean
      // The session id the list was loaded under (gone with the state on a /clear).
      loadedFor: string | null
      showStack: number
      // This process's owner mark, kept across a reload of the module.
      owner: string | null
      // Items of the subsessions this session started, saved in other folders.
      kids: Kid[]
      // When this process first started (ms): an older item under its pid is a past process's.
      startedAt: number | null
      // In a subsession: the session that started it (pid) and its name, from claude-sub.
      sub: { parent: string; name: string } | null
    }
    'side-stack': { shownBy: Record<string, number> }
  }
}
