ServerEvents.recipes((event) => {
    const id = global.id;

    ['lp', 'hp'].forEach((SteamTier) => {
        [
            'solid_boiler','liquid_boiler','solar_boiler','extractor','macerator',
            'compressor','forge_hammer','furnace','alloy_smelter','rock_crusher','miner'
        ].forEach((SteamMachineType) => {
            let SteamHM_Removals = [
                'steam_machine_casing','steam_input_hatch','bronze_machine_casing',
                'steel_machine_casing','bronze_brick_casing','steel_brick_casing',
                'steam_oven','steam_grinder','charcoal_pile_igniter',
                `${SteamTier}_steam_${SteamMachineType}`
            ];
            SteamHM_Removals.forEach((remove) => {
                event.remove({ output: `gtceu:${remove}` });
                event.remove({ id: `gtceu:arc_furnace/arc_${remove}` });
                event.remove({ id: `gtceu:macerator/macerate_${remove}` });
            });
        });
    });

    event.recipes.create
        .mechanical_crafting('kubejs:pneumatic_contraption', [
            'TRPRT',
            'SNFNS',
            'TBLBT'
        ], {
            T: 'gtceu:bronze_tiny_fluid_pipe',
            N: 'gtceu:bronze_small_fluid_pipe',
            R: 'gtceu:bronze_rotor',
            P: 'minecraft:glass_pane',
            S: 'gtceu:bismuth_bronze_screw',
            F: 'kubejs:fluid_contraption',
            B: 'gtceu:bronze_plate',
            L: 'gtceu:bismuth_bronze_plate'
        })
        .id('insanity_skies:mechanical_crafter/pneumatic_contraption');

    event.recipes.create
        .mechanical_crafting('kubejs:hydraulic_contraption', [
            'TRPRT',
            'SNFNS',
            'TBLBT'
        ], {
            T: 'gtceu:tin_alloy_tiny_fluid_pipe',
            N: 'gtceu:tin_alloy_small_fluid_pipe',
            R: 'gtceu:gray_iron_rotor',
            P: 'minecraft:glass_pane',
            S: 'gtceu:nickeled_gray_iron_screw',
            F: 'kubejs:pneumatic_contraption',
            B: 'gtceu:gray_iron_plate',
            L: 'gtceu:nickeled_gray_iron_plate'
        })
        .id('insanity_skies:mechanical_crafter/hydraulic_contraption');

    event
        .shaped('2x gtceu:steam_machine_casing', [
            'PBP', 
            'PSP', 
            'PBP'
        ], {
            P: 'gtceu:bronze_plate',
            S: 'gtceu:bismuth_bronze_screw',
            B: 'minecraft:bricks'
        })
        .id('insanity_skies:shaped/steam_machine_casing');

    event
        .shaped('2x kubejs:high_steam_machine_casing', [
            'PBP', 
            'PSP', 
            'PBP'
        ], {
            P: 'gtceu:gray_iron_plate',
            S: 'gtceu:nickeled_gray_iron_screw',
            B: 'gtceu:firebricks'
        })
        .id('insanity_skies:shaped/high_steam_machine_casing');

    event
        .shaped('2x kubejs:refractory_machine_casing', [
            'PBP', 
            'PSP', 
            'PBP'
        ], {
            P: 'gtceu:wrought_iron_plate',
            S: 'gtceu:potin_screw',
            B: 'kubejs:refractory_heat_bricks'
        })
        .id('insanity_skies:shaped/refractory_machine_casing');

    event
        .shaped('1x gtceu:bronze_machine_casing', [
            'BPS', 
            'PFP', 
            'SPB'
        ], {
            P: 'gtceu:bronze_plate',
            S: 'gtceu:bismuth_bronze_screw',
            B: 'gtceu:bismuth_bronze_plate',
            F: 'gtceu:bronze_frame'
        })
        .id('insanity_skies:shaped/bronze_machine_casing');

    event
        .shaped('1x gtceu:steel_machine_casing', [
            'BPS', 
            'PFP', 
            'SPB'
        ], {
            P: 'gtceu:gray_iron_plate',
            S: 'gtceu:nickeled_gray_iron_screw',
            B: 'gtceu:nickeled_gray_iron_plate',
            F: 'gtceu:gray_iron_frame'
        })
        .id('insanity_skies:shaped/steel_machine_casing');

    event
        .shaped('1x gtceu:bronze_brick_casing', [
            'SPS', 
            'RBR'
        ], {
            P: 'gtceu:bronze_plate',
            S: 'gtceu:bismuth_bronze_screw',
            B: 'minecraft:bricks',
            R: 'gtceu:bronze_ring'
        })
        .id('insanity_skies:shaped/bronze_brick_casing');

    event
        .shaped('1x gtceu:steel_brick_casing', [
            'SPS', 
            'RBR'
        ], {
            P: 'gtceu:gray_iron_plate',
            S: 'gtceu:nickeled_gray_iron_screw',
            B: 'gtceu:firebricks',
            R: 'gtceu:gray_iron_ring'
        })
        .id('insanity_skies:shaped/steel_brick_casing');

});