GTCEuStartupEvents.registry('gtceu:recipe_type', (event) => {
    event
        .create('steam_assembler')
        .category('steam')
        .setMaxIOSize(8, 1, 1, 0)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW_MULTIPLE, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.ASSEMBLER);
});

GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('steam_assembler', 'multiblock')
        .machine((holder) => new $SteamMulti(holder, 1, 2)) //to fix scaler as a config in multi in addition to fluid compat
        .rotationState(RotationState.ALL)
        .recipeType('steam_assembler')
		.appearanceBlock(() => Block.getBlock('kubejs:high_steam_machine_casing'))
        .recipeModifier((machine, recipe) => $SteamMulti.recipeModifier(machine, recipe), true)
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('       BBB       ', '       CDC       ', '       ECE       ', '                 ') 
            .aisle('     BBBBBBB     ', '     CFCGCFC     ', '     ECCCCCE     ', '        E        ') 
            .aisle('BBBBBBBBBBBBBBBBB', 'CFFFCHIJGJIHCFFFC', 'CEEECCC E CCCEEEC', '      CCCCC      ') 
            .aisle('BBBBBBBBBBBBBBBBB', 'CGGGGGGGLGGGGGGGC', 'CCCCCIH   HICCCCC', '   EECCFFFCCEE   ') 
            .aisle('BBBBBBBBBBBBBBBBB', 'CFFFCHIJGJIHCFFFC', 'CEEECCC E CCCEEEC', '      CCCCC      ') 
            .aisle('     BBBBBBB     ', '     CFCGCFC     ', '     ECCCCCE     ', '        E        ') 
            .aisle('       BBB       ', '       C@C       ', '       ECE       ', '                 ') 
            .where(' ', Predicates.any())
            .where('B', Predicates.blocks('gtceu:steel_machine_casing'))
            .where('C', Predicates.blocks('kubejs:high_steam_machine_casing')
                .or(Predicates.blocks('gtceu:ulv_fluid_input').setMaxGlobalLimited(1).setPreviewCount(1)) // Needs to be Fork: Steam Fluid Input to not steam conflict
                .or(Predicates.abilities(PartAbility.STEAM_IMPORT_ITEMS).setMaxGlobalLimited(2).setPreviewCount(1))
                .or(Predicates.abilities(PartAbility.STEAM).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.STEAM_EXPORT_ITEMS).setMaxGlobalLimited(1)))
            .where('D', Predicates.blocks('create:andesite_encased_shaft'))
            .where('E', Predicates.blocks('gtceu:gray_iron_frame'))
            .where('F', Predicates.blocks('gtceu:tempered_glass'))
            .where('G', Predicates.blocks('kubejs:wroughted_gearbox'))
            .where('H', Predicates.blocks('kubejs:wroughted_pipe_casing'))
            .where('I', Predicates.blocks('gtceu:wrought_iron_frame'))
            .where('J', Predicates.blocks('create:mechanical_arm'))
            .where('L', Predicates.blocks('create:depot'))
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .build()
        )
        .workableCasingModel('kubejs:block/casings/basic/high_steam_machine_casing','gtceu:block/machines/assembler');
});
