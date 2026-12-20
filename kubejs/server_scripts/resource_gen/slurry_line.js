
ServerEvents.recipes((event) => {
    const id = global.id;

    //grout creation
    event.recipes.gtceu
        .large_stone_barrel(id('grout'))
        .inputFluids('minecraft:water 1000')
        .itemInputs('1x exnihilosequentia:crushed_dripstone', '1x exnihilosequentia:crushed_calcite')
        .outputFluids('gtceu:grout 1000')
        .duration(200);

    const slurryProcessing = [
        { t1: 'andesite', ore: 'sphalerite', t1byproduct: 'cadmium', t2: 'asurine', t2byproduct: ['gallium','zinc']},
        { t1: 'basalt', ore: 'pyrite', t1byproduct: 'antimony', t2: 'scoria', t2byproduct: ['magnesia','obsidian']},
        { t1: 'blackstone', ore: 'goethite', t1byproduct: 'nickel', t2: 'veridium', t2byproduct: ['lead','malachite']},
        { t1: 'deepslate', ore: 'chalcocite', t1byproduct: 'silver', t2: 'scorchia', t2byproduct: ['biotite','mica']},
        { t1: 'diorite', ore: 'chalcopyrite', t1byproduct: 'cobalt', t2: 'ochrum', t2byproduct: ['gold','electrum']},
        { t1: 'granite', ore: 'cassiterite', t1byproduct: 'bismuth', t2: 'limestone', t2byproduct: ['talc','quartz_sand']},
        { t1: 'tuff', ore: 'hematite', t1byproduct: 'calcium', t2: 'crimsite', t2byproduct: ['redstone','iron']}
    ]

    slurryProcessing.forEach((material) => {
        const {t1,ore,t1byproduct,t2,t2byproduct} = material;

        //t1 slurry creation
        event.recipes.gtceu
            .large_stone_barrel(id(`${t1}_slurry`))
            .inputFluids('gtceu:grout 750','minecraft:water 250')
            .itemInputs(`1x exnihilosequentia:crushed_${t1}`)
            .outputFluids(`gtceu:${t1}_slurry_t1 1000`)
            .duration(200);

        //t1 slurry decomposition
        event.recipes.gtceu
            .primitive_slurry_strainer(id(`${t1}_slurry_decomposition_flint`))
            .inputFluids(`gtceu:${t1}_slurry_t1 1000`)
            .chancedInput('1x exnihilosequentia:flint_mesh', 10, 0)
            .chancedOutput(`1x gtceu:${t1}_residue_dust`, 5000, 0)
            .chancedOutput(`1x gtceu:${ore}_dust`, 5000, 0)
            .chancedOutput(`1x gtceu:${t1byproduct}_dust`, 1000, 0)
            .outputFluids(`minecraft:water 125`)
            .duration(240);

        event.recipes.gtceu
            .primitive_slurry_strainer(id(`${t1}_slurry_decomposition_iron`))
            .inputFluids(`gtceu:${t1}_slurry_t1 1000`)
            .chancedInput('1x exnihilosequentia:iron_mesh', 10, 0)
            .chancedOutput(`1x gtceu:${t1}_residue_dust`, 7500, 0)
            .chancedOutput(`1x gtceu:${ore}_dust`, 7500, 0)
            .chancedOutput(`1x gtceu:${t1byproduct}_dust`, 2000, 0)
            .outputFluids(`minecraft:water 125`)
            .duration(240);

        event.recipes.gtceu
            .steam_slurry_strainer(id(`${t1}_slurry_decomposition_flint`))
            .inputFluids(`gtceu:${t1}_slurry_t1 1000`)
            .chancedInput('1x exnihilosequentia:flint_mesh', 10, 0)
            .chancedOutput(`1x gtceu:${t1}_residue_dust`, 5000, 0)
            .chancedOutput(`1x gtceu:${ore}_dust`, 5000, 0)
            .chancedOutput(`1x gtceu:${t1byproduct}_dust`, 1000, 0)
            .outputFluids(`minecraft:water 125`)
            .duration(240)
            .EUt(GTValues.VHA[GTValues.LV]);

        event.recipes.gtceu
            .steam_slurry_strainer(id(`${t1}_slurry_decomposition_iron`))
            .inputFluids(`gtceu:${t1}_slurry_t1 1000`)
            .chancedInput('1x exnihilosequentia:iron_mesh', 10, 0)
            .chancedOutput(`1x gtceu:${t1}_residue_dust`, 7500, 0)
            .chancedOutput(`1x gtceu:${ore}_dust`, 7500, 0)
            .chancedOutput(`1x gtceu:${t1byproduct}_dust`, 2000, 0)
            .outputFluids(`minecraft:water 125`)
            .duration(240)
            .EUt(GTValues.VHA[GTValues.LV]);

        event.recipes.gtceu
            .electric_slurry_strainer(id(`${t1}_slurry_decomposition_flint`))
            .inputFluids(`gtceu:${t1}_slurry_t1 1000`)
            .chancedInput('1x exnihilosequentia:flint_mesh', 10, 0)
            .chancedOutput(`1x gtceu:${t1}_residue_dust`, 7500, 0)
            .chancedOutput(`1x gtceu:${ore}_dust`, 7500, 0)
            .chancedOutput(`1x gtceu:${t1byproduct}_dust`, 2000, 0)
            .outputFluids(`minecraft:water 125`)
            .duration(180)
            .EUt(GTValues.VA[GTValues.ULV]);

        event.recipes.gtceu
            .electric_slurry_strainer(id(`${t1}_slurry_decomposition_iron`))
            .inputFluids(`gtceu:${t1}_slurry_t1 1000`)
            .chancedInput('1x exnihilosequentia:iron_mesh', 10, 0)
            .chancedOutput(`1x gtceu:${t1}_residue_dust`, 10000, 0)
            .chancedOutput(`1x gtceu:${ore}_dust`, 10000, 0)
            .chancedOutput(`1x gtceu:${t1byproduct}_dust`, 3000, 0)
            .outputFluids(`minecraft:water 125`)
            .duration(180)
            .EUt(GTValues.VA[GTValues.ULV]);

        //t2 creation
        event.recipes.gtceu
            .fluid_solidifier(id(`${t1}_to_${t2}_transformation`))
            .inputFluids('minecraft:lava 50')
            .itemInputs(`gtceu:${t1}_residue_dust`)
            .itemOutputs(`create:${t2}`)
            .duration(160)
            .EUt(GTValues.VHA[GTValues.LV]);

        //t2 dust
        event.recipes.gtceu
            .macerator(id(`${t2}_maceration`))
            .itemInputs(`create:${t2}`)
            .itemOutputs(`gtceu:${t2}_dust`)
            .duration(200)
            .EUt(GTValues.VHA[GTValues.LV]);

        //t2 slurry creation
        event.recipes.gtceu
            .large_stone_barrel(id(`${t2}_slurry`))
            .inputFluids('gtceu:grout 500','minecraft:water 500')
            .itemInputs(`1x gtceu:${t2}_dust`)
            .outputFluids(`gtceu:${t2}_slurry_t2 1000`)
            .duration(200);

        //t2 slurry decomp
        event.recipes.gtceu
            .steam_slurry_strainer(id(`${t2}_slurry_decomposition_iron`))
            .inputFluids(`gtceu:${t2}_slurry_t2 1000`)
            .chancedInput('1x exnihilosequentia:iron_mesh', 15, 0)
            .chancedOutput(`1x #forge:dusts/${t2byproduct[0]}`, 7500, 0)
            .chancedOutput(`1x gtceu:${t2byproduct[1]}_dust`, 2000, 0)
            .outputFluids(`minecraft:water 125`)
            .duration(320)
            .EUt(GTValues.VHA[GTValues.LV]);

        event.recipes.gtceu
            .electric_slurry_strainer(id(`${t2}_slurry_decomposition_iron`))
            .inputFluids(`gtceu:${t2}_slurry_t2 1000`)
            .chancedInput('1x exnihilosequentia:iron_mesh', 15, 0)
            .chancedOutput(`1x #forge:dusts/${t2byproduct[0]}`, 10000, 0)
            .chancedOutput(`1x gtceu:${t2byproduct[1]}_dust`, 3000, 0)
            .outputFluids(`minecraft:water 125`)
            .duration(240)
            .EUt(GTValues.VA[GTValues.ULV]);

    });

});