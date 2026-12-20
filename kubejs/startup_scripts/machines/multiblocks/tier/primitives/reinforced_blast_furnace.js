GTCEuStartupEvents.registry('gtceu:recipe_type', event => {

    event.create('reinforced_blast_furnace')
        .category('primitive')
        .setMaxIOSize(3, 3, 0, 0)
		.setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.FURNACE);

});

GTCEuStartupEvents.registry('gtceu:machine', event => {

    event.create('reinforced_blast_furnace', 'primitive')
        .rotationState(RotationState.ALL)
        .recipeType('reinforced_blast_furnace')
		.appearanceBlock(() => Block.getBlock('kubejs:refractory_heat_bricks'))
        .pattern(definition => FactoryBlockPattern.start()
            .aisle(' PPP ', ' PPP ', '  P  ', '  P  ', '     ', '     ')
            .aisle('PPPPP', 'PP#PP', ' P#P ', ' P#P ', ' PPP ', ' PPP ')
            .aisle('PPPPP', 'P###P', 'P###P', 'P###P', ' P#P ', ' P#P ')
            .aisle('PPPPP', 'PP#PP', ' P#P ', ' P#P ', ' PPP ', ' PPP ')
            .aisle(' PPP ', ' P@P ', '  P  ', '  P  ', '     ', '     ')
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .where('P', Predicates.blocks('kubejs:refractory_heat_bricks')
                .or(Predicates.blocks('gtceu:primitive_hatch').setMaxGlobalLimited(2).setPreviewCount(1)))
            .where('#', Predicates.air())
			.where(' ', Predicates.any())
            .build())
        .workableCasingModel('kubejs:block/hardmode/refractory_heat_bricks','gtceu:block/multiblock/primitive_blast_furnace')
        .editableUI(
            global.ui_builder({
                group: 'primitive',
                name: 'reinforced_blast_furnace',
                size: [176, 96],
                background: GuiTextures.PRIMITIVE_BACKGROUND,
                progress: {
                    pos: [59, 39],
                    size: [20, 15],
                    texture: GuiTextures.PRIMITIVE_BLAST_FURNACE_PROGRESS_BAR,
                },
                inputs: [
                    { type: 'item', index: 0, pos: [34, 20], texture: GuiTextures.PRIMITIVE_SLOT },
                    { type: 'item', index: 1, pos: [34, 38], texture: GuiTextures.PRIMITIVE_SLOT },
                    { type: 'item', index: 2, pos: [34, 56], texture: GuiTextureGroup(GuiTextures.PRIMITIVE_SLOT, GuiTextures.PRIMITIVE_FURNACE_OVERLAY) }
                ],
                outputs: [
                    { type: 'item', index: 0, pos: [86, 38], texture: GuiTextures.PRIMITIVE_SLOT },
                    { type: 'item', index: 1, pos: [104, 38], texture: GuiTextureGroup(GuiTextures.PRIMITIVE_SLOT, GuiTextures.PRIMITIVE_DUST_OVERLAY) },
                    { type: 'item', index: 2, pos: [122, 38], texture: GuiTextureGroup(GuiTextures.PRIMITIVE_SLOT, GuiTextures.PRIMITIVE_DUST_OVERLAY) }
                ]
            })
        );
}); 