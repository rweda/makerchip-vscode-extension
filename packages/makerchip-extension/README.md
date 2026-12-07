# Makerchip Extension

VS Code extension for Makerchip IDE integration and AI-collaborative Verilog/TL-Verilog development, debug, and visualization.

![Makerchip](./images/screenshot.png)

## Features

- **Compile/Simulate Verilog, TL-Verilog, and Other HDLs**: Compile and visualize circuit simulations directly in VS Code
- **AI Agent Integration**: Language Model tools enable AI agents to work interactively in Makerchip with designers and learners
- **AI RAG Knowledge Base**: AI Agents are upskilled for TL-Verilog and Makerchip development

## Before You Begin

> This extension is early, experimental software, provided **as is**, without warranty of any kind. Features, tools and settings may change or disappear without notice. Expect rough edges, and please [report them](https://github.com/rweda/makerchip-vscode-extension/issues) or submit pull requests.
>
> **Makerchip is built for open-source development only.** Your code is compiled on Makerchip servers and communication is insecure. **Do not share proprietary code or sensitive information.** Various features including third-party plugins may exchange data with third-party servers. **Develop with trusted code only.**
>
> **Terms.** Your use of the Makerchip service is governed by the Makerchip [Terms of Service](https://makerchip.com/terms/) and [Privacy Policy](https://makerchip.com/privacy/). The extension itself is MIT-licensed and provided as is (see [License](#license)). To the fullest extent permitted by law, Redwood EDA, LLC accepts no liability for any loss or damage arising from its use.

## Requirements

- Desktop VS Code 1.110.0 or higher (not vscode.dev or github.dev)
- An internet connection to Makerchip (and GitHub, for agent reference data)
- `git`, to download agent reference data
- GitHub Copilot or Microsoft's Claude/Codex harness, in VS Code's Chat view (for AI features). Anthropic's Claude Code extension does not support the tools.

VS Code also installs the companion [TL-Verilog](https://marketplace.visualstudio.com/items?itemName=RedwoodEDA.tlverilog) language extension, for syntax highlighting of `.tlv` files.

## Usage

### Manual Usage

**Compiling, Simulating, and Debugging:**
1. Open a `.tlv` file
2. Press `Ctrl+Shift+Enter` (`Cmd+Shift+Enter` on a Mac), click the Makerchip icon, or run "Makerchip: Compile/Simulate" from the command palette. (Press `Ctrl+Alt+Enter` (`Cmd+Option+Enter` on a Mac) to compile into a new panel, or use "Makerchip: Compile/Simulate in Panel..." to select or create named panels.)
3. Explore the results in the Makerchip panel's views: Log, Diagram (a live logic diagram), Waveform, Nav-TLV (navigable, expanded source), and VIZ (custom visualizations)

**Making a chip with [Tiny Tapeout](https://tinytapeout.com):** in a project made from
[tt-makerchip-template](https://github.com/stevehoover/tt-makerchip-template), the design's `.tlv` file gets a
"Run TT Flow" button (the Tiny Tapeout logo) next to the Makerchip icon. It checks the project information Tiny Tapeout
requires, generates the Verilog, commits and pushes, which runs Tiny Tapeout's flow on GitHub Actions, and
follows the run in the Makerchip panel's TT Build and TT Layout views. TT Build then shows the results,
including every log and report, with a text search. For a VGA design (the template's `vga` setting), compiling it in Makerchip opens
TT VGA, which runs each compile live in VGA Playground, and the button also checks `info.yaml`'s VGA clock and
pins. An AI agent can set up the project for you (see below).

### With AI Agents

AI Agents can:
- Author and compile TL-Verilog files directly in Makerchip, within VS Code
- Create and debug custom visualizations (Visual Debug) that explain their work
- Layout and activate IDE views
- Author and load third-party content into Makerchip views that interacts with the IDE
- Highlight relevant signals, scopes, and pipeline stages
- Capture images and videos (GIF, MP4, WebM, APNG) of simulation visualizations, with camera pan and zoom
- Compile C, C++, or assembly through Compiler Explorer and run it on a configurable [WARP-V](https://warp-v.org) RISC-V CPU
- Build Live Docs: extract a figure from a PDF, such as a slide or a textbook diagram, and animate it with simulation values (asking first about your rights to the document)
- Set up a [Tiny Tapeout](https://tinytapeout.com) chip project on GitHub, ready for the "Run TT Flow" button, and run
  its flow for you

Example prompts:
- "Show me how a UART controller works."
- "Open my CPU in Makerchip and show the waveform and live logic diagram at the time of the first memory write, highlighting the write data signal."
- "Demonstrate a pipeline design in TL-Verilog"
- "Create a tic-tac-toe game in TL-Verilog with VIZ and show it in Makerchip"
- "Set up a Tiny Tapeout project with Makerchip."
- "I'm having trouble understanding 'when' conditions. Create a simple course with exercises to step me through it interactively in Makerchip."

Makerchip's agent tools ask before changing a remote repository on your behalf (so far, the Tiny Tapeout flow's
push), and you may always allow it for that repository. "Makerchip: Manage Repository Authorizations" revokes that.

## Agent Resources

The extension manages `~/.vscode-makerchip/` containing reference data for AI assistants:
- **resources/**: Documentation, examples, and specifications
- **skills/**: AI agent skills including [tlv-ecosystem.md](resources/skills/tlv-ecosystem.md)
- **compile-cache/**: Compilation results for debugging - see [compile-cache/README.md](resources/compile-cache-README.md)

`~/.vscode-makerchip/` can be large. It is left intact for future use when the extension is uninstalled, but it can be removed manually.

For Microsoft's Claude harness, the extension also writes a Makerchip skill to `~/.claude/skills/makerchip/`, so that Claude learns the rules for Makerchip tools before its first call. It is removed when the extension is uninstalled.

## Contributing

Development setup, the `./launch` workflow, the Copilot tool architecture and the release process are in [CONTRIBUTING.md](CONTRIBUTING.md).

Contribute content to the Makerchip community, such as Plugin Views and TL-Verilog models by submitting pull requests to [this repository](https://github.com/stevehoover/makerchip-community-contributions).

## License

[MIT](LICENSE) © Redwood EDA, LLC
