GTCEuStartupEvents.registry('gtceu:recipe_type', (event) => {
    event
        .create('electric_slurry_strainer')
        .category('ore_processing')
        .setMaxIOSize(1, 4, 1, 1)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)
		.setSound(GTSoundEntries.FURNACE)
});

GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('electric_slurry_strainer', 'multiblock')
        .rotationState(RotationState.ALL)
        .recipeType('electric_slurry_strainer') //inherenet threads?
		.appearanceBlock(() => Block.getBlock('kubejs:refractory_machine_casing'))
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('AAAAAAAAA', 'B   B   B', 'B   B   B', 'B   B   B', 'B   B   B', 'B   B   B', 'BCCCBCCCB', 'CCCCCCCCC') 
            .aisle('AAAAAAAAA', 'B   B   B', '         ', '         ', '         ', 'BCCCBCCCB', 'C   C   C', 'CDDDCDDDC') 
            .aisle('AAAAAAAAA', '         ', 'B   B   B', '         ', 'B   B   B', ' CCC CCC ', 'C   C   C', 'C   C   C') 
            .aisle('AAAAAAAAA', '         ', '         ', 'B   B   B', '         ', 'CCCCCCCCC', 'C   C   C', 'BEEEBEEEB') 
            .aisle('AAAAAAAAA', 'B   B   B', 'B   B   B', 'B   B   B', 'BCCCCCCCB', 'CCCCCCCCC', 'C   C   C', '         ') 
            .aisle('AAAAAAAAA', '         ', '         ', 'BCCCBCCCB', 'C   C   C', 'CDDDCDDDC', 'BEEEBEEEB', '         ') 
            .aisle('AAAAAAAAA', '         ', 'B   B   B', ' CCC CCC ', 'C   C   C', 'C   C   C', '         ', '         ') 
            .aisle('AAAAAAAAA', 'B   B   B', '         ', 'CCCCCCCCC', 'C   C   C', 'BEEEBEEEB', '         ', '         ') 
            .aisle('AAAAAAAAA', 'B   B   B', 'BCCCBCCCB', 'CCCCCCCCC', 'C   C   C', '         ', '         ', '         ') 
            .aisle('AAAAAAAAA', 'BCCCBCCCB', 'C   C   C', 'CDDDCDDDC', 'BEEEBEEEB', '         ', '         ', '         ') 
            .aisle('AAAAAAAAA', ' CCC CCC ', 'C   C   C', 'C   C   C', '         ', '         ', '         ', '         ') 
            .aisle('AAAAAAAAA', 'CCCCCCCCC', 'C   C   C', 'BEEEBEEEB', '         ', '         ', '         ', '         ') 
            .aisle('AAAAAAAAA', 'CCCCCCCCC', 'C   C   C', '         ', '         ', '         ', '         ', '         ') 
            .aisle('AAAAAAAAA', 'AFFFAFFFA', 'AEEEAEEEA', '         ', '         ', '         ', '         ', '         ') 
            .aisle('AAAAAAAAA', 'AAAA@AAAA', 'AAAAAAAAA', '         ', '         ', '         ', '         ', '         ') 
            .where('A', Predicates.blocks('kubejs:refractory_machine_casing')
                .or(Predicates.abilities(PartAbility.IMPORT_ITEMS).setMaxGlobalLimited(1).setPreviewCount(1))
                .or(Predicates.abilities(PartAbility.EXPORT_ITEMS).setMaxGlobalLimited(2).setPreviewCount(1))
                .or(Predicates.abilities(PartAbility.IMPORT_FLUIDS).setMaxGlobalLimited(1).setPreviewCount(1))
                .or(Predicates.abilities(PartAbility.INPUT_ENERGY).setMaxGlobalLimited(1)))
            .where('B', Predicates.blocks('gtceu:wrought_iron_frame'))
            .where(' ', Predicates.any())
            .where('C', Predicates.blocks('kubejs:wroughted_machine_casing'))
            .where('D', Predicates.blocks('minecraft:water'))
            .where('E', Predicates.blocks('kubejs:meshblock'))
            .where('F', Predicates.blocks('create:smart_chute'))
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .build()
        )
        .workableCasingModel('kubejs:block/hardmode/refractory_machine_casing','kubejs:block/multiblock/primitive_blast_furnace')

});