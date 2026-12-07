# 027: makerchip_compile times out silently while the IDE awaits terms acceptance

- Status: open
- Area: tools / terms
- Created: 2026-12-03

When the IDE's terms gate holds a compile (the IDE asks for acceptance when the extension's `TERMS_ACCEPTED_AT` is
older than the server's terms, e.g. against a dev SandHost with revised terms), `makerchip_compile` returns only
"Timeout waiting for IDE method 'compile' result" after ~10 s, and retries do the same. Nothing in the result or the
`Makerchip` log says a notice is waiting on the user, so an agent can't tell this from a hung panel.

Remaining work: have the IDE report a pending terms notice (an event or a status the compile tool can query), and
make `makerchip_compile` (and `makerchip_wait_compile`) say "waiting for the user to accept the Makerchip terms in
panel X" instead of timing out.
