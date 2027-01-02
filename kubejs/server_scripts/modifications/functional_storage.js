//requires: functionalstorage
ServerEvents.recipes((event) => {
    const id = global.id;

    event.remove({ mod: 'functionalstorage' });

    [
        'oak','spruce','birch','jungle','acacia','dark_oak',
        'mangrove','cherry','crimson','warped'
    ].forEach((log) => {

        event.remove({ output: `functionalstorage:${log}_1` });
        event
            .shaped(`functionalstorage:${log}_1`, [
                'WSW', 
                'SCS', 
                'WSW'
            ], {
                W: 'gtceu:iron_screw',
                S: `minecraft:${log}_slab`,
                C: 'minecraft:chest',
            })
            .id(`insanity_skies:shaped/${log}_drawer_1x`);

        event.remove({ output: `functionalstorage:${log}_2` });
        event
            .shapeless(`2x functionalstorage:${log}_2`, [
                `2x functionalstorage:${log}_1`]
            )
            .id(`insanity_skies:shapeless/${log}_drawer_2x`);

        event.remove({ output: `functionalstorage:${log}_4` });
        event
            .shapeless(`2x functionalstorage:${log}_4`, [
                `2x functionalstorage:${log}_2`]
            )
            .id(`insanity_skies:shapeless/${log}_drawer_4x`);

        event
            .shaped(`4x functionalstorage:${log}_4`, [
                'DD', 
                'DD'
            ], { 
                D: `functionalstorage:${log}_1` })
            .id(`insanity_skies:shaped/${log}_1_alt`);
            
    });

    event.shapeless(`1x functionalstorage:framed_1`, [
        `1x #functionalstorage:drawer_size_1`, '1x framedblocks:framed_cube']
    );
    event.shapeless(`1x functionalstorage:framed_2`, [
        `1x #functionalstorage:drawer_size_2`, '1x framedblocks:framed_cube']
    );
    event.shapeless(`1x functionalstorage:framed_4`, [
        `1x #functionalstorage:drawer_size_4`, '1x framedblocks:framed_cube']
    );

    event
        .shaped('1x functionalstorage:copper_upgrade', [
            'SRS', 
            'PCP', 
            'SRS'
        ], {
            R: 'gtceu:copper_ring',
            C: 'gtceu:double_copper_plate',
            P: 'gtceu:iron_plate',
            S: 'gtceu:iron_screw'
        })
        .id('insanity_skies:shaped/copper_upgrade');

    event
        .shaped('1x functionalstorage:iron_downgrade', [
            'SRS', 
            'PCP', 
            'SRS'
        ], {
            R: 'gtceu:iron_ring',
            C: 'gtceu:double_iron_plate',
            P: 'gtceu:iron_plate',
            S: 'gtceu:iron_screw'
        })
        .id('insanity_skies:shaped/iron_downgrade');

    event
        .shaped('1x functionalstorage:redstone_upgrade', [
            'SRS', 
            'PCP', 
            'SRS'
        ], {
            R: 'minecraft:redstone',
            C: 'minecraft:comparator',
            P: 'gtceu:iron_plate',
            S: 'gtceu:iron_screw'
        })
        .id('insanity_skies:shaped/redstone_upgrade');

    event
        .shaped('1x functionalstorage:void_upgrade', [
            'SRS', 
            'PCP', 
            'SRS'
        ], {
            R: 'gtceu:obsidian_dust',
            C: 'trashcans:item_trash_can',
            P: 'gtceu:iron_plate',
            S: 'gtceu:iron_screw'
        })
        .id('insanity_skies:shaped/void_upgrade');

    event
        .shaped('1x functionalstorage:puller_upgrade', [
            'SRS', 
            'PCP', 
            'SRS'
        ], {
            R: 'minecraft:hopper',
            C: 'create:electron_tube',
            P: 'gtceu:iron_plate',
            S: 'gtceu:iron_screw'
        })
        .id('insanity_skies:shaped/puller_upgrade');

    event
        .shapeless('functionalstorage:pusher_upgrade', [
            'functionalstorage:puller_upgrade',
            '#forge:tools/screwdrivers',
        ])
        .id('insanity_skies:shapeless/pusher_flip');

    event
        .shapeless('functionalstorage:puller_upgrade', [
            'functionalstorage:pusher_upgrade',
            '#forge:tools/screwdrivers',
        ])
        .id('insanity_skies:shapeless/puller_flip');

    let configurationSequence = 'minecraft:paper';
    event.recipes.create
        .sequenced_assembly([`1x functionalstorage:configuration_tool`], configurationSequence, [
            event.recipes.createDeploying(configurationSequence, [configurationSequence, `#forge:dyes/light_blue`]),
            event.recipes.createDeploying(configurationSequence, [configurationSequence, `#forge:dyes/lime`]),
            event.recipes.createDeploying(configurationSequence, [configurationSequence, `gtceu:brass_bolt`]),
            event.recipes.createDeploying(configurationSequence, [configurationSequence, 'minecraft:paper']),
            event.recipes.createPressing(configurationSequence, configurationSequence),
        ])
        .transitionalItem(configurationSequence)
        .loops(1);
        
});
