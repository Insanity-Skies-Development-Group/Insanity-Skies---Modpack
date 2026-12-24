//prim hatch + kinetics
GTCEuStartupEvents.registry('gtceu:recipe_type', event => {

    event.create('primitive_wiremill')
        .category('primitive')
        .setEUIO('in')
        .setMaxIOSize(2, 2, 0, 0)
        .setProgressBar(GuiTextures.PROGRESS_BAR_WIREMILL, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.MOTOR);

});

GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('primitive_wiremill', 'primitive')
        .rotationState(RotationState.ALL)
        .recipeType('primitive_wiremill')
		.appearanceBlock(() => Block.getBlock('kubejs:refractory_machine_casing'))
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('AAA', 'ABA', 'AAA') 
            .aisle('AAA', 'CDC', 'AAA') 
            .aisle('AAA', 'CDC', 'AAA') 
            .aisle('AAA', 'CDC', 'AAA') 
            .aisle('AAA', 'A@A', 'AAA') 
            .where('A', Predicates.blocks('kubejs:refractory_machine_casing')
                .or(Predicates.blocks('gtceu:primitive_hatch').setMaxGlobalLimited(2).setPreviewCount(1)))
            .where('B', Predicates.blocks('create:andesite_encased_shaft')) //kinetic hatch
            .where('C', Predicates.blocks('gtceu:tempered_glass'))
            .where('D', Predicates.blocks('kubejs:wroughted_pipe_casing'))
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .build()
        )
        .workableCasingModel('kubejs:block/hardmode/refractory_machine_casing','gtceu:block/machines/wiremill')
		.editableUI(
			global.ui_builder({
				group: 'primitive',
				name: 'primitive_wiremill',
				size: [166, 50],
				background: GuiTextures.BACKGROUND,
				progress: {
					pos: [70, 16],
					size: [20, 20],
					texture: GuiTextures.PROGRESS_BAR_WIREMILL
				},
				inputs: [
					{ type: 'item', index: 0, pos: [16, 16], texture: GuiTextureGroup(GuiTextures.SLOT, GuiTextures.WIREMILL_OVERLAY) },
					{ type: 'item', index: 1, pos: [34, 16], texture: GuiTextureGroup(GuiTextures.SLOT, GuiTextures.CIRCUIT_OVERLAY) },
				],
				outputs: [
					{ type: 'item', index: 0, pos: [106, 16], texture: GuiTextures.SLOT },
					{ type: 'item', index: 1, pos: [124, 16], texture: GuiTextureGroup(GuiTextures.SLOT, GuiTextures.DUST_OVERLAY) }
				],
			})
		);
});