GTCEuStartupEvents.registry('gtceu:recipe_type', (event) => {
    
    event
        .create('larger_stone_barrel')
        .category('primitive')
        .setMaxIOSize(2, 1, 2, 1)
        .setProgressBar(GuiTextures.PROGRESS_BAR_BATH, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.BATH);

});

GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('larger_stone_barrel', 'primitive')
        .rotationState(RotationState.ALL)
        .recipeType('larger_stone_barrel')
		.appearanceBlock(() => Block.getBlock('kubejs:refractory_machine_casing'))
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('A  B B  A', 'A  B B  A', 'AAABBBAAA', '    B    ', '         ', '         ', '         ', '         ', '         ') 
            .aisle(' B BCB B ', ' B BCB B ', 'ABBBBBBBA', '  BBBBB  ', '  BBBBB  ', '   BBB   ', '   BBB   ', '    B    ', '         ') 
            .aisle('  CBBBC  ', '  CDDDC  ', 'ABB A BBA', ' BB A BB ', ' BB A BB ', '  BBABB  ', '  BBBBB  ', '  BBBBB  ', '   BBB   ') 
            .aisle('BBBBBBBBB', 'BBD   DBB', 'BB     BB', ' B     B ', ' B     B ', ' BB   BB ', ' BB   BB ', '  B   B  ', '  B A B  ') 
            .aisle(' CBBBBBC ', ' CD   DC ', 'BBA   ABB', 'BBA   ABB', ' BA   AB ', ' BA   AB ', ' BB   BB ', ' BB   BB ', '  BAAAB  ') 
            .aisle('BBBBBBBBB', 'BBD   DBB', 'BB     BB', ' B     B ', ' B     B ', ' BB   BB ', ' BB   BB ', '  B   B  ', '  B A B  ') 
            .aisle('  CBBBC  ', '  CDDDC  ', 'ABB A BBA', ' BB A BB ', ' BB A BB ', '  BBABB  ', '  BBBBB  ', '  BBBBB  ', '   BBB   ') 
            .aisle(' B BCB B ', ' B BCB B ', 'ABBBBBBBA', '  BBBBB  ', '  BBBBB  ', '   B@B   ', '   BBB   ', '    B    ', '         ') 
            .aisle('A  B B  A', 'A  B B  A', 'AAABBBAAA', '    B    ', '         ', '         ', '         ', '         ', '         ') 
            .where('A', Predicates.blocks('gtceu:nickeled_gray_iron_frame'))
            .where(' ', Predicates.any())
            .where('B', Predicates.blocks('kubejs:refractory_machine_casing')
                .or(Predicates.blocks('gtceu:primitive_hatch').setMaxGlobalLimited(4).setPreviewCount(1)))
            .where('C', Predicates.blocks('kubejs:primitive_heat_escape_casing'))
            .where('D', Predicates.blocks('kubejs:wroughted_pipe_casing'))
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .build()
        )
		.workableCasingModel('kubejs:block/hardmode/refractory_machine_casing', 'gtceu:block/machines/brewery')
        .editableUI(
            global.ui_builder({
                group: 'primitive',
                name: 'larger_stone_barrel',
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