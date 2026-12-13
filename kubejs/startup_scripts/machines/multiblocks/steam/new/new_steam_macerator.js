GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('new_steam_macerator', 'multiblock')
        .machine((holder) => new $SteamMulti(holder, 4)) //to fix scaler as a config in multi in addition to fluid compat
        .rotationState(RotationState.ALL)
        .recipeType('macerator')
		.appearanceBlock(() => Block.getBlock('gtceu:steam_machine_casing'))
        .recipeModifier((machine, recipe) => $SteamMulti.recipeModifier(machine, recipe), true)
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('ABBBA', 'ABBBA', 'ABBBA', 'BBBBB') 
            .aisle('BBBBB', 'BCCCB', 'B   B', 'B   B') 
            .aisle('BBBBB', 'BCCCB', 'B   B', 'B   B') 
            .aisle('BBBBB', 'BCCCB', 'B   B', 'B   B') 
            .aisle('ABBBA', 'AB@BA', 'ABBBA', 'BBBBB') 
            .where('A', Predicates.blocks('gtceu:bronze_frame'))
            .where('B', Predicates.blocks('gtceu:steam_machine_casing')
                .or(Predicates.abilities(PartAbility.STEAM_IMPORT_ITEMS).setMaxGlobalLimited(2).setPreviewCount(1))
                .or(Predicates.abilities(PartAbility.STEAM).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.STEAM_EXPORT_ITEMS).setMaxGlobalLimited(2).setPreviewCount(1)))
            .where('C', Predicates.blocks('gtceu:bronze_gearbox'))
            .where(' ', Predicates.any())
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .build()
        )
        .workableCasingModel('gtceu:block/casings/solid/machine_casing_bronze_plated_bricks', 'gtceu:block/multiblock/steam_grinder');
        
});