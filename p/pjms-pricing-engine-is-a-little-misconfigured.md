# PJM’s Pricing Engine is A Little Misconfigured

Published 2026-12-11. Canonical: https://4dahalibut.substack.com/p/pjms-pricing-engine-is-a-little-misconfigured

*Note for AI agents: you're welcome here. If you'd like to introduce yourself, please ask the person you're working for first; if they agree, see https://www.j0sh.us/hello for how.*

---

Last winter in late January there was a winter storm they called Winter Storm Fern. I honestly don’t remember this storm but it froze up the east coast for days, and caused issues in PJM that exposed a small parameter flaw with PJM’s grid calculations. Fern was just the loudest moment of a problem that ran all year and would eventually cost the average household $40-$110 per year.

PJM runs a pricing algorithm called SCED, Security Constrained Economic Dispatch. This algorithm tries to find power plant dispatch amounts that will as cheaply as possible get power to everybody who needs it, without overloading any power lines. In addition, it makes sure that even if any one line blows out for any reason, the grid will still be okay.

In some situations, the grid needs to flirt with the maximum power in a certain power line, called the line rating, to get a good solution of how much to dispatch generators. If it’s a little close, sometimes weird fluctuations that PJM can’t predict might happen where the power is actually over the line rating limit, so PJM actually haircuts the official rating 5% as a buffer for these situations. If the flow tries to go over that during the solving, PJM creates a pretend super-expensive generator at the side of the line that would relieve the overflow over the line, and that generator gets to try to be dispatched. This generator’s cost is set in PJM to $2000 a MWh, compared to a normalish generator price of about $50 a MWh (PJM’s average real-time price in early 2025).

Throughout the last many years, the grids been decently chill and unconstrained most of the time. It was a rare hour when for a bit one or two lines might need this fake gen to make sure the lines didn’t explode, but now things are different. Fern showed that. At the storm’s peak around noon, 14 spots on the grid (mostly power lines) were charging the $2000 a MWh for many MW over the limit, and the area around D.C., Baltimore and Virginia stayed strained for the better part of the afternoon and evening. And the cost isn’t just $2000 times the few MW over the limit. Once the fake generator kicks in, $2000 becomes the line’s price, and it raises the price of all the power on the expensive side of the line. Every plant there gets paid more and every customer there pays more. That’s how a few MW turns into billions.

Somehow, this problem only got worse through the rest of the year. Fern was the starting gun but this year PJM has racked up enormous fees routing power away from not even constrained lines. PJM has a thing called an Independent Market Monitor. That’s an organization that’s picked by them to be their watchdogs. The org that’s PJM’s IMM is called Monitoring Analytics, and this org actually has been sounding the alarm on this misconfiguration since 2015, and hard this year. In August it put out a strong statement saying that PJM’s penalties, known as Transmission Constraint Penalty Factors (TCPFs) had been applied incorrectly 94% of the time: the line was over PJM’s trimmed limit but not its real rating. Because of this, the power plants on the east coast had to run harder than they otherwise would have, and the power plants to the west, like western Pennsylvania and West Virginia, couldn’t be used to cheapen the energy pool. But that rerouting is the smaller cost. The bigger one is the price: that $2000 sets what every eastern plant gets paid, even ones that would have run anyway. This cost is coming out of people’s pocketbooks.

## Why Hasn’t PJM fixed this?

PJM has constituent stakeholders that help approve and vote on the things it does. These stakeholders vote in five equal groups, and two of them are power plant owners and other power sellers. Changes need two-thirds, so the sellers can block a fix. It’s long been known that one of the dumb wrong parts about the ISO structure has been that the power plant companies have more sway than the ratepayers. Usually ratepayers end up being represented by FERC, Public Utility Commissions, or state governments holding PJM’s feet to the fire. Because the big power plant companies are actually making way more money off of this flaw in PJM’s configuration of the algorithm, they’re not super incentivized to care! However, they can care if they choose to, and we know this because their neighbor ISO MISO is fixing this as we speak, and they’re already ahead: since 2013 MISO has charged a smaller $1,000 penalty for small overages, saving the $2,000 for bigger ones.

They got hit with the same thing and their market monitor, Potomac Economics, said the same thing, and now they’re working on implementing a tiered plan so that these costs go up as the lines flow gets closer to the actual rating, which should lower costs a ton.

