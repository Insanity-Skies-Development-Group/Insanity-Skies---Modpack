ServerEvents.recipes((event) => {
    const id = global.id;

    event
        .shaped('fluidlogistics:potato_server',[
            'PGP',
            'PCP',
            'PBP'
        ],{
            P: 'minecraft:potato',
            G: 'minecraft:glass_pane',
            C: '#insanity:circuits/ulv_1',
            B: 'create:copper_casing'
        })
        .id('insanity_skies:shaped/potato_server');

    event
        .shaped('6x fluidlogistics:fluid_factory_gauge',[
            'PPP',
            'LRF',
            'PPP'
        ],{
            P: 'minecraft:paper',
            L: 'kubejs:logistic_contraption',
            R: 'create:transmitter',
            F: 'kubejs:fluid_contraption'
        })
        .id('insanity_skies:shaped/fluid_factory_gauge');

    event
        .shaped('6x create:factory_gauge',[
            'PPP',
            'LRM',
            'PPP'
        ],{
            P: 'minecraft:paper',
            L: 'kubejs:logistic_contraption',
            R: 'create:transmitter',
            M: 'create:precision_mechanism'
         })
        .id('insanity_skies:shaped/factory_gauge')


    event
        .shaped('8x create:controller_rail',[
            'RRR',
            'RCR',
            'RRR'
        ],{
            R: 'minecraft:powered_rail',
            C: 'minecraft:comparator'
        })
        .id('insanity_skies:shaped/controller_rail');    

    event
        .shaped('fluidlogistics:copper_basket',[
            'IRI',
            'PBP',
            'PPP'
        ],{
            I: 'gtceu:copper_ring',
            R: 'gtceu:copper_rod',
            P: 'gtceu:copper_plate',
            B: 'minecraft:barrel'
        })
        .id('insanity_skies:shaped/copper_basket');


    event.recipes.create
        .mechanical_crafting('fluidlogistics:hand_pointer',[
            'H',
            'R',
            'M',
            'I'
        ],{
            H: 'create:brass_hand',
            R: 'gtceu:brass_rod',
            M: 'create:precision_mechanism',
            I: 'gtceu:rubber_ingot'
        })
        .id('insanity_skies:mechanical_crafting/hand_pointer');

    event.recipes.create
        .mechanical_crafting('create:package_frogport',[
            ' T T ',
            'AVHVA',
            'ALSLA',
            'CGIGC'
        ],{
            T: 'gtceu:glass_tube',
            A: 'create:andesite_alloy',
            V: 'create:item_vault',
            H: 'create:item_hatch',
            L: 'kubejs:logistic_contraption',
            S: 'minecraft:slime_block',
            C: 'create:andesite_casing',
            G: 'gtceu:iron_gear',
            I: 'gtceu:iron_spring'
        })
        id('insanity_skies:mechanical_crafting/package_frogport');

    event.recipes.create
        .mechanical_crafting('fluidlogistics:copper_frogport',[
            ' T T ',
            'AVHVA',
            'ALSLA',
            'CGIGC'
        ],{
            T: 'gtceu:glass_tube',
            A: 'create:andesite_alloy',
            V: 'create:fluid_tank',
            H: 'fluidlogistics:fluid_hatch',
            L: 'kubejs:logistic_contraption',
            S: 'minecraft:slime_block',
            C: 'create:andesite_casing',
            G: 'gtceu:copper_gear',
            I: 'gtceu:copper_spring'
        })
        id('insanity_skies:mechanical_crafting/copper_frogport');

    event.recipes.gtceu
        .steam_assembler(id('packager'))
        .itemInputs('gtceu:iron_frame','create:cardboard_package_12x12','minecraft:stone_pressure_plate','2x kubejs:logistic_contraption','create:mechanical_arm','create:andesite_funnel')
        .inputFluids('gtceu:steam 1000')
        .itemOutputs('create:packager')
        .duration(1)
        .EUt(1);

    event.recipes.gtceu
        .steam_assembler(id('fluid_packager'))
        .itemInputs('gtceu:copper_frame','fluidlogistics:fluid_package','minecraft:stone_pressure_plate','2x kubejs:logistic_contraption','fluidlogistics:mechanical_fluid_gun','create:andesite_funnel')
        .inputFluids('gtceu:steam 1000')
        .itemOutputs('fluidlogistics:fluid_packager')
        .duration(1)
        .EUt(1);
        
    event.recipes.gtceu
        .steam_assembler(id('repackager'))
        .itemInputs('gtceu:iron_frame','create:depot','#minecraft:wooden_pressure_plates','2x kubejs:logistic_contraption','create:mechanical_arm','create:andesite_funnel')
        .inputFluids('gtceu:steam 1000')
        .itemOutputs('create:repackager')
        .duration(1)
        .EUt(1);

    event.recipes.gtceu
        .steam_assembler(id('fluid_repackager'))
        .itemInputs('gtceu:copper_frame','create:depot','#minecraft:wooden_pressure_plates','create:mechanical_arm','fluidlogistics:mechanical_fluid_gun','create:andesite_funnel')
        .inputFluids('gtceu:steam 1000')
        .itemOutputs('fluidlogistics:fluid_repackager')
        .duration(1)
        .EUt(1);

    event.recipes.gtceu
        .steam_assembler(id('primitive_heat_escape_casing'))
        .itemInputs('gtceu:wrought_iron_frame','gtceu:wrought_iron_ring','gtceu:gray_iron_rotor','6x gtceu:nickeled_gray_iron_plate','gtceu:wrought_iron_screw','4x gtceu:wrought_iron_plate')
        .inputFluids('gtceu:steam 1000')
        .itemOutputs('2x kubejs:primitive_heat_escape_casing')
        .duration(1)
        .EUt(1)

    event.recipes.gtceu
        .steam_assembler(id('transmitter'))
        .itemInputs('6x gtceu:copper_plate','kubejs:logistic_contraption','create:electron_tube')
        .inputFluids('gtceu:tin_alloy')
        .itemOutputs('4x create:transmitter')
        .duration(1)
        .EUt(1);

    event
        .shaped('3x create:display_link',[
            'TG',
            'CL'
        ],{
            T: 'create:transmitter',
            G: 'gtceu:glass_tube',
            C: 'create:brass_casing',
            L: 'kubejs:logistic_contraption'
        })
        .id('insanity_skies:shaped/display_link');

    event
        .shaped('create:stock_link',[
            'PT',
            'TD'
        ],{
            P: 'create:precision_mechanism',
            T: 'create:transmitter',
            D: 'create:display_link'
        })
        .id('insanity_skies:shaped/stock_link');

    event.recipes.gtceu
        .steam_assembler(id('stock_ticker'))
        .itemInputs('create:stock_link','#insanity:circuits/ulv_1','5x minecraft:glass_pane','create:transmitter','64x minecraft:paper','64x minecraft:paper')
        .itemOutputs('create:stock_ticker')
        .duration(1)
        .EUt(1);
    
    })