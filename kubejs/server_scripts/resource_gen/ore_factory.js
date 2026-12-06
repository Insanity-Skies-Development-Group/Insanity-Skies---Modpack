
ServerEvents.recipes((event) => {
    const id = global.id;

    const Coals = global.CoalTypes;

    const coalTier = (tier) => {

        const coalValues = Coals[tier];
        if (!coalValues) return;

        const {
            material,
            defaultUseQuantity,
            durationModifier    
        } = coalValues;

        let materialTag = `#minecraft:${material}`;

            const primitiveProcessing = [
                { primary: 'hematite', secondary: 'magnetite' }, 
                { primary: 'chalcopyrite', secondary: 'pyrite' },
                { primary: 'sphalerite', secondary: 'zinc' },
                { primary: 'cassiterite', secondary: 'tin' },
                { primary: 'chalcocite', secondary: 'sulfur' }, 
                { primary: 'goethite', secondary: 'malachite' }, 
                { primary: 'pyrite', secondary: 'sulfur' }
            ];

            primitiveProcessing.forEach((byproduct) => {
                const {primary,secondary} = byproduct;

                // Chunk Processing
                event.recipes.gtceu
                    .primitive_ore_processing(id(`${primary}_crushed_ore_chunk_via_${material}`))
                    .itemInputs(`3x kubejs:${primary}_crushed_ore_chunk`)
                    .itemInputs(`${defaultUseQuantity * 2}x ${materialTag}`)
                    .inputFluids('minecraft:water 500')
                    .chancedOutput(`gtceu:${primary}_dust`, 9000, 0)
                    .chancedOutput(`gtceu:${secondary}_dust`, 1500, 0)
                    .duration(480 * durationModifier);

                // Ore Processing
                event.recipes.gtceu
                    .primitive_ore_processing(id(`crushed_${primary}_ore_via_${material}`))
                    .itemInputs(`gtceu:crushed_${primary}_ore`)
                    .itemInputs(`${defaultUseQuantity * 2}x ${materialTag}`)
                    .inputFluids('minecraft:water 500')
                    .itemOutputs(`gtceu:${primary}_dust`)
                    .chancedOutput(`gtceu:${primary}_dust`, 2500, 0)
                    .chancedOutput(`gtceu:${secondary}_dust`, 2500, 0)
                    .duration(400 * durationModifier);

                if (material === 'coals') {
                // Steam Variant
                event.recipes.gtceu
                    .steam_ore_processing(id(`crushed_${primary}_ore_via_${material}_coals`))
                    .itemInputs(`gtceu:crushed_${primary}_ore`)
                    .inputFluids('minecraft:water 500')
                    .itemOutputs(`gtceu:${primary}_dust`)
                    .chancedOutput(`gtceu:${primary}_dust`, 2500, 0)
                    .chancedOutput(`gtceu:${secondary}_dust`, 2500, 0)
                    .duration(320 * durationModifier)
                    .EUt(GTValues.VA[GTValues.LV]);
                }

            });

    };

    coalTier('poor');
    coalTier('standard');
    coalTier('rich');

});