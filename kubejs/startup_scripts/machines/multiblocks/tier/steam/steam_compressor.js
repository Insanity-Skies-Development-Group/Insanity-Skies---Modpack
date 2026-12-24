GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('steam_compressor', 'multiblock')
        .rotationState(RotationState.ALL)
        .recipeType('compressor')
        .machine((holder) => new $SteamMulti(holder, 1.8, 6)) //to fix scaler as a config in multi in addition to fluid compat
		.appearanceBlock(() => Block.getBlock('gtceu:steam_machine_casing'))
        .recipeModifier((machine, recipe) => $SteamMulti.recipeModifier(machine, recipe), true)
        .pattern(definition => FactoryBlockPattern.start()
            .aisle(' BBB ', ' BBB ', '  B  ', '     ') 
            .aisle('BBBBB', 'B   B', '     ', '     ') 
            .aisle('BBCBB', 'B   B', 'B D B', 'EEDEE') 
            .aisle('BBBBB', 'B   B', '     ', '     ') 
            .aisle(' BBB ', ' B@B ', '  B  ', '     ') 
            .where('B', Predicates.blocks('gtceu:steam_machine_casing')
                .or(Predicates.abilities(PartAbility.STEAM_IMPORT_ITEMS).setMaxGlobalLimited(2).setPreviewCount(2))
                .or(Predicates.abilities(PartAbility.STEAM).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.STEAM_EXPORT_ITEMS).setMaxGlobalLimited(2).setPreviewCount(2)))
            .where(' ', Predicates.any())
            .where('C', Predicates.blocks('gtceu:bronze_machine_casing'))
            .where('D', Predicates.blocks('minecraft:iron_block'))
            .where('E', Predicates.blocks('gtceu:bronze_frame'))
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .build()
        )
        .workableCasingModel('gtceu:block/casings/solid/machine_casing_bronze_plated_bricks', 'gtceu:block/machines/compressor');
    
});