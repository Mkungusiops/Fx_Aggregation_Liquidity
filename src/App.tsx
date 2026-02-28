import React, { useMemo, useState } from "react";
import { TabKey } from "./types";
import { TABS, MOCK_COMPANIES, MOCK_CORRIDORS, MOCK_REQUESTS, MOCK_OFFERS, MOCK_COMMODITIES } from "./data";
import { Card, LogoMark, Toggle, Modal } from "./components/UI";
import CompanyTile from "./components/CompanyTile";
import CorridorCard from "./components/CorridorCard";
import CommodityMarket from "./components/CommodityMarket";
import RequestsTable from "./components/RequestsTable";
import OffersTable from "./components/OffersTable";
import MatchList from "./components/MatchList";
import CommandCentre from "./components/CommandCentre";
import Verification from "./components/Verification";
import Accounts from "./components/Accounts";
import EndToEnd from "./components/EndToEnd";
import AIHub from "./components/AIHub";
import { DealConsole, EscrowContractView, CompanyProfile } from "./components/ModalComponents";
import { DarkModeContext } from "./DarkModeContext";

function App() {
  const [tab, setTab] = useState<TabKey>("marketplace");
  const [showDealRoom, setShowDealRoom] = useState(false);
  const [showProfileId, setShowProfileId] = useState<string | null>(null);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(null);
  const [escrowOn, setEscrowOn] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const companies = useMemo(() => MOCK_COMPANIES, []);
  const corridors = useMemo(() => MOCK_CORRIDORS, []);
  const requests = useMemo(() => MOCK_REQUESTS, []);
  const offers = useMemo(() => MOCK_OFFERS, []);
  const commodities = useMemo(() => MOCK_COMMODITIES, []);

  const matches = useMemo(() => {
    return requests.map((req) => {
      const candidates = offers
        .filter(
          (o) =>
            o.currencyOut === req.currencyOut &&
            o.settlementHrs <= req.maxSettlementHrs
        )
        .sort((a, b) => a.spreadBps - b.spreadBps || b.trustIndex - a.trustIndex)
        .slice(0, 3);
      return { request: req, candidates };
    });
  }, [requests, offers]);

  const selectedCompany = useMemo(
    () => companies.find((c) => c.id === selectedCompanyId) || null,
    [companies, selectedCompanyId]
  );

  return (
    <DarkModeContext.Provider value={darkMode}>
    <div
      className={"min-h-screen w-full " + (darkMode ? "dark-mode bg-[#0b0b0c] text-gray-100" : "bg-white text-black")}
      style={{
        backgroundImage: darkMode
          ? undefined
          : "linear-gradient(135deg, #0f766e 0%, #a3e635 100%)",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Header */}
      <header className="w-full px-6 md:px-10 py-6">
        <div
          className="glass rounded-2xl p-5 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between"
          style={{ background: darkMode ? "var(--card-dark)" : "var(--card)" }}
        >
          <div className="flex items-center gap-4">
            <LogoMark />
            <div>
              <h1
                className="text-2xl md:text-3xl font-extrabold tracking-tight"
                style={{ color: darkMode ? "#e5e7eb" : "var(--black)" }}
              >
                FX Aggregation & Liquidity Platform
              </h1>
              <p className={`text-sm ${darkMode ? "text-gray-400" : "text-black/70"}`}>
                Marketplace • Liquidity Room • Escrow • Command Centre • Verification
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Toggle label="Dark" value={darkMode} onChange={setDarkMode} />
            <button className="btn btn-primary" onClick={() => setShowDealRoom(true)}>
              Open Liquidity Room
            </button>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <nav className="px-6 md:px-10">
        <div
          className="glass rounded-2xl p-2 flex flex-wrap gap-2"
          style={{ background: darkMode ? "var(--card-dark)" : "var(--card)" }}
        >
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                tab === t.key
                  ? "bg-[var(--red)] text-white"
                  : darkMode ? "bg-transparent hover:bg-white/10 text-gray-300" : "bg-transparent hover:bg-black/10"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Content */}
      <main className="px-6 md:px-10 py-6 grid gap-6">
        {tab === "marketplace" && (
          <section className="grid grid-cols-1 xl:grid-cols-4 gap-6">
            <div className="xl:col-span-3 grid gap-6">
              <Card
                title="Internal Marketplace"
                subtitle="Verified listings (sensitive data hidden until matched)"
              >
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {companies.map((c) => (
                    <CompanyTile
                      key={c.id}
                      c={c}
                      onOpen={() => {
                        setSelectedCompanyId(c.id);
                        setShowDealRoom(true);
                      }}
                      onProfile={() => setShowProfileId(c.id)}
                    />
                  ))}
                </div>
              </Card>
              <Card
                title="Commodities Marketplace"
                subtitle="Tokenized assets for collateral/settlement"
              >
                <CommodityMarket data={commodities} />
              </Card>
              <Card
                title="Active Corridors"
                subtitle="Liquidity depth & activity by corridor"
              >
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {corridors.map((co) => (
                    <CorridorCard key={co.id} c={co} />
                  ))}
                </div>
              </Card>
            </div>
            <aside className="xl:col-span-1 grid gap-6">
              <Card
                title="Verification Engine"
                subtitle="KYC/AML • AI Trust Index • ZKPs"
              >
                <ul className="list-disc pl-6 space-y-1 text-sm">
                  <li>Entity KYC (docs, PoF/SoF)</li>
                  <li>AI Trust Index: completion, compliance, feedback</li>
                  <li>Zero‑Knowledge Proof attestations</li>
                  <li>Continuous Monitoring & SAF alerts</li>
                </ul>
              </Card>
              <Card title="Revenue Model" subtitle="Multi‑stream monetization">
                <ul className="text-sm space-y-1">
                  <li>Txn fees, escrow fees, subscriptions</li>
                  <li>Listing fees, tokenization %</li>
                  <li>API/Integration & regulator dashboards</li>
                </ul>
              </Card>
            </aside>
          </section>
        )}

        {tab === "liquidity" && (
          <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2 grid gap-6">
              <Card
                title="Corporate FX Requests"
                subtitle="Bids from verified corporates"
              >
                <RequestsTable data={requests} />
              </Card>
              <Card
                title="Top Matches (AI)"
                subtitle="Best offers per request by price & trust"
              >
                <MatchList matches={matches} onTake={() => setShowDealRoom(true)} />
              </Card>
            </div>
            <aside className="grid gap-6">
              <Card title="LP Offers" subtitle="Live offers (stablecoin & fiat)">
                <OffersTable data={offers} />
              </Card>
              <Card title="Escrow" subtitle="Blockchain‑backed settlement">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Require Escrow</span>
                  <Toggle label="" value={escrowOn} onChange={setEscrowOn} />
                </div>
                <p className="text-sm mt-2">
                  {escrowOn
                    ? "Escrow is active. All transactions will use secure blockchain escrow."
                    : "Escrow is disabled. Transactions will use traditional settlement."}
                </p>
              </Card>
            </aside>
          </section>
        )}

        {tab === "command" && (
          <div className="glass rounded-2xl p-6" style={{ background: darkMode ? "var(--card-dark)" : "var(--card)" }}>
            <CommandCentre />
          </div>
        )}
        
        {tab === "verification" && (
          <div className="glass rounded-2xl p-6" style={{ background: darkMode ? "var(--card-dark)" : "var(--card)" }}>
            <Verification />
          </div>
        )}
        
        {tab === "accounts" && (
          <div className="glass rounded-2xl p-6" style={{ background: darkMode ? "var(--card-dark)" : "var(--card)" }}>
            <Accounts />
          </div>
        )}
        
        {tab === "e2e" && (
          <div className="glass rounded-2xl p-6" style={{ background: darkMode ? "var(--card-dark)" : "var(--card)" }}>
            <EndToEnd />
          </div>
        )}
        
        {tab === "aihub" && (
          <div className="glass rounded-2xl p-6" style={{ background: darkMode ? "var(--card-dark)" : "var(--card)" }}>
            <AIHub />
          </div>
        )}
      </main>

      {/* Liquidity Room Modal */}
      {showDealRoom && (
        <Modal onClose={() => setShowDealRoom(false)} title="Liquidity Room – Deal Console">
          <DealConsole selectedCompany={selectedCompany} escrowOn={escrowOn} />
          <div className="mt-6">
            <Card title="Smart Contract (Escrow)" subtitle="On‑chain view (USDT/fiat)">
              <EscrowContractView company={selectedCompany} />
            </Card>
          </div>
        </Modal>
      )}

      {/* Company Profile Modal */}
      {showProfileId && (
        <Modal onClose={() => setShowProfileId(null)} title="Company Profile">
          <CompanyProfile company={companies.find(c => c.id === showProfileId)!} />
        </Modal>
      )}

      <footer className={`px-6 md:px-10 pb-10 pt-4 text-sm ${darkMode ? "text-gray-400" : "text-black/70"}`}>
        Built as a prototype • Colors: black, red, dark bronze • Background: teal→lime gradient
      </footer>
    </div>
    </DarkModeContext.Provider>
  );
}

export default App;