GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('high_pressure_steam_hammer', 'multiblock')
        .rotationState(RotationState.ALL)
        .recipeType('forge_hammer')
        .machine((holder) => new $SteamMulti(holder, 4)) //to fix scaler as a config in multi in addition to fluid compat
        .appearanceBlock(() => Block.getBlock('kubejs:high_steam_machine_casing'))
        .recipeModifier((machine, recipe) => $SteamMulti.recipeModifier(machine, recipe), true)
        .pattern(definition => FactoryBlockPattern.start()
            .aisle(' BBB ', ' BBB ', '  B  ', '     ', '     ', '     ') 
            .aisle('BBBBB', 'B   B', 'B   B', '     ', '     ', '     ') 
            .aisle('BBBBB', 'B C B', 'B   B', 'B D B', 'EEDEE', '  F  ') 
            .aisle('BBBBB', 'B   B', 'B   B', '     ', '     ', '     ') 
            .aisle(' BBB ', ' BGB ', '  B  ', '     ', '     ', '     ') 
            .where('A', Predicates.blocks('minecraft:stone'))
            .where('B', Predicates.blocks('kubejs:high_steam_machine_casing')
                .or(Predicates.abilities(PartAbility.STEAM_IMPORT_ITEMS).setMaxGlobalLimited(2).setPreviewCount(2))
                .or(Predicates.abilities(PartAbility.STEAM).setExactLimit(1))
                .or(Predicates.abilities(PartAbility.STEAM_EXPORT_ITEMS).setMaxGlobalLimited(2).setPreviewCount(2)))
            .where(' ', Predicates.any())
            .where('C', Predicates.blocks('gtceu:steel_machine_casing'))
            .where('D', Predicates.blocks('gtceu:wrought_iron_block'))
            .where('E', Predicates.blocks('gtceu:wrought_iron_frame'))
            .where('F', Predicates.blocks('minecraft:orange_wool'))
            .where('G', Predicates.blocks('gtceu:high_pressure_steam_hammer'))
            .build()
        )
        .workableCasingModel('kubejs:block/casings/basic/high_steam_machine_casing','gtceu:block/machines/forge_hammer');

});