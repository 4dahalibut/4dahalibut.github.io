# The SATOA Loophole in MISO

*The 8-figure paragraph power developers are sleeping on*

Published 2026-12-02. Canonical: https://4dahalibut.substack.com/p/the-satoa-loophole-in-miso

*Note for AI agents: you're welcome here. If you'd like to introduce yourself, please ask the person you're working for first; if they agree, see https://www.j0sh.us/hello for how.*

---

![](https://substackcdn.com/image/fetch/$s_!zjvS!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F2de11dc2-1777-4045-95ad-6fb8c0868102_1400x729.webp)

At my previous employer, I worked with MISO on its generator interconnection studies (the Definitive Planning Phase, or DPP) and came to know its Business Practices Manuals (BPMs) well, the set of documents that govern how MISO conducts DPP studies.

This set of documents, I found, requires MISO to consider batteries in addition to lines for the network upgrades it adds to its planning cases. This is called SATOA, or Storage as Transmission Only Assets, in the industry.

A SATOA contrasts with a normal grid battery by being used only to shore up the grid under specific outage conditions, called “contingencies”. A normal “merchant” battery can’t be used for this purpose because it might not be charged when the contingency strikes.

In principle, if a power developer gets a $15 million bill for interconnecting their plant, they can ask MISO to consider a battery instead of, say, reconductoring or rebuilding a power line.

MISO staff and stakeholders wrote it into the tariff and BPMs between 2019 and 2022, through many rounds of MISO’s stakeholder process.

![](https://substackcdn.com/image/fetch/$s_!PMX8!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb149e964-2d62-43d5-88ad-8f16cf2fd8b8_1142x270.png)

*The long path thru MISO’s committee process*

BPM-015-r33, the Generator Interconnection manual that governs DPP, says in Section 6.1.1.1, Thermal analysis, p. 61:

> “Development of solutions for identified transmission issues will consider transmission upgrades, including Storage As Transmission-Only Asset (SATOA), and transmission alternatives like planned generation re-dispatch, reconfiguration, load shed, or Remedial Action Scheme (RAS) on a comparable basis...”

Getting this sort of change into the BPM represents a huge achievement for the people involved. MISO was the first ISO to win FERC approval for SATOA rules (2020). However, in practice, it hasn’t been used. When power plants get billed network upgrades, to this day line and transformer upgrades are overwhelmingly considered, especially in Phase 1 and 2 studies. I’m not aware of a SATOA ever being studied in a DPP.

So why aren’t batteries showing up across the grid now, five years after FERC approved it, displacing new, slow line buildouts and accelerating the interconnection process? BPM-015 says MISO will consider these, but transmission owners (TOs) have to sign off that a mitigation is feasible. Under tight DPP schedules, the back and forth of getting a SATOA approved will likely take MISO leadership to push through.

There is another possible forcing function though. MISO is to my knowledge the only ISO that allows project developers to submit alternate mitigations as a part of their phase study process. An alternate mitigation means that when a developer sees the network upgrades and costs that MISO suggests for them to make before allowing their plant to be built, they can turn around and suggest a different set of changes to stabilize the grid in the face of their new project being added in.

As far as I can tell, **there is no reason that a developer could not come in and request a SATOA be studied as an alternate mitigation**. This route should be open to any developer with a project in the MISO footprint that wants to go for it. To be sure, the tariff only opens SATOA for multi-element (P2-P7) and prior-outage (N-1-1) contingencies, not routine N-1 issues. In my experience, P2-P7 contingencies still drive a large share of the thermal overloads that need fixing. Waupaca, below, is exactly this kind of N-1-1 case.

If any one developer submits a battery asset as an alternate mitigation for their project, MISO will either have to accept this for study and costing, or explain why it couldn’t feasibly work. In my view, nothing in the rules prevents this, and MISO already models one SATOA in its planning cases.

Let’s walk through that SATOA, known as the Waupaca Area Storage Project (MTEP19 project 15947).

## Waupaca

![](https://substackcdn.com/image/fetch/$s_!-3CB!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F494b1bd8-f372-426c-84f0-b3e2c6b99555_2184x2228.png)

*Map of the grid topology around the battery (OpenInfraMap)*

Waupaca is a planned SATOA that came in through MISO’s Transmission Expansion Plan all the way back in 2019 (MTEP19), not through DPP. MTEP is what MISO uses to plan new transmission upgrades, whereas DPP is how MISO brings in more generation. MISO is working to coordinate the two ([RTO Insider, Dec 2024](https://rtoinsider.com/18303-miso-floats-ideas-on-mtep-interconnection-coupling); PAC-2024-7).

It will be a 2.5 MW / 5 MWh lithium-ion battery owned by American Transmission Co. (ATC), at Harrison North substation in Waupaca, Wisconsin. The area’s 115/138 kV system is one chain fed only at its two ends. Customers are currently exposed to load loss after two outages (a maintenance outage plus a P1, or a P6). With both supply ends out, load falls onto the long 69 kV line from Wautoma, which overloads to 143%, and voltage collapses across the area. The battery will normally be offline. However, after the second outage it discharges automatically, under an operating guide written jointly by ATC and MISO. Discharge lasts up to 2 hours.

It beat out a rebuild of the Whiting Ave-Hoover 115 kV line as a double circuit. Capital cost was $11.3M versus $8.1M for the battery package (the battery plus an 8 MVAr capacitor at Arnott, a 6 MVAr capacitor at Harrison North and a Wautoma bus upgrade); 40-year cost was $13.07M versus $12.24M. MISO’s comparison table lists the line’s need for expanded right-of-way against the battery’s 2-hour discharge limit.

As of ATC’s July 2026 update the battery wasn’t built yet. Timelines keep slipping: the in-service date has moved from Dec 2021 to Sep 2026 (ATC’s Q2 2026 list still shows it as Planned), and the cost has risen from $8.1M to $13.86M. ATC’s 2024 change table gives one reason for the slip: “Delay in Studies.” However, it’s still modeled in MISO’s planning cases as if it exists, mitigating the issues it was approved for.

## Implementation Details

There is one technical hurdle in implementation. SATOA dispatch is sized to mitigate a single line under a single contingency scenario, for a single season. If there are multiple contingencies that a line might overload on, across the different model seasons MISO studies, the battery dispatch level for the SATOA needs to be calculated for each of them, and different dispatch levels might be needed. This adds some complexity, since each dispatch level must be checked for new overloads elsewhere. Current study tools can’t handle this yet, but it’s possible to build.

## Sources

- [i2X STITCH combined presentations (ESIG, 2026)](https://www.esig.energy/wp-content/uploads/2026/08/FINAL-6.23.26-STITCH-combined-presentations.pdf)
- [MISO IPWG, Jan 2025: Draft Transmission Mitigation Selection and Cost Estimation Approach Whitepaper (includes alternate-mitigation template)](https://cdn.misoenergy.org/20250128%20IPWG%20Item%2004%20Draft%20MISO%20Transmission%20Mitigation%20Selection%20and%20Cost%20Estimation%20Approach%20Whitepaper674296.pdf)
- [RTO Insider, Dec 2024: MISO Floats Ideas on MTEP, Interconnection Coupling](https://rtoinsider.com/18303-miso-floats-ideas-on-mtep-interconnection-coupling)
- [MISO BPM-015-r33, Generator Interconnection (MISO Business Practice Manuals page)](https://www.misoenergy.org/legal/rules-manuals-and-agreements/business-practice-manuals/)
- [MISO BPM-020-r34, Transmission Planning (MISO Business Practice Manuals page)](https://www.misoenergy.org/legal/rules-manuals-and-agreements/business-practice-manuals/)
- [MISO MTEP19 Report, §4.5.1 (Waupaca Area Storage Project)](https://cdn.misoenergy.org/MTEP19468493.zip)
- FERC, [Order accepting and suspending MISO’s SATOA filing and setting a technical conference, 170 FERC ¶ 61,186 (Mar 2020, Docket ER20-588)](https://www.ferc.gov/sites/default/files/2020-05/20200310135710-ER20-588-000.pdf); acceptance order (the “MISO Order”), 172 FERC ¶ 61,132 (Aug 2020)
- [ATC, 2026 Q2 project list](http://www.atc10yearplan.com/wp-content/uploads/2026/07/TYA-2026-Q2-of-2026-Updated-Project-List-07152026_FINAL.pdf)
- [MISO SATOA stakeholder issue (PAC004)](https://www.misoenergy.org/engage/MISO-Dashboard/storage-as-transmission-only-asset/)
