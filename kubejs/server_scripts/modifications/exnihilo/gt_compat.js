ServerEvents.recipes((event) => {
    const id = global.id;

    [
        {rate: 20, item: 'minecraft:lava_bucket'},
        {rate: 10, item: 'minecraft:campfire'}
    ].forEach((heat) => {
        const {rate,item} = heat;

        [
            {water: 100, input: 'minecraft:cocoa_beans'},
            {water: 720, input: '#minecraft:leaves'},
            {water: 360, input: '#minecraft:saplings'},
            {water: 150, input: 'gtceu:wood_dust'},
            {water: 120, input: 'kubejs:plant_fibers'}
        ].forEach((recipe) => {
            const {water,input} = recipe;

            event.recipes.gtceu
                .large_crucible(id(`${input.split(':')[1]}_boosted_${item.split(':')[1]}`))
                .itemInputs(input)
                .notConsumable(item)
                .perTick(true)
                .outputFluids(`minecraft:water ${rate}`)
                .perTick(false)
                .duration(water / rate);

        });
    });

});