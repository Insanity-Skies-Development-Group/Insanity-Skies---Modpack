GTCEuStartupEvents.registry('gtceu:machine', event => {

	event.create('steam_casting_array', 'multiblock')
		.rotationState(RotationState.ALL)
		.recipeType('fluid_solidifier')
        .machine((holder) => new $SteamMulti(holder, 3, 4)) //to fix scaler as a config in multi in addition to fluid compat
        .recipeModifier((machine, recipe) => $SteamMulti.recipeModifier(machine, recipe), true)
		.appearanceBlock(() => Block.getBlock('gtceu:industrial_steam_casing'))
		.pattern(definition => FactoryBlockPattern.start()
            .aisle('A B A', 'BBBBB', 'BBBBB', 'BBBBB', '  B  ') 
            .aisle(' BBB ', 'BBBBB', 'BCCCB', 'B   B', ' BBB ') 
            .aisle(' BBB ', 'BC CB', 'B   B', 'B   B', 'ABDBA') 
            .aisle('BBBBB', 'B   B', 'B   B', 'B   B', 'BBDBB') 
            .aisle(' BBB ', 'BC CB', 'B   B', 'B   B', 'ABDBA') 
            .aisle(' BBB ', 'BBBBB', 'BCCCB', 'B   B', ' BBB ') 
            .aisle('A B A', 'BBBBB', 'BB@BB', 'BBBBB', '  B  ') 
            .where('A', Predicates.blocks('gtceu:bronze_frame'))
            .where(' ', Predicates.any())
            .where('B', Predicates.blocks('gtceu:industrial_steam_casing')
                .or(Predicates.blocks('gtceu:ulv_fluid_input').setMaxGlobalLimited(1).setPreviewCount(1)) // Needs to be Fork: Steam Fluid Input to not steam conflict
                .or(Predicates.abilities(PartAbility.STEAM_IMPORT_ITEMS).setMaxGlobalLimited(2).setPreviewCount(1))
                .or(Predicates.abilities(PartAbility.STEAM).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.STEAM_EXPORT_ITEMS).setMaxGlobalLimited(1)))
            .where('C', Predicates.blocks('gtceu:bronze_pipe_casing'))
            .where('D', Predicates.blocks('gtceu:tempered_glass'))
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .build()
        )
		.workableCasingModel('gtceu:block/casings/gcym/industrial_steam_casing', 'gtceu:block/machines/fluid_solidifier')
		
});