GTCEuStartupEvents.registry('gtceu:recipe_type', (event) => {

    event
        .create('large_crucible')
        .category('resource_gen')
        .setMaxIOSize(2, 0, 0, 1)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT);

});

GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('large_crucible', 'primitive')
        .rotationState(RotationState.ALL)
        .recipeType('large_crucible')
		.appearanceBlock(() => Block.getBlock('gtceu:treated_wood_planks'))
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('ABA', 'ADA', 'ADA') 
            .aisle('BBB', 'D D', 'D D') 
            .aisle('ABA', 'A@A', 'ADA') 
            .where('A', Predicates.blocks('gtceu:treated_wood_frame'))
            .where('B', Predicates.blocks('gtceu:pump_deck'))
            .where('D', Predicates.blocks('gtceu:treated_wood_planks')
                .or(Predicates.blocks('gtceu:pump_hatch').setMaxGlobalLimited(2)))
            .where(' ', Predicates.any())
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .build()
        )
        .workableCasingModel('gtceu:block/treated_wood_planks', 'gtceu:block/multiblock/primitive_pump')
        .editableUI(
            global.ui_builder({
                group: 'primitive',
                name: 'large_crucible',
                size: [176, 58],
                background: GuiTextures.PRIMITIVE_BACKGROUND,
                progress: {
                    pos: [77, 20],
                    size: [20, 15],
                    texture: GuiTextures.PROGRESS_BAR_ARROW,
                },
                inputs: [
                    { type: 'item', index: 0, pos: [52, 11], texture: GuiTextures.PRIMITIVE_SLOT },
                    { type: 'item', index: 1, pos: [52, 29], texture: GuiTextures.PRIMITIVE_SLOT },
                ],
                outputs: [
                    {type: 'fluid', index: 0, pos: [104, 20], texture: GuiTextureGroup(
                        GuiTextures.PRIMITIVE_SLOT,GuiTextures.PRIMITIVE_LARGE_FLUID_TANK_OVERLAY.getSubTexture(0, 0.04, 1, 0.22)),
                    },
                ]
            })
        );
    });