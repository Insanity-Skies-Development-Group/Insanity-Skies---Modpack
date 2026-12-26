GTCEuStartupEvents.registry('gtceu:recipe_type', (event) => {

    event
        .create('steam_lumberyard')
        .category('steam')
        .setMaxIOSize(1, 2, 0, 0)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW_MULTIPLE, FillDirection.LEFT_TO_RIGHT)

});


GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('steam_lumberyard', 'multiblock')
        .machine((holder) => new $SteamMulti(holder, 1, 16))
        .recipeType('steam_lumberyard')
        .rotationState(RotationState.ALL)
		.appearanceBlock(() => Block.getBlock('gtceu:steam_machine_casing'))
        .recipeModifier((machine, recipe) => $SteamMulti.recipeModifier(machine, recipe), true)
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('      BBCCCCCBB      ', '      BBCCCCCBB      ', '      BBDDDDDBB      ', '                     ', '                     ', '                     ', '                     ', '                     ', '                     ') 
            .aisle('    CCBCCCCCCCBCC    ', '    CCBEEEEEEEBCC    ', '    DDBF     FBDD    ', '       F     F       ', '       F     F       ', '       F     F       ', '                     ', '                     ', '                     ') 
            .aisle(' BBCCCCCCCCCCCCCCCBB ', ' BBCCEEEEEEEEEEECCBB ', ' BBDD           DDBB ', '                     ', '                     ', '         GGG         ', '       F  G  F       ', '                     ', '                     ') 
            .aisle(' BCCCCCCCCCCCCCCCCCB ', ' BCEEEEEEEHEEEEEEECB ', ' BF       A       FB ', '  F       A       F  ', '  F       A       F  ', '         GAG         ', '         GGG         ', '       F     F       ', '                     ') 
            .aisle(' CCCCCCCCCCCCCCCCCCC ', ' CEEEEEEEEEEEEEEEEEC ', ' D                 D ', '                     ', '                     ', '  F      GGG  GGG F  ', '          G    G     ', '       F     F       ', '                     ') 
            .aisle('CCCCCCCCCCCCCCCCCCCCC', 'CCEEEEEEEEEEEEEHEEECC', 'DD   I         A   DD', '               A     ', '               A     ', '  F           GAG F  ', '              GGG    ', '                     ', '       F     F       ') 
            .aisle('CCCCCCCCCCCCCCCCCCCCC', 'CEEEEEEEEEEEEEEEEEEEC', 'D                   D', '                     ', '                     ', '              GGG    ', '  F            G  F  ', '                     ', '       F     F       ') 
            .aisle('CCCCCCCCCCCCCCCCCCCCC', 'CEEHHHHEEEEEEEEEEEEEC', 'D  JJJJ             D', '                     ', '                     ', '                     ', '  F               F  ', '                     ', '       F     F       ') 
            .aisle('CCCCCCCCCCCCCCCCCCCCC', 'CEHHHHHHEEEEEEEEEEEEC', 'D JJJJJJ            D', '   JJJJ              ', '                     ', '                     ', '  F               F  ', '                     ', '       F     F       ') 
            .aisle('CCCCCCCCCCCCCCCCCCCCC', 'CCEHHHHEEEEEEEEEEEECC', 'DD JJJJ            DD', '                     ', '             GGG     ', '  F           G   F  ', '                     ', '                     ', '       F     F       ') 
            .aisle(' CCCCCCCCCCCCCCCCCCC ', ' CEEEEEEEEEEEEHEEEEC ', ' D            A    D ', '              A      ', '             GAG     ', '  F          GGG  F  ', '                     ', '       F     F       ', '                     ') 
            .aisle(' BCCCCCCCCCCCCCCCCCB ', ' BCEEEEEEEEEEEEEEECB ', ' BF               FB ', '  F               F  ', '  F          GGG  F  ', '              G      ', '                     ', '       F     F       ', '                     ') 
            .aisle(' BBCCCCCCCCCCCCCCCBB ', ' BBCCEEEEEEEEEEECCBB ', ' BBDD           DDBB ', '                     ', '                     ', '                     ', '       F     F       ', '                     ', '                     ') 
            .aisle('    CCBCCCCCCCBCC    ', '    CCBEEEEEEEBCC    ', '    DDBF     FBDD    ', '       F     F       ', '       F     F       ', '       F     F       ', '                     ', '                     ', '                     ') 
            .aisle('      BBCCCCCBB      ', '      @BCCCCCBB      ', '      BBD   DBB      ', '                     ', '                     ', '                     ', '                     ', '                     ', '                     ') 
            .aisle('        CCCCC        ', '        CKKKC        ', '        D   D        ', '                     ', '                     ', '                     ', '                     ', '                     ', '                     ') 
            .aisle('        CCCCC        ', '        C   C        ', '        D   D        ', '                     ', '                     ', '                     ', '                     ', '                     ', '                     ') 
            .aisle('        CKKKC        ', '        C   C        ', '        D   D        ', '                     ', '                     ', '                     ', '                     ', '                     ', '                     ') 
            .where('A', Predicates.blocks('minecraft:oak_log'))
            .where(' ', Predicates.any())
            .where('B', Predicates.blocks('gtceu:steam_machine_casing')
                .or(Predicates.abilities(PartAbility.STEAM_IMPORT_ITEMS).setMaxGlobalLimited(2).setPreviewCount(2))
                .or(Predicates.abilities(PartAbility.STEAM).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.STEAM_EXPORT_ITEMS).setMaxGlobalLimited(2).setPreviewCount(2)))
            .where('C', Predicates.blocks('gtceu:treated_wood_planks'))
            .where('D', Predicates.blocks('gtceu:treated_wood_fence'))
            .where('E', Predicates.blocks('minecraft:grass_block'))
            .where('F', Predicates.blocks('gtceu:treated_wood_frame'))
            .where('G', Predicates.blocks('minecraft:oak_leaves'))
            .where('H', Predicates.blocks('minecraft:dirt'))
            .where('I', Predicates.blocks('create:mechanical_saw'))
            .where('J', Predicates.blocks('minecraft:stripped_oak_log'))
            .where('K', Predicates.blocks('gtceu:treated_wood_slab'))
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .build()
        )
        .workableCasingModel('gtceu:block/casings/solid/machine_casing_bronze_plated_bricks', 'gtceu:block/machines/cutter');

});