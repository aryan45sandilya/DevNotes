# What the local workspace reset clears

Workspace data is persisted through browser storage helpers. The notes hook manages workspace state and the storage module identifies the entries used by the app. Account sign-in and browser workspace persistence have separate responsibilities.

A reset removes selected app keys and preserves unrelated values on the same origin. This matters during development when another tool or a test fixture may share browser storage. Treat a reset as a local data deletion operation and use throwaway notes for verification.

## Source files

- [Notes state](../src/hooks/useNotes.ts)
- [Storage helpers](../src/lib/storage.ts)
