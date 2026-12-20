GTCEuStartupEvents.registry('gtceu:recipe_type', (event) => {
    event
        .create('steam_slurry_strainer')
        .category('ore_processing')
        .setMaxIOSize(1, 4, 1, 1)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.FURNACE);
});

GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('steam_slurry_strainer', 'multiblock')
        .machine((holder) => new $SteamMulti(holder, 1, 4)) //to fix scaler as a config in multi in addition to fluid compat
        .rotationState(RotationState.ALL)
        .recipeType('steam_slurry_strainer')
		.appearanceBlock(() => Block.getBlock('gtceu:steam_machine_casing'))
        .recipeModifier((machine, recipe) => $SteamMulti.recipeModifier(machine, recipe), true)
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('AAAAAAA', 'B  B  B', 'B  B  B', 'B  B  B', 'BCCBCCB') 
            .aisle('AAAAAAA', '       ', '       ', ' CC CC ', 'CDDCDDC') 
            .aisle('AAAAAAA', '       ', '       ', ' CC CC ', 'C  C  C') 
            .aisle('AAAAAAA', '       ', '       ', ' CC CC ', 'C  C  C') 
            .aisle('AAAAAAA', 'B  B  B', 'B  B  B', 'BCCBCCB', 'C  C  C') 
            .aisle('AAAAAAA', '       ', ' CC CC ', 'CDDCDDC', 'BEEBEEB') 
            .aisle('AAAAAAA', '       ', ' CC CC ', 'C  C  C', '       ') 
            .aisle('AAAAAAA', '       ', ' CC CC ', 'C  C  C', '       ') 
            .aisle('AAAAAAA', 'B  B  B', 'BCCBCCB', 'C  C  C', '       ') 
            .aisle('AAAAAAA', ' CC CC ', 'CDDCDDC', 'BEEBEEB', '       ') 
            .aisle('AAAAAAA', ' CC CC ', 'C  C  C', '       ', '       ') 
            .aisle('AAAAAAA', ' CC CC ', 'C  C  C', '       ', '       ') 
            .aisle('AAAAAAA', 'BCCBCCB', 'C  C  C', '       ', '       ') 
            .aisle('AAAAAAA', 'AFFAFFA', 'AEEAEEA', '       ', '       ') 
            .aisle('AAAAAAA', 'AAA@AAA', 'AAAAAAA', '       ', '       ') 
            .where('A', Predicates.blocks('gtceu:steam_machine_casing')
                .or(Predicates.blocks('gtceu:ulv_fluid_input').setPreviewCount(1).setMaxGlobalLimited(1)) // Needs to be Fork: Steam Fluid Input to not steam conflict
                .or(Predicates.blocks('gtceu:ulv_fluid_output').setPreviewCount(1).setMaxGlobalLimited(2))
                .or(Predicates.abilities(PartAbility.STEAM_IMPORT_ITEMS).setPreviewCount(1).setMaxGlobalLimited(1))
                .or(Predicates.abilities(PartAbility.STEAM).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.STEAM_EXPORT_ITEMS).setPreviewCount(1).setMaxGlobalLimited(2)))
            .where('B', Predicates.blocks('gtceu:bronze_frame'))
            .where(' ', Predicates.any())
            .where('C', Predicates.blocks('gtceu:industrial_steam_casing'))
            .where('D', Predicates.blocks('minecraft:water'))
            .where('E', Predicates.blocks('kubejs:meshblock'))
            .where('F', Predicates.blocks('create:chute'))
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .build()
        )
        .workableCasingModel('gtceu:block/casings/solid/machine_casing_bronze_plated_bricks','kubejs:block/multiblock/primitive_blast_furnace');

});
