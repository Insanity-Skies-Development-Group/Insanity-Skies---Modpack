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
        .shaped('1x fluidlogistics:fluid_transporter', [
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
        .shapeless('1x fluidlogistics:multi_fluid_tank', [
            'fluidlogistics:horizontal_multi_fluid_tank'
        ])
        .id('insanity_skies:shapeless/horizontal_multi_fluid_tank');

    event
        .shapeless('1x fluidlogistics:horizontal_multi_fluid_tank', [
            'fluidlogistics:multi_fluid_tank'
        ])
        .id('insanity_skies:shapeless/multi_fluid_tank');

});
