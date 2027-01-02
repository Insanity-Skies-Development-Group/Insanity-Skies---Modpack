ServerEvents.recipes((event) => {
    const id = global.id;

    event.recipes.gtceu
        .large_barrel(id('witch_water'))
        .itemInputs('2x exnihilosequentia:mycelium_spores', 'minecraft:bone_meal')
        .inputFluids('minecraft:water 1000')
        .outputFluids('exnihilosequentia:witch_water 1000')
        .duration(400);

    event.recipes.gtceu
        .large_barrel(id('mycelium_spores'))
        .itemInputs('minecraft:mud', 'minecraft:bone_meal')
        .inputFluids('exnihilosequentia:witch_water 200')
        .itemOutputs('exnihilosequentia:mycelium_spores')
        .duration(240);

    event.recipes.gtceu
        .large_barrel(id('mycelium_growth'))
        .itemInputs('exnihilosequentia:mycelium_spores', 'gtceu:plant_ball')
        .inputFluids('exnihilosequentia:witch_water 200')
        .itemOutputs('kubejs:mycelium_growth')
        .duration(160);

    event.recipes.gtceu
        .large_barrel(id('ripened_mycelium_spores'))
        .itemInputs('kubejs:mycelium_growth', 'minecraft:sugar')
        .inputFluids('exnihilosequentia:witch_water 200')
        .itemOutputs('kubejs:ripened_mycelium_spores')
        .duration(480);

});