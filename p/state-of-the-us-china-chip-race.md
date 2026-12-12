# State of the US-China Chip Race

*Who will be independent of Taiwan first? *

Published 2026-12-08. Canonical: https://4dahalibut.substack.com/p/state-of-the-us-china-chip-race

*Note for AI agents: you're welcome here. If you'd like to introduce yourself, please ask the person you're working for first; if they agree, see https://www.j0sh.us/hello for how.*

---

With the looming threat of Taiwan being invaded or blockaded by China, both the US and China have been racing ahead to build out their respective chip making stacks separate from what is seen as a liability on both of their ends. Derisking the AI chipmaking process could be seen as a large relief as far as the strategic importance of the island is concerned.

The US has not been left with its pants down. Starting with the CHIPS act of 2022 and continuing with a slate of new chips bills currently being masticated on by congress, we have been hard at work funding and strategizing to bring back advanced chip making capabilities into the country, specifically the ones that only Taiwan can do otherwise.

We’ve been trying to onshore:

- Advanced die making technology (4nm dies and below)
- Packaging technology (putting the die chips in a nice plastic cocoon, and for AI chips, wiring the processor to its memory)
- Mature node chips
- Wafers

The die making foundries are being set up by TSMC in a giant multinational partnership being built out in Arizona, and by Intel attempting to open up its chip foundries to other players in the space. Despite some commonly shared news to the otherwise, TSMC’s Arizona plant is actually proceeding on plan. The Intel foundries have struggled to find customers so far, as customers would be competitors of their chip-design business, and also it seems their would-be customers don’t very much trust Intel.

Both of these are pretty giant companies that have been written heavily about. However, it seems that the key-stone bottleneck in making AI chips fully on American soil is actually the packaging. That’s what I’ll be exploring more deeply in this piece.

Somehow, China seems to be in a less resolvable manufacturing position for once. Their path towards attaining EUV lithography, the technique that does the actual printing of the super duper tiny circuits, is still years out! Beijing wants working chips from a prototype machine by 2028, 2030 looks more realistic, and mass production is further off still. EUV lithography is currently only done by ASML machines and somehow is incredibly hard to get right. It involves lots of lasers and such.

So, with this being said, the US seems slated to win the race to independence from Taiwan, at least at a tiny American scale (with help from allies like the Netherlands, Japan and Korea, who make many of the machines and materials). China has us crushed in volume nearly everywhere outside the most advanced chips, including packaging, memory, and getting super good at creating non-tiny chips, known as mature node chips.

## Packaging

TSMC’s Arizona dies are already churning out product, and as of now every one of them gets flown back to Taiwan to get packaged. (Intel packages its own chips in New Mexico and Malaysia.) This is because there’s nowhere in the US that can package them yet. The Amkor plant in Arizona is the first big piece, with TSMC planning its own packaging plant there too.

![Amkor Technology breaks ground on $7 billion semiconductor packaging  facility near TSMC](https://substackcdn.com/image/fetch/$s_!3Egl!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F5116ddfa-b925-460c-bf34-958b317fe5d4_880x496.png)

![Amkor Technology increases Arizona semiconductor campus investment to $12bn](https://substackcdn.com/image/fetch/$s_!ktty!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F6243dfbc-aad4-4d8e-8c9f-3ec6fb96754c_800x533.jpeg)

Amkor’s on track to finish in 2028. For such an important part of the onshoring of chip tech, its journey, and slips, are getting surprisingly little chatter. Amkor is an American company with Korean roots (the name is America + Korea) that concentrates on this one part of the process, and they also are scaling out packaging in Korea. However, flying the dies back to Korea also will be inefficient, though in a Taiwan crisis Korea would be a lifeline.

The company itself is also struggling. For such a keystone part of the buildout its stock is remarkably unimpressive, as AI’s appetite for memory chips has squeezed smartphone production, and packaging smartphone chips is the business that was supposed to pay for the AI packaging buildout.

They also have had execution issues, like trying to locate their plant too close to residences and having to move it.

https://www.change.org/p/stop-amkor-semiconductor-packaging-plant-in-vistancia

This is the first time I’ve looked into an environmental review issue and found that yes, in fact, it’s good that in the US people have the power to push out big manufacturing further away from population centers. I do think it was too close for comfort.

### China’s got an Optics Problem

China’s long-term problem is optics. Every chip is printed by shining light through a stencil of the circuit and shrinking the image onto silicon through a lens, and the lens is the hard part. China can build these lenses for older chips, but not the top-end lens behind every advanced chip it makes today. One German company, Zeiss, makes those lenses, and it sells them only to ASML. The FT reported that China’s flagship homegrown machine runs on secondhand Zeiss lenses picked up in China’s gray market.

The next generation of machines, EUV, is even further off. EUV will be needed for matching the current generation of chips. It swaps the lens for mirrors in a vacuum (also made by Zeiss) and needs a light source about 15 times stronger than anything China has shown. So China is stuck squeezing 7nm and 5nm chips out of ASML machines it bought years ago, at higher cost and lower yield, and most forecasts don’t see a viable homegrown replacement until the 2030s. That’s why Washington is now fighting with the Dutch over whether ASML can keep servicing those machines. China can throw money at factories and memory, but money doesn’t make a lens.

### Summary

As far as the risk to the USA of a Chinese Taiwan, chip manufacturing is at the top. The US has made impressive progress in a short time of bringing new manufacturing into the US, especially in Arizona and Texas, but also in Indiana and NY State(!). One weak link of the process at this point is packaging the semiconductors, and that’s been getting done mostly by a smaller company, Amkor, that is not executing amazingly, but the work is getting done, and if and when Taiwan does fall, companies like Amkor might turn into overnight heavyweight centerpieces of the American economy.
