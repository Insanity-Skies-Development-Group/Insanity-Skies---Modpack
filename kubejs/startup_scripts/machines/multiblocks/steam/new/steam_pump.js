GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('steam_pump', 'multiblock')
        .rotationState(RotationState.ALL)
        .recipeType('dummy')
		.appearanceBlock(() => Block.getBlock('kubejs:high_steam_machine_casing'))
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('AAAAA', ' BBB ', ' BBB ', ' BBB ', ' BBB ', ' BBB ', 'AAAAA') 
            .aisle(' BBB ', 'ABBBA', ' C C ', ' CDC ', ' C C ', 'ABBBA', ' BBB ') 
            .aisle(' BBB ', ' C C ', 'AC CA', ' CDC ', 'AC CA', ' C C ', ' BBB ') 
            .aisle(' BBB ', ' CDC ', ' CDC ', 'ACDCA', ' CDC ', ' CDC ', ' BBB ') 
            .aisle(' BBB ', ' C C ', 'AC CA', ' CDC ', 'AC CA', ' C C ', ' BBB ') 
            .aisle(' BBB ', 'ABBBA', ' C C ', ' CDC ', ' C C ', 'ABBBA', ' BBB ') 
            .aisle('AAAAA', ' BBB ', ' BBB ', ' B@B ', ' BBB ', ' BBB ', 'AAAAA') 
            .where('A', Predicates.blocks('gtceu:gray_iron_frame'))
            .where(' ', Predicates.any())
            .where('B', Predicates.blocks('kubejs:high_steam_machine_casing'))
            .where('C', Predicates.blocks('gtceu:tempered_glass'))
            .where('D', Predicates.blocks('gtceu:bronze_pipe_casing'))
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .build()
        )
        .workableCasingModel('kubejs:block/casings/basic/high_steam_machine_casing', 'gtceu:block/multiblock/primitive_pump');

});