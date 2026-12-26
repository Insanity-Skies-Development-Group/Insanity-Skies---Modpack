ServerEvents.recipes((event) => {
    const id = global.id;

    event
        .shaped(Item.of('exnihilosequentia:string_mesh'), [
            'SSS', 
            'SCS', 
            'SSS'
        ], {
            S: '#forge:string',
            C: 'kubejs:canvas',
        })
        .id(`insanity_skies:shaped/ens_string_mesh`);

    event.recipes.create
        .mechanical_crafting('exnihilosequentia:flint_mesh',[
            'FSFSF', 
            'SRSRS', 
            'FSFSF', 
            'SRSRS', 
            'FSFSF',
        ],{
            F: 'minecraft:flint',
            R: 'gtceu:tin_ring',
            S: '#forge:string',
        })
        .id('insanity_skies:mechanical_crafting/flint_mesh');

    event.recipes.gtceu
        .steam_assembler(id('string_mesh'))
        .itemInputs('12x #forge:string', '2x kubejs:canvas')
        .itemOutputs('2x exnihilosequentia:string_mesh')
        .duration(80)
        .EUt(GTValues.VA[GTValues.ULV]);

    event.recipes.gtceu
        .steam_assembler(id('flint_mesh'))
        .itemInputs('12x minecraft:flint', '2x exnihilosequentia:string_mesh')
        .inputFluids('gtceu:tin 216')
        .itemOutputs('2x exnihilosequentia:flint_mesh')
        .duration(120)
        .EUt(GTValues.VHA[GTValues.LV]);

    event.recipes.gtceu
        .steam_assembler(id('iron_mesh'))
        .itemInputs('6x gtceu:wrought_iron_ring', '4x gtceu:iron_spring' , '5x exnihilosequentia:flint_mesh')
        .inputFluids('gtceu:iron 216')
        .itemOutputs('2x exnihilosequentia:iron_mesh')
        .duration(400)
        .EUt(GTValues.VA[GTValues.LV]);

});