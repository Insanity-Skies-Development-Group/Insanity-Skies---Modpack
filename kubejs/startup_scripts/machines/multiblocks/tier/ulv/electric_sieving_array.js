GTCEuStartupEvents.registry('gtceu:recipe_type', event => {

    event.create('electric_sieving_array')
        .category('resource_gen')
        .setEUIO('in')
        .setMaxIOSize(2, 6, 0, 0)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW_MULTIPLE, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.MINER);

});

GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('electric_sieving_array', 'multiblock')
        .rotationState(RotationState.ALL)
        .recipeType('electric_sieving_array')
		.appearanceBlock(() => Block.getBlock('kubejs:refractory_machine_casing'))
		.pattern(definition => FactoryBlockPattern.start()
			.aisle('ABBBBBA', 'ABBCBBA', 'ABBBBBA', 'ABBBBBA', 'BBBBBBB') 
			.aisle('BBBBBBB', 'BBDDDBB', 'BBBDBBB', 'BBBDBBB', 'BBEEEBB') 
			.aisle('BBBBBBB', 'BFFDFFB', 'BGGGGGB', 'B     B', 'B  E  B') 
			.aisle('BBBBBBB', 'BDDDDDB', 'BGGGGGB', 'B     B', 'BEEEEEB') 
			.aisle('BBBBBBB', 'BFFDFFB', 'BGGGGGB', 'B     B', 'B  E  B') 
			.aisle('BBBBBBB', 'BDDDDDB', 'BGGGGGB', 'B     B', 'BEEEEEB') 
			.aisle('BBBBBBB', 'BFFDFFB', 'BGGGGGB', 'B     B', 'B  E  B') 
			.aisle('BBBBBBB', 'BDDDDDB', 'BGGGGGB', 'B     B', 'BEEEEEB') 
			.aisle('BBBBBBB', 'BFFDFFB', 'BGGGGGB', 'B     B', 'B  E  B') 
			.aisle('BBBBBBB', 'BBDDDBB', 'BBBDBBB', 'BBBDBBB', 'BBEEEBB') 
			.aisle('ABBBBBA', 'ABB@BBA', 'ABBBBBA', 'ABBBBBA', 'BBBBBBB') 
			.where('A', Predicates.blocks('gtceu:nickeled_gray_iron_frame'))
			.where('B', Predicates.blocks('kubejs:refractory_machine_casing')
                .or(Predicates.abilities(PartAbility.IMPORT_ITEMS).setMaxGlobalLimited(2).setPreviewCount(1))
                .or(Predicates.abilities(PartAbility.EXPORT_ITEMS).setMaxGlobalLimited(6).setPreviewCount(1))
                .or(Predicates.abilities(PartAbility.INPUT_ENERGY).setMaxGlobalLimited(1)))
			.where('C', Predicates.blocks('create:andesite_encased_shaft'))
			.where('D', Predicates.blocks('kubejs:wroughted_pipe_casing'))
			.where('E', Predicates.blocks('gtceu:wrought_iron_frame'))
			.where('F', Predicates.blocks('create:chute'))
			.where('G', Predicates.blocks('kubejs:meshblock'))
			.where(' ', Predicates.any())
			.where('@', Predicates.controller(Predicates.blocks(definition.get())))
			.build()
		)
        .workableCasingModel('kubejs:block/hardmode/refractory_machine_casing', 'gtceu:block/machines/rock_crusher');

});