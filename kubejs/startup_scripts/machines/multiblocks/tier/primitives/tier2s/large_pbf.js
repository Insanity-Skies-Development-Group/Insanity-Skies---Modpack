GTCEuStartupEvents.registry('gtceu:recipe_type', (event) => {
    event
        .create('large_pbf')
        .category('primitive')
        .setMaxIOSize(3, 3, 0, 0)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.FURNACE);
});

GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('large_pbf', 'primitive')
        .rotationState(RotationState.ALL)
        .recipeType('large_pbf')
		.appearanceBlock(() => Block.getBlock('gtceu:firebricks'))
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('   BBB   ', '   BBB   ', '    B    ', '         ', '         ', '         ', '         ', '         ', '         ', '         ', '         ') 
            .aisle(' B BBB B ', ' BBBBBBB ', '  BBBBB  ', '  BBBBB  ', '   BBB   ', '    B    ', '         ', '         ', '         ', '         ', '         ') 
            .aisle('  CBBBC  ', ' BB   BB ', ' BB   BB ', ' BBB BBB ', '  BBBBB  ', '  BBBBB  ', '   BBB   ', '   BBB   ', '    B    ', '         ', '         ') 
            .aisle('BBBBBBBBB', 'BB     BB', ' B     B ', ' BB   BB ', ' BB   BB ', '  B   B  ', '  BB BB  ', '  BBBBB  ', '   BBB   ', '   BBB   ', '   BBB   ') 
            .aisle('BBBBBBBBB', 'BB     BB', 'BB     BB', ' B     B ', ' BB   BB ', ' BB   BB ', '  B   B  ', '  BB BB  ', '  BB BB  ', '   B B   ', '   B B   ') 
            .aisle('BBBBBBBBB', 'BB     BB', ' B     B ', ' BB   BB ', ' BB   BB ', '  B   B  ', '  BB BB  ', '  BBBBB  ', '   BBB   ', '   BBB   ', '   BBB   ') 
            .aisle('  CBBBC  ', ' BB   BB ', ' BB   BB ', ' BBB BBB ', '  BBBBB  ', '  BBBBB  ', '   BBB   ', '   BBB   ', '    B    ', '         ', '         ') 
            .aisle(' B BBB B ', ' BBBBBBB ', '  BBBBB  ', '  BBBBB  ', '   BBB   ', '    B    ', '         ', '         ', '         ', '         ', '         ') 
            .aisle('   BBB   ', '   B@B   ', '    B    ', '         ', '         ', '         ', '         ', '         ', '         ', '         ', '         ') 
            .where(' ', Predicates.any())
            .where('B', Predicates.blocks('gtceu:firebricks')
                .or(Predicates.blocks('gtceu:primitive_hatch').setMaxGlobalLimited(2).setPreviewCount(1)))
            .where('C', Predicates.blocks('kubejs:primitive_heat_escape_casing'))
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .build()
        )
        .workableCasingModel('gtceu:block/casings/solid/machine_primitive_bricks','kubejs:block/multiblock/primitive_blast_furnace')
        .editableUI(
            global.ui_builder({
                group: 'primitive',
                name: 'large_pbf',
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