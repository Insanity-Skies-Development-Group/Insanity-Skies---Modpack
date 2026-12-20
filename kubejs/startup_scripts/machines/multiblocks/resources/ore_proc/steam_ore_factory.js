GTCEuStartupEvents.registry('gtceu:recipe_type', (event) => {
    event
        .create('steam_ore_processing')
        .category('ore_processing')
        .setMaxIOSize(1, 4, 1, 0)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.FURNACE);
});

GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('steam_ore_factory', 'multiblock')
        .machine((holder) => new $SteamMulti(holder, 1, 4)) //to fix scaler as a config in multi in addition to fluid compat
        .rotationState(RotationState.ALL)
        .recipeType('steam_ore_processing')
		.appearanceBlock(() => Block.getBlock('kubejs:high_steam_machine_casing'))
        .recipeModifier((machine, recipe) => $SteamMulti.recipeModifier(machine, recipe), true)
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('   B   B   ', '   B   B   ', '           ', '           ', '           ', '           ', '           ', '           ', '           ') 
            .aisle('    CDC    ', '    EEE    ', '    EEE    ', '     E     ', '           ', '           ', '           ', '           ', '           ') 
            .aisle('B DDCCCDD B', 'B EEFFFEE B', '  EE   EE  ', '   EEEEE   ', '    EEE    ', '     E     ', '           ', '           ', '           ') 
            .aisle(' CCCCDCCCC ', ' EG F F GE ', ' E       E ', '  E     E  ', '  EEE EEE  ', '   EEEEE   ', '   EEEEE   ', '    E E    ', '    C C    ') 
            .aisle(' DCCCDCCCD ', ' E  F F  E ', ' E       E ', ' EE     EE ', '  E     E  ', '  EE E EE  ', '   E E E   ', '   E E E   ', '   C C C   ') 
            .aisle(' CCCCDCCCC ', ' EG F F GE ', ' E       E ', '  E     E  ', '  EEE EEE  ', '   EEEEE   ', '   EEEEE   ', '    E E    ', '    C C    ') 
            .aisle('B DDCCCDD B', 'B EEFFFEE B', '  EE   EE  ', '   EEEEE   ', '    EEE    ', '     E     ', '           ', '           ', '           ') 
            .aisle('    CDC    ', '    E@E    ', '    EEE    ', '     E     ', '           ', '           ', '           ', '           ', '           ') 
            .aisle('   B   B   ', '   B   B   ', '           ', '           ', '           ', '           ', '           ', '           ', '           ') 
            .where(' ', Predicates.any())
            .where('B', Predicates.blocks('gtceu:gray_iron_frame'))
            .where('C', Predicates.blocks('gtceu:steel_machine_casing'))
            .where('D', Predicates.blocks('kubejs:primitive_heat_escape_casing'))
            .where('E', Predicates.blocks('kubejs:high_steam_machine_casing')
                .or(Predicates.blocks('gtceu:ulv_fluid_input').setPreviewCount(1).setMaxGlobalLimited(1)) // Needs to be Fork: Steam Fluid Input to not steam conflict
                .or(Predicates.abilities(PartAbility.STEAM_IMPORT_ITEMS).setPreviewCount(1).setMaxGlobalLimited(2))
                .or(Predicates.abilities(PartAbility.STEAM).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.STEAM_EXPORT_ITEMS).setPreviewCount(1).setMaxGlobalLimited(2)))
            .where('F', Predicates.blocks('kubejs:meshblock'))
            .where('G', Predicates.blocks('minecraft:water'))
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .build()
        )
        .workableCasingModel('kubejs:block/casings/basic/high_steam_machine_casing','kubejs:block/multiblock/primitive_blast_furnace');

});
