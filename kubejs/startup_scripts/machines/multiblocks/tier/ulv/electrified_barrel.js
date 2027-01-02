GTCEuStartupEvents.registry('gtceu:recipe_type', (event) => {
    
    event
        .create('electrified_barrel')
        .category('electric')
        .setMaxIOSize(2, 1, 2, 1)
        .setProgressBar(GuiTextures.PROGRESS_BAR_BATH, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.BATH);

});

GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('electrified_barrel', 'multiblock')
        .rotationState(RotationState.ALL)
        .recipeTypes(['electrified_barrel','brewery'])
		.appearanceBlock(() => Block.getBlock('kubejs:wroughted_machine_casing'))
		.pattern(definition => FactoryBlockPattern.start()
			.aisle('ABBBA', 'ABCBA', 'BBCBB', 'BCCCB', 'BBCBB', 'ABCBA', 'ABBBA') 
			.aisle('BBBBB', 'BD DB', 'B   B', 'C   C', 'B   B', 'BD DB', 'BBBBB') 
			.aisle('BBBBB', 'C D C', 'C D C', 'C D C', 'C D C', 'C D C', 'BBBBB') 
			.aisle('BBBBB', 'BD DB', 'B   B', 'C   C', 'B   B', 'BD DB', 'BBBBB') 
			.aisle('AB@BA', 'ABCBA', 'BBCBB', 'BCCCB', 'BBCBB', 'ABCBA', 'ABBBA') 
			.where('A', Predicates.blocks('gtceu:nickeled_gray_iron_frame'))
			.where('B', Predicates.blocks('kubejs:wroughted_machine_casing')
                .or(Predicates.abilities(PartAbility.IMPORT_ITEMS).setMaxGlobalLimited(2).setPreviewCount(1))
                .or(Predicates.abilities(PartAbility.EXPORT_ITEMS).setMaxGlobalLimited(2).setPreviewCount(1))
                .or(Predicates.abilities(PartAbility.IMPORT_FLUIDS).setMaxGlobalLimited(2).setPreviewCount(1))
                .or(Predicates.abilities(PartAbility.EXPORT_FLUIDS).setMaxGlobalLimited(2).setPreviewCount(1))
                .or(Predicates.abilities(PartAbility.INPUT_ENERGY).setMaxGlobalLimited(1)))
			.where('C', Predicates.blocks('gtceu:tempered_glass'))
			.where('D', Predicates.blocks('gtceu:bronze_pipe_casing'))
			.where(' ', Predicates.any())
			.where('@', Predicates.controller(Predicates.blocks(definition.get())))
			.build()
		)
        .workableCasingModel('kubejs:block/casings/wroughted/machine_casing', 'gtceu:block/machines/brewery');

});