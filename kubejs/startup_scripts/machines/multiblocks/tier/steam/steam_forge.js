GTCEuStartupEvents.registry('gtceu:machine', event => {

	event
        .create('steam_forge', 'multiblock')
		.rotationState(RotationState.ALL)
		.recipeType('electric_vanilla_blast_furnace')
		.machine((holder) => new $SteamMulti(holder, 1.6, 4)) //to fix scaler as a config in multi - fixed
        .recipeModifier((machine, recipe) => $SteamMulti.recipeModifier(machine, recipe), true)
        .appearanceBlock(() => Block.getBlock('kubejs:high_steam_machine_casing'))
		.pattern(definition => FactoryBlockPattern.start()
            .aisle('A B A', 'ABBBA', 'ABBBA', ' BBB ', '  B  ', '     ', '     ') 
            .aisle(' CDC ', 'B   B', 'B   B', 'BB BB', ' BBB ', ' BBB ', '  B  ') 
            .aisle('BDDDB', 'B   B', 'B   B', 'B   B', 'BB BB', ' B B ', ' BBB ') 
            .aisle(' CDC ', 'B   B', 'B   B', 'BB BB', ' BBB ', ' BBB ', '  B  ') 
            .aisle('A B A', 'ABBBA', 'AB@BA', ' BBB ', '  B  ', '     ', '     ') 
            .where('A', Predicates.blocks('gtceu:gray_iron_frame'))
            .where(' ', Predicates.any())
            .where('B', Predicates.blocks('kubejs:high_steam_machine_casing')
                .or(Predicates.abilities(PartAbility.STEAM_IMPORT_ITEMS).setMaxGlobalLimited(2).setPreviewCount(2))
                .or(Predicates.abilities(PartAbility.STEAM).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.STEAM_EXPORT_ITEMS).setMaxGlobalLimited(2).setPreviewCount(2)))
            .where('C', Predicates.blocks('kubejs:primitive_heat_escape_casing'))
            .where('D', Predicates.blocks('gtceu:steel_machine_casing'))
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .build()
        )
		.workableCasingModel('kubejs:block/casings/basic/high_steam_machine_casing', 'gtceu:block/machines/blasting')
		
});