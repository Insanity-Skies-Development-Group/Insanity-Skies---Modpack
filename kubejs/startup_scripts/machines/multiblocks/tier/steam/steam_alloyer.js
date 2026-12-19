GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('steam_alloyer', 'multiblock')
        .machine((holder) => new $SteamMulti(holder, 2.5, 4)) //to fix scaler as a config in multi in addition to fluid compat
        .rotationState(RotationState.ALL)
        .recipeType('alloy_smelter')
		.appearanceBlock(() => Block.getBlock('kubejs:high_steam_machine_casing'))
        .recipeModifier((machine, recipe) => $SteamMulti.recipeModifier(machine, recipe), true)
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('ABBBA', 'ACCCA', ' CCC ', '     ') 
            .aisle('BCCCB', 'C D C', 'ACDCA', '  D  ') 
            .aisle('BCCCB', 'C D C', 'ACCCA', '     ') 
            .aisle('BCCCB', 'C D C', 'ACDCA', '  D  ') 
            .aisle('ABBBA', 'AC@CA', ' CCC ', '     ') 
            .where('A', Predicates.blocks('gtceu:steel_frame'))
            .where('B', Predicates.blocks('gtceu:steel_firebox_casing'))
            .where('C', Predicates.blocks('kubejs:high_steam_machine_casing')
                .or(Predicates.abilities(PartAbility.STEAM_IMPORT_ITEMS).setMaxGlobalLimited(2).setPreviewCount(2))
                .or(Predicates.abilities(PartAbility.STEAM).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.STEAM_EXPORT_ITEMS).setMaxGlobalLimited(2).setPreviewCount(2)))
            .where(' ', Predicates.any())
            .where('D', Predicates.blocks('gtceu:steel_pipe_casing'))
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .build()
        )
        .workableCasingModel('kubejs:block/casings/basic/high_steam_machine_casing', 'gtceu:block/machines/alloy_smelter');
        
});
