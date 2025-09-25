import { Company, Corridor, Request, Offer, Commodity, TabKey } from './types';

export const MOCK_COMPANIES: Company[] = [
  { id: "C01", name: "Acme Exports Ltd", trustIndex: 92, corridors: ["MWK↔MZN","KES↔ZAR"], tags:["Corporate","Agri"] },
  { id: "C02", name: "Mzuzu Commodities", trustIndex: 88, corridors: ["MWK↔ZAR"], tags:["Commodity","Gold"] },
  { id: "C03", name: "Maputo Remit Co.", trustIndex: 81, corridors: ["MZN↔USD","MZN↔ZAR"], tags:["Remittance","PSP"] },
  { id: "C04", name: "Lusaka PSP Hub", trustIndex: 79, corridors: ["ZMW↔USD","ZMW↔CDF"], tags:["PSP","CICO"] },
  { id: "C05", name: "Nairobi FX Desk", trustIndex: 90, corridors: ["KES↔ETB","KES↔ZAR"], tags:["LP","Stablecoin"] },
  { id: "C06", name: "Johannesburg Metals", trustIndex: 86, corridors: ["ZAR↔USD"], tags:["Commodity","Metals"] },
];

export const MOCK_CORRIDORS: Corridor[] = [
  { id: "CO1", pair: "MWK↔MZN", activity: 78, premiumBps: 240 },
  { id: "CO2", pair: "MWK↔ZAR", activity: 64, premiumBps: 180 },
  { id: "CO3", pair: "ZMW↔CDF", activity: 52, premiumBps: 210 },
  { id: "CO4", pair: "KES↔ETB", activity: 41, premiumBps: 160 },
  { id: "CO5", pair: "KES↔ZAR", activity: 69, premiumBps: 190 },
  { id: "CO6", pair: "MZN↔ZAR", activity: 33, premiumBps: 120 },
];

export const MOCK_REQUESTS: Request[] = [
  { id: "R01", amountUsd: 2_000_000, currencyOut: "ZMW", corridor: "MWK→ZMW", maxSettlementHrs: 36, escrowRequired: true },
  { id: "R02", amountUsd: 1_500_000, currencyOut: "MZN", corridor: "USD→MZN", maxSettlementHrs: 24, escrowRequired: false },
  { id: "R03", amountUsd: 500_000, currencyOut: "ZAR", corridor: "KES→ZAR", maxSettlementHrs: 12, escrowRequired: true },
];

export const MOCK_OFFERS: Offer[] = [
  { id: "O01", lp: "LP‑01", amountUsd: 2_500_000, currencyOut: "ZMW", spreadBps: 180, settlementHrs: 24, trustIndex: 91 },
  { id: "O02", lp: "LP‑02", amountUsd: 1_200_000, currencyOut: "MZN", spreadBps: 210, settlementHrs: 18, trustIndex: 87 },
  { id: "O03", lp: "LP‑03", amountUsd: 700_000, currencyOut: "ZAR", spreadBps: 160, settlementHrs: 8, trustIndex: 89 },
  { id: "O04", lp: "LP‑04", amountUsd: 3_000_000, currencyOut: "ZMW", spreadBps: 195, settlementHrs: 36, trustIndex: 76 },
  { id: "O05", lp: "LP‑05", amountUsd: 900_000, currencyOut: "MZN", spreadBps: 220, settlementHrs: 22, trustIndex: 84 },
  { id: "O06", lp: "LP‑06", amountUsd: 600_000, currencyOut: "ZAR", spreadBps: 170, settlementHrs: 10, trustIndex: 82 },
];

export const MOCK_COMMODITIES: Commodity[] = [
  { id: "CM1", name: "Gold 1kg",   token: "G‑AU1", eligible: true,  priceRef: "LBMA spot" },
  { id: "CM2", name: "Copper 1t",  token: "G‑CU1", eligible: true,  priceRef: "LME spot" },
  { id: "CM3", name: "Maize 1t",   token: "AG‑MZ1", eligible: false, priceRef: "SAFEX" },
];

export const TABS: { key: TabKey; label: string }[] = [
  { key: "marketplace", label: "Marketplace" },
  { key: "liquidity",   label: "Liquidity Room" },
  { key: "command",     label: "Command Centre" },
  { key: "verification",label: "Verification" },
  { key: "accounts",    label: "Accounts" },
  { key: "e2e",         label: "End‑to‑End" },
  { key: "aihub",       label: "AI Hub" },
];