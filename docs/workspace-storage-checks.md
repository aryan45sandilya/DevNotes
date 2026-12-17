# Check local persistence and reset safely

For the code path behind this check, see the [walkthrough](workspace-storage.md).

1. Open a disposable browser profile and create one test note. Reload and confirm it remains in the workspace.
2. Use workspace reset and reload again. Confirm the test note is gone.
3. Run `npm run test:storage` from the repo root. Read the cases for preserving an unrelated key and calling the helper without a browser.

## Expected result

Reloading preserves normal edits, and resetting removes the app’s workspace data. The regression test verifies that unrelated storage survives the reset.

## References

- [Storage regression suite](../tests/storage.test.cjs)
