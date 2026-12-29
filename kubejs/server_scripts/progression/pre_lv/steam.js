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



    event.recipes.create
        .mechanical_crafting('gtceu:lp_steam_solid_boiler',[
            'BPSPB',
            'PTITP',
            'STCTS',
            'PFIFP',
            'BPSPB'
        ],{
            B: 'gtceu:bronze_brick_casing',
            P: 'gtceu:bronze_plate',
            S: 'gtceu:bronze_small_fluid_pipe',
            T: 'create:fluid_tank',
            I: 'gtceu:bronze_tiny_fluid_pipe',
            C: 'kubejs:pneumatic_contraption',
            F: 'minecraft:furnace',
        })
        .id('insanity_skies:mechanical_crafting/lp_steam_solid_boiler');

    event.recipes.create
        .mechanical_crafting('gtceu:hp_steam_solid_boiler',[
            'BPSPB',
            'PTITP',
            'STCTS',
            'PFIFP',
            'BPSPB'
        ],{
            B: 'gtceu:steel_brick_casing',
            P: 'gtceu:gray_iron_plate',
            S: 'gtceu:tin_alloy_small_fluid_pipe',
            T: 'create:fluid_tank',
            I: 'gtceu:tin_alloy_tiny_fluid_pipe',
            C: 'kubejs:hydraulic_contraption',
            F: 'minecraft:furnace',
        })
        .id('insanity_skies:mechanical_crafting/hp_steam_solid_boiler');

    event.recipes.create
        .mechanical_crafting('gtceu:hp_steam_liquid_boiler',[
            'BPSPB',
            'PTCTP',
            'SOTOS',
            'PTCTP',
            'BPSPB'
        ],{
            B: 'gtceu:steel_brick_casing',
            P: 'gtceu:gray_iron_plate',
            S: 'gtceu:tin_alloy_small_fluid_pipe',
            T: 'fluidlogistics:multi_fluid_tank',
            C: 'kubejs:hydraulic_contraption',
            O: 'minecraft:furnace',
        })
        .id('insanity_skies:mechanical_crafting/hp_steam_liquid_boiler');

    event.recipes.create
        .mechanical_crafting('gtceu:lp_steam_furnace',[
            'BPTPB',
            'PRCRP',
            'TSFST',
            'PRCRP',
            'BPTPB'
        ],{
            B: 'gtceu:bronze_brick_casing',
            P: 'gtceu:bronze_plate',
            T: 'gtceu:bronze_tiny_fluid_pipe',
            R: 'gtceu:bronze_rod',
            S: 'gtceu:bronze_small_fluid_pipe',
            F: 'minecraft:furnace',
            C: 'kubejs:pneumatic_contraption',
        })
        .id('insanity_skies:mechanical_crafting/lp_steam_furnace');

    event.recipes.create
        .mechanical_crafting('gtceu:lp_steam_forge_hammer',[
            'BPTPB',
            'PRCRP',
            'gGMGg',
            'PRDRP',
            'BPTPB'
        ],{
            B: 'gtceu:bronze_brick_casing',
            P: 'gtceu:bronze_plate',
            T: 'gtceu:bronze_tiny_fluid_pipe',
            R: 'gtceu:bronze_rod',
            g: 'gtceu:small_bronze_gear',
            G: 'gtceu:bronze_gear',
            M: 'create:mechanical_press',
            C: 'kubejs:pneumatic_contraption',
            D: 'create:depot'
        })
        .id('insanity_skies:mechanical_crafting/lp_steam_forge_hammer')

    event.recipes.create
        .mechanical_crafting('gtceu:lp_steam_macerator',[
            'BPTPB',
            'PGCGP',
            'SgMgS',
            'PGCGP',
            'BPTPB'
        ],{
            B: 'gtceu:bronze_brick_casing',
            P: 'gtceu:bronze_plate',
            T: 'gtceu:bronze_tiny_fluid_pipe',
            G: 'gtceu:bronze_gear',
            g: 'gtceu:small_bronze_gear',
            S: 'gtceu:bronze_screw',
            M: 'create:millstone',
            C: 'kubejs:pneumatic_contraption',
        })
        .id('insanity_skies:mechanical_crafting/lp_steam_macerator')

    event.recipes.create
        .mechanical_crafting('gtceu:lp_steam_extractor',[
            'BPTPB',
            'PRCRP',
            'gGMGg',
            'PRbRP',
            'BPTPB'
        ],{
            B: 'gtceu:bronze_brick_casing',
            P: 'gtceu:bronze_plate',
            T: 'gtceu:bronze_tiny_fluid_pipe',
            R: 'gtceu:bronze_rod',
            C: 'kubejs:pneumatic_contraption',
            g: 'gtceu:small_bronze_gear',
            G: 'gtceu:bronze_gear',
            M: 'create:mechanical_press',
            b: 'create:basin'
        })
        .id('insanity_skies:mechanical_crafting/lp_steam_extractor')

    event.recipes.create
        .mechanical_crafting('gtceu:lp_steam_alloy_smelter',[
            'BPTPB',
            'PgMgP',
            'TCbCT',
            'PRURP',
            'BPTPB'
        ],{
            B: 'gtceu:bronze_brick_casing',
            P: 'gtceu:bronze_plate',
            g: 'gtceu:small_bronze_gear',
            M: 'create:mechanical_mixer',
            T: 'gtceu:bronze_tiny_fluid_pipe',
            b: 'create:basin',
            R: 'gtceu:bronze_rod',
            U: 'createlowheated:basic_burner',
            C: 'kubejs:pneumatic_contraption',
        })
        .id('insanity_skies:mechanical_crafting/lp_steam_alloy_smelter')

    event.recipes.create
        .mechanical_crafting('gtceu:lp_steam_compressor',[
            'BPgPB',
            'PRGRP',
            'TCMCT',
            'PRGRP',
            'BPgPB'
        ],{
            B: 'gtceu:bronze_brick_casing',
            P: 'gtceu:bronze_plate',
            g: 'gtceu:small_bronze_gear',
            R: 'gtceu:bronze_rod',
            G: 'gtceu:bronze_gear',
            T: 'gtceu:bronze_tiny_fluid_pipe',
            M: 'create:mechanical_press',
            C: 'kubejs:pneumatic_contraption',
        })
        .id('insanity_skies:mechanical_crafting/lp_steam_compressor')

    event.recipes.create
        .mechanical_crafting('gtceu:hp_steam_furnace',[
            'BPTPB',
            'PRCRP',
            'TSFST',
            'PRCRP',
            'BPTPB'
        ],{
            B: 'gtceu:steel_brick_casing',
            P: 'gtceu:gray_iron_plate',
            T: 'gtceu:tin_alloy_tiny_fluid_pipe',
            R: 'gtceu:gray_iron_rod',
            C: 'kubejs:hydraulic_contraption',
            S: 'gtceu:tin_alloy_small_fluid_pipe',
            F: 'minecraft:furnace',
        })
        .id('insanity_skies:mechanical_crafting/hp_steam_furnace')

    event.recipes.create
        .mechanical_crafting('gtceu:hp_steam_forge_hammer',[
            'BPTPB',
            'PRCRP',
            'gGMGg',
            'PRDRP',
            'BPTPB'
        ],{
            B: 'gtceu:steel_brick_casing',
            P: 'gtceu:gray_iron_plate',
            T: 'gtceu:tin_alloy_tiny_fluid_pipe',
            R: 'gtceu:gray_iron_rod',
            C: 'kubejs:hydraulic_contraption',
            g: 'gtceu:small_gray_iron_gear',
            G: 'gtceu:gray_iron_gear',
            M: 'create:mechanical_press',
            D: 'create:depot'
        })
        .id('insanity_skies:mechanical_crafting/hp_steam_forge_hammer')

    event.recipes.create
        .mechanical_crafting('gtceu:hp_steam_macerator',[
            'BPTPB',
            'PGCGP',
            'SgMgS',
            'PGCGP',
            'BPTPB'
        ],{
            B: 'gtceu:steel_brick_casing',
            P: 'gtceu:gray_iron_plate',
            T: 'gtceu:tin_alloy_tiny_fluid_pipe',
            G: 'gtceu:gray_iron_gear',
            g: 'gtceu:small_gray_iron_gear',
            C: 'kubejs:hydraulic_contraption',
            S: 'gtceu:gray_iron_screw',
            M: 'create:millstone',
        })
        .id('insanity_skies:mechanical_crafting/hp_steam_macerator')

    event.recipes.create
        .mechanical_crafting('gtceu:hp_steam_extractor',[
            'BPTPB',
            'PRCRP',
            'gGMGg',
            'PRbRP',
            'BPTPB'
        ],{
            B: 'gtceu:steel_brick_casing',
            P: 'gtceu:gray_iron_plate',
            T: 'gtceu:tin_alloy_tiny_fluid_pipe',
            R: 'gtceu:gray_iron_rod',
            C: 'kubejs:hydraulic_contraption',
            g: 'gtceu:small_gray_iron_gear',
            G: 'gtceu:gray_iron_gear',
            M: 'create:mechanical_press',
            b: 'create:basin'
        })
        .id('insanity_skies:mechanical_crafting/hp_steam_extractor')

    event.recipes.create
        .mechanical_crafting('gtceu:hp_steam_alloy_smelter',[
            'BPTPB',
            'PgMgP',
            'TCbCT',
            'PRURP',
            'BPTPB'
        ],{
            g: 'gtceu:small_gray_iron_gear',
            M: 'create:mechanical_mixer',
            b: 'create:basin',
            U: 'createlowheated:basic_burner',
            B: 'gtceu:steel_brick_casing',
            P: 'gtceu:gray_iron_plate',
            T: 'gtceu:tin_alloy_tiny_fluid_pipe',
            R: 'gtceu:gray_iron_rod',
            C: 'kubejs:hydraulic_contraption',
        })
        .id('insanity_skies:mechanical_crafting/hp_steam_alloy_smelter')

    event.recipes.create
        .mechanical_crafting('gtceu:hp_steam_compressor',[
            'BPgPB',
            'PRGRP',
            'TCMCT',
            'PRGRP',
            'BPgPB'
        ],{
            B: 'gtceu:steel_brick_casing',
            P: 'gtceu:gray_iron_plate',
            g: 'gtceu:small_gray_iron_gear',
            R: 'gtceu:gray_iron_rod',
            G: 'gtceu:gray_iron_gear',
            T: 'gtceu:tin_alloy_tiny_fluid_pipe',
            C: 'kubejs:hydraulic_contraption',
            M: 'create:mechanical_press',
        })
        .id('insanity_skies:mechanical_crafting/hp_steam_compressor')


    event.recipes.create
        .mechanical_crafting('gtceu:hp_steam_blaster',[
            'BPTPB',
            'PRCRP',
            'TSFST',
            'PRCRP',
            'BPTPB'
        ],{
            B: 'gtceu:steel_brick_casing',
            P: 'gtceu:gray_iron_plate',
            T: 'gtceu:tin_alloy_tiny_fluid_pipe',
            R: 'gtceu:gray_iron_rod',
            C: 'kubejs:hydraulic_contraption',
            S: 'gtceu:tin_alloy_small_fluid_pipe',
            F: 'gtceu:lp_steam_furnace',
        })
        .id('insanity_skies:mechanical_crafting/hp_steam_blaster')

});
