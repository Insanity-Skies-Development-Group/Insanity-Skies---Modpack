GTCEuStartupEvents.registry('gtceu:recipe_type', (event) => {

    event
        .create('steam_lathe')
        .category('steam')
        .setMaxIOSize(1, 2, 0, 0)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW_MULTIPLE, FillDirection.LEFT_TO_RIGHT)

});

GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('steam_lathe', 'multiblock')
        .machine((holder) => new $SteamMulti(holder, 1, 6))
        .recipeType('steam_lathe')
        .rotationState(RotationState.ALL)
		.appearanceBlock(() => Block.getBlock('gtceu:steam_machine_casing'))
        .recipeModifier((machine, recipe) => $SteamMulti.recipeModifier(machine, recipe), true)
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('AAAAA', 'AAAAA', 'BBBBB') 
            .aisle('AAAAA', 'CDEDA', 'AFFFA') 
            .aisle('AAAAA', 'AA@AA', 'BBBBB') 
            .where('A', Predicates.blocks('kubejs:high_steam_machine_casing')
                .or(Predicates.abilities(PartAbility.STEAM_IMPORT_ITEMS).setMaxGlobalLimited(2).setPreviewCount(2))
                .or(Predicates.abilities(PartAbility.STEAM).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.STEAM_EXPORT_ITEMS).setMaxGlobalLimited(2).setPreviewCount(2)))
            .where('B', Predicates.blocks('gtceu:wrought_iron_frame'))
            .where('C', Predicates.blocks('create:andesite_encased_shaft'))
            .where('D', Predicates.blocks('kubejs:wroughted_gearbox'))
            .where('E', Predicates.blocks('create:depot'))
            .where('F', Predicates.blocks('gtceu:tempered_glass'))
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .build()
        )
        .workableCasingModel('kubejs:block/casings/basic/high_steam_machine_casing', 'gtceu:block/machines/lathe');

});