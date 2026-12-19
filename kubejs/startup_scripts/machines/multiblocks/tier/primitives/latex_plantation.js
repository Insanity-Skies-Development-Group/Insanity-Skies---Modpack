GTCEuStartupEvents.registry('gtceu:recipe_type', (event) => {

    event
        .create('latex_plantation')
        .category('primitive')
        .setMaxIOSize(1, 0, 0, 1)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT);

});

GTCEuStartupEvents.registry('gtceu:machine', (event) => {
    
    event
        .create('latex_plantation', 'primitive')
        .rotationState(RotationState.ALL)
        .recipeType('latex_plantation')
		.appearanceBlock(() => Block.getBlock('minecraft:bricks'))
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('AAAAAAAAA', 'AAAAAAAAA', 'BBBBBBBBB', '         ', '         ', '         ', '         ', '         ', '         ') 
            .aisle('AAAAAAAAA', 'ACCCCCCCA', 'B       B', '         ', '         ', '         ', ' DDD     ', '  D  DDD ', '      D  ') 
            .aisle('AAAAAAAAA', 'ACECCCECA', 'B F   F B', '  F   F  ', '  F   F  ', '  F   F  ', ' DFD  F  ', ' DDD DFD ', '     DDD ') 
            .aisle('AAAAAAAAA', 'ACCCCCCCA', 'B       B', '         ', '         ', '         ', ' DDD     ', '  D  DDD ', '      D  ') 
            .aisle('AAAAAAAAA', 'ACCCCCCCA', 'B       B', '         ', '         ', '         ', '         ', '         ', '         ') 
            .aisle('AAAAAAAAA', 'ACCCCCCCA', 'B       B', '         ', '         ', '     DDD ', '      D  ', ' DDD     ', '  D      ') 
            .aisle('AAAAAAAAA', 'ACECCCECA', 'B F   F B', '  F   F  ', '  F   F  ', '  F  DFD ', '  F  DDD ', ' DFD     ', ' DDD     ') 
            .aisle('AAAAAAAAA', 'ACCCCCCCA', 'B       B', '         ', '         ', '     DDD ', '      D  ', ' DDD     ', '  D      ') 
            .aisle('AAAAAAAAA', 'ACCCCCCCA', 'B       B', '         ', '         ', '         ', '         ', '         ', '         ') 
            .aisle('AAAAAAAAA', 'ACCCCCCCA', 'B       B', '         ', ' DDD     ', '  D      ', '     DDD ', '      D  ', '         ') 
            .aisle('AAAAAAAAA', 'ACECCCECA', 'B F   F B', '  F   F  ', ' DFD  F  ', ' DDD  F  ', '     DFD ', '     DDD ', '         ') 
            .aisle('AAAAAAAAA', 'ACCCCCCCA', 'B       B', '         ', ' DDD     ', '  D      ', '     DDD ', '      D  ', '         ') 
            .aisle('AAAAAAAAA', 'AA@AAAAAA', 'BBBBB   B', '         ', '         ', '         ', '         ', '         ', '         ') 
            .aisle('    AAAAA', '    AGGGA', '    B   B', '         ', '         ', '         ', '         ', '         ', '         ') 
            .aisle('    AAAAA', '    A   A', '    B   B', '         ', '         ', '         ', '         ', '         ', '         ') 
            .aisle('    AGGGA', '    A   A', '    B   B', '         ', '         ', '         ', '         ', '         ', '         ') 
            .where('A', Predicates.blocks('minecraft:bricks')
                .or(Predicates.blocks('gtceu:primitive_hatch').setMaxGlobalLimited(2).setPreviewCount(1)))
            .where('B', Predicates.blocks('minecraft:cobblestone_wall'))
            .where(' ', Predicates.any())
            .where('C', Predicates.blocks('minecraft:grass_block'))
            .where('D', Predicates.blocks('minecraft:jungle_leaves'))
            .where('E', Predicates.blocks('minecraft:dirt'))
            .where('F', Predicates.blocks('minecraft:jungle_log'))
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .where('G', Predicates.blocks('minecraft:brick_slab'))
            .build()
        )
        .workableCasingModel('minecraft:block/bricks', 'gtceu:block/machines/extractor')
        .editableUI(
            global.ui_builder({
                group: 'primitive',
                name: 'latex_plantation',
                size: [166, 76],
                background: GuiTextures.PRIMITIVE_BACKGROUND,
                progress: {
                    pos: [74, 29],
                    size: [20, 20],
                    texture: GuiTextures.PROGRESS_BAR_BATH,
                },
                inputs: [{ type: 'item', index: 0, pos: [42, 29], texture: GuiTextures.PRIMITIVE_SLOT }],
                outputs: [
                    {type: 'fluid', index: 0, pos: [114, 29], texture: GuiTextureGroup(
                            GuiTextures.PRIMITIVE_SLOT,GuiTextures.PRIMITIVE_LARGE_FLUID_TANK_OVERLAY.getSubTexture(0, 0.04, 1, 0.22)),
                    }
                ]
            })
        );
});
