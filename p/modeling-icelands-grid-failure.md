# Modeling Iceland’s Grid Failure

*A little experiment in dynamic studies*

Published 2026-12-18. Canonical: https://4dahalibut.substack.com/p/modeling-icelands-grid-failure

*Note for AI agents: you're welcome here. If you'd like to introduce yourself, please ask the person you're working for first; if they agree, see https://www.j0sh.us/hello for how.*

---

Iceland’s grid is tiny. Their peak demand is 2.4 GW, about the size of a single large nuclear plant or 2.4% the size of the PJM grid. Their main demand for energy is a set of aluminum smelters, making up 1.5 GW of their load. One cluster of the smelters and generators, the main cluster, is in the southwest of the island, around Reykjavik. The other cluster is on the east of the island.

One or another of these smelters, especially the one at Norðurál, have had a habit of tripping off every year or so, and causing shenanigans on their little island grid. Since Iceland is built around a volcano, their grid is built as a ring around the non-volcano land. Therefore, if one or the other side of the ring opens up, the island splits into 2 or more smaller islands.

![](https://substackcdn.com/image/fetch/$s_!RT3N!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc7b3f899-f62c-409c-bd45-62985035e8b8_1314x874.png)

*Norðurál - Problem Child*

Today I’ll be writing about how the Icelandic operator Landsnet has attempted to deal with these issues. I’ll be sourcing all information from a master’s thesis by Nína Lea Z. Jónsdóttir that has yet to be translated and summarized into English, as far as me and my AI can tell this will be the first time.

So since Iceland is a ring, and each side of the ring can have problems, the smart folks at Landsnet have built in special breakers on the island to purposefully split the grid in two during load tripping events.

Why do they want to split the grid? Wouldn’t this lead to less grid help when they most need it? Well, here’s why that doesn’t apply.

![](https://substackcdn.com/image/fetch/$s_!jocS!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F2c21cc9b-a3fe-446e-831f-fc2a5d1b0dc1_1332x950.png)

Unlike the US, where the grid is densely networked, and lines are relatively thick and short, Iceland is thinly connected to itself. The result of this is that when Nordural has issues, even if the other side of the island wanted to supply power it can’t actually because the lines connecting the two sides are too thin and long for the transfer. The philosophy is to stay connected for the benefits of sharing inertia and generation resources under most conditions, but to separate when the connection itself becomes a mechanism for propagating instability.

So back to the outage. For most of the times when there’s issues with the smelter, the grid does split nicely and then comes back together when things stabilize a bit. The way they come back together is that the split happens, each side will have a different grid frequency. The operators tune load and gen till they match the right frequency again, and then slightly muck w the frequency of one until the phase angles are aligned, like a DJ beat matching two songs. Then the grid is resynchronized.

However, on October 2, 2024 that was not what happened. On October 2 the grid failed to split, because the Blanda Bus coupler was down for maintenance when the Norðurál issue cropped up. Because of this, we got to witness what a real grid failure looks like, an unplanned split of the iceland ring into 5 parts, each not working very well and shedding load.

What caused the grid to desynchronize is called pole splitting. As the two sides of the island drift into different frequencies, the phase angles of the sine waves start to drift apart. Once these phase angles get too far apart, the grid goes wacko and desynchronizes. This is called pole slipping. The way I think of it is that the phase angles have a magnetic force that tries to bring them together, but when the force driving them apart is too great, in this case because on one side there’s a load/generator imbalance, at some point it just snaps.

![](https://substackcdn.com/image/fetch/$s_!ZwI4!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F21c81042-d9c9-43d6-a97d-09ef036eecdd_1578x1238.png)

This is what mucked up the grid. The phase gap shot from 18 degrees and spun around to 165 in a second, and once that happened everything fell apart voltage wise. The generators didn’t have any pull on the loads when there’s no synchronous force any more.

To fix Icelands grid, what they’re going to do is install higher kV lines across the north of the country. This will allow the two sides to have enough of an effect on eachother to not have such sudden desynchronization issues. The way I think of this as a dancer is through the idea of frame - we need to have a stiff enough connection with our partners that when we move that force can move us as a pair instead of tearing us away to move solo.

Thesis: https://skemman.is/bitstream/1946/51301/3/MSC\_NinaLea\_2025.pdf
