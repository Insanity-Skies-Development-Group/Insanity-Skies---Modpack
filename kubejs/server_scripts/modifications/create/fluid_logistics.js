ServerEvents.recipes((event) => {
    const id = global.id;

    // Temp for Pre-Alpha 1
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

});
