GTCEuStartupEvents.registry('gtceu:recipe_type', (event) => {

    event
        .create('basic_studiary')
        .category('computation')
        .setMaxIOSize(2, 1, 0, 0)
        .setProgressBar(GuiTextures.PROGRESS_BAR_REPLICATOR, FillDirection.LEFT_TO_RIGHT);

});

GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('basic_studiary', 'multiblock')
        .rotationState(RotationState.ALL)
        .recipeType('basic_studiary')
		.appearanceBlock(() => Block.getBlock('gtceu:treated_wood_planks'))
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('ABBBBBBBBBA', 'ABBBBBBBBBA', 'ABBBBBBBBBA', 'ABBBBBBBBBA', 'ABBBB@BBBBA', 'ABBBCDCBBBA', 'ABBBBBBBBBA', ' EEDCBCDEE ') 
            .aisle(' BB     BB ', ' BB     BB ', ' BB     BB ', ' BBCDDDCBB ', ' EFEGGGEFE ', '  HH   HH  ', '  GI   GJ  ', '     C  K  ') 
            .aisle(' MB L L BM ', ' MB L L BM ', ' MB DDD BM ', ' MBCDODCBM ', ' EEGGPGGEE ', '     I     ', '     Q     ', '     C     ') 
            .aisle('ABB     BBA', 'ABB     BBA', 'ABB DDD BBA', 'ABBCDDDCBBA', ' EEHGGGHEE ', '           ', '           ', '           ') 
            .aisle(' A  L L  A ', ' A  L L  A ', ' A  CBC  A ', ' A  HRH  A ', '   HH HH   ', '    H H    ', '           ', '           ') 
            .aisle('           ', '           ', '    HHH    ', '    HHH    ', '    HHH    ', '    HHH    ', '           ', '           ') 
            .where('A', Predicates.blocks('create:brass_ladder'))
            .where('B', Predicates.blocks('gtceu:treated_wood_planks'))
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .where('C', Predicates.blocks('gtceu:treated_wood_stairs'))
            .where('D', Predicates.blocks('gtceu:treated_wood_slab'))
            .where(' ', Predicates.any())
            .where('E', Predicates.blocks('create:brass_table_cloth'))
            .where('F', Predicates.blocks('minecraft:lectern'))
            .where('G', Predicates.blocks('minecraft:red_carpet'))
            .where('H', Predicates.blocks('gtceu:treated_wood_trapdoor'))
            .where('I', Predicates.blocks('minecraft:lantern'))
            .where('J', Predicates.blocks('minecraft:decorated_pot'))
            .where('K', Predicates.blocks('minecraft:potted_fern'))
            .where('L', Predicates.blocks('gtceu:treated_wood_fence'))
            .where('M', Predicates.blocks('gtceu:treated_wood_planks')
                .or(Predicates.abilities(PartAbility.IMPORT_ITEMS).setMaxGlobalLimited(2).setPreviewCount(1))
                .or(Predicates.abilities(PartAbility.EXPORT_ITEMS).setMaxGlobalLimited(2).setPreviewCount(1)))
            .where('O', Predicates.blocks('create:andesite_encased_shaft'))
            .where('P', Predicates.blocks('create:hand_crank'))
            .where('Q', Predicates.blocks('minecraft:chain'))
            .where('R', Predicates.blocks('create:red_seat'))
            .build()
        )
        .workableCasingModel('gtceu:block/treated_wood_planks', 'gtceu:block/multiblock/research_station');

});