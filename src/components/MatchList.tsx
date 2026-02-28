import React from 'react';
import { Request, Offer } from '../types';
import { useDark } from '../DarkModeContext';

type Match = {
  request: Request;
  candidates: Offer[];
};

const MatchList: React.FC<{
  matches: Match[];
  onTake: () => void;
}> = ({ matches, onTake }) => {
  const dark = useDark();
  return (
    <div className="space-y-4">
      {matches.map((match) => (
        <div key={match.request.id} className={`rounded-xl p-4 ${dark ? "bg-white/5 text-gray-200" : "bg-white/90"}`}>
          <div className="mb-3">
            <h3 className="font-bold">Request {match.request.id}</h3>
            <p className={`text-sm ${dark ? "text-gray-400" : ""}`}>
              ${match.request.amountUsd.toLocaleString()} • {match.request.corridor} •
              Max {match.request.maxSettlementHrs}h
            </p>
          </div>

          <div className="space-y-2">
            <div className="text-sm font-semibold">Top Matches:</div>
            {match.candidates.map((offer) => (
              <div key={offer.id} className={`flex justify-between items-center p-2 rounded-lg ${dark ? "bg-white/10" : "bg-black/5"}`}>
                <div>
                  <div className="font-medium">{offer.lp}</div>
                  <div className={`text-xs ${dark ? "text-gray-400" : ""}`}>
                    {offer.spreadBps} bps • {offer.settlementHrs}h • TI: {offer.trustIndex}
                  </div>
                </div>
                <button
                  onClick={onTake}
                  className="btn btn-primary text-xs py-1 px-3"
                >
                  Take Offer
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default MatchList;
