GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('steam_furnace', 'multiblock')
        .machine((holder) => new $SteamMulti(holder, 1.2, 8))
        .rotationState(RotationState.ALL)
        .recipeType('electric_furnace')
        .recipeModifier((machine, recipe) => $SteamMulti.recipeModifier(machine, recipe), true)
		.appearanceBlock(() => Block.getBlock('gtceu:steam_machine_casing'))
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('ABBBA', 'ACCCA', ' CCC ') 
            .aisle('BCCCB', 'C D C', 'ACCCA') 
            .aisle('BCCCB', 'C D C', 'ACDCA') 
            .aisle('BCCCB', 'C D C', 'ACCCA') 
            .aisle('ABBBA', 'AC@CA', ' CCC ') 
            .where('A', Predicates.blocks('gtceu:bronze_frame'))
            .where('B', Predicates.blocks('gtceu:bronze_firebox_casing'))
            .where('C', Predicates.blocks('gtceu:steam_machine_casing')
                .or(Predicates.abilities(PartAbility.STEAM_IMPORT_ITEMS).setMaxGlobalLimited(2).setPreviewCount(2))
                .or(Predicates.abilities(PartAbility.STEAM).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.STEAM_EXPORT_ITEMS).setMaxGlobalLimited(2).setPreviewCount(2)))
            .where(' ', Predicates.any())
            .where('D', Predicates.blocks('gtceu:bronze_pipe_casing'))
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .build()
        )
        .workableCasingModel('gtceu:block/casings/solid/machine_casing_bronze_plated_bricks', 'gtceu:block/multiblock/steam_oven');
        
});
