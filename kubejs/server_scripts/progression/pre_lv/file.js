ServerEvents.recipes((event) => {
    const id = global.id
    
    event.recipes.gtceu
        .steam_assembler(id('andesite_casing'))
        .itemInputs('4x gtceu:wood_plate','2x create:andesite_alloy','gtceu:wood_frame')
        .itemOutputs('2x create:andesite_casing')
        .duration(300)
        .EUt(GTValues.VH[GTValues.ULV]);

        event.recipes.gtceu
        .steam_assembler(id('brass_casing'))
        .itemInputs('4x gtceu:treated_wood_plate','2x gtceu:brass_plate','gtceu:treated_wood_frame','2x gtceu:brass_screw')
        .itemOutputs('2x create:brass_casing')
        .duration(300)
        .EUt(GTValues.VH[GTValues.ULV]);

        event.recipes.gtceu
        .steam_assembler(id('copper_casing'))
        .itemInputs('4x gtceu:copper_plate','4x gtceu:copper_tiny_fluid_pipe','gtceu:copper_frame','2x gtceu:rubber_plate')
        .itemOutputs('2x create:copper_casing')
        .duration(300)
        .EUt(GTValues.VH[GTValues.ULV]);

        
        event.recipes.gtceu
        .steam_assembler(id('steam_machine_casing'))
        .itemInputs('6x gtceu:brass_plate','gtceu:brass_screw','2x minecraft:bricks')
        .itemOutputs('3x gtceu:steam_machine_casing')
        .duration(300)
        .EUt(GTValues.VH[GTValues.ULV]);

        event.recipes.gtceu
        .steam_assembler(id('high_steam_machine_casing'))
        .itemInputs('6x gtceu:gray_iron_plate','gtceu:nickeled_gray_iron_screw','2x gtceu:firebricks')
        .itemOutputs('3x kubejs:high_steam_machine_casing')
        .duration(300)
        .EUt(GTValues.VH[GTValues.ULV]);

        event.recipes.gtceu
        .steam_assembler(id('coke_oven_bricks'))
        .itemInputs('4x gtceu:coke_oven_brick')
        .fluidInputs('gtceu:concrete 200')
        .itemOutputs('2x gtceu:coke_oven_bricks')
        .duration(300)
        .EUt(GTValues.VH[GTValues.ULV]);

        event.recipes.gtceu
        .steam_assembler(id('firebricks'))
        .itemInputs('4x gtceu:firebrick')
        .fluidInputs('gtceu:concrete 200')
        .itemOutputs('2x gtceu:firebricks')
        .duration(300)
        .EUt(GTValues.VH[GTValues.ULV]);

        event.recipes.gtceu
        .steam_assembler(id('refractory_heat_bricks'))
        .itemInputs('4x kubejs:refractory_heat_brick','2x gtceu:potin_plate')
        .fluidInputs('gtceu:fungal_concrete 200')
        .itemOutputs('2x kubejs:refractory_heat_bricks')
        .duration(300)
        .EUt(GTValues.V[GTValues.ULV]);

        event.recipes.gtceu
        .steam_assembler(id('mud_bricks'))
        .itemInputs('8x kubejs:mud_brick','gtceu:wood_frame')
        .fluidInputs('minecraft:water 200')
        .itemOutputs('3x minecraft:mud_bricks')
        .duration(300)
        .EUt(GTValues.VH[GTValues.ULV]);

});