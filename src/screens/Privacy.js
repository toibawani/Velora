import PropTypes from 'prop-types';
import React from 'react';
import { isFeatureEnabled } from '../config/features';
import '../styles/Legal.css';

/**
 * Privacy.
 *
 * Written as sentences about this deployment rather than as a policy template:
 * every paragraph names the service that holds the data and the table it lands
 * in. If the code changes, this page changes in the same commit — the paragraph
 * about Anthropic, for example, is only true while the model call runs in
 * api/minds-chat.js and not in the browser.
 */
Privacy.propTypes = { setScreen: PropTypes.func };

function Privacy({ setScreen }) {
  return (
    <div className="legal-screen">
      <nav className="legal-nav">
        <button className="legal-back" onClick={() => setScreen('settings')}>
          Back
        </button>
      </nav>

      <main className="legal-content">
        <div className="legal-inner">
          <h1>Privacy</h1>
          <p className="legal-date">Last updated: 7 December 2026</p>

          <p className="legal-lede">
            Three companies are involved when you use VELORA, and each holds a different
            piece of it. Supabase holds your account and everything you write. Anthropic
            reads the messages you send to a Mind, at the moment you send them. Vercel runs
            the small server function that talks to Anthropic and keeps the API key off your
            screen. Nothing else is connected.
          </p>

          <section className="legal-section">
            <h2>What Supabase holds</h2>
            <p>
              Supabase runs the database and the sign-in service. Its auth service stores
              your email address and a password hash — not the password itself; VELORA never
              sees either one. Your display name sits in a <code>profiles</code> row. What you
              do sits in rows that all carry your account id: <code>progress_events</code> for
              topics finished, <code>topic_notes</code> for notes, <code>next_up</code> for the
              reading list, <code>game_results</code> for scores, <code>streak_days</code> for
              the days you showed up, <code>mind_chats</code> for conversations with a Mind,
              and <code>explanations</code> for anything you write in “Explain it back”.
            </p>
            <p>
              Two more tables are write-only from your browser: <code>events</code>, four
              named product events (account created, first topic finished, a topic finished, a
              Mind message sent), and <code>feedback</code>, the optional answer after your
              first finished topic. Both carry your account id and nothing else about you — no
              name, no email, no address, no browser string. You cannot read either table back,
              and neither is used for advertising.
            </p>
            <p>
              Every table has row level security switched on, and every policy compares the
              row&rsquo;s owner with the id inside your verified sign-in token. A signed-in
              browser can therefore read only its own rows. The project owner can open the
              database in the Supabase dashboard, as with any hosted database; that access is
              not something the app can take away.
            </p>
          </section>

          <section className="legal-section">
            <h2>What goes to Anthropic</h2>
            <p>
              When you send a message to a Mind, the browser posts it to the VELORA server
              function on Vercel, not to Anthropic directly. That function holds the API key,
              adds the Mind&rsquo;s instructions, and forwards the conversation to the
              model provider (Anthropic by default, or OpenAI if configured) so it
              can write a reply. What leaves this app is the text
              you typed, the recent turns of that conversation, and the dossier instructions
              for that Mind. Not your email, not your name, not your progress.
            </p>
            <p>
              The reply comes back through the same function and is saved in your
              <code> mind_chats</code> row so it is there next time. VELORA does not train a
              model on your messages and does not keep a second copy of them anywhere. The
              parts of a reply that cite a source come from a quotation list held in this
              repository, not from a search Anthropic performs.
            </p>
          </section>

          <section className="legal-section">
            <h2>What stays on your device</h2>
            <p>
              A local copy of your progress, notes, reading list, game results, streak, theme
              and the last page you were reading is kept in this browser&rsquo;s storage, under
              a key scoped to your account so two people on one machine do not see each
              other&rsquo;s work. Study minutes, the question desk, and your review schedule
              are kept only on this device and never sync. That copy is what makes the app usable offline and instant on
              load. Signing out and clearing site data removes it; the database copy stays, and
              signing in again restores it.
            </p>
          </section>

          {isFeatureEnabled('languages') ? (
          <section className="legal-section">
            <h2>Language practice and speech recognition</h2>
            <p>
              The Languages feature uses your browser's speech synthesis to read words aloud,
              and optional speech recognition to transcribe what you say. Speech recognition
              runs in the browser; in Chrome it may send audio to a third party (Google) for
              transcription. VELORA does not store that audio. The microphone is used only
              after you click the mic button.
            </p>
            <p>
              Messages to a language conversation partner go to the model provider through the
              VELORA server function, like Minds chat. Your level and recent completed lessons
              are sent as context, not your email or name.
            </p>
          </section>
          ) : null}

          <section className="legal-section">
            <h2>What is not collected</h2>
            <p>
              No advertising identifier, no fingerprinting, no location, no contact list, no
              camera or microphone. There is no third-party analytics script in this
              deployment, no newsletter and no marketing email. The four product events above
              are rows in your own database, not a feed to anyone else.
            </p>
          </section>

          <section className="legal-section">
            <h2>Deleting your account</h2>
            <p>
              Me → Account → Delete account asks Supabase to remove the user. Because every
              table references that user with <code>on delete cascade</code>, the profile,
              progress, notes, reading list, scores, streak, Mind conversations, explanations,
              reports, events and feedback go with it. Deletion is immediate and cannot be
              undone, and the app has no copy to restore.
            </p>
            <p>
              If you want to keep anything, copy it before you delete: the app sends no
              confirmation email with your data and keeps no archive of it afterwards.
            </p>
          </section>

          <section className="legal-section">
            <h2>Questions</h2>
            <p>
              Corrections and questions go to{' '}
              <a href="https://github.com/toibawani/Velora/issues">
                github.com/toibawani/Velora/issues
              </a>
              , where the conversation is public.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}

export default Privacy;
