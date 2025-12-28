"use client";

import { useState } from "react";
import {
  FaXTwitter,
  FaDiscord,
  FaTelegram,
  FaGithub,
  FaInstagram,
  FaWallet,
} from "react-icons/fa6";

export default function Home() {
  const socials = [
    {
      name: "X / Twitter (0xSyeds)",
      url: "https://x.com/0xsyeds",
      icon: <FaXTwitter />,
    },
    {
      name: "Discord (0xSyeds)",
      url: "https://discord.gg/0xsyeds",
      icon: <FaDiscord />,
    },
    {
      name: "Telegram (Rdx1430)",
      url: "https://t.me/Rdx1430",
      icon: <FaTelegram />,
    },
    {
      name: "GitHub(Syed9536)",
      url: "https://github.com/Syed9536",
      icon: <FaGithub />,
    },
    {
      name: "Instagram (0xSyeds)",
      url: "https://instagram.com/0xsyeds",
      icon: <FaInstagram />,
    },
  ];

  const WALLET_ADDRESS = "fuckelonmusk.eth";

  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const [activeItem, setActiveItem] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(WALLET_ADDRESS);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000); // 2 seconds baad wapas normal
  };

  const knowledgeDetails: Record<string, string[]> = {
    "Ecosystem Research": [
      "L1 / L2 architectures",
      "Tokenomics & incentive design",
      "Protocol governance models",
      "Comparative chain analysis",
    ],
    Testnets: [
      "Early protocol access",
      "Bug discovery & feedback",
      "Node infra testing",
      "Reward-based participation",
    ],
    Nodes: [
      "Validator & RPC nodes",
      "Uptime & monitoring",
      "Consensus understanding",
      "Hardware & cloud infra",
    ],
    "On-chain Basics": [
      "Wallet security",
      "Signing & approvals",
      "Gas mechanics",
      "Staking & delegation",
    ],
  };

  const itemDetails: Record<string, string> = {
    "L1 / L2 architectures":
      "Understanding monolithic vs modular chains, rollups (OP, ZK), app-specific chains and execution layers.",
    "Tokenomics & incentive design":
      "Supply schedules, emissions, vesting, inflation control, validator & user incentives.",
    "Protocol governance models":
      "On-chain governance, DAOs, voting power, proposals, and decentralization trade-offs.",
    "Comparative chain analysis":
      "Comparing throughput, security, decentralization, cost and ecosystem maturity.",
    "Early protocol access":
      "Joining early-stage networks before mainnet to test features and infra.",
    "Bug discovery & feedback":
      "Finding bugs in consensus, RPC, UI or contracts and reporting them.",
    "Node infra testing":
      "Running infra under real conditions to test performance & stability.",
    "Reward-based participation":
      "Earning testnet incentives, NFTs or future airdrop eligibility.",
    "Validator & RPC nodes":
      "Running validator or RPC infrastructure for networks.",
    "Uptime & monitoring":
      "Tracking node health, slashing risks and performance metrics.",
    "Consensus understanding":
      "Understanding PoS & BFT-style consensus mechanisms.",
    "Hardware & cloud infra":
      "Bare metal vs cloud infra, specs, costs and reliability trade-offs.",
    "Wallet security":
      "Seed phrase safety, hardware wallets and approval hygiene.",
    "Signing & approvals":
      "Difference between message signing & transaction signing.",
    "Gas mechanics":
      "Gas pricing, base fee, priority fee and optimization.",
    "Staking & delegation":
      "Delegating tokens, validator selection and yield risks.",
  };

  return (
    <main className="relative min-h-screen text-white overflow-hidden">
      {/* ================= BACKGROUND ================= */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[#02040a]" />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,255,255,0.18) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,255,255,0.18) 1px, transparent 1px)
            `,
            backgroundSize: "90px 90px",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 35%, rgba(0,255,255,0.35), transparent 65%)",
          }}
        />
      </div>

      {/* ================= CONTENT WRAPPER ================= */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* HEADER */}
        <header className="h-16 flex items-center justify-between px-10 border-b border-cyan-500/10 backdrop-blur">
          <span className="text-sm font-medium tracking-wide text-cyan-300">
            Syed Jafar
          </span>
          <img
            src="/syeduser.jpg"
            alt="Syed Jafar"
            className="w-9 h-9 rounded-full border border-cyan-400/40"
          />
        </header>

        {/* CONTENT */}
        <section className="flex-1 flex items-center justify-center px-6">
          <div className="w-full max-w-5xl">
            {/* PREMIUM PROFILE TITLE */}
            <div className="text-center mb-16">
              <h1 className="text-6xl font-black tracking-tight mb-3">
                <span className="bg-gradient-to-b from-white via-cyan-200 to-cyan-500 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                  Syed Jafar
                </span>
              </h1>
              <div className="flex items-center justify-center gap-3">
                <div className="h-[1px] w-8 bg-cyan-500/50"></div>
                <p className="text-cyan-400/80 text-xs font-bold uppercase tracking-[0.3em]">
                  Crypto · Research · Infrastructure
                </p>
                <div className="h-[1px] w-8 bg-cyan-500/50"></div>
              </div>
            </div>

            {/* KNOWLEDGE CARDS */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-8">
              {Object.keys(knowledgeDetails).map((title) => (
                <div
                  key={title}
                  onClick={() => {
                    setActiveTopic(title);
                    setActiveItem(null);
                  }}
                  className="p-5 rounded-xl border border-cyan-400/20 bg-white/[0.04]
                  cursor-pointer hover:border-cyan-400 transition"
                >
                  <h3 className="text-sm text-cyan-200">{title}</h3>
                  <p className="text-xs text-gray-400 mt-2">Click to explore</p>
                </div>
              ))}
            </div>

            {/* DETAILS PANEL */}
            {activeTopic && (
              <div className="mb-14 rounded-2xl border border-cyan-400/20 bg-black/50 p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-cyan-300 text-sm uppercase">
                    {activeTopic}
                  </h3>
                  <button
                    onClick={() => {
                      setActiveTopic(null);
                      setActiveItem(null);
                    }}
                    className="text-xs text-gray-400 hover:text-cyan-300"
                  >
                    Close ✕
                  </button>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {knowledgeDetails[activeTopic].map((item) => (
                    <div
                      key={item}
                      className="self-start rounded-lg border border-cyan-400/20 bg-white/[0.03] transition-all duration-300"
                    >
                      <button
                        onClick={() =>
                          setActiveItem(activeItem === item ? null : item)
                        }
                        className="w-full text-left px-4 py-3 text-sm text-gray-300 hover:text-cyan-300"
                      >
                        ▸ {item}
                      </button>

                      {activeItem === item && (
                        <div className="px-4 pb-4 text-xs text-gray-400">
                          {itemDetails[item]}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ENHANCED SOCIAL PRESENCE DIVIDER */}
            <div className="mt-20 flex items-center gap-6 mb-10">
              <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent"></div>
              <p className="text-[11px] font-black text-cyan-400 uppercase tracking-[0.5em] drop-shadow-[0_0_8px_rgba(34,211,238,0.4)]">
                Social Presence
              </p>
              <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent"></div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
              {socials.map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  className="py-4 rounded-xl border border-cyan-400/20 bg-black/40
                hover:border-cyan-400 transition flex items-center justify-center"
                >
                  <div className="flex items-center gap-3 text-sm">
                    <span className="text-lg text-cyan-300">{item.icon}</span>
                    <span>{item.name}</span>
                  </div>
                </a>
              ))}

              <div
                onClick={handleCopy}
                className={`py-4 text-center rounded-xl border transition-all duration-300 cursor-pointer flex items-center justify-center gap-3
                ${copied ? "border-green-500 bg-green-500/10" : "border-cyan-400/20 bg-black/40 hover:border-cyan-400"}`}
              >
                <FaWallet className={`${copied ? "text-green-400" : "text-cyan-300"} text-lg`} />
                <span className={copied ? "text-green-400" : ""}>
                  {copied ? "Address Copied!" : "Wallet (Click to Copy)"}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="h-14 flex items-center justify-center border-t border-cyan-500/10">
          <p className="text-xs text-gray-500">
            Building quietly · Learning consistently · Writing content
          </p>
        </footer>
      </div>
    </main>
  );
}