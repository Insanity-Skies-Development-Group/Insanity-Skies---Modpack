GTCEuStartupEvents.registry('gtceu:recipe_type', event => {

	event.create('large_rugged_forge')
		.category('primitive')
		.setMaxIOSize(3, 2, 0, 0)
		.setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)
		.setSound(GTSoundEntries.FURNACE)

});


GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('large_rugged_forge', 'primitive')
        .rotationState(RotationState.ALL)
        .recipeType('large_rugged_forge')
		.appearanceBlock(() => Block.getBlock('kubejs:reinforced_stone_bricks'))
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('   B B   ', '   BCB   ', '   CCC   ', '   CCC   ', '   CCC   ', '    C    ', '         ') 
            .aisle(' B DDD B ', ' BCCCCCB ', ' BCCCCCB ', ' CCCCCCC ', ' BCCCCCB ', '  CCCCC  ', '   CCC   ') 
            .aisle('  DCDCD  ', ' CCC CCC ', ' CC   CC ', ' CC   CC ', ' CC   CC ', ' CCC CCC ', '  CCBCC  ') 
            .aisle('BDCCCCCDB', 'BCC   CCB', 'CC     CC', 'CC     CC', 'CC     CC', ' CC   CC ', ' CC B CC ') 
            .aisle(' DDCCCDD ', 'CC     CC', 'CC     CC', 'CC     CC', 'CC     CC', 'CC     CC', ' CBBBBBC ') 
            .aisle('BDCCCCCDB', 'BCC   CCB', 'CC     CC', 'CC     CC', 'CC     CC', ' CC   CC ', ' CC B CC ') 
            .aisle('  DCDCD  ', ' CCC CCC ', ' CC   CC ', ' CC   CC ', ' CC   CC ', ' CCC CCC ', '  CCBCC  ') 
            .aisle(' B DDD B ', ' BCCCCCB ', ' BCCCCCB ', ' CCCCCCC ', ' BCCCCCB ', '  CCCCC  ', '   CCC   ') 
            .aisle('   B B   ', '   BCB   ', '   CCC   ', '   C@C   ', '   CCC   ', '    C    ', '         ') 
            .where(' ', Predicates.any())
            .where('B', Predicates.blocks('gtceu:gray_iron_frame'))
            .where('C', Predicates.blocks('kubejs:reinforced_stone_bricks')
                .or(Predicates.blocks('gtceu:primitive_hatch').setMaxGlobalLimited(2).setPreviewCount(1)))
            .where('D', Predicates.blocks('kubejs:primitive_heat_escape_casing'))
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .build()
        )
		.workableCasingModel('kubejs:block/hardmode/reinforced_stone_bricks', 'gtceu:block/machines/electric_furnace')
        .editableUI(
			global.ui_builder({
				group: 'primitive',
				name: 'large_rugged_forge',
				size: [166, 50],
				background: GuiTextures.BACKGROUND,
				progress: {
					pos: [80, 16],
					size: [20, 20],
					texture: GuiTextures.PROGRESS_BAR_ARROW
				},
				inputs: [
					{ type: 'item', index: 0, pos: [16, 16], texture: GuiTextures.SLOT },
					{ type: 'item', index: 1, pos: [34, 16], texture: GuiTextures.SLOT },
					{ type: 'item', index: 2, pos: [52, 16], texture: GuiTextures.SLOT },
				],
				outputs: [
					{ type: 'item', index: 0, pos: [112, 16], texture: GuiTextures.SLOT },
					{ type: 'item', index: 1, pos: [130, 16], texture: GuiTextures.SLOT }
				],
			})
		);
});