GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('primitive_steam_polarizer', 'multiblock')
        .machine((holder) => new $SteamMulti(holder, 4))
        .rotationState(RotationState.ALL)
        .recipeType('polarizer')
		.appearanceBlock(() => Block.getBlock('kubejs:wroughted_machine_casing'))
        .recipeModifier((machine, recipe) => $SteamMulti.recipeModifier(machine, recipe), true)
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('AAA', 'ABA', 'AAA') 
            .aisle('AAA', 'CDC', 'CCC') 
            .aisle('AAA', 'CEC', 'CCC') 
            .aisle('AAA', 'CDC', 'CCC') 
            .aisle('AAA', 'A@A', 'AAA') 
            .where('A', Predicates.blocks('kubejs:wroughted_machine_casing')
                .or(Predicates.abilities(PartAbility.STEAM_IMPORT_ITEMS).setMaxGlobalLimited(2).setPreviewCount(2))
                .or(Predicates.abilities(PartAbility.STEAM).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.STEAM_EXPORT_ITEMS).setMaxGlobalLimited(2).setPreviewCount(2)))
            .where('B', Predicates.blocks('create:andesite_casing'))
            .where('C', Predicates.blocks('gtceu:tempered_glass'))
            .where('D', Predicates.blocks('kubejs:generator_coil_block'))
            .where('E', Predicates.blocks('create:depot'))
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .build()
        )
        .workableCasingModel('kubejs:block/casings/wroughted/machine_casing', 'gtceu:block/machines/polarizer');

});