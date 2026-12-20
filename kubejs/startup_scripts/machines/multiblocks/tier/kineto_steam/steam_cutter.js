GTCEuStartupEvents.registry('gtceu:recipe_type', (event) => {
    event
        .create('steam_cutter')
        .category('steam')
        .setMaxIOSize(1, 2, 0, 0)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW_MULTIPLE, FillDirection.LEFT_TO_RIGHT)
});

GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('steam_cutter', 'multiblock')
        .machine((holder) => new $SteamMulti(holder, 1, 8)) //to fix scaler as a config in multi in addition to fluid compat
        .rotationState(RotationState.ALL)
        .recipeType('steam_cutter')
		.appearanceBlock(() => Block.getBlock('gtceu:steam_machine_casing'))
        .recipeModifier((machine, recipe) => $SteamMulti.recipeModifier(machine, recipe), true)
        .pattern(definition => FactoryBlockPattern.start()
        	.aisle('AAA', 'ABA', 'CAC') 
        	.aisle('AAA', 'ADA', 'CEC') 
        	.aisle('AAA', 'AFA', 'CEC') 
        	.aisle('AAA', 'ADA', 'CEC') 
        	.aisle('AAA', 'A@A', 'CAC') 
        	.where('A', Predicates.blocks('gtceu:steam_machine_casing'))
        	.where('B', Predicates.blocks('create:andesite_casing'))
        	.where('C', Predicates.blocks('gtceu:bronze_frame'))
        	.where('D', Predicates.blocks('gtceu:bronze_gearbox'))
        	.where('E', Predicates.blocks('gtceu:tempered_glass'))
        	.where('F', Predicates.blocks('create:mechanical_saw'))
        	.where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .build()
        )
        .workableCasingModel('gtceu:block/casings/solid/machine_casing_bronze_plated_bricks', 'gtceu:block/machines/cutter');

    });