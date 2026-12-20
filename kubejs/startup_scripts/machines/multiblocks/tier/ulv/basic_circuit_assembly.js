GTCEuStartupEvents.registry('gtceu:recipe_type', event => {

    event.create('basic_circuit_assembly')
        .category('circuitry')
        .setEUIO('in')
        .setMaxIOSize(12, 2, 3, 0)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW_MULTIPLE, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.ASSEMBLER);

});

GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('basic_circuit_assembly', 'multiblock')
        .rotationState(RotationState.ALL)
        .recipeType('basic_circuit_assembly')
		.appearanceBlock(() => Block.getBlock('gtceu:solid_machine_casing'))
        .pattern(definition => FactoryBlockPattern.start()
            .aisle(' BBBBB ', ' BBCBB ', ' DBBBD ', '   B   ', '       ') 
            .aisle('DBBBBBD', ' BEFEB ', ' B   B ', ' BB BB ', '  BBB  ') 
            .aisle('DBBBBBD', 'DBGFGBD', 'BB   BB', 'DB   BD', ' BHBHB ') 
            .aisle('DBBBBBD', 'BFFFFFB', 'B     B', 'B     B', ' HHBHH ') 
            .aisle('BBBBBBB', 'BGDFDGB', 'B D D B', 'H D D H', ' HBBBH ') 
            .aisle('BBBBBBB', 'BIIEIIB', 'H     H', 'H     H', ' HBHBH ') 
            .aisle('BBBBBBB', 'BGDFDGB', 'B D D B', 'H D D H', ' HBBBH ') 
            .aisle('DBBBBBD', 'BFFFFFB', 'B     B', 'B     B', ' HHBHH ') 
            .aisle('DBBBBBD', 'DBGFGBD', 'BB   BB', 'DB   BD', ' BHBHB ') 
            .aisle('DBBBBBD', ' BEFEB ', ' B   B ', ' BB BB ', '  BBB  ') 
            .aisle(' BBBBB ', ' BB@BB ', ' DBBBD ', '   B   ', '       ') 
            .where('B', Predicates.blocks('gtceu:solid_machine_casing')
                .or(Predicates.abilities(PartAbility.IMPORT_ITEMS).setMaxGlobalLimited(6).setPreviewCount(1))
                .or(Predicates.abilities(PartAbility.EXPORT_ITEMS).setMaxGlobalLimited(2).setPreviewCount(1))
                .or(Predicates.abilities(PartAbility.IMPORT_FLUIDS).setMaxGlobalLimited(3).setPreviewCount(1))
                .or(Predicates.abilities(PartAbility.INPUT_ENERGY).setMaxGlobalLimited(1)))
            .where(' ', Predicates.any())
            .where('C', Predicates.blocks('create:andesite_encased_shaft'))
            .where('D', Predicates.blocks('gtceu:steel_frame'))
            .where('E', Predicates.blocks('create:depot'))
            .where('F', Predicates.blocks('gtceu:steel_gearbox'))
            .where('G', Predicates.blocks('create:mechanical_arm'))
            .where('H', Predicates.blocks('gtceu:tempered_glass'))
            .where('I', Predicates.blocks('gtceu:steel_pipe_casing'))
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .build()
        )
        .workableCasingModel('gtceu:block/casings/solid/machine_casing_solid_steel','gtceu:block/machines/circuit_assembler');
});