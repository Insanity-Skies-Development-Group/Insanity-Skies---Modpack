ServerEvents.recipes((event) => {
    const id = global.id;

    event
        .shapeless('gtceu:wood_screw', [
            '#forge:tools/saws', 
            'gtceu:wood_bolt', 
            'gtceu:wood_bolt'
        ])
        .id('insanity_skies:shapeless/wood_screw');

    event
        .shaped(`1x gtceu:iron_plate`, [
            'H', 
            'I', 
            'I'
        ], {
            H: '#forge:tools/hammers',
            I: `minecraft:iron_ingot`
        })
        .id(`insanity_skies:shaped/iron_plate`);

    event
        .shapeless('2x gtceu:iron_rod', [
            'gtceu:iron_plate',
            '#forge:tools/saws',
            '#forge:tools/files'
        ])
        .id('insanity_skies:shapeless_iron_rod');
    
    event
        .shapeless('2x gtceu:iron_bolt', [
            'gtceu:iron_rod',
            '#forge:tools/saws',
            '#forge:tools/files'
        ])
        .id('insanity_skies:shapeless_iron_bolt');

        
    event
        .shapeless('gtceu:iron_screw', [
            '#forge:tools/hammers',
            'gtceu:iron_bolt',
            'gtceu:iron_bolt',
            '#forge:tools/files'
        ])
        .id('insanity_skies:shapeless_iron_screw');

    event
        .shapeless('gtceu:iron_ring', [
            '#forge:tools/hammers',
            'gtceu:iron_rod'
        ])
        .id('insanity_skies:shapeless_iron_ring');
    
    event
        .shaped(Item.of('gtceu:iron_buzz_saw_blade'), [
            'HPS', 
            'PRP', 
            'WPF'
        ], {
            M: '#forge:tools/saws',
            W: '#gtceu:tools/crafting_wrenches',
            F: '#forge:tools/files',
            H: '#forge:tools/hammers',
            P: 'gtceu:iron_plate',
            R: 'gtceu:iron_ring'
        })
        .id('insanity_skies:shaped/iron_buzz_saw_blade');

    event
        .shaped('gtceu:small_iron_gear', [
            'HBS', 
            'BPB', 
            'MBF'
        ], {
            S: '#forge:tools/saws',
            M: '#forge:tools/mallets',
            F: '#forge:tools/files',
            H: '#forge:tools/hammers',
            P: 'gtceu:iron_plate',
            B: 'gtceu:iron_bolt'
        })
        .id('insanity_skies:shaped/small_iron_gear');

});