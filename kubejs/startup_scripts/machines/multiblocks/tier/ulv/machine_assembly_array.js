GTCEuStartupEvents.registry('gtceu:recipe_type', event => {

    event.create('machine_assembly_array')
        .category('electric')
        .setEUIO('in')
        .setMaxIOSize(10, 1, 2, 0)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW_MULTIPLE, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.ASSEMBLER);

});

GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('machine_assembly_array', 'multiblock')
        .rotationState(RotationState.ALL)
        .machine((holder) => new $AssemblyLineMulti(holder))
        .recipeType('machine_assembly_array')
		.appearanceBlock(() => Block.getBlock('kubejs:wroughted_machine_casing'))
        .pattern(definition => FactoryBlockPattern.start($RelativeDirection.BACK, $RelativeDirection.UP, $RelativeDirection.RIGHT)
            .aisle('A   A', 'ABCBA', 'BBBBB', '@BBBB', ' BBB ') 
            .aisle('     ', 'ABCBA', 'BDDDB', 'BDEDB', ' BBB ') 
            .aisle('     ', 'BBCBB', 'BEDEB', 'BBEBB', 'BBBBB') 
            .aisle('     ', 'BBCBB', 'BEDEB', 'BBEBB', 'BBBBB') 
            .aisle('     ', 'BBCBB', 'FGDGF', 'F E F', 'BBBBB') 
            .aisle('     ', 'BBCBB', 'FHDHF', 'F E F', 'BBBBB') 
            .aisle('     ', 'BBCBB', 'FGDGF', 'F E F', 'BBBBB') 
            .aisle('     ', 'BBCBB', 'BEDEB', 'BBEBB', 'BBBBB') 
            .aisle('     ', 'BBCBB', 'BEDEB', 'BBEBB', 'BBBBB') 
            .aisle('     ', 'ABCBA', 'BDDDB', 'BDEDB', ' BBB ') 
            .aisle('A   A', 'ABIBA', 'BBBBB', 'BBBBB', ' BBB ') 
            .where('A', Predicates.blocks('gtceu:wrought_iron_frame'))
            .where(' ', Predicates.any())
            .where('B', Predicates.blocks('kubejs:wroughted_machine_casing')
                .or(Predicates.abilities(PartAbility.IMPORT_FLUIDS).setMaxGlobalLimited(2).setPreviewCount(1))
                .or(Predicates.abilities(PartAbility.INPUT_ENERGY).setExactLimit(1)))
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .where('C', Predicates.blocks('gtceu:ulv_input_bus'))
            .where('D', Predicates.blocks('kubejs:wroughted_gearbox'))
            .where('E', Predicates.blocks('kubejs:wroughted_pipe_casing'))
            .where('F', Predicates.blocks('gtceu:tempered_glass'))
            .where('G', Predicates.blocks('create:mechanical_arm'))
            .where('H', Predicates.blocks('create:depot'))
            .where('I', Predicates.blocks('gtceu:ulv_output_bus')
                .addTooltips(Component.translatable("gtceu.multiblock.pattern.location_end")))
            .build()
        )
        ["partSorter(java.util.function.Function)"]((holder) => $AssemblyLineMulti.partSorter(holder))
        .workableCasingModel('kubejs:block/casings/wroughted/machine_casing','gtceu:block/machines/assembler');

});