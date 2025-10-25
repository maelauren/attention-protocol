
# Proof-of-Attention Messaging Protocol

**Experiment in incentive design for information flow**

*Senders stake to prove their content deserves attention. Recipients’ agents decide if that attention was earned. Smart contracts enforce the outcome.*

---

## 🔍 Overview

We’re building a **proof-of-attention layer** for digital messages.
It’s not “spam prevention,” it’s **economic filtering** — messages must *put their money where their mouth is*.

| Role                        | What they do                                                                                        | Why it matters                                |
| --------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| **Sender Agent**            | Stakes tokens to send a message; listens for refund/forfeit outcomes.                               | Proves confidence; automates economic logic.  |
| **Inbox Agent (Recipient)** | Prices incoming messages based on user engagement; triggers refunds or forfeits via smart contract. | Protects user attention, automates allowlist. |
| **Settlement Contract**     | Holds stake in escrow; processes refund/forfeit events based on engagement proofs.                  | Removes trust — outcomes are on-chain.        |
| **Indexer (Envio)**         | Subscribes to contract events; updates dashboards and analytics.                                    | Gives live visibility for the hackathon demo. |

---

## ⚙️ How It Works

### 1️⃣ Quote

`SenderAgent → InboxAgent: getQuote(senderID, recipientID)`
Inbox Agent checks user engagement history → returns a price (stake amount).

### 2️⃣ Stake & Send

`SenderAgent → SettlementContract: stakeMessage(msgHash, amount, recipientID)`
Funds locked in escrow; message metadata stored off-chain.

### 3️⃣ Engagement

Inbox Agent tracks user actions from dummy message UI (open/click/reply).
`InboxAgent → SettlementContract: submitEngagement(msgHash, engagementType)`

### 4️⃣ Settle

Contract validates event, releases funds:

* `Refunded(msgHash, senderID)` – user engaged (click/reply)
* `PartialRefund(msgHash, senderID)` – soft engagement (open only)
* `Forfeited(msgHash, recipientID)` – no engagement by TTL expiry

### 5️⃣ Update Reputation

Both agents adjust internal scores:

* Sender lowers/raises future stakes.
* Inbox recalibrates sender’s dynamic pricing curve.

---

## 🪙 Smart Contract Logic (Solidity-style pseudocode)

```solidity
event Staked(bytes32 msgHash, address sender, address recipient, uint amount);
event EngagementSubmitted(bytes32 msgHash, string engagementType);
event Refunded(bytes32 msgHash, address sender);
event PartialRefund(bytes32 msgHash, address sender, uint amount);
event Forfeited(bytes32 msgHash, address recipient);

function stakeMessage(bytes32 msgHash, uint amount, address recipient) external payable;
function submitEngagement(bytes32 msgHash, string engagementType) external;
function settle(bytes32 msgHash) external; // called after TTL
```

---

## 🧩 Components for the Hackathon

| Component                  | Description                                                        | Stack                       |
| -------------------------- | ------------------------------------------------------------------ | --------------------------- |
| **Smart Contract**         | Escrow + refund/forfeit logic                                      | Solidity / Foundry          |
| **Sender Agent**           | CLI or Node script to stake/send                                   | Node.js + ethers.js         |
| **Inbox Agent**            | Local service pricing incoming messages; tracks engagement from UI | Node.js + simple JSON store |
| **Frontend (Dummy Inbox)** | Minimal UI to simulate open/click/reply events                     | React / Vite                |
| **Indexer**                | Event listener + dashboard                                         | Envio / Subgraph            |

---

## 🧭 System Diagram

```text
 ┌──────────────────┐       quote()       ┌──────────────────┐
 │  Sender Agent    │ ─────────────────▶ │  Inbox Agent      │
 │  (newsletter, AI)│ ◀───────────────── │  (user-side)      │
 └────────┬─────────┘    price response   └────────┬─────────┘
          │ stakeMessage()                           │ submitEngagement()
          ▼                                           ▼
 ┌──────────────────────────┐     emits events     ┌──────────────────────────┐
 │   Settlement Contract    │ ───────────────────▶ │   Envio Indexer/Dashboard │
 │ (escrow + refund logic)  │                     │ (visualize stakes, refunds)│
 └──────────────────────────┘                     └──────────────────────────┘
```

---

## 💡 Narrative Hook for Pitch

> “We built a system where messages must **put their money where their mouth is.**

> Senders stake to earn your attention. If you engage, they’re refunded — if not, they lose it.”

---

## 🚀 Hackathon Scope

✅ Prototype the flow (dummy inbox + agents + escrow).

✅ Skip SMTP and real email — focus on the **mechanism**.

✅ Use Envio to visualize on-chain events.

✅ Deliver a one-line story that’s clean and demo-ready.

---

Would you like me to generate the **diagram as an image** (for your deck or repo readme)? I can create a clean visual version with labeled arrows and icons for each agent and event.
