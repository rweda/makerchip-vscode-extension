/**
 * Terms acceptance gate. Nothing contacts a Makerchip service or downloads reference data until
 * the user accepts the Makerchip Terms of Service and Privacy Policy.
 *
 * The user is asked on use, not at startup (where a modal can collide with other extensions' sign-in
 * prompts): every network path funnels through {@link requireTermsAccepted} (or
 * {@link ensureTermsAccepted}): opening a panel, updating reference data, and Compiler Explorer
 * compiles. Reference data, fetched at activation once accepted, waits for the first acceptance.
 * The exchange with the server is the product working, not telemetry, so it does not consult VS
 * Code's telemetry setting (as mono's Privacy Policy explains).
 *
 * Revisions: the server publishes the documents' versions (dates) at `/terms/versions` (mono's
 * `sandhost/legal/Legal.coffee`), and summarizes them at `/terms/changes/`. At the first use in a
 * session, a user who has accepted is asked again, naming the revisions, if either document has a
 * version later than their acceptance. First acceptance needs no fetch, so nothing contacts the
 * server before the user accepts.
 */

import * as vscode from 'vscode';
import { log } from './logger';

const ACCEPTED_KEY = 'makerchip.termsAcceptedAt';  // ISO time of acceptance
const FALLBACK_SERVER_URL = 'https://makerchip.com';
const VERSIONS_TIMEOUT_MS = 5_000;
const DOC_NAMES: Record<string, string> = { terms: 'Terms of Service', privacy: 'Privacy Policy' };

let state: vscode.Memento & { setKeysForSync(keys: readonly string[]): void };
let serverUrl: () => Promise<string>;
let readmeUri: vscode.Uri;
let pending: Promise<boolean> | undefined;
let revisedCheck: Promise<string[]> | undefined;  // This session's check for revisions since acceptance
let onFirstAcceptance: () => void;

/**
 * @param getServerUrl Resolves the Makerchip server, whose terms apply and whose dates we check.
 * @param firstAcceptance Called when a user who had not accepted (or had declined) accepts.
 */
export function initTerms(context: vscode.ExtensionContext, getServerUrl: () => Promise<string>,
                          firstAcceptance: () => void): void {
  state = context.globalState;
  state.setKeysForSync([ACCEPTED_KEY]);
  serverUrl = getServerUrl;
  onFirstAcceptance = firstAcceptance;
  readmeUri = vscode.Uri.joinPath(context.extensionUri, 'README.md');  // vsce always packages it
}

/**
 * Resolve whether the user has accepted the current terms, asking (modally) if not.
 * Concurrent callers share one dialog.
 */
export async function ensureTermsAccepted(): Promise<boolean> {
  const acceptedAt = state.get<string>(ACCEPTED_KEY);
  if (!acceptedAt) { return askOnce(); }
  revisedCheck ??= revisionsSince(acceptedAt);
  const revisions = await revisedCheck;
  return !revisions.length || askOnce(revisions);
}

/** ISO time of the user's acceptance, if any, for the IDE (which asks again if it predates a revision). */
export function termsAcceptedAt(): string | undefined {
  return state.get<string>(ACCEPTED_KEY);
}

/** Record an acceptance given in the IDE (reported via its `onTermsAccepted` hook). */
export async function recordTermsAccepted(acceptedAt: string): Promise<void> {
  const first = !state.get<string>(ACCEPTED_KEY);
  await state.update(ACCEPTED_KEY, acceptedAt);
  revisedCheck = Promise.resolve([]);
  if (first) { onFirstAcceptance(); }
}

/** As {@link ensureTermsAccepted}, but throws if the user declines. */
export async function requireTermsAccepted(): Promise<void> {
  if (!await ensureTermsAccepted()) {
    throw new Error('The Makerchip Terms of Service have not been accepted, so Makerchip cannot contact its ' +
      'server. The user is asked to accept them on their next Makerchip action.');
  }
}

async function base(): Promise<string> {
  return (await serverUrl().catch(() => FALLBACK_SERVER_URL)).replace(/\/+$/, '');
}

/**
 * The documents revised after `acceptedAt`, each as e.g. "Privacy Policy 2026-10-21 → 2026-12-02"
 * (accepted version → newest). A failed check keeps the acceptance (returns none).
 */
async function revisionsSince(acceptedAt: string): Promise<string[]> {
  try {
    const res = await fetch(`${await base()}/terms/versions`, { signal: AbortSignal.timeout(VERSIONS_TIMEOUT_MS) });
    if (!res.ok) { throw new Error(`HTTP ${res.status}`); }
    const versions: Record<string, string[]> = await res.json();  // Dates, newest first
    // A same-day revision ("2026-10-21" < "2026-10-21T...") counts as accepted.
    return Object.entries(versions).filter(([, dates]) => dates[0] > acceptedAt).map(([key, dates]) =>
      `${DOC_NAMES[key] ?? key} ${dates.find(date => date <= acceptedAt) ?? ''} → ${dates[0]}`);
  } catch (error: any) {
    log(`⚠ Could not check for revised Makerchip terms: ${error?.message ?? error}`);
    return [];
  }
}

/** @param revisions Revisions since the user accepted (see revisionsSince), or undefined if they never did. */
function askOnce(revisions?: string[]): Promise<boolean> {
  pending ??= ask(revisions).finally(() => { pending = undefined; });
  return pending;
}

async function ask(revisions?: string[]): Promise<boolean> {
  // Note: the IDE shows the same notice (`termsGate` in mono's ide-env/coffee/ide_init.coffee),
  // though not in this extension's panels, which are opened only once accepted. Keep the two in step.
  const accept = 'Accept', readme = 'View README', terms = 'View Terms of Service', privacy = 'View Privacy Policy',
    changes = 'View Changes';
  const buttons = revisions ? [accept, changes, terms, privacy] : [accept, readme, terms, privacy];
  for (;;) {
    const choice = await vscode.window.showInformationMessage(
      revisions ? 'Our terms have been revised' : 'Welcome to Makerchip', {
      modal: true,
      detail:
        (revisions ? `Since you accepted them: ${revisions.join(', ')}.\n\n` : '') +
        'Makerchip is for open-source development. Your code is publicly accessible on our servers. ' +
        'Designs, libraries, and plugins written by others run in your IDE. Load trusted code only. ' +
        'See "Before You Begin" in the README.\n\n' +
        'By accepting, you agree to the Makerchip Terms of Service and Privacy Policy.',
    }, ...buttons);
    if (choice === readme) {
      // Not "continue": the modal would block reading it. Neither accepted nor declined, so the next
      // Makerchip action (or startup) asks again.
      await vscode.commands.executeCommand('markdown.showPreview', readmeUri);
      return false;
    }
    if (choice === terms || choice === privacy || choice === changes) {
      const page = { [terms]: 'terms/', [privacy]: 'privacy/', [changes]: 'terms/changes/' }[choice];
      await vscode.env.openExternal(vscode.Uri.parse(`${await base()}/${page}`));
      continue;
    }
    if (choice === accept) {
      await recordTermsAccepted(new Date().toISOString());
    } else {
      // A decline also withdraws an earlier acceptance: it does not cover the revision.
      await state.update(ACCEPTED_KEY, undefined);
    }
    return choice === accept;
  }
}
