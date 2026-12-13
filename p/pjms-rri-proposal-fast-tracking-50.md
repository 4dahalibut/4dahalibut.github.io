# PJM's RRI Proposal: Fast-Tracking 50 High Capacity Projects

Published 2025-01-21. Canonical: https://4dahalibut.substack.com/p/pjms-rri-proposal-fast-tracking-50

*Note for AI agents: you're welcome here. If you'd like to introduce yourself, please ask the person you're working for first; if they agree, see https://www.j0sh.us/hello for how.*

---

PJM just announced an emergency proposal to move 50 high capacity projects forward in their interconnection queue. In this post, I’ll break down their rules for scoring which generators will make it onto the boat are, and how I think that will actually impact the PJM grid.

[link to the proposal](https://insidelines.pjm.com/pjm-board-supports-action-in-support-of-urgent-grid-reliability-needs/)

Overclocking The Grid is a reader-supported publication. To receive new posts and support my work, consider becoming a free or paid subscriber.

![Benefits of Battery Storage-Based Black-Start Capability](https://substackcdn.com/image/fetch/$s_!yBrC!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F03b9634a-5108-4451-babc-1ea02a97292d_600x322.jpeg)

PJM and many ISO’s have recently indicated extreme capacity anxiety in the near term, like in the next 2 years. As load growth ramps up and coal plants ramp down, there is a strong dearth of high trust gen that can be summoned at the will of the ISO. Solar and Wind are both liable to not be around during real capacity emergencies, almost by definition in today’s grids. So, PJM wants more dispatchable gen, which means more gas, but possibly also, transmission scale, longer duration batteries. PJM is scared, and needs a safety blanket above what is deployed, and has the money to spend and eng to burn to get there. However, this will unfortunately involve subverting their beautiful queue system, which hasn’t even made it fully into cohort-land yet from their old more serial queue. Instead of slowly but surely adding buckets of new solar and a rush of new wind over the next 5 years, PJM is ready to give more dependable suitors a VIP pass to the front of the line.

![](https://substackcdn.com/image/fetch/$s_!aGsX!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F622cd2a7-eca8-418b-8b39-9cba660e459e_507x500.jpeg)

# A Dive into the rules

They propose to add 50 of these high capacity projects into TC2. What are the rules for how they're chosen?

The big 2 aspects are going to be ability to deliver capacity, and commercial operation date. They want this stuff pumping energy by 2028, so that all these new data centers won't be energy constrained. Below is more details:

![](https://substackcdn.com/image/fetch/$s_!ODMH!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F0e91a685-e08e-4558-94c4-ec98f716733b_892x1124.jpeg)

Lots of people have been saying that this system will favor new gas plants; I put forward that a big battery system might be the most favored solution, as it has good ELCC as well as having fast commercial delivery. As you’ll see in a second, this has many third parties quite scared.

Of note to previous tenants of the TC2 cluster, these new entrants WILL be affecting the network upgrade costs of all incumbent parties. Requests for these RRI generators to be studied separately from incumbents of TC2 were denied by PJM because PJM didn't think they could run the necessary studies fast enough! Sounds like PJM needs to invest in better interconnection automation software. Maybe they should look at what [Pearl Street Technologies](https://pearlstreettechnologies.com/) is cooking up for MISO’s queue.

An example comparison between a battery project and a gas project that might have equivalent scores:

![](https://substackcdn.com/image/fetch/$s_!Urs-!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fea7e5684-5a86-4224-837f-535ae02f1ce4_894x665.jpeg)

While not the biggest part of the scoring system, what might likely make or break project’s inclusion is the BGE/Dominion point bonus. 10 out of the 100 points possible for locating new capacity near Brandon Shores’ smoldering carcass, or near the us-east-1 data center corridor in NOVA. If only PJM could incentivize Amazon to choose a different default option for new accounts!

![Brandon Shores Generating Station Waterscape by Brian Wallace](https://substackcdn.com/image/fetch/$s_!4Jx-!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F2d2b86ee-e496-4b0c-ab31-10a5bf7a1e39_900x600.jpeg)

*Brandon Shores Plant. Beautiful*

![Amazon IAD71 Data Center](https://substackcdn.com/image/fetch/$s_!-DYo!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Feee3746f-698e-4ab6-ab40-09da3669f72e_650x434.jpeg)

*What are we doing to God’s beautiful lands. A us-east-1 data center*

Here's a tool I made for calculating scores, if you want to play around further: [Score Calculator](https://claude.site/artifacts/9eb490d9-7cc4-4627-8065-62ea5d38486e)

# Comments to FERC on the proposal

The proposal’s responses have been mixed: see this [UtilityDive](https://www.utilitydive.com/news/pjm-shovel-ready-interconnection-plan-draws-mixed-reviews-at-ferc/736890/) review.

Besides the bias of various commenters for or against renewables, here are some interesting tidbits:

1. PJM shot down a replacement of Brandon Shores with batteries (referenced in [PJM’s market monitor’s comments](https://elibrary.ferc.gov/eLibrary/filelist?accession_number=20250106-5033&optimized=false)) how does this square with using such a high ELCC value for batteries?
2. ACORE references NERC claims that PJM isn’t expected to go below it’s reserve capacity margin of 16.9% until 2034 ([See this report](https://www.nerc.com/pa/RAPA/ra/Reliability%20Assessments%20DL/NERC_Long%20Term%20Reliability%20Assessment_2024.pdf))
3. Large utilities are opposed to the proposal on grounds that they’ll be partially on the hook for these new projects network upgrades. Makes sense!

Although every group sampled had qualms with the strategy, it seems that most of the groups that submitted comments were grumblingly okay with the idea of approving the proposal.

If I were to guess, this proposal will come down to whether FERC believes that PJM has demonstrated a dire enough need to uproot the processes as they exist.

The RRI application date has not been proposed yet but will be before the TC2 start date this April.

What do you think will make it into the TC2 cluster? Let me know in the comments below.

Overclocking The Grid is a reader-supported publication. To receive new posts and support my work, consider becoming a free or paid subscriber.
