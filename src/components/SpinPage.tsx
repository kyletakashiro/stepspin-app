import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Clock,
  Coins,
  Crown,
  Info,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ALL_CARDS,
  EXCLUSIVE_CARD_PRICE,
  GACHA_TIERS,
  TIER_DISPLAY,
  TIER_ORDER,
} from '../data/cards';
import { getTimeUntilMidnight } from '../data/quests';
import { CardTier, GameCard, SpinOutcome } from '../types/game';
import { CardArtwork } from './CardArtwork';

interface SpinPageProps {
  stepCoins: number;
  exCoins: number;
  ownedCardIds: string[];
  dailyExclusiveIds: string[];
  onSpin: (count: 1 | 3 | 5) => SpinOutcome[] | null;
  onRedeemExclusive: (cardId: string) => boolean;
}

export const SpinPage: React.FC<SpinPageProps> = ({
  stepCoins,
  exCoins,
  ownedCardIds,
  dailyExclusiveIds,
  onSpin,
  onRedeemExclusive,
}) => {
  const [subTab, setSubTab] = useState<'spin' | 'dex'>('spin');
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinResults, setSpinResults] = useState<SpinOutcome[] | null>(null);
  const [showRates, setShowRates] = useState(false);
  const [dexFilter, setDexFilter] = useState<'ALL' | CardTier>('ALL');
  const [selectedCard, setSelectedCard] = useState<GameCard | null>(null);
  const [countdown, setCountdown] = useState(getTimeUntilMidnight);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getTimeUntilMidnight());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const ownedSet = new Set(ownedCardIds);
  const dailyExclusives = dailyExclusiveIds
    .map((id) => ALL_CARDS.find((c) => c.id === id))
    .filter((c): c is GameCard => Boolean(c));

  const handleSpinClick = (count: 1 | 3 | 5) => {
    const cost = count * 5;
    if (stepCoins < cost || isSpinning) {
      if (stepCoins < cost) {
        setStatusMessage(`StepCoin kurang! Butuh ${cost} StepCoin untuk Spin ${count}x.`);
      }
      return;
    }
    setStatusMessage(null);
    setIsSpinning(true);
    const results = onSpin(count);
    window.setTimeout(() => {
      setIsSpinning(false);
      if (results) {
        setSpinResults(results);
      }
    }, 750);
  };

  const handleRedeem = (card: GameCard) => {
    if (ownedSet.has(card.id)) return;
    if (exCoins < EXCLUSIVE_CARD_PRICE) {
      setStatusMessage(
        `ExCoin belum cukup. Dibutuhkan ${EXCLUSIVE_CARD_PRICE.toLocaleString('id-ID')} ExCoin.`
      );
      return;
    }
    const ok = onRedeemExclusive(card.id);
    if (ok) {
      setStatusMessage(`Berhasil menukar kartu Ekslusif "${card.name}" ke StepDex!`);
    }
  };

  const filteredDexCards =
    dexFilter === 'ALL' ? ALL_CARDS : ALL_CARDS.filter((c) => c.tier === dexFilter);

  return (
    <div className="space-y-4">
      {/* Wallet StepCoin & ExCoin */}
      <section className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-amber-200 dark:border-amber-800/80 bg-amber-50/70 dark:bg-amber-950/30 p-3.5">
          <div className="flex items-center gap-1.5 text-xs font-medium text-amber-800 dark:text-amber-300">
            <Coins className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Total StepCoin</span>
          </div>
          <p className="mt-1 font-mono-num text-2xl font-bold text-amber-950 dark:text-amber-100">
            {stepCoins.toLocaleString('id-ID')}
          </p>
          <p className="mt-0.5 text-[11px] text-amber-700/80 dark:text-amber-400">
            Hadiah Misi · Untuk Spin
          </p>
        </div>

        <div className="rounded-2xl border border-indigo-200 dark:border-indigo-800/80 bg-indigo-50/70 dark:bg-indigo-950/30 p-3.5">
          <div className="flex items-center gap-1.5 text-xs font-medium text-indigo-800 dark:text-indigo-300">
            <Crown className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Total ExCoin</span>
          </div>
          <p className="mt-1 font-mono-num text-2xl font-bold text-indigo-950 dark:text-indigo-100">
            {exCoins.toLocaleString('id-ID')}
          </p>
          <p className="mt-0.5 text-[11px] text-indigo-700/80 dark:text-indigo-400">
            Dari Duplikat · Kartu Ekslusif
          </p>
        </div>
      </section>

      {/* Switcher: Mesin Spin & Eksklusif vs StepDex */}
      <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
        <button
          type="button"
          onClick={() => setSubTab('spin')}
          className={`min-h-[44px] flex items-center justify-center gap-2 rounded-lg text-xs font-bold transition ${
            subTab === 'spin'
              ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Spin &amp; Ekslusif</span>
        </button>
        <button
          type="button"
          onClick={() => setSubTab('dex')}
          className={`min-h-[44px] flex items-center justify-center gap-2 rounded-lg text-xs font-bold transition ${
            subTab === 'dex'
              ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="font-mono-num">StepDex ({ownedCardIds.length}/88)</span>
        </button>
      </div>

      {statusMessage && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-xs font-medium text-slate-700 dark:text-slate-200 flex items-center justify-between gap-2">
          <span>{statusMessage}</span>
          <button
            type="button"
            onClick={() => setStatusMessage(null)}
            className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-1"
            aria-label="Tutup pesan"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {subTab === 'spin' ? (
        <div className="space-y-5">
          {/* Mesin Spin / Gacha Kartu */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h1 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Spin Gacha Kartu
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Duplikat otomatis berubah menjadi +1 ExCoin
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowRates((v) => !v)}
                className="min-h-[40px] inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <Info className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Peluang RNG</span>
              </button>
            </div>

            {showRates && (
              <div className="mt-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 mb-2">
                  Peluang RNG Tiap Tier &amp; Jumlah StepDex:
                </p>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
                  {GACHA_TIERS.map((tier) => (
                    <div key={tier} className="flex items-center justify-between py-0.5">
                      <span className="font-medium text-slate-700 dark:text-slate-300">
                        {tier} ({TIER_DISPLAY[tier].expectedCount})
                      </span>
                      <span className="font-mono-num font-bold text-slate-900 dark:text-white">
                        {TIER_DISPLAY[tier].rateLabel}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Visual Spin Wheel */}
            <div className="my-5 flex flex-col items-center justify-center">
              <div
                className={`relative flex h-36 w-36 items-center justify-center rounded-full border-4 border-amber-400 shadow-md ${
                  isSpinning ? 'animate-gacha-spin' : ''
                }`}
                style={{
                  background:
                    'conic-gradient(#10b981 0deg 90deg, #3b82f6 90deg 180deg, #8b5cf6 180deg 270deg, #f59e0b 270deg 360deg)',
                }}
              >
                <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-white dark:bg-slate-950 shadow-inner text-center">
                  <Sparkles className="h-7 w-7 text-amber-500" aria-hidden="true" />
                  <span className="mt-1 font-display text-xs font-extrabold text-slate-900 dark:text-white">
                    {isSpinning ? 'MEMUTAR...' : 'STEP SPIN'}
                  </span>
                </div>
              </div>
            </div>

            {/* 3 Tombol Spin: 1x (5), 3x (15), 5x (25) */}
            <div className="grid grid-cols-3 gap-2.5">
              {([1, 3, 5] as const).map((count) => {
                const cost = count * 5;
                const affordable = stepCoins >= cost && !isSpinning;
                return (
                  <button
                    key={count}
                    type="button"
                    disabled={!affordable}
                    onClick={() => handleSpinClick(count)}
                    className={`min-h-[52px] flex flex-col items-center justify-center rounded-xl px-2 py-2.5 transition-all active:scale-[0.97] ${
                      affordable
                        ? 'text-white shadow-xs'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed'
                    }`}
                    style={affordable ? { backgroundColor: 'var(--accent)' } : undefined}
                  >
                    <span className="font-display text-sm font-bold leading-tight">
                      Spin {count}x
                    </span>
                    <span className="font-mono-num text-[11px] opacity-90">{cost} StepCoin</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Penukaran Kartu Eksklusif di bawah Spin */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Penukaran Kartu Ekslusif
                </h2>
                <div className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <span>3 kartu tiap hari</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-mono-num">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    Reset 00:00 ({countdown})
                  </span>
                </div>
              </div>
              <span className="font-mono-num text-xs font-bold text-amber-700 dark:text-amber-300">
                50.000 ExCoin / kartu
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
              {dailyExclusives.map((card) => {
                const owned = ownedSet.has(card.id);
                const canBuy = !owned && exCoins >= EXCLUSIVE_CARD_PRICE;
                return (
                  <div key={card.id} className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedCard(card)}
                      className="text-left focus-visible:outline-none focus-visible:ring-2 rounded-xl"
                    >
                      <CardArtwork card={card} compact />
                    </button>
                    <button
                      type="button"
                      disabled={owned || !canBuy}
                      onClick={() => handleRedeem(card)}
                      className={`min-h-[40px] w-full rounded-xl px-2 py-1.5 text-[11px] font-bold transition ${
                        owned
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 cursor-default'
                          : canBuy
                            ? 'bg-amber-500 text-slate-950 hover:bg-amber-400 active:scale-[0.97]'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      {owned ? 'Dimiliki' : 'Tukar 50rb'}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      ) : (
        /* StepDex (Index 88 Kartu) */
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h1 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                StepDex Koleksi
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Setiap kartu dari Spin &amp; Penukaran otomatis tercatat di sini
              </p>
            </div>
            <span className="font-mono-num text-xs font-bold text-slate-700 dark:text-slate-200">
              {ownedCardIds.length} / {ALL_CARDS.length} Kartu
            </span>
          </div>

          {/* Filter Tier */}
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setDexFilter('ALL')}
              className={`min-h-[38px] shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition whitespace-nowrap ${
                dexFilter === 'ALL'
                  ? 'text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
              style={dexFilter === 'ALL' ? { backgroundColor: 'var(--accent)' } : undefined}
            >
              Semua ({ALL_CARDS.length})
            </button>
            {TIER_ORDER.map((tier) => {
              const tierCount = ALL_CARDS.filter((c) => c.tier === tier).length;
              const ownedTierCount = ALL_CARDS.filter(
                (c) => c.tier === tier && ownedSet.has(c.id)
              ).length;
              const active = dexFilter === tier;
              return (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setDexFilter(tier)}
                  className={`min-h-[38px] shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition whitespace-nowrap ${
                    active
                      ? 'text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                  style={active ? { backgroundColor: 'var(--accent)' } : undefined}
                >
                  {tier} ({ownedTierCount}/{tierCount})
                </button>
              );
            })}
          </div>

          {/* Grid Kartu */}
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2.5">
            {filteredDexCards.map((card) => {
              const isOwned = ownedSet.has(card.id);
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => isOwned && setSelectedCard(card)}
                  disabled={!isOwned}
                  className="text-left focus-visible:outline-none focus-visible:ring-2 rounded-xl"
                >
                  <CardArtwork card={card} locked={!isOwned} compact />
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Modal Hasil Spin */}
      {spinResults && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md max-h-[85vh] overflow-y-auto rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-2xl">
            <div className="flex items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Hasil Spin Kartu!
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Kartu baru masuk StepDex · Duplikat jadi +1 ExCoin
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSpinResults(null)}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                aria-label="Tutup hasil spin"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div
              className={`grid gap-3 ${
                spinResults.length === 1 ? 'grid-cols-1 max-w-[180px] mx-auto' : 'grid-cols-3'
              }`}
            >
              {spinResults.map((res, idx) => (
                <div
                  key={`${res.card.id}-${idx}`}
                  className="animate-card-pop flex flex-col items-center gap-1.5"
                  style={{ animationDelay: `${idx * 80}ms` }}
                >
                  <CardArtwork card={res.card} compact={spinResults.length > 1} />
                  <span
                    className={`text-[11px] font-bold text-center ${
                      res.isNew
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-indigo-700 dark:text-indigo-300'
                    }`}
                  >
                    {res.isNew ? 'BARU · StepDex' : 'Duplikat · +1 ExCoin'}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setSpinResults(null)}
              className="mt-5 min-h-[46px] w-full rounded-xl text-sm font-bold text-white"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              Simpan &amp; Lanjutkan
            </button>
          </div>
        </div>
      )}

      {/* Modal Detail Kartu */}
      {selectedCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setSelectedCard(null)}
        >
          <div
            className="w-full max-w-xs rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto max-w-[210px]">
              <CardArtwork card={selectedCard} />
            </div>
            <div className="mt-4 text-center">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                #{String(selectedCard.dexNumber).padStart(2, '0')} · {selectedCard.species} · {selectedCard.tier}
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                {selectedCard.name}
              </h3>
              <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {selectedCard.flavor}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedCard(null)}
              className="mt-4 min-h-[44px] w-full rounded-xl bg-slate-100 dark:bg-slate-800 text-sm font-semibold text-slate-800 dark:text-slate-100"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
