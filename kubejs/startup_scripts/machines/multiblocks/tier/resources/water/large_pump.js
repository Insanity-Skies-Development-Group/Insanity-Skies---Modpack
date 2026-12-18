GTCEuStartupEvents.registry('gtceu:recipe_type', (event) => {

    event
        .create('large_pump')
        .category('resource_gen')
        .setMaxIOSize(1, 0, 0, 1)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT);

});

GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('large_pump', 'primitive')
        .rotationState(RotationState.ALL)
        .recipeType('large_pump')
		.appearanceBlock(() => Block.getBlock('gtceu:treated_wood_planks'))
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('  ACA  ', '   D   ', '   D   ') 
            .aisle('BBBBBBB', ' D   D ', ' D D D ') 
            .aisle('BBBBBBB', 'D  D  D', 'DDDDDDD') 
            .aisle('BBBBBBB', ' D   D ', ' D D D ') 
            .aisle('  B@B  ', '   D   ', '   D   ') 
            .where(' ', Predicates.any())
            .where('B', Predicates.blocks('gtceu:pump_deck'))
            .where('A', Predicates.blocks('gtceu:pump_deck')
                .or(Predicates.blocks('gtceu:pump_hatch')))
            .where('C', Predicates.blocks('gtceu:pump_hatch'))
            .where('D', Predicates.blocks('gtceu:treated_wood_frame'))
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .build()
        )
        .workableCasingModel('gtceu:block/casings/pump_deck/side', 'gtceu:block/multiblock/primitive_pump')
        // add .sidedWorkableCasingModel() to kjs builder on fork, can remove the /side after
        .editableUI(
            global.ui_builder({
                group: 'primitive',
                name: 'large_pump',
                size: [20, 40],
                background: GuiTextures.PRIMITIVE_BACKGROUND,
                progress: {
                    pos: [0, 0],
                    size: [1, 1],
                    texture: GuiTextures.PROGRESS_BAR_ARROW,
                },
                inputs: [{ type: 'item', index: 0, pos: [1, 1], texture: GuiTextures.PRIMITIVE_SLOT }],
                outputs: [
                    {type: 'fluid', index: 0, pos: [1, 19], texture: GuiTextureGroup(
                        GuiTextures.PRIMITIVE_SLOT,GuiTextures.PRIMITIVE_LARGE_FLUID_TANK_OVERLAY.getSubTexture(0, 0.04, 1, 0.22)),
                    },
                ]
            })
        );

});