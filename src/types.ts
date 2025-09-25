export type Company = { 
  id: string; 
  name: string; 
  trustIndex: number; 
  corridors: string[]; 
  tags: string[] 
};

export type Corridor = { 
  id: string; 
  pair: string; 
  activity: number; 
  premiumBps: number 
};

export type Request = { 
  id: string; 
  amountUsd: number; 
  currencyOut: string; 
  corridor: string; 
  maxSettlementHrs: number; 
  escrowRequired: boolean 
};

export type Offer = { 
  id: string; 
  lp: string; 
  amountUsd: number; 
  currencyOut: string; 
  spreadBps: number; 
  settlementHrs: number; 
  trustIndex: number 
};

export type Commodity = { 
  id: string; 
  name: string; 
  token: string; 
  eligible: boolean; 
  priceRef: string 
};

export type TabKey = "marketplace" | "liquidity" | "command" | "verification" | "accounts" | "e2e" | "aihub";