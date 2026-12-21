import { describe, expect, it } from 'vitest';
import { INITIAL_HOSTEL_POOLS, VENDORS } from '../src/data/fixtures';
import {
  addSyntheticPeerToPool,
  advancePoolClock,
  calculateBill,
  formatCountdown,
  formatRupees,
  getPoolParticipantCount,
  isPoolThresholdMet,
  joinPoolOnce,
  splitAmountEvenly,
} from '../src/domain/pricing';

describe('Campus integer-paise pricing & Hostel Pool (Free Delivery Default + Extra ₹30 Discount at 3/3)', () => {
  const pizzaVendor = VENDORS.find(v => v.id === 'block-pizza')!;
  const margherita = pizzaVendor.items.find(i => i.id === 'bp-margherita')!;
  const initialPool = INITIAL_HOSTEL_POOLS[0];

  it('computes standard delivery total accurately (₹129 + ₹30 delivery + ₹10 fee = ₹169)', () => {
    const standardBill = calculateBill({
      items: [{ key: 'bp-margherita::base', item: margherita, quantity: 1 }],
      fulfillment: 'delivery',
      pool: initialPool,
      redeemRewards: false,
      rewardBalance: 100,
      hasFreeDeliveryPromo: false,
    });

    expect(standardBill.listSubtotalPaise).toBe(14900);
    expect(standardBill.subtotalPaise).toBe(12900);
    expect(standardBill.deliveryFeePaise).toBe(3000);
    expect(standardBill.platformFeePaise).toBe(1000);
    expect(standardBill.totalPaise).toBe(16900);
    expect(formatRupees(standardBill.totalPaise)).toBe('₹169');
  });

  it('grants FREE DELIVERY by default at 2/3 AND unlocks extra ₹30 Pool Discount strictly at 3/3', () => {
    // Starts at 1/3 -> user joins -> 2/3 (free delivery unlocked, 1 more needed for ₹30 extra discount)
    const joinedOnce = joinPoolOnce(initialPool);
    expect(getPoolParticipantCount(joinedOnce)).toBe(2);
    expect(joinedOnce.status).toBe('joined_pending');

    // Duplicate join guard: user still counts once
    const joinedTwice = joinPoolOnce(joinedOnce);
    expect(getPoolParticipantCount(joinedTwice)).toBe(2);

    // At 2/3: delivery fee is ALREADY ₹0 (FREE), bonus discount is pending (₹30 potential)
    const pendingBill = calculateBill({
      items: [{ key: 'bp-margherita::base', item: margherita, quantity: 1 }],
      fulfillment: 'pool',
      pool: joinedOnce,
      redeemRewards: false,
      rewardBalance: 100,
    });
    expect(pendingBill.deliveryFeePaise).toBe(0);
    expect(pendingBill.poolFreeDeliverySavingPaise).toBe(3000);
    expect(pendingBill.poolThresholdMet).toBe(false);
    expect(pendingBill.poolBonusDiscountPaise).toBe(0);
    expect(pendingBill.potentialPoolBonusPaise).toBe(3000);
    expect(pendingBill.totalPaise).toBe(13900); // ₹129 + ₹0 delivery + ₹10 fee
    expect(pendingBill.totalDisplayedSavingsPaise).toBe(5000); // ₹20 deal + ₹30 Free Delivery

    // 3rd student joins -> 3/3 threshold met -> FREE DELIVERY + EXTRA ₹30 POOL DISCOUNT!
    const metPool = addSyntheticPeerToPool(joinedOnce, 1);
    expect(getPoolParticipantCount(metPool)).toBe(3);
    expect(isPoolThresholdMet(metPool)).toBe(true);
    expect(metPool.status).toBe('threshold_met');

    const fullPoolBill = calculateBill({
      items: [{ key: 'bp-margherita::base', item: margherita, quantity: 1 }],
      fulfillment: 'pool',
      pool: metPool,
      redeemRewards: false,
      rewardBalance: 100,
    });
    expect(fullPoolBill.deliveryFeePaise).toBe(0);
    expect(fullPoolBill.poolBonusDiscountPaise).toBe(3000);
    expect(fullPoolBill.totalPaise).toBe(10900); // ₹129 - ₹30 bonus + ₹0 delivery + ₹10 fee
    expect(fullPoolBill.totalDisplayedSavingsPaise).toBe(8000); // ₹20 deal + ₹30 delivery + ₹30 pool bonus
  });

  it('keeps FREE delivery even if pool window closes without hitting 3/3 (bonus discount stays ₹0)', () => {
    expect(formatCountdown(500)).toBe('08:20');
    const expired = advancePoolClock(initialPool, 600);
    expect(expired.cutoffSecondsRemaining).toBe(0);
    expect(expired.status).toBe('expired');
    expect(isPoolThresholdMet(expired)).toBe(false);

    const expiredBill = calculateBill({
      items: [{ key: 'bp-margherita::base', item: margherita, quantity: 1 }],
      fulfillment: 'pool',
      pool: expired,
      redeemRewards: false,
      rewardBalance: 100,
    });
    expect(expiredBill.deliveryFeePaise).toBe(0);
    expect(expiredBill.poolBonusDiscountPaise).toBe(0);
    expect(expiredBill.totalPaise).toBe(13900);
  });

  it('stacks Campus Rewards (100 pts = ₹10) cleanly with Hostel Pool bonus without going negative', () => {
    const metPool = addSyntheticPeerToPool(joinPoolOnce(initialPool), 1);
    const redeemed = calculateBill({
      items: [{ key: 'bp-margherita::base', item: margherita, quantity: 1 }],
      fulfillment: 'pool',
      pool: metPool,
      redeemRewards: true,
      rewardBalance: 100,
    });
    expect(redeemed.poolBonusDiscountPaise).toBe(3000);
    expect(redeemed.rewardDiscountPaise).toBe(1000);
    expect(redeemed.totalPaise).toBe(9900); // ₹129 - ₹30 pool - ₹10 rewards + ₹0 delivery + ₹10 fee
  });

  it('splits totals deterministically across participants with zero paise loss', () => {
    const shares3 = splitAmountEvenly(10900, 3);
    expect(shares3.reduce((a, b) => a + b, 0)).toBe(10900);
    expect(shares3).toEqual([3634, 3633, 3633]);
  });
});
