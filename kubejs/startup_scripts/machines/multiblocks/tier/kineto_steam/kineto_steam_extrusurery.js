GTCEuStartupEvents.registry('gtceu:recipe_type', (event) => {

    event
        .create('steam_extrusury')
        .category('steam')
        .setMaxIOSize(2, 1, 0, 0)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW_MULTIPLE, FillDirection.LEFT_TO_RIGHT)

});

GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('steam_extrusury', 'multiblock')
        .machine((holder) => new $SteamMulti(holder, 1, 4))
        .recipeType('steam_extrusury')
        .rotationState(RotationState.ALL)
        .appearanceBlock(() => Block.getBlock('kubejs:high_steam_machine_casing'))
        .recipeModifier((machine, recipe) => $SteamMulti.recipeModifier(machine, recipe), true)
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('  BBB  ', '  BBB  ', '  BBB  ') 
            .aisle('BBBBBBB', 'BBBCBBB', 'DDBEBDD') 
            .aisle('BBBBBBB', 'FGGHGGB', 'BBBEBBB') 
            .aisle('BBBBBBB', 'BBBCBBB', 'DDBEBDD') 
            .aisle('  BBB  ', '  B@B  ', '  BBB  ') 
            .where(' ', Predicates.any())
            .where('B', Predicates.blocks('kubejs:high_steam_machine_casing')
                .or(Predicates.abilities(PartAbility.STEAM_IMPORT_ITEMS).setMaxGlobalLimited(2).setPreviewCount(2))
                .or(Predicates.abilities(PartAbility.STEAM).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.STEAM_EXPORT_ITEMS).setMaxGlobalLimited(2).setPreviewCount(2)))
            .where('C', Predicates.blocks('kubejs:wroughted_pipe_casing'))
            .where('D', Predicates.blocks('gtceu:wrought_iron_frame'))
            .where('E', Predicates.blocks('gtceu:tempered_glass'))
            .where('F', Predicates.blocks('create:andesite_encased_shaft'))
            .where('G', Predicates.blocks('kubejs:wroughted_gearbox'))
            .where('H', Predicates.blocks('create:depot'))
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .build()
        )
        .workableCasingModel('kubejs:block/casings/basic/high_steam_machine_casing', 'gtceu:block/machines/extruder');

    });