# Issues

A lightweight, in-repo backlog of deferred work. Preferred over external issue trackers here
because the backlog travels with the code, is greppable in-context, and can be opened/updated/closed
with plain file edits (AI-friendly).

## Convention

- One markdown file per issue, named `NNN-slug.md` (zero-padded id + short slug).
- Issue numbers (`NNN`) are not guaranteed unique due to parallel development in different clones.
- Start each file with a header block:
  ```
  # NNN: Title

  - Status: open | in-progress | wontfix
  - Area: <component/area>
  - Created: YYYY-MM-DD
  ```
- Then free-form body describing **current status and remaining work only** — an issue is a live
  backlog entry, not a changelog. Keep each file trimmed to what is true now and what is left to do.
- **Do not accumulate history in issues.** As work completes, remove it from the issue and fold any
  durable outcome into code, docs, and READMEs. Rely on Git history for the record of how an issue
  evolved — avoid dated "vN / shipped / verified on DATE" narration.
- The **Index** below lists each issue as `- [<title line without "# ">](NNN-slug.md)`, with the link
  text a verbatim copy of the file's title. Use only typable characters (`--`, not an em dash).
- Close an issue by deleting the file once nothing remains (or set `Status: wontfix` if abandoned),
  and move its Index line to the top of **Closed**, optionally followed by an indented line with the
  close date and details. Point the link at the file's last version, where `<commit>` is the
  (pushed) `HEAD` you are deleting it from (`git rev-parse --short HEAD`):
  `https://github.com/rweda/makerchip-vscode-extension/blob/<commit>/issues/NNN-slug.md`.
- When you consciously defer a big or cross-cutting change, add an issue here rather than leaving a
  buried `TODO`, and reference it from related code (e.g. `// See issues/NNN-slug.md`).

## TODO

[`TODO.md`](TODO.md) is lighter weight than an issue: immediate work in this clone/worktree that
should be finished before the clone is deleted. Add items below its placeholder text and delete them
when done; work that won't be finished in this clone becomes an issue instead. **Never commit
changes to `TODO.md`**, so items stay with the clone and remain visible as uncommitted changes.
Stage other files explicitly (e.g. not `git commit -a`) while it has items.

## Index

- [001: LM tool to open/restore a webview from the compile cache](001-restore-webview-from-compile-cache.md)
- [003: Associate a compiled file with its Makerchip panel and reuse it](003-associate-file-with-makerchip-panel.md)
- [004: Transfer programs/settings into the CE UI view (in-place, no reload)](004-ce-ui-config-transfer.md)
- [007: Serve and announce compile include files](007-serve-announce-include-files.md)
- [009: SystemVerilog language features inside TL-Verilog](009-sv-features-in-tlv.md)
- [010: Agent one-shot tasks via a headless IDE Component](010-headless-components.md)
- [015: Live Doc gaps found in user-model testing](015-live-doc-gaps-from-eecs151-test.md)
- [016: Share CE `sourceAsm` helpers between the CE view and headless compile](016-share-ce-sourceasm-helpers.md)
- [017: Tool errors are returned as ordinary results, so batches count them ok](017-tool-errors-returned-as-results.md)
- [018: Scope-aware grep for `.tlv` files (CLI + LM tool)](018-tlv-scope-grep.md)
- [019: Drop the lost-quick-result workaround once the Claude harness fixes the race](019-drop-quick-result-workaround.md)
- [020: Download resource repos on demand or just reference them](020-download-resource-repos-on-demand.md)
- [021: Eliminate the need for SandPiper-SaaS in the TT flow](021-eliminate-sandpiper-saas-use.md)
- [023: Help users see which Makerchip panel goes with which editor](023-pair-editors-with-panels.md)
- [024: Link editor lines and Nav-TLV lines, as the Makerchip IDE does](024-editor-nav-tlv-line-linking.md)
- [026: Reload a locked VCD when its file changes (`makerchip_load_vcd` `watch`)](026-load-vcd-watch.md)
- [027: makerchip_compile times out silently while the IDE awaits terms acceptance](027-compile-timeout-awaiting-terms.md)

## Closed

