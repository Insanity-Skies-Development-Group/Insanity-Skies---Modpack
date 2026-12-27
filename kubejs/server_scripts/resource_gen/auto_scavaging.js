ServerEvents.recipes((event) => {
    const id = global.id;

    event.recipes.gtceu
        .auto_scavenger(id(`basic`))
        .chancedInput('kubejs:basic_scavenging_rod', 5, 0)
        .chancedOutput('kubejs:flint_shard', 2500, 0)
        .adjacentBlocks('minecraft:coarse_dirt')
        .duration(40);

    event.recipes.gtceu
        .auto_scavenger(id(`advanced`))
        .chancedInput('kubejs:scavenging_rod', 5, 0)
        .chancedOutput('minecraft:flint', 1250, 0)
        .adjacentBlocks('minecraft:coarse_dirt')
        .duration(20);

    event.recipes.gtceu//make kinetic
        .large_auto_scavenger(id(`flint`))
        .notConsumable('minecraft:coarse_dirt')
        .itemOutputs('minecraft:flint')
        .duration(100);


});