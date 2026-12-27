ServerEvents.recipes((event) => {

    event
        .shaped('2x toms_storage:ts.inventory_cable_connector', [
            ' SS', 
            'CFP', 
            ' SS'
        ], {
            S: '#minecraft:wooden_slabs',
            C: 'toms_storage:ts.inventory_cable',
            F: 'gtceu:wood_frame',
            P: 'create:precision_mechanism'
        })
        .id('insanity_skies:shaped/inventory_cable_connector');

    event
        .shaped('4x toms_storage:ts.trim', [
            'CSC', 
            'SWS', 
            'CSC'
        ], {
            C: 'gtceu:wood_plate',
            W: 'gtceu:wood_crate',
            S: '#minecraft:wooden_slabs',
        })
        .id('insanity_skies:shaped/trim');

    event
        .shaped('2x toms_storage:ts.inventory_hopper_basic', [
            'SCS', 
            'SLS', 
            ' H '
        ], {
            C: 'toms_storage:ts.inventory_cable',
            L: 'kubejs:logistic_contraption',
            S: '#minecraft:wooden_slabs',
            H: 'minecraft:hopper'
        })
        .id('insanity_skies:shaped/inventory_hopper_basic');

    event
        .shaped('2x toms_storage:ts.level_emitter', [
            ' E ', 
            'SLS', 
            'SCS'
        ], {
            C: 'toms_storage:ts.inventory_cable',
            L: 'kubejs:logistic_contraption',
            S: '#minecraft:wooden_slabs',
            E: 'create:electron_tube'
        })
        .id('insanity_skies:shaped/level_emitter');

    event
        .shaped('toms_storage:ts.inventory_proxy', [
            'SHS', 
            'TLT', 
            'SHS'
        ], {
            T: 'toms_storage:ts.trim',
            S: '#minecraft:wooden_slabs',
            L: 'kubejs:logistic_contraption',
            H: 'toms_storage:ts.inventory_hopper_basic'
        })
        .id('insanity_skies:shaped/inventory_proxy');

    event
        .shaped('toms_storage:ts.inventory_connector', [
            'SCS', 
            'SPS', 
            'SCS'
        ], {
            S: '#minecraft:wooden_slabs',
            P: 'toms_storage:ts.inventory_proxy',
            C: '#insanity:circuits/ulv_1'
        })
        .id('insanity_skies:shaped/inventory_connector');

    event
        .shaped('toms_storage:ts.storage_terminal', [
            'SSS', 
            'PLG', 
            'SSS'
        ], {
            S: '#minecraft:wooden_slabs',
            P: 'toms_storage:ts.inventory_proxy',
            L: 'minecraft:lantern',
            G: '#forge:glass'
        })
        .id('insanity_skies:shaped/storage_terminal');

    event
        .shaped('toms_storage:ts.crafting_terminal', [
            'LML', 
            'MTM', 
            'LML'
        ], {
            T: 'toms_storage:ts.storage_terminal',
            L: 'kubejs:logistic_contraption',
            M: 'create:mechanical_crafter'
        })
        .id('insanity_skies:shaped/crafting_terminal');

    event
        .shaped('toms_storage:ts.wireless_terminal', [
            'SES', 
            'STS', 
            'SCS'
        ], {
            S: '#minecraft:wooden_slabs',
            T: 'toms_storage:ts.crafting_terminal',
            C: '#insanity:circuits/ulv_1',
            E: 'create:transmitter'
        })
        .id('insanity_skies:shaped/wireless_terminal');
        
    event
        .shaped('toms_storage:ts.adv_wireless_terminal', [
            'SES', 
            'STS', 
            'SCS'
        ], {
            S: 'gtceu:steel_plate',
            T: 'toms_storage:ts.wireless_terminal',
            C: '#insanity:circuits/ulv_3',
            E: 'kubejs:ulv_emitter'
        })
        .id('insanity_skies:shaped/adv_wireless_terminal');

    event.replaceInput({ output: 'toms_storage:ts.item_filter' }, '#minecraft:wool', 'exnihilosequentia:string_mesh');
    event.replaceInput({ output: 'toms_storage:ts.polymorphic_item_filter' }, 'minecraft:diamond', 'gtceu:gallium_dust');

    let tsRemovals = [
        'trim', 'open_crate', 'inventory_proxy', 'adv_wireless_terminal', 'inventory_hopper_basic', 'level_emitter', 
        'inventory_cable_connector', 'inventory_connector', 'storage_terminal', 'crafting_terminal', 'wireless_terminal'
    ];

    tsRemovals.forEach((item) => {
        event.remove({ output: `toms_storage:ts.${item}` });
    });

});