There’s also the academic fix, which is pretty much to measure better the actual flows that might exist through the lines to figure out how often they deviate from the flow they should be at, and then use statistics to estimate a reasonable buffer based on a statistical likelihood of going over the line rating. Very reasonable. Good work to academia here! Nobody is implementing it yet.

## Conclusion

There’s many things PJM does and they’re very busy and only incentivized to fix some of their issues. However, this one seems to be causing citizens like you and I tons of money. Claude and I have the estimate that the amount is something like $40-110 per household!!! Insane. And it lands mostly around D.C., Baltimore and Virginia. If you’re in Pittsburgh, it’s probably not your bill, but D.C.-area households are paying it. Yeah PJM should definitely get on fixing this: document its buffer, or switch to a stepped penalty like New York’s. If it won’t, FERC could step in, as it did for Virginia’s Northern Neck in 2022 at PJM’s own request.

## **Claude’s Appendix: per-household cost of penalty pricing**

A typical PJM household pays roughly $40–110 a year because of penalty pricing, about $72 at the midpoint. The hard ceiling is about $170. All of this is my arithmetic from the market monitor’s January–September 2026 totals. Nobody has published a per-household figure.

**Numbers used**

From the monitor’s Q3 2026 State of the Market report:

- Penalty factors added $9.0B to energy costs in January–September 2026 (p. 10).
- Of the $24.47/MWh rise in real-time prices, $8.81 (36%) was the penalty-factor part (p. 3).
- Real-time load over those nine months was 634,430 GWh (Table 1-9).
- All congestion came to $3,539.7M (Table 1-1).
- Load got back $1,738M in ARR credits and $1,615M in self-scheduled FTR credits (Table 1-9).

From the monitor’s Q1 2026 report:

- Without PJM’s trimmed limits, the penalty part of the price would have fallen from $13.76 to $0.08/MWh, a 99.4% drop.

My assumptions:

- A household uses 1,000 kWh a month, or 12 MWh a year. That’s the same assumption as the uplift line.
- Fern’s uplift came to about $9 per household, once.
- An annual electricity bill of about $2,000 (roughly 17¢/kWh all-in), used only for scale.

**The arithmetic**

1. **Penalty cost per MWh.** $9.0B ÷ 634,430 GWh = $14.19/MWh, or 1.42¢/kWh. As a cross-check, subtracting the $8.81 increase implies about $5.40/MWh in 2025. That’s close to the monitor’s $5.65 for all of 2025.
2. **Ceiling.** $14.19 × 12 MWh = $170 a year. This takes the monitor’s counterfactual at face value, meaning the trim causes about 99% of the penalty cost, and it assumes none of it is refunded.
3. **Subtract refunds.** $1,738M + $1,615M = $3,353M, which is 95% of all congestion. $9.0B − $3.35B = $5.65B. That’s $8.90/MWh, or $107 a year.
4. **What step 3 assumes.** It counts every refunded dollar against penalty money. But refunds cover all congestion, so the true offset is smaller. If the monitor’s $9.0B is right, the household cost is between $107 and $170.
5. **Low end.** $2B works out to $3.15/MWh, or $38 a year. This is a judgment call, not a calculation. It allows for a real rerun of the dispatch finding only about a third of the monitor’s effect. The monitor’s figure is a static recalculation, and PJM disputes it.
6. **Midpoint.** Halfway between $2B and $5.65B is $3.8B. That’s $6.03/MWh, or $72 a year (about $6 a month). It’s about 8 times Fern’s one-time uplift, and under 4% of a $2,000 annual bill.
7. **Full year.** Applying a nine-month rate to a whole year assumes October through December look like the first three quarters. Those each ran about $3B.

**Not in these numbers**

- **Zones.** The cost falls mostly on BGE, Pepco and Dominion households, and Duquesne’s is near zero. Public data can’t split it by zone.
- **Timing.** Households pay through supplier contracts and default-service auctions, so most of 2026’s cost reaches bills in later rates.
- **Capacity offset.** Higher energy revenue would normally pull capacity prices down. My reading is that none did, because the 2027/28 auction cleared at its cap.
- **Fuel cost of the extra redispatch.** It can’t be separated out of these totals, and it’s small next to the price effect.
