import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, DollarSign, TrendingUp, ShieldCheck, ArrowRight, Building, Check } from 'lucide-react';

const ESTIMATE_DATA: Record<string, { rentPerBed: number; buyPerBed: number }> = {
  kilimani: { rentPerBed: 45000, buyPerBed: 9500000 },
  westlands: { rentPerBed: 55000, buyPerBed: 11000000 },
  karen: { rentPerBed: 75000, buyPerBed: 25000000 },
  lavington: { rentPerBed: 65000, buyPerBed: 16000000 },
  runda: { rentPerBed: 85000, buyPerBed: 30000000 },
  parklands: { rentPerBed: 50000, buyPerBed: 10500000 },
  kileleshwa: { rentPerBed: 48000, buyPerBed: 10000000 },
};

export function FundaTools() {
  // Valuation tool state
  const [valArea, setValArea] = useState('kilimani');
  const [valBeds, setValBeds] = useState(2);
  const [valType, setValType] = useState<'apartment' | 'house'>('apartment');

  // Mortgage calculator state
  const [price, setPrice] = useState(15000000); // 15M KES
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [interestRate, setInterestRate] = useState(13); // 13% typical Kenya mortgage
  const [years, setYears] = useState(20);

  // Valuation calculation
  const valuationResult = useMemo(() => {
    const areaStats = ESTIMATE_DATA[valArea] || ESTIMATE_DATA.kilimani;
    const typeMultiplier = valType === 'house' ? 1.4 : 1.0;
    const estRent = Math.round(areaStats.rentPerBed * valBeds * typeMultiplier);
    const estSale = Math.round(areaStats.buyPerBed * valBeds * typeMultiplier);
    return {
      rentMin: Math.round(estRent * 0.9),
      rentMax: Math.round(estRent * 1.15),
      saleMin: Math.round(estSale * 0.9),
      saleMax: Math.round(estSale * 1.15),
      yieldPct: Number(((estRent * 12) / estSale * 100).toFixed(1)),
    };
  }, [valArea, valBeds, valType]);

  // Mortgage monthly payment calculation (M = P * [r(1+r)^n] / [(1+r)^n - 1])
  const mortgageResult = useMemo(() => {
    const downPayment = price * (downPaymentPct / 100);
    const principal = price - downPayment;
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = years * 12;
    
    if (monthlyRate === 0) return { monthly: Math.round(principal / numberOfPayments), principal, downPayment };
    
    const monthly = Math.round(
      (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1)
    );
    return { monthly, principal, downPayment };
  }, [price, downPaymentPct, interestRate, years]);

  return (
    <section id="tools" className="py-16 md:py-24 bg-white border-b border-slate-200/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
              Interactive Real Estate Tools
            </span>
            <h2 className="mt-1 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Make smart property decisions
            </h2>
          </div>
          <p className="text-base text-slate-600 max-w-md">
            Use our direct calculators inspired by Funda.nl to estimate property values, rental returns, and monthly financing.
          </p>
        </div>

        {/* 2 Interactive Tools Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Tool 1: Instant Valuation Estimator */}
          <div className="rounded-3xl border border-slate-200 bg-gradient-to-b from-slate-50/70 to-white p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-md shadow-emerald-600/20">
                <Calculator className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">What is your property worth?</h3>
                <p className="text-xs text-slate-500">Instant rental & sale price indicator for Nairobi</p>
              </div>
            </div>

            <div className="space-y-4">
              {/* Area selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  Neighbourhood
                </label>
                <select
                  value={valArea}
                  onChange={(e) => setValArea(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm font-semibold text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                >
                  <option value="kilimani">Kilimani</option>
                  <option value="westlands">Westlands</option>
                  <option value="karen">Karen</option>
                  <option value="lavington">Lavington</option>
                  <option value="runda">Runda</option>
                  <option value="parklands">Parklands</option>
                  <option value="kileleshwa">Kileleshwa</option>
                </select>
              </div>

              {/* Property Type & Bedrooms */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Type
                  </label>
                  <div className="flex rounded-xl border border-slate-200 bg-white p-1">
                    <button
                      type="button"
                      onClick={() => setValType('apartment')}
                      className={`flex-1 rounded-lg py-2 text-xs font-bold transition-colors ${
                        valType === 'apartment' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Apartment
                    </button>
                    <button
                      type="button"
                      onClick={() => setValType('house')}
                      className={`flex-1 rounded-lg py-2 text-xs font-bold transition-colors ${
                        valType === 'house' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Townhouse
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Bedrooms
                  </label>
                  <select
                    value={valBeds}
                    onChange={(e) => setValBeds(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm font-semibold text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                  >
                    <option value={1}>1 Bedroom</option>
                    <option value={2}>2 Bedrooms</option>
                    <option value={3}>3 Bedrooms</option>
                    <option value={4}>4+ Bedrooms</option>
                  </select>
                </div>
              </div>

              {/* Result Preview Box */}
              <div className="mt-6 rounded-2xl bg-emerald-950 p-5 text-white">
                <div className="flex items-center justify-between text-xs text-emerald-300 uppercase tracking-widest font-semibold mb-3">
                  <span>Market Valuation Range</span>
                  <span>Gross Yield ~{valuationResult.yieldPct}%</span>
                </div>
                <div className="grid grid-cols-2 gap-4 border-t border-emerald-800/80 pt-3">
                  <div>
                    <span className="text-[11px] text-emerald-200">Estimated Monthly Rent</span>
                    <p className="text-lg sm:text-xl font-extrabold text-white mt-0.5">
                      KES {(valuationResult.rentMin / 1000).toFixed(0)}k – {(valuationResult.rentMax / 1000).toFixed(0)}k
                    </p>
                  </div>
                  <div>
                    <span className="text-[11px] text-emerald-200">Estimated Sale Value</span>
                    <p className="text-lg sm:text-xl font-extrabold text-amber-300 mt-0.5">
                      KES {(valuationResult.saleMin / 1000000).toFixed(1)}M – {(valuationResult.saleMax / 1000000).toFixed(1)}M
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between">
                <span className="text-xs text-slate-500">Looking to let or sell?</span>
                <Link
                  to="/agentlogin"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800 hover:underline"
                >
                  List with verified agent →
                </Link>
              </div>
            </div>
          </div>

          {/* Tool 2: Mortgage & Affordability Estimator */}
          <div className="rounded-3xl border border-slate-200 bg-gradient-to-b from-slate-50/70 to-white p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-600 text-white shadow-md shadow-orange-600/20">
                <DollarSign className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Mortgage & Financing Estimator</h3>
                <p className="text-xs text-slate-500">Calculate estimated monthly repayment in Kenya</p>
              </div>
            </div>

            <div className="space-y-4">
              {/* Home Price Slider */}
              <div>
                <div className="flex justify-between items-center mb-1 text-xs">
                  <span className="font-bold uppercase tracking-wider text-slate-600">Property Price</span>
                  <span className="font-extrabold text-slate-900 text-sm">KES {(price / 1000000).toFixed(1)} Million</span>
                </div>
                <input
                  type="range"
                  min={3000000}
                  max={80000000}
                  step={500000}
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
                />
              </div>

              {/* Down Payment & Tenure */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between items-center mb-1 text-xs">
                    <span className="font-bold uppercase tracking-wider text-slate-600">Deposit ({downPaymentPct}%)</span>
                    <span className="font-bold text-slate-900">KES {(mortgageResult.downPayment / 1000000).toFixed(1)}M</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={50}
                    step={5}
                    value={downPaymentPct}
                    onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1 text-xs">
                    <span className="font-bold uppercase tracking-wider text-slate-600">Tenure ({years} yrs)</span>
                    <span className="font-bold text-slate-900">{interestRate}% p.a.</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={25}
                    step={5}
                    value={years}
                    onChange={(e) => setYears(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
                  />
                </div>
              </div>

              {/* Monthly Repayment Display */}
              <div className="mt-6 rounded-2xl bg-slate-900 p-5 text-white">
                <span className="text-[11px] text-slate-400 uppercase tracking-widest font-semibold block">
                  Estimated Monthly Mortgage Payment
                </span>
                <p className="text-2xl sm:text-3xl font-black text-orange-400 mt-1">
                  KES {mortgageResult.monthly.toLocaleString()} <span className="text-xs font-normal text-slate-300">/ month</span>
                </p>
                <div className="mt-3 flex items-center justify-between text-xs text-slate-400 border-t border-slate-800 pt-3">
                  <span>Loan Amount: KES {(mortgageResult.principal / 1000000).toFixed(1)}M</span>
                  <span className="text-emerald-400">Fixed rate estimate</span>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between">
                <span className="text-xs text-slate-500">Ready to find a home within budget?</span>
                <Link
                  to={`/explore?purpose=buy&maxPrice=${price}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-600 hover:text-orange-700 hover:underline"
                >
                  Browse matching homes →
                </Link>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
