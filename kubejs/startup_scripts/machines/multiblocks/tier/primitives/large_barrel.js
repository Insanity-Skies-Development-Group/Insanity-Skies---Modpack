GTCEuStartupEvents.registry('gtceu:recipe_type', (event) => {
    
    event
        .create('large_barrel')
        .category('primitive')
        .setMaxIOSize(2, 1, 1, 1)
        .setProgressBar(GuiTextures.PROGRESS_BAR_BATH, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.BATH);

});

GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('large_barrel', 'primitive')
        .rotationState(RotationState.ALL)
        .recipeType('large_barrel')
		.appearanceBlock(() => Block.getBlock('create:copper_casing'))
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('ABA', 'BBB', 'BBB', 'BBB', 'ABA') 
            .aisle('BBB', 'B B', 'B B', 'B B', 'BBB') 
            .aisle('ABA', 'BBB', 'B@B', 'BBB', 'ABA') 
            .where('A', Predicates.blocks('gtceu:copper_frame'))
            .where('B', Predicates.blocks('create:copper_casing')
                .or(Predicates.blocks('gtceu:primitive_hatch').setMaxGlobalLimited(2).setPreviewCount(1)))
            .where(' ', Predicates.any())
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .build()
        )
        .workableCasingModel('create:block/copper_casing', 'kubejs:block/multiblock/primitive_blast_furnace')
        .editableUI(
            global.ui_builder({
                group: 'primitive',
                name: 'large_barrel',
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
                    {type: 'fluid', index: 0, pos: [24, 29], texture: GuiTextureGroup(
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
