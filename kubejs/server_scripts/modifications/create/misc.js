ServerEvents.recipes((event) => {
    const id = global.id;

    event.remove({ output: 'smartcrafter:smart_crafter' });

    event.recipes.create
        .mechanical_crafting('smartcrafter:smart_crafter', [
            'CPFPC',
            'IRRRI',
            'GRRRG',
            'IRRRI',
            'CPDPC'
        ], {
            C: 'create:brass_casing',
            R: 'create:mechanical_crafter',
            G: 'create:cogwheel',
            I: '#insanity:circuits/ulv_1',
            D: 'create:depot',
            F: 'create:smart_chute',
            P: 'gtceu:brass_plate'
        })
        .id('insanity_skies:mechanical_crafter/smart_crafter')

});
