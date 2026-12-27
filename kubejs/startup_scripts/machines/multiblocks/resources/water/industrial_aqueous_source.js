GTCEuStartupEvents.registry('gtceu:recipe_type', event => {

    event.create('industrial_aqueous_source_active')
        .category('resource_gen')
        .setEUIO('in')
        .setMaxIOSize(1, 0, 0, 1)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW_MULTIPLE, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.BATH);

    event.create('industrial_aqueous_source_passive')
        .category('resource_gen')
        .setEUIO('in')
        .setMaxIOSize(1, 0, 0, 1)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW_MULTIPLE, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.BATH);

});

GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('industrial_aqueous_source', 'multiblock')
        .rotationState(RotationState.ALL)
        .recipeTypes(['industrial_aqueous_source_active','industrial_aqueous_source_passive'])
		.appearanceBlock(() => Block.getBlock('kubejs:refractory_machine_casing'))
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('    BBB    ', '    BCB    ', '    BCB    ', '    BCB    ', '    BBB    ') 
            .aisle('    BBB    ', '    CDC    ', '    CDC    ', '    CDC    ', '    B B    ') 
            .aisle('  E BBB E  ', '  EEBCBEE  ', '    BDB    ', '    BCB    ', '    BBB    ') 
            .aisle('           ', '  E     E  ', '     D     ', '           ', '           ') 
            .aisle('BBB     BBB', 'BCB     BCB', 'BCB  D  BCB', 'BCB     BCB', 'BBB     BBB') 
            .aisle('BBB     BBB', 'CDC     CDC', 'CDDDDDDDDDC', 'CDC     CDC', 'B B     B B') 
            .aisle('BBB     BBB', 'BCB     BCB', 'BCB  D  BCB', 'BCB     BCB', 'BBB     BBB') 
            .aisle('           ', 'E         E', '     D     ', '           ', '           ') 
            .aisle('E  BBBBB  E', 'EEEBCBCBEEE', '   BCDCB   ', '   BCBCB   ', '   BBBBB   ') 
            .aisle('   BBBBB   ', '   B D B   ', '   BDDDB   ', '   B D B   ', '   BBBBB   ') 
            .aisle('   BBBBB   ', '   C   C   ', '   C D C   ', '   C   C   ', '   BBBBB   ') 
            .aisle('   BBBBB   ', '   B D B   ', '   BDDDB   ', '   B D B   ', '   BBBBB   ') 
            .aisle('   BBBBB   ', '   BCBCB   ', '   BC@CB   ', '   BCBCB   ', '   BBBBB   ') 
            .where(' ', Predicates.any())
            .where('B', Predicates.blocks('kubejs:refractory_machine_casing')
                .or(Predicates.abilities(PartAbility.IMPORT_ITEMS).setMaxGlobalLimited(2).setPreviewCount(1))
                .or(Predicates.abilities(PartAbility.EXPORT_FLUIDS).setMaxGlobalLimited(3).setPreviewCount(1))
                .or(Predicates.abilities(PartAbility.INPUT_ENERGY).setMaxGlobalLimited(1)))
            .where('C', Predicates.blocks('gtceu:tempered_glass'))
            .where('D', Predicates.blocks('kubejs:wroughted_pipe_casing'))
            .where('E', Predicates.blocks('gtceu:wrought_iron_frame'))
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .build()
        )
        .workableCasingModel('kubejs:block/hardmode/refractory_machine_casing', 'gtceu:block/multiblock/primitive_pump')

    });