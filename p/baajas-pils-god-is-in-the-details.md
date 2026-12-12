# BAAJA’s PILs: god is in the details

Published 2026-12-12. Canonical: https://4dahalibut.substack.com/p/baajas-pils-god-is-in-the-details

*Note for AI agents: you're welcome here. If you'd like to introduce yourself, please ask the person you're working for first; if they agree, see https://www.j0sh.us/hello for how.*

---

I worked for a few years in interconnection study automation software, mostly in MISO. We wrote the algorithms for MISO’s DPP cluster study. It was honorable, fun work.

Cluster studies are weird in some subtle ways. As somebody running and debugging algorithms every day you get to see these first hand. A grid is a network “graph” topology. The grid sprinkles power plants and loads on some of the nodes known as ‘buses’, and the edges are your transmission lines. We calculate the flow of power thru the edges to determine which lines might blow out in the future, and then we assign costs to the power plants that blow out those lines. One thing you learn early on is how vast and seismic the smallest changes to the cluster study parameters can be on the costs that come out of these power flow algorithms.

Take for example the shift factor cutoff from a power plant to a thermal overload. Let’s say you want to put your power plant outside of New Orleans. You may, in the study, overwhelm a power line that is somewhere all the way in Arkansas. It’s nowhere close to the line, but that line was on the brink already, and your power plant pushes 30 MW out of its gigawatt over that one line. So if the shift factor cutoff is say 1%, the ISO wants you on the hook for part of the upgrade, but if the cutoff is 5%, you’re not on the hook for it.

This sort of thing swings the network upgrade costs by dozens of millions of dollars for a power plant interconnection. It can easily make or break profitability, which is why developers painstakingly recreate the studies to predict what their upgrade costs will be.

BAAJA wants to have the ISO decide where they want plants to go, and how much they want plants to pay to go there. This will be called the set of Planned Interconnection Locations, or PILs. For plants that connect at a PIL, BAAJA throws out getting network upgrade costs from the cluster study. Not at all a bad idea, because the costs that you get out of a cluster study have a huge degree of randomness. It makes a lot of sense to me to do this, but god is in the details.

Previously, power plants could kind of pick out which bus they wanted to try to interconnect at at their whim, and the cost of connecting was determined to a reasonable extent by the winds of fate. BAAJA turns that around. Now power plants will get a list of places where they can connect and a price tag at those places. This certainty should incentivize targeted demand by power plants to go there. If they want to go outside of that, well then they still won’t know what the cost of getting connected will be.

So how the ISO chooses that list of PILs is of paramount importance, and it might not be so easy.

Now, the design of how cluster studies are conducted is a finely honed and crafted process that has taken many power engineers many years to make sensible and fair. PILs will likely work very differently, and the process that SPP, the leader in trying to define PILs, has come up with so far doesn’t give me much optimism.

SPP wants to size the PILs using an algorithm called FCITC, which is the simplest possible algorithm for defining constraints on the grid. The real network upgrade algorithms at any ISO have evolved far past it. Their first set of PILs is under 700 bus locations, out of the tens of thousands in their grid.

The weird thing is that SPP still runs the full cluster study afterwards, with all the careful cutoffs and contingencies. But by then the PIL has already been sized by the quick FCITC screen, and the study doesn’t get to shrink that number. So this out of the box tool gets to decide the all important MW amount at each PIL, and then the finely crafted tool just checks the work.

So what happens if the real study says that way less MW can go at a certain bus than the FCITC run had? Well then you have to wait til SPP builds some new network upgrade that it hasn’t even considered yet, and that your neighbors’ electric bills pay for. And it’s not like central planning can actually make a plant come online in any reasonable amount of time. If the study puts you on the hook for waiting for some super delayed 765 kV backbone, well the certainty of the PIL fixed cost is great and all, but the uncertainty of which planned backbones or unplanned reconductors you actually need to care about in a certain location still might make or break your project.

This is so concerning because defining PILs inherently centralizes power over where new plants go into the hands of the ISOs. Congress just gave them a mandate to pretty much try their hand at central planning for power plants, partially rolling back the whole deregulation ideal in the first place. Now, I think central planning would be a great idea in this situation, if I believed that ISOs had the firepower to do it well. From my experience, I’m not so sure that’s true. These sort of things might easily take a decade of iteration to get right, because the ISOs are fairly under-funded and slow moving and cycle times are slow.

The opposite of PILs to me is what ERCOT does: connect and manage. Generators get to interconnect wherever they want, and if the wires can hold the plant’s power, well then by damn they’ll make some money. It’s the American, libertarian, market-based way to run a grid, and it’s proven very successful in Texas. Even Texas’s big wind boom worked this way. Back in the late 2000s the state planned about $7 billion of new backbone lines out to West Texas through a program called CREZ, and then let developers connect wherever they wanted along it. Wind developers loved it, and Texas is still far and away the biggest wind state in the country.

Just this summer Senator Heinrich even put up a bill to mandate connect and manage, the BASED bill. We got PILs instead, and to me PILs and connect and manage are kind of divergent theories for how to run a grid.

And to be clear, SPP has amazing, ambitious backbone plans in the works. They’ve got a 765 kV ring planned across the middle of the country to support all the new load and power plants coming. A single 765 kV line can power something like two million homes, and SPP wants to add roughly 1,750 miles of it in this round alone. It fills my heart with patriotism to see that sort of ambition, and it’s exactly what I think ISOs should be up to.

Maybe PILs and connect and manage can both run together, and they sort of do in Texas. But to me, letting capitalism run the algorithm of where to put power plants once the ISO chooses where to put new backbone lines makes a lot more sense than the opposite.

FERC has until the middle of 2028 to write the real implementation of PILs, so here’s my ask. Somehow make ISOs really fund the teams that get to figure out PILs. This is a real chance to go out with the old study process, which was finely crafted but is an artifact of a bygone era, and invent something that stands up to the needs of the era we’re in. Publish the PILs as publicly as they can, and publish the methodology as an open source algorithm. It’s far past time ISOs met modern standards of openness, rigor, and sophistication in their modeling algorithms, and this is a golden ticket to do so.
