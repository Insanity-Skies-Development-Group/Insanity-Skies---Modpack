ServerEvents.recipes((event) => {
    const id = global.id;

    event.remove({ type: 'gtceu:primitive_blast_furnace' });
    
    const Coals = global.CoalTypes;

    const coalTier = (tier) => {

        const coalValues = Coals[tier];
        if (!coalValues) return;

        const {
            material,
            defaultUseQuantity,
            durationModifier,
            blockVariant,
            ashType  
        } = coalValues;

        let materialTag = `#minecraft:${material}`;

        let blockTag = blockVariant == '' ? false : `#minecraft:${blockVariant}`;

        const primitiveBlastFurnaceRecipesIngot = (input,output,durationScaler,baseFuelQuantity) => {

            event.recipes.gtceu
                .primitive_blast_furnace(id(`${output}_from_${input}_via_${material}`))
                .itemInputs(`gtceu:${input}_ingot`)
                .itemInputs(`${baseFuelQuantity * defaultUseQuantity}x ${materialTag}`)
                .itemOutputs(`gtceu:${output}_ingot`)
                .itemOutputs(`${baseFuelQuantity * defaultUseQuantity}x gtceu:tiny_${ashType}_dust`)
                .duration(durationModifier * durationScaler);

            event.recipes.gtceu
                .primitive_blast_furnace(id(`${output}_block_from_${input}_via_${material}`))
                .itemInputs(`gtceu:${input}_block`)
                .itemInputs(`${baseFuelQuantity * defaultUseQuantity}x ${blockTag}`)
                .itemOutputs(`gtceu:${output}_block`)
                .itemOutputs(`${baseFuelQuantity * defaultUseQuantity * 2}x gtceu:${ashType}_dust`)
                .duration(8 * durationModifier * durationScaler);

            event.recipes.gtceu
                .large_pbf(id(`${output}_from_${input}_via_${material}`))
                .itemInputs(`16x gtceu:${input}_ingot`)
                .itemInputs(`${baseFuelQuantity * defaultUseQuantity}x ${blockTag}`)
                .itemOutputs(`16x gtceu:${output}_ingot`)
                .itemOutputs(`${baseFuelQuantity * defaultUseQuantity * 2}x gtceu:${ashType}_dust`)
                .duration(9 * durationModifier * durationScaler);

        }

        primitiveBlastFurnaceRecipesIngot('pig_iron','gray_iron',320,1);
        primitiveBlastFurnaceRecipesIngot('gray_iron','wrought_iron',480,2);

        const primitiveBlastFurnaceRecipesDust = (dust,durationScaler,baseFuelQuantity) => {

            event.recipes.gtceu
                .primitive_blast_furnace(id(`${dust}_ingot_from_dust_via_${material}`))
                .itemInputs(`gtceu:${dust}_dust`)
                .itemInputs(`${baseFuelQuantity * defaultUseQuantity}x ${materialTag}`)
                .itemOutputs(`gtceu:${dust}_ingot`)
                .itemOutputs(`${baseFuelQuantity * defaultUseQuantity}x gtceu:tiny_${ashType}_dust`)
                .duration(durationModifier * durationScaler);

            event.recipes.gtceu
                .primitive_blast_furnace(id(`${dust}_block_from_dust_via_${material}`))
                .itemInputs(`9x gtceu:${dust}_dust`)
                .itemInputs(`${baseFuelQuantity * defaultUseQuantity}x ${blockTag}`)
                .itemOutputs(`gtceu:${dust}_block`)
                .itemOutputs(`${baseFuelQuantity * defaultUseQuantity * 2}x gtceu:${ashType}_dust`)
                .duration(8 * durationModifier * durationScaler);

            event.recipes.gtceu
                .large_pbf(id(`${dust}_from_dust_via_${material}`))
                .itemInputs(`16x gtceu:${dust}_dust`)
                .itemInputs(`${baseFuelQuantity * defaultUseQuantity}x ${blockTag}`)
                .itemOutputs(`16x gtceu:${dust}_ingot`)
                .itemOutputs(`${baseFuelQuantity * defaultUseQuantity * 2}x gtceu:${ashType}_dust`)
                .duration(9 * durationModifier * durationScaler);

        }

        primitiveBlastFurnaceRecipesDust('bismuth_bronze',400,1);
        primitiveBlastFurnaceRecipesDust('potin',560,2);

        event.recipes.gtceu
            .primitive_blast_furnace(id(`tempering_glass_via_${material}`))
            .itemInputs(`minecraft:glass`)
            .itemInputs(`${1 * defaultUseQuantity}x ${materialTag}`)
            .itemOutputs(`gtceu:tempered_glass`)
            .itemOutputs(`${1 * defaultUseQuantity}x gtceu:tiny_${ashType}_dust`)
            .duration(durationModifier * 800);

        event.recipes.gtceu
            .large_pbf(id(`tempering_glass_via_${material}`))
            .itemInputs(`16x minecraft:glass`)
            .itemInputs(`${1 * defaultUseQuantity}x ${blockTag}`)
            .itemOutputs(`16x gtceu:tempered_glass`)
            .itemOutputs(`${1 * defaultUseQuantity * 2}x gtceu:${ashType}_dust`)
            .duration(9 * durationModifier * 800);

        const reinforcedBlastFurnaceRecipes = (input,output,durationScaler,baseFuelQuantity) => {

            event.recipes.gtceu
                .reinforced_blast_furnace(id(`${output}_from_${input}_via_${material}`))
                .itemInputs(`gtceu:${input}_ingot`)
                .itemInputs(`${baseFuelQuantity * defaultUseQuantity}x ${materialTag}`)
                .itemOutputs(`gtceu:${output}_ingot`)
                .itemOutputs(`${baseFuelQuantity * defaultUseQuantity}x gtceu:tiny_${ashType}_dust`)
                .duration(durationModifier * durationScaler);

            event.recipes.gtceu
                .reinforced_blast_furnace(id(`${output}_block_from_${input}_via_${material}`))
                .itemInputs(`gtceu:${input}_block`)
                .itemInputs(`${baseFuelQuantity * defaultUseQuantity}x ${blockTag}`)
                .itemOutputs(`gtceu:${output}_block`)
                .itemOutputs(`${baseFuelQuantity * defaultUseQuantity * 2}x gtceu:${ashType}_dust`)
                .duration(8 * durationModifier * durationScaler);

            event.recipes.gtceu
                .mega_bloomery(id(`${output}_from_${input}_via_${material}`))
                .itemInputs(`16x gtceu:${input}_ingot`)
                .itemInputs(`${baseFuelQuantity * defaultUseQuantity}x ${blockTag}`)
                .itemOutputs(`16x gtceu:${output}_ingot`)
                .itemOutputs(`${baseFuelQuantity * defaultUseQuantity * 2}x gtceu:${ashType}_dust`)
                .duration(9 * durationModifier * durationScaler);

        }

        reinforcedBlastFurnaceRecipes('wrought_iron','steel',900,2);

        const megaBloomeryRecipes = (input,output,durationScaler,baseFuelQuantity) => {

            if(material !== 'rich_coals') return

                event.recipes.gtceu
                    .mega_bloomery(id(`${output}_from_${input[0]}_via_${material}`))
                    .itemInputs(`16x gtceu:${input[0]}`)
                    .itemInputs(`8x gtceu:${input[1]}`)
                    .itemInputs(`${baseFuelQuantity * defaultUseQuantity}x ${blockTag}`)
                    .itemOutputs(`16x gtceu:${output}_ingot`)
                    .itemOutputs(`${baseFuelQuantity * defaultUseQuantity * 2}x gtceu:${ashType}_dust`)
                    .duration(9 * durationModifier * durationScaler);

        }

        megaBloomeryRecipes(['steel_ingot','carbon_dust'],'damascus_steel',2400,3);

    };

    coalTier('standard');
    coalTier('rich');

    event.replaceInput({ id: 'minecraft:blast_furnace' }, 'minecraft:iron_ingot', 'gtceu:iron_plate');
    event.replaceInput({ id: 'minecraft:blast_furnace' }, 'minecraft:smooth_stone', 'kubejs:reinforced_stone_bricks');

    event.remove({ id: 'gtceu:shapeless/potin_dust' });
    
    const noSmeltDustToIngot = (output) => {
        event.remove({ id: `gtceu:smelting/smelt_dust_${output}_to_ingot` });
    };
    noSmeltDustToIngot('potin');
    noSmeltDustToIngot('red_alloy');
    noSmeltDustToIngot('tin_alloy');

    const CreateMixing = (output, inputs, heat) => {
        const idOutput = String(output);
        const idConst = idOutput.split(':')[1];
        event.recipes.create
            .mixing(output, inputs)
            .heatRequirement(`${heat}`)
            .id(`insanity_skies:create_mixer/${idConst.split(',')[0]}`);
    };
    CreateMixing('2x gtceu:pig_iron_dust', ['2x gtceu:iron_dust', 'gtceu:charcoal_dust'], 'lowheated');
    CreateMixing('9x gtceu:potin_dust', ['6x gtceu:copper_dust', '2x gtceu:tin_dust', 'gtceu:lead_dust'], 'lowheated');
    CreateMixing('5x gtceu:bismuth_bronze_dust', ['4x gtceu:brass_dust', 'gtceu:bismuth_dust'], 'lowheated');
    CreateMixing('2x gtceu:tin_alloy_dust', ['gtceu:iron_dust', 'gtceu:tin_dust'], 'lowheated');

    ['brass', 'bronze', 'pig_iron', 'tin_alloy'].forEach((dust) => {
        event.blasting(`gtceu:${dust}_ingot`, `gtceu:${dust}_dust`).id(`insanity_skies:blasting/${dust}_dust_manual_only`);
    });

    event.recipes.gtceu
        .alloy_smelter(id('nickeled_gray_iron'))
        .itemInputs('7x gtceu:gray_iron_ingot', '1x gtceu:nickel_ingot')
        .itemOutputs('8x gtceu:nickeled_gray_iron_ingot')
        .duration(600)
        .EUt(GTValues.VH[GTValues.LV]);

});
