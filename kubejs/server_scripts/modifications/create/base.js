ServerEvents.recipes((event) => {
    const id = global.id;

    // Create Recipes
    event.recipes
        .shaped('kubejs:kinetic_contraption', [
            'ARA', 
            'SCS', 
            'ARA'
        ], {
            C: 'create:cogwheel',
            A: 'create:andesite_alloy',
            S: 'gtceu:small_iron_spring',
            R: 'gtceu:small_iron_gear'
        })
        .id('insanity_skies:shaped/kinetic_contraption');

    let fluidCont = 'gtceu:copper_plate';
    event.recipes.create
        .sequenced_assembly(['kubejs:fluid_contraption'], fluidCont, [
            event.recipes.createDeploying(fluidCont, [fluidCont, `gtceu:rubber_ring`]),
            event.recipes.createDeploying(fluidCont, [fluidCont, `gtceu:copper_tiny_fluid_pipe`]),
            event.recipes.createDeploying(fluidCont, [fluidCont, `gtceu:rubber_ring`]),
            event.recipes.createDeploying(fluidCont, [fluidCont, `gtceu:copper_tiny_fluid_pipe`]),
            event.recipes.createDeploying(fluidCont, [fluidCont, `gtceu:rubber_ring`]),
            event.recipes.createPressing(fluidCont, fluidCont),
            event.recipes.createDeploying(fluidCont, [fluidCont, `gtceu:copper_ring`]),
            event.recipes.createDeploying(fluidCont, [fluidCont, `gtceu:copper_rotor`]),
            event.recipes.createDeploying(fluidCont, [fluidCont, `gtceu:copper_screw`]),
            event.recipes.createPressing(fluidCont, fluidCont)
        ])
        .transitionalItem(fluidCont)
        .loops(1)
        .id('insanity_skies:sequenced_assembly/fluid_contraption');

    event.recipes
        .shaped(Item.of('create:item_vault'), [
            'SFS', 
            'FBF', 
            'SFS'
        ], {
            S: 'gtceu:iron_screw',
            B: 'minecraft:barrel',
            F: 'gtceu:iron_foil',
        })
        .id('insanity_skies:shaped/item_vault');

    event.recipes.create
        .mechanical_crafting('create:mechanical_arm', [
            'HAR', 
            ' R ', 
            'RN ', 
            'BPB', 
            'GCG'
        ], {
            G: 'create:cogwheel',
            B: 'gtceu:brass_plate',
            H: 'create:brass_hand',
            R: 'gtceu:brass_rod',
            N: 'gtceu:brass_ring',
            A: 'create:andesite_alloy',
            P: 'create:precision_mechanism',
            C: 'create:brass_casing',
        })
        .id('insanity_skies:shaped/mechanical_arm');

    event.recipes
        .shaped(Item.of('create:spout'), [
            'PMP', 
            'GCG', 
            'RIR'
        ], {
            G: 'minecraft:glass_pane',
            C: 'create:fluid_tank',
            P: 'gtceu:copper_plate',
            R: 'gtceu:rubber_ring',
            I: 'gtceu:copper_normal_fluid_pipe',
            M: 'kubejs:fluid_contraption'
        })
        .id('insanity_skies:shaped/spout');

    event.shapeless('2x create:shaft', ['#forge:tools/files', '1x create:andesite_alloy', '#forge:tools/saws']).id('insanity_skies:shapeless/shaft');

    event.recipes
        .shaped(Item.of('create:encased_chain_drive', 2), [
            'SN ', 
            'NCN', 
            ' NS'
        ], {
            S: 'create:shaft',
            C: 'create:andesite_casing',
            N: 'gtceu:iron_ring',
        })
        .id('insanity_skies:shaped/encased_chain_drive');

    event.recipes
        .shaped(Item.of('create:adjustable_chain_gearshift'), [
            'T', 
            'C'
        ], {
            C: 'create:encased_chain_drive',
            T: 'kubejs:kinetic_contraption',
        })
        .id('insanity_skies:shaped/adjustable_chain_gearshift');

    event.recipes
        .shaped(Item.of('create:gearshift'), [
            'RCG'
        ], {
            R: 'kubejs:kinetic_contraption',
            C: 'create:andesite_casing',
            G: 'create:cogwheel',
        })
        .id('insanity_skies:shaped/gearshift');

    event.recipes
        .shaped(Item.of('create:sequenced_gearshift'), [
            'RCG'
        ], {
            R: 'kubejs:logistic_contraption',
            C: 'create:brass_casing',
            G: 'create:cogwheel',
        })
        .id('insanity_skies:shaped/sequenced_gearshift');

    event.recipes
        .shaped(Item.of('create:depot'), [
            'APA', 
            'SCS'
        ], {
            P: 'gtceu:iron_plate',
            C: 'create:andesite_casing',
            A: 'create:andesite_alloy',
            S: 'gtceu:iron_screw',
        })
        .id('insanity_skies:shaped/depot');

    event.recipes
        .shaped('4x create:fluid_tank', [
            'PGP', 
            'GGG', 
            'PCP'
        ], {
            G: 'minecraft:glass_pane',
            C: 'create:copper_casing',
            P: 'gtceu:copper_plate',
        })
        .id('insanity_skies:shaped/fluid_tank');

    event.recipes
        .shaped(Item.of('create:weighted_ejector'), [
            'DPA', 
            'GCS'
        ], {
            G: 'create:cogwheel',
            A: 'create:andesite_alloy',
            P: 'minecraft:stone_pressure_plate',
            C: 'create:depot',
            S: 'create:shaft',
            D: 'gtceu:gold_plate',
        })
        .id('insanity_skies:shaped/weighted_ejector');

    event.recipes.create
        .mechanical_crafting('create:steam_engine', [
            'GSG', 
            ' A ', 
            'PMP', 
            'PCP'
        ], {
            G: 'gtceu:brass_ring',
            S: 'create:shaft',
            A: 'create:andesite_alloy',
            P: 'gtceu:copper_plate',
            C: 'create:copper_casing',
            M: 'kubejs:fluid_contraption'
        })
        .id('insanity_skies:mechanical_crafter/steam_engine');

    event
        .shaped(Item.of('create:andesite_casing'), [
            'PMP', 
            'AFA', 
            'PHP'
        ], {
            P: 'gtceu:wood_plate',
            M: '#forge:tools/mallets',
            A: 'create:andesite_alloy',
            F: 'gtceu:wood_frame',
            H: '#forge:tools/hammers',
        })
        .id('insanity_skies:shaped/andesite_casing');

    let and_case = 'gtceu:copper_frame';
    event.recipes.create
        .sequenced_assembly([`create:copper_casing`], and_case, [
            event.recipes.createDeploying(and_case, [and_case, `gtceu:copper_plate`]),
            event.recipes.createDeploying(and_case, [and_case, `gtceu:copper_tiny_fluid_pipe`]),
            event.recipes.createDeploying(and_case, [and_case, `gtceu:rubber_plate`]),
            event.recipes.createDeploying(and_case, [and_case, `gtceu:copper_tiny_fluid_pipe`]),
            event.recipes.createPressing(and_case, and_case),
        ])
        .transitionalItem(and_case)
        .loops(1)
        .id('insanity_skies:sequenced_assembly/copper_casing');

    let treated_frame = 'gtceu:treated_wood_frame';
    event.recipes.create
        .sequenced_assembly([`create:brass_casing`], treated_frame, [
            event.recipes.createDeploying(treated_frame, [treated_frame, `gtceu:treated_wood_plate`]),
            event.recipes.createDeploying(treated_frame, [treated_frame, `gtceu:brass_plate`]),
            event.recipes.createDeploying(treated_frame, [treated_frame, `gtceu:treated_wood_plate`]),
            event.recipes.createDeploying(treated_frame, [treated_frame, `gtceu:brass_screw`]),
            event.recipes.createPressing(treated_frame, treated_frame),
        ])
        .transitionalItem(treated_frame)
        .loops(2)
        .id('insanity_skies:sequenced_assembly/brass_casing');

    event
        .shaped(Item.of('create:piston_extension_pole', 3), [
            'P', 
            'A', 
            'P'
        ], {
            P: 'gtceu:wood_plate',
            A: 'create:andesite_alloy',
        })
        .id('insanity_skies:shaped/piston_extension_pole');

    event
        .shaped(Item.of('create:hand_crank'), [
            'BPA', 
            'GPM'
        ], {
            P: 'gtceu:wood_plate',
            M: '#forge:tools/mallets',
            A: 'create:andesite_alloy',
            B: 'gtceu:wood_screw',
            G: 'gtceu:wood_gear',
        })
        .id('insanity_skies:shaped/hand_crank');

    event
        .shaped(Item.of('create:mechanical_press'), [
            'PLP', 
            'GCG', 
            'AVA'
        ], {
            C: 'create:andesite_casing',
            P: 'gtceu:wood_plate',
            A: 'create:andesite_alloy',
            L: 'create:piston_extension_pole',
            G: 'gtceu:wood_gear',
            V: 'minecraft:anvil',
        })
        .id('insanity_skies:shaped/mechanical_press');

    event
        .shaped('gtceu:iron_buzz_saw_blade', [
            'FPS', 
            'PRP',
            'HPW'
        ], {
            H: '#forge:tools/hammers',
            W: '#gtceu:tools/crafting_wrenches',
            S: '#forge:tools/saws',
            F: '#forge:tools/files',
            P: 'gtceu:iron_plate',
            R: 'gtceu:iron_ring'
        })
        .id('insanity_skies:shaped/iron_buzz_saw_blade');

    event
        .shaped('create:mechanical_saw', [
            'MSW', 
            'ACA'
        ], {
            M: '#forge:tools/mallets',
            W: '#gtceu:tools/crafting_wrenches',
            S: 'gtceu:iron_buzz_saw_blade',
            C: 'create:andesite_casing',
            A: 'create:andesite_alloy',
        })
        .id('insanity_skies:shaped/mechanical_saw');

    event
        .shaped(Item.of('create:millstone'), [
            'WCM', 
            'GAG', 
            'SKS'
        ], {
            W: '#gtceu:tools/crafting_wrenches',
            M: '#forge:tools/mallets',
            C: 'create:chute',
            G: 'create:cogwheel',
            A: 'create:andesite_casing',
            S: '#forge:stone',
            K: 'kubejs:kinetic_contraption'
        })
        .id('insanity_skies:shaped/millstone');

    event.recipes.create
        .mechanical_crafting('create:crushing_wheel', [
            ' SSS ', 
            'SAMAS', 
            'SMFMS', 
            'SAMAS', 
            ' SSS '
        ], {
            S: '#forge:stone',
            A: 'create:andesite_casing',
            F: 'create:shaft',
            M: 'gtceu:wood_frame',
        })
        .id('insanity_skies:shaped/crushing_wheel');

    event
        .shaped('4x create:andesite_funnel', [
            'AKA', 
            'ARA'
        ], {
            R: 'gtceu:rubber_plate',
            A: 'create:andesite_alloy',
            K: 'kubejs:kinetic_contraption',
        })
        .id('insanity_skies:shaped/andesite_funnel');

    event
        .shaped('4x create:brass_funnel', [
            'PEP', 
            'RBR'
        ], {
            P: 'gtceu:brass_rod',
            R: 'gtceu:brass_rod',
            E: 'create:precision_mechanism',
            B: 'gtceu:rubber_plate',
        })
        .id('insanity_skies:shaped/brass_funnel');

    event
        .shaped('2x create:andesite_tunnel', [
            'FAF', 
            'FCF'
        ], {
            F: 'create:andesite_funnel',
            C: 'create:andesite_casing',
            A: 'create:andesite_alloy'
        })
        .id('insanity_skies:shaped/andesite_tunnel');

    event
        .shaped(Item.of('create:brass_tunnel', 4), [
            'FPF', 
            'FCF'
        ], {
            F: 'create:brass_funnel',
            C: 'create:brass_casing',
            P: 'create:precision_mechanism'
        })
        .id('insanity_skies:shaped/brass_tunnel');

    event
        .shaped('create:mechanical_drill', [
            'MDH', 
            'KCK', 
            'ASA'
        ], {
            M: '#forge:tools/mallets',
            H: '#forge:tools/hammers',
            S: 'create:shaft',
            C: 'create:andesite_casing',
            D: 'gtceu:iron_drill_head',
            A: 'create:andesite_alloy',
            K: 'kubejs:kinetic_contraption'
        })
        .id('insanity_skies:shaped/mechanical_drill');

    event
        .shaped('create:brass_hand', [
            'BBB', 
            'PPP', 
            'ARA'
        ], {
            B: 'gtceu:brass_bolt',
            P: 'gtceu:brass_plate',
            R: 'gtceu:zinc_ring',
            A: 'create:andesite_alloy',
        })
        .id('insanity_skies:shaped/brass_hand');

    event
        .shaped('create:deployer', [
            'KPK', 
            'SCS', 
            'AHA'
        ], {
            K: 'kubejs:kinetic_contraption',
            P: 'create:piston_extension_pole',
            S: 'create:shaft',
            A: 'create:andesite_alloy',
            C: 'create:andesite_casing',
            H: 'create:brass_hand',
        })
        .id('insanity_skies:shaped/deployer');

    event
        .shaped('8x create:fluid_pipe', [
            'FFF', 
            'FPF',
            'FFF'
        ], {
            P: 'gtceu:copper_large_fluid_pipe',
            F: 'gtceu:copper_foil',
        })
        .id('insanity_skies:shaped/fluid_pipe');

    event.replaceInput({ id: 'create:crafting/kinetics/smart_fluid_pipe' }, 'create:electron_tube', 'kubejs:fluid_contraption');
    event.replaceInput({ id: 'create:crafting/kinetics/contraption_controls' }, 'create:electron_tube', 'kubejs:logistic_contraption');
    event.replaceInput({ id: 'create:crafting/kinetics/mechanical_roller' }, 'create:electron_tube', 'create:precision_mechanism');
    event.replaceInput({ id: 'create:crafting/kinetics/analog_lever' }, 'minecraft:stick', 'minecraft:lever');
    event.replaceInput({ id: 'create:crafting/kinetics/steam_whistle' }, 'gtceu:gold_plate', 'gtceu:brass_plate');
    event.replaceInput({ id: 'create:crafting/kinetics/clutch' }, 'minecraft:redstone', 'kubejs:kinetic_contraption');
    event.replaceInput({ id: 'create:crafting/logistics/content_observer' }, 'create:electron_tube', 'kubejs:logistic_contraption');
    event.replaceInput({ id: 'create:crafting/logistics/stockpile_switch' }, 'create:electron_tube', 'kubejs:logistic_contraption');
    event.replaceInput({ id: 'create:crafting/appliances/copper_diving_helmet' }, 'minecraft:copper_ingot', 'gtceu:copper_plate');
    event.replaceInput({ id: 'create:crafting/appliances/copper_diving_helmet' }, 'minecraft:copper_ingot', 'gtceu:copper_plate');

    event.remove({ id: 'create:crafting/kinetics/vertical_gearbox' });
    event.remove({ id: 'create:crafting/kinetics/gearbox' });

    event
        .shaped(Item.of('create:vertical_gearbox'), [
            ' G ', 
            'SCS', 
            ' G '
        ], {
            S: 'create:shaft',
            C: 'create:andesite_casing',
            G: 'create:cogwheel',
        })
        .id('insanity_skies:shaped/vertical_gearbox');

    event
        .shaped(Item.of('create:gearbox'), [
            ' S ', 
            'GCG', 
            ' S '
        ], {
            S: 'create:shaft',
            C: 'create:andesite_casing',
            G: 'create:cogwheel',
        })
        .id('insanity_skies:shaped/gearbox');

    event
        .shaped(Item.of('create:chute', 3), [
            'PCP', 
            'PHP'
        ], {
            P: 'gtceu:iron_plate',
            C: 'minecraft:chest',
            H: 'minecraft:hopper',
        })
        .id('insanity_skies:shaped/chute');

    event
        .shaped(Item.of('create:smart_chute'), [
            'FTF', 
            'ACA'
        ], {
            F: 'gtceu:brass_foil',
            C: 'create:chute',
            T: 'kubejs:logistic_contraption',
            A: 'create:andesite_alloy'
        })
        .id('insanity_skies:shaped/smart_chute');

    event
        .shaped(Item.of('create:water_wheel'), [
            'PPP', 
            'SCS', 
            'PPP'
        ], {
            S: 'create:shaft',
            C: 'create:andesite_casing',
            P: 'gtceu:wood_plate',
        })
        .id('insanity_skies:shaped/water_wheel');

    let w_wheel = 'create:water_wheel';
    event.recipes.create
        .sequenced_assembly([Item.of(`create:large_water_wheel`)], 'create:water_wheel', [
            event.recipes.createDeploying(w_wheel, [w_wheel, 'gtceu:wood_plate']),
            event.recipes.createDeploying(w_wheel, [w_wheel, 'gtceu:wood_bolt']),
            event.recipes.createPressing(w_wheel, w_wheel)
        ])
        .transitionalItem(w_wheel)
        .loops(8)
        .id('insanity_skies:sequenced_assembly/large_water_wheel');

    event
        .shaped(Item.of('create:whisk'), [
            'NWN', 
            'RAR', 
            'RPR'
        ], {
            W: '#gtceu:tools/crafting_wrenches',
            R: 'gtceu:iron_rod',
            P: 'gtceu:iron_plate',
            A: 'create:andesite_alloy',
            N: 'gtceu:iron_ring',
        })
        .id('insanity_skies:shaped/whisk');

    event.remove({ id: 'create:deploying/cogwheel' });
    event
        .shaped('create:cogwheel', [
            'S', 
            'G', 
            'S'
        ], {
            S: 'create:shaft',
            G: 'gtceu:wood_gear'
        })
        .id('insanity_skies:shaped/cogwheel');

    event.recipes.create
        .deploying('2x create:cogwheel', ['gtceu:wood_gear', 'create:shaft'])
        .id('insanity_skies:deploying/cogwheel');

    event.remove({ id: 'create:deploying/large_cogwheel' });
    event
        .shaped('create:large_cogwheel', [
            'P', 
            'G', 
            'P'
        ], {
            G: 'create:cogwheel',
            P: 'gtceu:wood_plate'
        })
        .id('insanity_skies:shaped/large_cogwheel');

    event.recipes.create
        .deploying('create:large_cogwheel', ['gtceu:wood_plate', 'create:cogwheel'])
        .id('insanity_skies:deploying/large_cogwheel');

    event
        .shaped(Item.of('create:mechanical_mixer'), [
            ' L ', 
            'GCK', 
            'MHW'
        ], {
            L: 'create:piston_extension_pole',
            M: '#forge:tools/mallets',
            W: '#gtceu:tools/crafting_wrenches',
            G: 'create:cogwheel',
            C: 'create:andesite_casing',
            H: 'create:whisk',
            K: 'kubejs:kinetic_contraption'
        })
        .id('insanity_skies:shaped/mechanical_mixer');

    event
        .shaped(Item.of('create:basin'), [
            'A A', 
            'ACA', 
            'AAA'
        ], {
            A: 'create:andesite_alloy',
            C: 'minecraft:cauldron'
        })
        .id('insanity_skies:shaped/basin');

    event.remove('createlowheated:basic_burner');
    event
        .shaped('createlowheated:basic_burner', [
            'RRR', 
            'R R', 
            'PAP'
        ], {
            A: 'create:andesite_alloy',
            R: 'gtceu:iron_rod',
            P: 'gtceu:iron_plate',
        })
        .id('insanity_skies:shaped/basic_burner');

    event
        .shaped(Item.of('create:propeller'), [
            'SAR', 
            'ZPZ', 
            'MAS'
        ], {
            P: 'gtceu:iron_rotor',
            A: 'create:andesite_alloy',
            R: '#forge:tools/screwdrivers',
            M: '#forge:tools/mallets',
            Z: 'gtceu:zinc_plate',
            S: 'gtceu:iron_screw',
        })
        .id('insanity_skies:shaped/propeller');

    event
        .shaped(Item.of('create:encased_fan'), [
            'RKR', 
            'SCF', 
            'RKR'
        ], {
            R: 'gtceu:iron_screw',
            F: 'create:propeller',
            S: 'create:shaft',
            C: 'create:andesite_casing',
            K: 'kubejs:kinetic_contraption'
        })
        .id('insanity_skies:shaped/encased_fan');

    event.remove({ output: /^create:.*sand_paper/ });
   
    event.recipes.create
        .mixing(`create:pulp`, [
            Fluid.of('minecraft:water', 125),
            '2x gtceu:small_paper_dust',
            '2x gtceu:small_wood_dust',
        ])
        .id(`insanity_skies:create_mixer/pulp`);

    event.recipes.create
        .compacting(['create:cardboard', Fluid.of('minecraft:water', 100)], '2x create:pulp')
        .id('insanity_skies:compacting/cardboard');


    let prec = 'gtceu:brass_plate';
    event.recipes.create
        .sequenced_assembly([Item.of(`create:precision_mechanism`)], `gtceu:brass_plate`, [
            event.recipes.createDeploying(prec, [prec, `create:cogwheel`]),
            event.recipes.createDeploying(prec, [prec, `gtceu:brass_ring`]),
            event.recipes.createPressing(prec, prec),
            event.recipes.createDeploying(prec, [prec, `gtceu:small_iron_gear`]),
            event.recipes.createDeploying(prec, [prec, `gtceu:brass_screw`]),
            event.recipes.createPressing(prec, prec)
        ])
        .transitionalItem(prec)
        .loops(4)
        .id('insanity_skies:sequenced_assembly/precision_mechanism');

    let mech = 'create:brass_casing';
    event.recipes.create
        .sequenced_assembly([Item.of(`create:mechanical_crafter`).withChance(1)], `create:brass_casing`, [
            event.recipes.createDeploying(mech, [mech, `create:cogwheel`]),
            event.recipes.createDeploying(mech, [mech, `minecraft:crafting_table`]),
            event.recipes.createPressing(mech, mech),
            event.recipes.createDeploying(mech, [mech, `create:precision_mechanism`]),
            event.recipes.createDeploying(mech, [mech, `create:belt_connector`]),
            event.recipes.createPressing(mech, mech),
        ])
        .transitionalItem(mech)
        .loops(1)
        .id('insanity_skies:sequenced_assembly/mechanical_crafter');

    event
        .shaped('16x create:flywheel', [
            'PPP',
            'PTP',
            'PPP'
        ], {
            T: 'create:shaft',
            P: 'gtceu:brass_rod'
        })
        .id('insanity_skies:shaped/flywheel');

    event
        .shaped('create:cart_assembler', [
            'APA',
            'ALA'
        ], {
            A: 'create:andesite_alloy',
            P: 'minecraft:sticky_piston',
            L: 'kubejs:logistic_contraption'
        })
        .id('insanity_skies:shaped/cart_assembler');

    event.recipes.create
        .mechanical_crafting('minecraft:minecart', [
            'P P', 
            'PPP', 
            'W W'
        ], {
            P: 'gtceu:iron_plate',
            W: 'gtceu:iron_minecart_wheels'
        })
        .id('insanity_skies:mechanical_crafting/iron_minecart');

    event
        .shaped('create:sticker', [
            'ASA', 
            'DRD',
            'AKA'
        ], {
            S: 'minecraft:slime_block',
            A: 'create:andesite_alloy',
            D: 'gtceu:double_iron_plate',
            R: 'gtceu:iron_spring',
            K: 'kubejs:kinetic_contraption'
        })
        .id('insanity_skies:shaped/sticker');

    event
        .shaped(Item.of('create:nozzle'), [
            'ASA', 
            'SSS', 
            'APA'
        ], {
            A: 'create:andesite_alloy',
            S: 'kubejs:canvas',
            P: 'gtceu:iron_plate',
        })
        .id('insanity_skies:shaped/nozzle');

    event.recipes.create
        .mechanical_crafting('create:mechanical_bearing', [
            ' M ',
            'ALA', 
            'GCG', 
            'PSP'
        ], {
            M: 'minecraft:slime_ball',
            G: 'kubejs:kinetic_contraption',
            S: 'create:shaft',
            C: 'create:andesite_casing',
            P: '#minecraft:wooden_slabs',
            L: 'gtceu:iron_plate',
            A: 'create:andesite_alloy'
        })
        .id('insanity_skies:shaped/mechanical_bearing');

    event
        .shapeless(Item.of('create:clockwork_bearing'), [
            'create:brass_casing',
            'create:mechanical_bearing',
            'create:precision_mechanism',
        ])
        .id('insanity_skies:shapeless/clockwork_bearing');

    event
        .shaped('create:gantry_carriage', [
            'KPS', 
            'GCG'
        ], {
            S: 'create:shaft',
            C: 'create:andesite_casing',
            G: 'create:cogwheel',
            P: 'minecraft:sticky_piston',
            K: 'kubejs:kinetic_contraption'
        })
        .id('insanity_skies:mechanical_crafting/gantry_carriage');

    event.recipes.create
        .mechanical_crafting('create:rotation_speed_controller', [
            'RGR', 
            'SMS', 
            'PCP'
        ], {
            R: 'gtceu:brass_ring',
            G: 'create:cogwheel',
            S: 'create:shaft',
            P: 'gtceu:brass_plate',
            C: 'create:brass_casing',
            M: 'create:precision_mechanism',
        })
        .id('insanity_skies:mechanical_crafting/rotation_speed_controller');

    event
        .shaped('8x create:gantry_shaft', [
            ' RP', 
            'RSR', 
            'PR '
        ], {
            R: 'gtceu:copper_foil',
            P: 'gtceu:wood_plate',
            S: 'create:shaft',
        })
        .id('insanity_skies:shaped/gantry_shaft');

    event.remove({ output: 'create:super_glue' });
    event
        .shaped('create:super_glue', [
            ' SS', 
            'NRS', 
            ' SS'
        ], {
            R: 'gtceu:iron_ring',
            N: 'minecraft:iron_nugget',
            S: 'minecraft:slime_ball',
        })
        .id('insanity_skies:shaped/super_glue');

    event
        .shaped('6x create:belt_connector', [
            'RRR', 
            'HSW'
        ], {
            R: 'gtceu:rubber_plate',
            H: '#forge:tools/hammers',
            S: '#forge:tools/screwdrivers',
            W: '#gtceu:tools/crafting_wrenches',
        })
        .id('insanity_skies:shaped/belt_connector');

    event.recipes.create
        .mechanical_crafting(Item.of('6x create:belt_connector'), [
            'RRR'
        ], {
            R: 'gtceu:rubber_plate',
        })
        .id('insanity_skies:mechanical_crafter/belt_connector');

    event.recipes.create
        .mechanical_crafting(Item.of('create:mechanical_piston'), [
            'SAP', 
            ' C '
        ], {
            S: 'create:piston_extension_pole',
            A: 'create:andesite_casing',
            P: 'minecraft:piston',
            C: 'create:cogwheel',
        })
        .id('insanity_skies:mechanical_crafter/mechanical_piston');

    event.remove({ id: 'create:crafting/kinetics/speedometer' });
    event.recipes
        .shaped('create:speedometer', [
            'RGR', 
            'SIS', 
            'ACA'
        ], {
            R: 'kubejs:kinetic_contraption',
            G: 'minecraft:glass_pane',
            S: 'create:shaft',
            I: 'gtceu:iron_rod',
            C: 'create:andesite_casing',
            A: 'create:andesite_alloy',
        })
        .id('insanity_skies:shaped/speedometer');

    event
        .shaped(Item.of('create:wrench'), [
            'FDT', 
            'WSG', 
            ' PL'
        ], {
            F: '#forge:tools/files',
            D: 'gtceu:double_gold_plate',
            T: 'minecraft:stick',
            W: '#gtceu:tools/crafting_wrenches',
            S: 'create:shaft',
            G: 'create:cogwheel',
            P: 'gtceu:gold_plate',
            L: 'gtceu:long_wood_rod',
        })
        .id(`insanity_skies:shaped/wrench`);

    event
        .shaped(Item.of('create:redstone_contact'), [
            'B', 
            'O'
        ], {
            O: 'minecraft:observer',
            B: 'minecraft:stone_button',
        })
        .id(`insanity_skies:shaped/redstone_contact`);

    event
        .shaped('create:schematicannon', [
            'SPL', 
            'PGP', 
            'ADA'
        ], {
            S: '#forge:string',
            P: '#minecraft:wooden_slabs',
            L: 'gtceu:lead_small_fluid_pipe',
            G: 'kubejs:kinetic_contraption',
            A: 'create:andesite_alloy',
            D: 'minecraft:dispenser',
        })
        .id(`insanity_skies:shaped/schematicannon`);

    event
        .shaped('3x create:display_board', [
            'APA', 
            'CEC', 
            'APA'
        ], {
            A: 'create:andesite_alloy',
            P: 'minecraft:paper',
            C: 'create:cogwheel',
            E: 'kubejs:logistic_contraption',
        })
        .id(`insanity_skies:shaped/display_board`);

    event
        .shaped('create:brown_toolbox', [
            'RTR', 
            'GCG', 
            'SSS'
        ], {
            R: 'gtceu:brass_ring',
            T: 'gtceu:treated_wood_rod',
            G: 'create:cogwheel',
            C: 'minecraft:chest',
            S: 'gtceu:treated_wood_slab',
        })
        .id(`insanity_skies:shaped/brown_toolbox`);

    [
        { type: 'hose', casing: 'copper', base: 'create:fluid_pipe' },
        { type: 'elevator', casing: 'brass', base: 'gtceu:iron_plate' },
    ].forEach((pulley) => {
        const {type,casing,base} = pulley;

        event
            .shaped(`create:${type}_pulley`, [
                'RCR', 
                'SWS', 
                ' B '
            ], {
                R: 'gtceu:rubber_plate',
                C: `create:${casing}_casing`,
                S: 'create:shaft',
                W: '#minecraft:wool',
                B: `${base}`
            })
            .id(`insanity_skies:shaped/${type}_pulley`);

    });

    event
        .shaped('3x create:blaze_cake_base', [
            'B B',
            'BBB'
        ], {
            B: 'kubejs:refractory_heat_brick'
        })
        .id(`insanity_skies:shaped/refractory_brick_mold`);

    event.recipes.create
        .mechanical_crafting('create:blaze_burner', [
            ' CWC ',
            'RWLWR',
            'DCWCD',
            'D F D',
            'BPPPB'
        ], {
            C: '#minecraft:coals',
            W: 'gtceu:wrought_iron_plate',
            R: 'gtceu:potin_ring',
            L: '#insanity:circuits/ulv_1',
            D: 'gtceu:potin_rod',
            F: 'minecraft:flint_and_steel',
            B: 'gtceu:double_potin_plate',
            P: 'gtceu:potin_plate'
        })
        .id(`insanity_skies:mechanical_crafting/igneous_construct`);

});
