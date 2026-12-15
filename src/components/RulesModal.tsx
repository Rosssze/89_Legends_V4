import React from 'react';
import './RulesModal.css';

interface RulesModalProps {
  onClose: () => void;
}

export const RulesModal: React.FC<RulesModalProps> = ({ onClose }) => {
  return (
    <div
      className="rules-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rules-modal-title"
      onClick={onClose}
    >
      <div className="rules-modal" onClick={(e) => e.stopPropagation()}>
        <div className="rules-modal__header">
          <h2 id="rules-modal-title" className="rules-modal__title">
            89 Legends — Official Rules
          </h2>
          <button
            id="close-rules-btn"
            type="button"
            className="rules-modal__close"
            onClick={onClose}
            aria-label="Close rules"
          >
            ✕
          </button>
        </div>

        <ol className="rules-list">
          <li>
            <strong>Deck &amp; Players:</strong> 1 standard 52-card deck for 2 to
            10 players (1 Banker / 莊家 against all other Players).
          </li>
          <li>
            <strong>Betting ($5 – $500 · 10s Limit):</strong> Before each round,
            players have <strong>10 seconds</strong> to place a bet from{' '}
            <strong>$5</strong> to <strong>$500</strong> (otherwise{' '}
            <strong>$25</strong> is placed automatically). The Banker cannot
            deal until all players have placed their bets.
          </li>
          <li>
            <strong>Dealing:</strong> Round 1 deals 1 card to Banker and 1 to each
            player; Round 2 deals a 2nd card to Banker and 1 to each player.
          </li>
          <li>
            <strong>Card Values:</strong> J, Q, K, and 10 count as <strong>0</strong>.
            A = <strong>1</strong>, 2–9 = face value. Points are the last digit of
            the sum (0–9).
          </li>
          <li>
            <strong>Natural 8 or 9 (例牌):</strong> Players whose first 2 cards
            total 8 or 9 open at once and wait for the Banker. If the{' '}
            <strong>Banker</strong> gets 8 or 9, the Banker opens immediately,
            no one can draw a 3rd card, and everyone opens to settle right away.
          </li>
          <li>
            <strong>Two Face Cards (雙公):</strong> Two face cards (JJ, QQ, KK or
            mixed JQ, JK, QK) <strong>beat all other hands</strong> (ties only
            another Two Face). If the <strong>Banker</strong> gets Two Face
            Cards, the Banker opens at once, no one can draw a 3rd card, and
            other players must settle/pay immediately.
          </li>
          <li>
            <strong>3rd Card Decision:</strong> Players who haven&apos;t opened
            may draw a 3rd card or stand. Your 3-card sum is your final total.
          </li>
          <li>
            <strong>Banker&apos;s Turn &amp; Showdown:</strong> Last, the Banker
            decides whether to draw a 3rd card, then opens all cards. Higher final
            points wins (equal points is a tie).
          </li>
          <li>
            <strong>Multipliers (賠率):</strong> Winning with a{' '}
            <strong>2-Card Pair</strong> (e.g., two 3s, or JJ / QQ / KK) pays{' '}
            <strong>2×</strong> (a pair inside a 3-card hand does <em>not</em>{' '}
            pay double). Winning with <strong>Same Suit (同花)</strong> across
            all 2 cards or all 3 cards (e.g., 2 Diamonds, 3 Hearts) pays{' '}
            <strong>2×</strong>. Winning with <strong>Three of a Kind</strong>{' '}
            (e.g., three 3s) pays <strong>3×</strong>.
          </li>
        </ol>

        <p className="rules-modal__copyright">
          © 2026 Ross Cheung Man Sze. All rights reserved.
        </p>
      </div>
    </div>
  );
};
