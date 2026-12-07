# Changelog

All notable changes to the **Makerchip** extension are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/); this project
uses [semantic versioning](https://semver.org/).

## [Unreleased]

### Changed

- Makerchip asks you to accept its terms when you first use it (e.g. compile), not at startup, where its dialog could collide with other extensions' sign-in prompts. Agent reference data downloads after you accept.
- The "Run TT Flow" button (and agent tool) now shows the Tiny Tapeout logo, with Matt Venn's permission, instead of a chip.
- On a Mac, compile with Cmd+Shift+Enter, and compile in a new panel with Cmd+Option+Enter, as is usual on a Mac (Ctrl+Shift+Enter and Ctrl+Option+Enter still work).
- These shortcuts work only in TL-Verilog files (those with the Makerchip button), so elsewhere they are VS Code's again (e.g. "Insert Line Above"), as is Ctrl+Alt+Enter's "Replace All" while the find widget is open.

### Fixed

- With Microsoft's Claude agent, tool arguments that accept more than one type reached the tool as their first type, so e.g. `makerchip_compile`'s `code: true` compiled the text "true" instead of the minimal design.

## [0.0.5] — 2026-11-18

### Added

- AI agents can run the Tiny Tapeout flow ("Run TT Flow") with the `makerchip_tt_run` tool. You confirm each push,
  or always allow agent tools to change that repository (revoked with "Makerchip: Manage Repository
  Authorizations").

- `makerchip_load_vcd` tool: load an external VCD waveform (e.g. from a Verilator or Icarus simulation)
  so that VIZ can visualize it. Requires a Makerchip server with Plugin API 2.2.

### Security

- The Makerchip panel ignores IDE commands that do not come from the extension (e.g. from content within
  the IDE).

## [0.0.4] — 2026-11-16

### Added

- `makerchip.tinyTapeout.runTestsBeforePush`: a setting (off by default) for "Run TT Flow" to run the project's
  testbench locally before pushing.
- Tiny Tapeout VGA designs (the template's `vga` setting): compiling one opens the TT VGA view, which runs each
  Makerchip compile live in VGA Playground, and "Run TT Flow" offers to fill in `info.yaml`'s VGA clock and pins.
- "Run TT Flow" stamps the generated `.sv` with its `.tlv`'s hash, so CI can tell whether a pushed `.sv` is stale.
- The TT Progress view, renamed TT Build, shows a run's published results: why a job failed, tests, precheck,
  layout metrics, and every published file (logs, reports, test results), with a text search.
- TT Build's and TT Layout's check turns gray when the design compiled in Makerchip isn't the one built.

### Fixed

- After a reload, views that read the restored compile's files (such as TT VGA, which kept spinning) get its artifact
  list.
- "Run TT Flow" after a failed push: it said the flow had already run, and could not retry the push. It now offers
  to push the unpushed commit.
- Links in Makerchip's third-party views (e.g. the TT views) open in the browser; VS Code had blocked them.

### Changed

- "Run TT Flow" refuses to push to a template repository, such as a clone of the template itself.
- Agent tools return no sooner than 3 seconds after they are called, so the Claude harness no longer loses quick
  results (hanging the call).

## [0.0.3] — 2026-11-10

### Added

- **Tiny Tapeout.** A "Run TT Flow" button on the `.tlv` design file of a Tiny Tapeout project (in `src/` of a
  project with `info.yaml`, such as one made from
  [tt-makerchip-template](https://github.com/stevehoover/tt-makerchip-template)). It checks the project
  information Tiny Tapeout requires, compiles in Makerchip and, for Tiny Tapeout, with SandPiper-SaaS (no
  install needed), commits and pushes, which runs the flow on GitHub Actions. TT Progress and TT Layout views
  then follow the run.
- An agent skill for setting up a Tiny Tapeout project on GitHub.

### Changed

- Each source file compiles into its own Makerchip panel, whose tab shows the file's name and the Makerchip icon
  (with the file's folder added when two open files share a name). Code with no file (inline agent code, unsaved
  editors) shares a `no file` panel. Agent tools given no panel name use the current panel: the one most
  recently compiled into or focused.
- Compiling brings the Makerchip panel to the front.
- The "Makerchip Data" workspace folder replaces another Makerchip install's, rather than being added beside it.

### Fixed

- A console error on resizing the Makerchip panel (from resize forwarding that could not work, now removed).
- After a window reload, views whose compile stage had failed (e.g. Waveform and VIZ on a simulation failure)
  showed as still working.

## [0.0.2] — 2026-11-06

### Added

- An agent skill for compiling C, C++, or assembly in Compiler Explorer and running it on WARP-V.

### Changed

- Makerchip "panes" are now **views**, matching common IDE terminology. Tools are renamed
  accordingly: `makerchip_open_view`, `makerchip_get_available_views`, `makerchip_fit_view`,
  `makerchip_open_third_party_view`, and `makerchip_view_call`; layout state uses
  `views`/`activeView`. Servers that predate the rename are still supported.

## [0.0.1] — 2026-10-22

Initial pre-release. Requires the
[TL-Verilog](https://marketplace.visualstudio.com/items?itemName=RedwoodEDA.tlverilog)
extension, which VS Code installs automatically.

### Added

- Compile and simulate TL-Verilog against a Makerchip server, with circuit
  diagrams, waveforms and VIZ rendered in a webview panel. Multi-file designs
  (`m4_include`d files) are supported.
- Multiple named panels, so several designs can be compared side by side.
- GitHub Copilot and Claude Code integrations: Language Model tools that let agents launch
  Makerchip, compile designs and drive the IDE (layout, panes, cycle, highlighting),
  plus an `@makerchip` chat participant. Tools are enabled by activity, to keep
  agents' tool lists short.
- VIZ capture: images, and GIF/MP4/WebM/APNG videos with camera keyframes.
- Live Doc (experimental): animate figures extracted from PDFs with simulation
  data, with copyright safeguards for agent-assisted authoring.
- WARP-V and Compiler Explorer: compile C, C++, or assembly for RISC-V and run it
  on a configurable WARP-V CPU.
- A local compile cache under `~/.vscode-makerchip/`, along with reference
  documentation and examples maintained for AI assistants, and a Makerchip skill
  installed for Claude Code.
- Acceptance of the Makerchip Terms of Service and Privacy Policy before the
  extension contacts any service, asked again when they are revised.
