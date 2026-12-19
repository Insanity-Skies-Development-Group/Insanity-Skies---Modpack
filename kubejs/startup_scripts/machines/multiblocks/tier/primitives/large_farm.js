GTCEuStartupEvents.registry('gtceu:recipe_type', (event) => {

    event
        .create('large_farm')
        .category('primitive')
        .setMaxIOSize(2, 2, 0, 0)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT);

});

GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('large_farm', 'primitive')
        .rotationState(RotationState.ALL)
        .recipeType('large_farm')
        .appearanceBlock(GTBlocks.TREATED_WOOD_PLANK)
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('BBBBBBB', 'ABBBBBA', 'A     A', 'A     A', 'A     A', ' A   A ', '  AAA  ') 
            .aisle('BBBBBBB', 'BBBBBBB', ' CCCCC ', ' CCCCC ', ' CCCCC ', ' ACCCA ', '       ') 
            .aisle('BBBBBBB', 'BBDDDBB', ' C   C ', ' C   C ', ' C   C ', ' ACCCA ', '       ') 
            .aisle('BBBBBBB', 'BBDDDBB', ' C   C ', ' C   C ', ' C   C ', ' ACCCA ', '       ') 
            .aisle('BBBBBBB', 'BBDDDBB', ' C   C ', ' C   C ', ' C   C ', ' ACCCA ', '       ') 
            .aisle('BBBBBBB', 'ABDEDBA', 'AC   CA', 'AC   CA', 'AC   CA', ' ACCCA ', '  AAA  ') 
            .aisle('BBBBBBB', 'BBDDDBB', ' C   C ', ' C   C ', ' C   C ', ' ACCCA ', '       ') 
            .aisle('BBBBBBB', 'BBDDDBB', ' C   C ', ' C   C ', ' C   C ', ' ACCCA ', '       ') 
            .aisle('BBBBBBB', 'BBDDDBB', ' C   C ', ' C   C ', ' C   C ', ' ACCCA ', '       ') 
            .aisle('BBBBBBB', 'BBBBBBB', ' CCCCC ', ' CCCCC ', ' CCCCC ', ' ACCCA ', '       ') 
            .aisle('BBBBBBB', 'ABB@BBA', 'A     A', 'A     A', 'A     A', ' A   A ', '  AAA  ') 
            .where('A', Predicates.blocks('gtceu:treated_wood_frame'))
            .where('B', Predicates.blocks('gtceu:treated_wood_planks')
                .or(Predicates.blocks('gtceu:primitive_hatch').setMaxGlobalLimited(2).setPreviewCount(1)))
            .where(' ', Predicates.any())
            .where('C', Predicates.blocks('create:tiled_glass'))
            .where('D', Predicates.blocks('minecraft:farmland'))
            .where('E', Predicates.blocks('minecraft:water'))
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .build()
        )
        .workableCasingModel('gtceu:block/treated_wood_planks', 'gtceu:block/machines/cutter')
        .editableUI(
            global.ui_builder({
                group: 'primitive',
                name: 'large_farm',
                size: [176, 84],
                background: GuiTextures.PRIMITIVE_BACKGROUND,
                progress: {
                    pos: [77, 38],
                    size: [20, 15],
                    texture: GuiTextures.PROGRESS_BAR_ARROW,
                },
                inputs: [
                    { type: 'item', index: 0, pos: [52, 29], texture: GuiTextures.PRIMITIVE_SLOT },
                    { type: 'item', index: 1, pos: [52, 47], texture: GuiTextures.PRIMITIVE_SLOT }
                ],
                outputs: [
                    { type: 'item', index: 0, pos: [104, 38], texture: GuiTextures.PRIMITIVE_SLOT },
                    { type: 'item', index: 1, pos: [122, 38], texture: GuiTextures.PRIMITIVE_SLOT }
                ]
            })
        );
});
