GTCEuStartupEvents.registry('gtceu:machine', (event) => {
//T1
    event
        .create('large_boiler_t1', 'multiblock')
        .machine((holder) => new $BoilerMachine(holder, 1600, 1)) //hard coded, doesnt scale w/ config
        .rotationState(RotationState.ALL)
        .recipeType('large_boiler')
		.appearanceBlock(() => Block.getBlock('gtceu:steam_machine_casing'))
        .recipeModifier((machine, recipe) => $BoilerMachine.recipeModifier(machine, recipe), true)
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('ABBBABBBBBA', 'ACCCACCCCCA', 'ACCCACCCCCA', ' CCC   A   ', '  C        ', '           ', '           ') 
            .aisle('BCCCCCCCCCB', 'CA AC     C', 'CA AC D D C', 'CA ACCCCCCC', ' C C   A   ', ' CCC       ', '           ') 
            .aisle('BCCCCCCCCCB', 'C D C     C', 'C DDDDDDDDC', 'C D CCCCCCC', 'C D CAAAAAC', ' CDC       ', '  D        ') 
            .aisle('BCCCCCCCCCB', 'CA AC     C', 'CA AC D D C', 'CA ACCCCCCC', ' C C   A   ', ' CCC       ', '           ') 
            .aisle('ABBBABBBBBA', 'ACCCACC@CCA', 'ACCCACCCCCA', ' CCC   A   ', '  C        ', '           ', '           ') 
            .where('A', Predicates.blocks('gtceu:bronze_frame'))
            .where('B', Predicates.blocks('gtceu:bronze_firebox_casing'))
            .where('C', Predicates.blocks('gtceu:steam_machine_casing')
                .or(Predicates.abilities(PartAbility.STEAM_IMPORT_ITEMS).setMaxGlobalLimited(1).setPreviewCount(1))
                .or(Predicates.blocks('gtceu:ulv_fluid_input').setMaxGlobalLimited(2).setPreviewCount(1))
                .or(Predicates.blocks('gtceu:ulv_fluid_output').setMaxGlobalLimited(3).setPreviewCount(1))
                .or(Predicates.abilities(PartAbility.IMPORT_FLUIDS).setMaxGlobalLimited(2).setPreviewCount(1))
                .or(Predicates.abilities(PartAbility.EXPORT_FLUIDS).setMaxGlobalLimited(2).setPreviewCount(1)))
            .where(' ', Predicates.any())
            .where('D', Predicates.blocks('gtceu:bronze_pipe_casing'))
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .build()
        )
        .workableCasingModel('gtceu:block/casings/solid/machine_casing_bronze_plated_bricks', 'gtceu:block/multiblock/generator/large_bronze_boiler');

//T2
    event
        .create('large_boiler_t2', 'multiblock')
        .machine((holder) => new $BoilerMachine(holder, 3200, 1)) //hard coded, doesnt scale w/ config
        .rotationState(RotationState.ALL)
        .recipeType('large_boiler')
		.appearanceBlock(() => Block.getBlock('kubejs:high_steam_machine_casing'))
        .recipeModifier((machine, recipe) => $BoilerMachine.recipeModifier(machine, recipe), true)
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('ABBBABBBBBA', 'ACCCACCCCCA', 'ACCCACCCCCA', ' CCC   A   ', '  C        ', '           ', '           ') 
            .aisle('BCCCCCCCCCB', 'CA AC     C', 'CA AC D D C', 'CA ACCCCCCC', ' C C   A   ', ' CCC       ', '           ') 
            .aisle('BCCCCCCCCCB', 'C D C     C', 'C DDDDDDDDC', 'C D CCCCCCC', 'C D CAAAAAC', ' CDC       ', '  D        ') 
            .aisle('BCCCCCCCCCB', 'CA AC     C', 'CA AC D D C', 'CA ACCCCCCC', ' C C   A   ', ' CCC       ', '           ') 
            .aisle('ABBBABBBBBA', 'ACCCACC@CCA', 'ACCCACCCCCA', ' CCC   A   ', '  C        ', '           ', '           ') 
            .where('A', Predicates.blocks('gtceu:wrought_iron_frame'))
            .where('B', Predicates.blocks('kubejs:primitive_heat_escape_casing'))
            .where('C', Predicates.blocks('kubejs:high_steam_machine_casing')
                .or(Predicates.abilities(PartAbility.IMPORT_ITEMS).setMaxGlobalLimited(2).setPreviewCount(1))
                .or(Predicates.abilities(PartAbility.IMPORT_FLUIDS).setMaxGlobalLimited(2).setPreviewCount(1))
                .or(Predicates.abilities(PartAbility.EXPORT_FLUIDS).setMaxGlobalLimited(2).setPreviewCount(1)))
            .where(' ', Predicates.any())
            .where('D', Predicates.blocks('kubejs:wroughted_pipe_casing'))
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .build()
        )
        .workableCasingModel('kubejs:block/casings/basic/high_steam_machine_casing', 'gtceu:block/multiblock/generator/large_steel_boiler');


//T3
    event
        .create('large_boiler_t3', 'multiblock')
        .machine((holder) => new $BoilerMachine(holder, 4800, 2)) //hard coded, doesnt scale w/ config
        .rotationState(RotationState.ALL)
        .recipeType('large_boiler')
		.appearanceBlock(() => Block.getBlock('kubejs:refractory_machine_casing'))
        .recipeModifier((machine, recipe) => $BoilerMachine.recipeModifier(machine, recipe), true)
            .pattern(definition => FactoryBlockPattern.start()
                .aisle('ABBBABBBBBA', 'ACCCACCCCCA', 'ACCCACCCCCA', ' CCC   A   ', '  C        ', '           ', '           ') 
                .aisle('BCCCCCCCCCB', 'CA AC     C', 'CA AC D D C', 'CA ACCCCCCC', ' C C   A   ', ' CCC       ', '           ') 
                .aisle('BCCCCCCCCCB', 'C D C     C', 'C DDDDDDDDC', 'C D CCCCCCC', 'C D CAAAAAC', ' CDC       ', '  D        ') 
                .aisle('BCCCCCCCCCB', 'CA AC     C', 'CA AC D D C', 'CA ACCCCCCC', ' C C   A   ', ' CCC       ', '           ') 
                .aisle('ABBBABBBBBA', 'ACCCACC@CCA', 'ACCCACCCCCA', ' CCC   A   ', '  C        ', '           ', '           ') 
                .where('A', Predicates.blocks('gtceu:steel_frame'))
                .where('B', Predicates.blocks('gtceu:steel_firebox_casing'))
                .where('C', Predicates.blocks('kubejs:refractory_machine_casing')
                .or(Predicates.abilities(PartAbility.IMPORT_ITEMS).setMaxGlobalLimited(2).setPreviewCount(1))
                .or(Predicates.abilities(PartAbility.IMPORT_FLUIDS).setMaxGlobalLimited(2).setPreviewCount(1))
                .or(Predicates.abilities(PartAbility.EXPORT_FLUIDS).setMaxGlobalLimited(2).setPreviewCount(1)))
                .where(' ', Predicates.any())
                .where('D', Predicates.blocks('gtceu:steel_pipe_casing'))
                .where('@', Predicates.controller(Predicates.blocks(definition.get())))
                .build()
            )
        .workableCasingModel('kubejs:block/hardmode/refractory_machine_casing', 'gtceu:block/multiblock/generator/large_steel_boiler');

});