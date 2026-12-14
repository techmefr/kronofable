# La dernière cloche de Brumel

Original French solo discovery chapter, designed for 30–45 minutes including reading, deliberation and exploration. Duration is a design target, not a measured result. Play offline using the CLI described below. The finite scripted interpreter recognizes documented French action patterns; arbitrary language understanding and multiplayer are not implemented. No generated art or imported fictional content.

## Player introduction
Every evening, the bell of Brumel marks the safe crossing of its floodplain. Tonight, during the lantern market, it stays silent. The water is rising. Meet the residents, investigate, choose how to help and discover what your decisions leave behind.

## GM-only preparation (spoilers)
The signal mechanism is disconnected; the mill's relief channel has been obstructed by a merchant diverting supplies. The keeper has retreated into the tower after failing to fix it. The merchant is protecting winter stock, not an irredeemable enemy. The danger can be resolved by repairing the mechanism and opening the channel, or by organizing an evacuation. A more destructive emergency opening saves the residents but damages the mill. Withdrawal leaves the crisis unresolved.

Locations: square (start), bakery, mill, tower, riverbank. Three independent sources for the channel problem: bakery delivery note, mill inspection, riverbank inspection. Keeper knows the mechanism. Tools at mill. The bell can be repaired after inspecting the tower and obtaining tools or keeper's assistance. Do not expose undiscovered facts through hints.

The river advances on first-time consequential actions only, not travel, hints or repeated inspections. At the third milestone announce rising water; at the fifth announce immediate danger; reaching the sixth does not arbitrarily end the story, but restricts ordinary repair until the channel is opened. No HP. No forced timer. Finish with an explicit ending, then recap persistent consequences and stop.

## Commands
Run from the repository root:

    npm run adventure

Enter French action phrases or the exact commands displayed by the game. "aide", "journal", "quitter" are local controls. Save and resume by restarting the same command. Use KRONOFABLE_ADVENTURE_SAVE to choose a separate file. This is a separate playable CLI, not a replacement for the existing web demo.

## Evaluation
See tests/last-bell.test.ts for independent evidence routes, divergent endings, no combat requirement, repeat safety and replay. Human play and live-model evaluation remain pending.
