# Just turn it off, silly!

*How to pull the plug on a data center*

Published 2026-12-17. Canonical: https://4dahalibut.substack.com/p/just-turn-it-off-silly

*Note for AI agents: you're welcome here. If you'd like to introduce yourself, please ask the person you're working for first; if they agree, see https://www.j0sh.us/hello for how.*

---

After the HuggingFace Incident, law makers in DC and CA began formulating and putting forth AI Kill Switch bills. In DC it was the AI Kill Switch Act introduced by Ted Lieu. The bill didn’t make it out of committee. CA has talked about a kill switch a few times but hasn’t moved even to introducing a bill.

The AI Kill Switch Act is formulated so that the US Government can tell AI Companies to shut off certain AI models. If the situation gets so out of hand that this needs to happen, there’s a reasonable chance that the AI companies might need help doing that at the data center power input level.

What happens when online communications get untrustable, when even the SCADA systems on the grid and the ISO operators can’t necessarily be reached? Under that situation, the US government should have contacts at utilities who can go drive out to the substations at data centers and shut them off.

While certain utilities such as Dominionalready have procedures to disconnect loads for grid emergencies or safety hazards, the provisions for actually getting the message there reliably are less thought through.

If I got to design an AI Kill Switch Act, I’d design it as follows, in addition to what the act already has. The current bill actually extends the powers of the DHS.

I’d want to see a small agency created inside the DHS, let’s call it AISEC.

The bill as it exists right now only shuts off specific models. If we want to extend the bill to this all, AISEC would need lists of data centers, which breakers control power for them, and which utilities own those breakers.

Inspired by this [article by James Petrie](https://arxiv.org/html/2509.07637v1) , the cleanest long-term design would be a dead man’s switch installed at the substation breaker box: AISEC issues cryptographically signed permission leases, say, a 72-hour lease renewed every few hours, so a site loses power if the renewals stop. You can engineer around the obvious failure modes by staggering expiration clocks so a comms outage doesn't drop gigawatts all at once, letting multiple agencies (like DHS, DOE, and NERC) issue renewals so one hacked server can't black out the country, and allowing signed tokens to arrive over anything from the internet to a USB stick in a lineman's pocket.

While of course automated dead man’s switches would be a beautiful design for this, likely the US couldn’t get compliance of this sort of thing to 100% fast enough, and so the alternative is to provide legal authority, liability protection, and “good enough” communications for a designated guy at each utility to get a message from AISEC and drive out to the substation to open the breaker. This actually was done in reverse in [Ukraine in 2015](https://www.sans.org/blog/confirmation-of-a-coordinated-attack-on-the-ukrainian-power-grid) when crews drove out to restore power by hand after hackers took over SCADA. Communications to shut down data centers would likely be less important to secure than the comms to cancel the shutdowns.

One way to do communicate secure enough is to send out verifier devices to each utility. Shutoff orders can arrive by any route. Each official who can order a shutdown has their own key on a smart card, and an order counts only when more than one official signs it. The order lists exactly what it covers: which site, which breakers, and when it expires. The crew’s device holds only public keys, so stealing it doesn’t let anyone forge an order. The device checks the signatures, counts the signers, and shows the order on its own screen before it turns green.

If too many data centers were tripped off in too close of a time, you’d also run into issues that could take down the whole power grid. Gigawatts falling off all at once can have effects that ripple through the grid - the grid is fairly resilient. PJM absorbed about 3.8 GW in July without causing issues, but there’s a limit to the resilience.

According to [NERC](https://ferc.gov/sites/default/files/2020-05/06-09-17-FERC-NERC-Report_0.pdf), there are actual procedures for emergency breaker shutoffs for things like wildfires, but it doesn’t look like they actually practice for these scenarios right now.

While many data centers have back up reserve generation, usually this power can only last a couple days. What this means is that my offered safety measure would start a clock that would run down over time.

Many data centers also have power from gas turbines supplied by pipelines specially built into their data centers. Shutting off gas to a data center is a whole nother article, one that I plan to write.

Congress has shown some amount of interest in setting up palliative measures for rogue AI in the upcoming years. I don’t think the bills that are currently in Congress go far enough towards addressing possible failure modes, and the above represents one strategy for making the swiss cheese defense model slightly less holey.
