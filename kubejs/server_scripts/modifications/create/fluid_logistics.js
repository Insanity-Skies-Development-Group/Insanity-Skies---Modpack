ServerEvents.recipes((event) => {
    const id = global.id;

    event.remove({mod: 'fluidlogistics'})
    
    event
        .shapeless('fluidlogistics:oscillating_steam_engine', [
            'create:steam_engine'
        ])
        .id('insanity_skies:shapeless/oscillating_steam_engine');

    event
        .shapeless('fluidlogistics:empty_fluid_schematic', [
            'minecraft:paper','#forge:dyes/orange'
        ])
        .id('insanity_skies:shapeless/empty_fluid_schematic');

    event
        .shapeless('fluidlogistics:package_list_filter', [
            'fluidlogistics:package_list_filter'
        ])
        .id('insanity_skies:shapeless/package_list_filter_clearing');
     
    event
        .shaped('fluidlogistics:package_list_filter', [
            'NWN'
        ],{
            N: 'gtceu:copper_nugget',
            W: '#minecraft:wool'
        })
        .id('insanity_skies:shaped/package_list_filter');

    event
        .shaped('1x fluidlogistics:smart_hopper', [
            'T', 
            'H',
            'F'
        ], {
            T: 'create:fluid_tank',
            H: 'minecraft:hopper',
            F: 'kubejs:fluid_contraption'
        })
        .id(`insanity_skies:shaped/smart_hopper`);

    event
        .shaped('fluidlogistics:fluid_transporter', [
            'CLC',
            'CFC'
        ], {
            C: 'gtceu:copper_plate',
            L: 'kubejs:logistic_contraption',
            F: 'fluidlogistics:smart_hopper'
        })
        .id(`insanity_skies:shaped/fluid_transporter`);

    event
        .shaped('2x fluidlogistics:fluid_hatch', [
            'CR', 
            'CH'
        ], {
            C: 'minecraft:copper_ingot',
            R: 'gtceu:rubber_plate',
            H: 'fluidlogistics:smart_hopper',
        })
        .id(`insanity_skies:shaped/fluid_hatch`);

    event
        .shaped('4x fluidlogistics:multi_fluid_tank', [
            'PTP',
            'T T',
            'PTP'
        ], {
            T: 'create:fluid_tank',
            P: 'gtceu:brass_plate'
        })
        .id('insanity_skies:shaped/multi_fluid_tank');

    event
        .shapeless('fluidlogistics:multi_fluid_tank', [
            'fluidlogistics:horizontal_multi_fluid_tank'
        ])
        .id('insanity_skies:shapeless/horizontal_multi_fluid_tank');

    event
        .shapeless('fluidlogistics:horizontal_multi_fluid_tank', [
            'fluidlogistics:multi_fluid_tank'
        ])
        .id('insanity_skies:shapeless/multi_fluid_tank');

    event
        .shaped('fluidlogistics:fluid_pump', [
            'SPC'
        ], {
            S: 'create:shaft',
            P: 'create:mechanical_pump',
            C: 'kubejs:fluid_contraption'
        })
        .id('insanity_skies:shaped/fluid_pump');

    event
        .shaped('1x fluidlogistics:redstone_fluid_valve', [
            'C',
            'P',
            'R'
        ], {
            R: 'gtceu:rubber_ring',
            P: 'create:fluid_pipe',
            C: 'kubejs:logistic_contraption'
        })
        .id('insanity_skies:shaped/redstone_fluid_valve');

    event
        .shaped('fluidlogistics:copper_schematicannon', [
            'SPL', 
            'PGP', 
            'ADA'
        ], {
            S: '#forge:string',
            P: 'gtceu:copper_plate',
            L: 'gtceu:copper_small_fluid_pipe',
            G: 'kubejs:fluid_contraption',
            A: 'create:andesite_alloy',
            D: 'minecraft:dispenser',
        })
        .id(`insanity_skies:shaped/copper_schematicannon`);

    event.recipes.create
        .mechanical_crafting('fluidlogistics:mechanical_fluid_gun', [
            'PRS',
            'ACA',
            'CFC',
            'GcG'
        ], {
            P: 'gtceu:copper_small_fluid_pipe',
            R: 'gtceu:rubber_ring',
            S: 'create:spout',
            A: 'create:andesite_alloy',
            C: 'gtceu:copper_plate',
            F: 'kubejs:fluid_contraption',
            G: 'create:cogwheel',
            c: 'create:copper_casing'
        })
        .id('insanity_skies:shaped/mechanical_fluid_gun');

    event
        .shaped('fluidlogistics:flow_meter', [
            ' F ', 
            'PSP' 
        ], {
            P: 'create:fluid_pipe',
            F: 'kubejs:fluid_contraption',
            S: 'create:speedometer'
        })
        .id(`insanity_skies:shaped/flow_meter`);

    event
        .shaped('fluidlogistics:faucet', [
            'PV', 
            'F ' 
        ], {
            P: 'gtceu:copper_plate',
            V: '#create:valve_handles',
            F: 'kubejs:fluid_contraption'
        })
        .id(`insanity_skies:shaped/faucet`);

    event
        .shapeless('fluidlogistics:smart_faucet', [
            'fluidlogistics:faucet', 'create:precision_mechanism'
        ])
        .id(`insanity_skies:shapeless/smart_faucet`);

    event
        .shaped('fluidlogistics:copper_basin', [
            'C C', 
            'ABA',
            'CAC' 
        ], {
            C: 'gtceu:copper_plate',
            A: 'create:andesite_alloy',
            B: 'create:basin'
        })
        .id(`insanity_skies:shaped/copper_basin`);

    event
        .shaped('fluidlogistics:copper_bucket', [
            'C C', 
            'ABA',
            'CAC' 
        ], {
            C: 'gtceu:copper_plate',
            A: 'create:andesite_alloy',
            B: 'minecraft:bucket'
        })
        .id(`insanity_skies:shaped/copper_bucket`);

});
