GTCEuStartupEvents.registry('gtceu:recipe_type', (event) => {
    
    event
        .create('large_stone_barrel')
        .category('primitive')
        .setMaxIOSize(2, 1, 2, 1)
        .setProgressBar(GuiTextures.PROGRESS_BAR_BATH, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.BATH);

});

GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('large_stone_barrel', 'primitive')
        .rotationState(RotationState.ALL)
        .recipeType('large_stone_barrel')
		.appearanceBlock(() => Block.getBlock('kubejs:reinforced_stone_bricks'))
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('ABBBA', 'ABBBA', 'ABBBA', ' BBB ') 
            .aisle('BBBBB', 'B   B', 'B   B', 'B A B') 
            .aisle('BBBBB', 'B   B', 'B   B', 'BAAAB') 
            .aisle('BBBBB', 'B   B', 'B   B', 'B A B') 
            .aisle('ABBBA', 'AB@BA', 'ABBBA', ' BBB ') 
            .where('A', Predicates.blocks('gtceu:iron_frame'))
            .where('B', Predicates.blocks('kubejs:reinforced_stone_bricks')
                .or(Predicates.blocks('gtceu:primitive_hatch').setMaxGlobalLimited(2).setPreviewCount(1)))
            .where(' ', Predicates.any())
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .build()
        )
		.workableCasingModel('kubejs:block/hardmode/reinforced_stone_bricks', 'kubejs:block/multiblock/primitive_blast_furnace')
        .editableUI(
            global.ui_builder({
                group: 'primitive',
                name: 'large_stone_barrel',
                size: [166, 76],
                background: GuiTextures.PRIMITIVE_BACKGROUND,
                progress: {
                    pos: [74, 29],
                    size: [20, 20],
                    texture: GuiTextures.PROGRESS_BAR_BATH,
                },
                inputs: [
                    { type: 'item', index: 0, pos: [42, 20], texture: GuiTextures.PRIMITIVE_SLOT },
                    { type: 'item', index: 1, pos: [42, 38], texture: GuiTextures.PRIMITIVE_SLOT },
                    { type: 'fluid', index: 0, pos: [24, 20], texture: GuiTextureGroup(
                        GuiTextures.PRIMITIVE_SLOT,GuiTextures.PRIMITIVE_LARGE_FLUID_TANK_OVERLAY.getSubTexture(0, 0.04, 1, 0.22)),
                    },
                    { type: 'fluid', index: 1, pos: [24, 38], texture: GuiTextureGroup(
                            GuiTextures.PRIMITIVE_SLOT,GuiTextures.PRIMITIVE_LARGE_FLUID_TANK_OVERLAY.getSubTexture(0, 0.04, 1, 0.22)),
                    },
                ],
                outputs: [
                    { type: 'item', index: 0, pos: [114, 20], texture: GuiTextures.PRIMITIVE_SLOT },
                    {type: 'fluid', index: 0, pos: [114, 38], texture: GuiTextureGroup(
                            GuiTextures.PRIMITIVE_SLOT,GuiTextures.PRIMITIVE_LARGE_FLUID_TANK_OVERLAY.getSubTexture(0, 0.04, 1, 0.22)),
                    },
                ],
            })
        );
});