Older entries link to deleted files; recover those with `git log --follow -- issues/NNN-slug.md`.

- [025: Feedback from first test drive](https://github.com/rweda/makerchip-vscode-extension/blob/1e289e2/issues/025-test-drive-feedback.md)
  - 2026-11-11: All findings resolved or declined. Run TT Flow: retryable push, template-repo refusal, an optional
    pre-push test setting, SandPiper flags read from the project's `test/Makefile`. A 3 s hold on tool results.
    Template testbench and output-connection fixes. VIZ fit is mono's issue 043.
- [022: Investigate resize forwarding into the IDE iframe (cross-origin jQuery access)](https://github.com/rweda/makerchip-vscode-extension/blob/c8d5f4f/issues/022-webview-resize-forwarding.md)
  - 2026-11-10: Forwarding was dead (cross-origin) and redundant; removed. The VIZ resize bug was a lone root
    TabbedPane never getting resize() (no jQuery Layout); fixed in mono `IDE.coffee`.
- [013: Large results from batched `makerchip_invoke_tool` calls overwrite each other](https://github.com/rweda/makerchip-vscode-extension/blob/7a1e27b/issues/013-batched-large-results-overwrite.md)
  Closed 2026-10-27: verified; a 5-entry, 78 KB batch returned one merged text part, spilled to one file.
- [012: An IDE call made while a panel is still connecting times out](https://github.com/rweda/makerchip-vscode-extension/blob/7a1e27b/issues/012-ide-call-timeout-vs-panel-readiness.md)
  Closed 2026-10-27: likely a red herring (a panel connects in under 3 s; probably the Microsoft
  harness hang). Its errors-reported-as-results point moved to `017`.
- [002: Waveform VCD parser rejects valid batch (non-monotonic) VCDs](https://github.com/rweda/makerchip-vscode-extension/blob/f8c7db3/issues/002-vcd-parser-nonmonotonic-batch.md)
  Closed 2026-10-27: misdiagnosed; batch VCDs are monotonic. Concurrent `fs.appendFile` calls
  reordered cached VCD chunks, so only restore saw backward time. Fixed by 17ae536 (serialized
  `compileCache.appendFile`).
- [005: Headless CE-API compile path (no CE view)](https://github.com/rweda/makerchip-vscode-extension/blob/f8c7db3/issues/005-headless-ce-api-compile.md)
  Closed 2026-10-27: shipped as `makerchip_ce_compile` (`ceCompile.ts`), with the WARP-V delivery
  handlers deployed (mono, warp-v.org). Helper sharing with CE moved to 016; the visible-CE-UI
  variant remains in 004.
- [011: Feedback from Yashvini](https://github.com/rweda/makerchip-vscode-extension/blob/2751c293/issues/011-yashvini-feedback.md)
  Closed 2026-10-23
- [014: `makerchip_extract_pdf_figure` has no cheap way to survey a document](014-extract-pdf-figure-survey-mode.md)
  Closed 2026-10-16: `summary` with `select: {mode: "all"}` surveys a page (`clusters`, `largest`,
  `images`, `lines`); `ignore` leaves out a frame that joins figures; `render.annotate` tags pool
  ids, outlining `group` sets once. Documented in the `makerchip_extract_pdf_figure` schema and
  mono's `live_doc.md`.
- [008: Let `makerchip_invoke_tool` carry several calls in one invocation](008-invoke-tool-batched-calls.md)
  Closed 2026-09-28: `calls` array on `makerchip_invoke_tool`, run serially in-process so the
  harness sees one call and its one-per-round limit cannot hang; per-entry `fatal` (default true),
  `MAX_BATCH_CALLS`, per-call result headers preserving non-text parts. Rationale now lives in the
  BATCHING note on `InvokeToolTool` in `packages/makerchip-extension/src/makerchipTool.ts`.
- [006: Tool gating and activation](006-tool-gating-and-activation.md)
  Closed 2026-08-28: activation-graph engine, env holders, `makerchip_enable_tools`,
  `makerchip_invoke_tool`, and per-tool `when` gating on all 28 gated tools; Phase B view-awareness
  dropped. Durable design now lives in `packages/makerchip-extension/src/toolActivation.ts`.
