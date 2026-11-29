GTCEuStartupEvents.registry('gtceu:recipe_type', (event) => {

    event
        .create('large_composter')
        .category('primitive')
        .setEUIO('in')
        .setMaxIOSize(2, 1, 0, 0)
        .setProgressBar(GuiTextures.PROGRESS_BAR_MACERATE, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.CHEMICAL);
        
});

GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('composter', 'primitive')
        .rotationState(RotationState.ALL)
        .recipeType('large_composter')
		.appearanceBlock(() => Block.getBlock('create:brass_casing'))
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('ABBBA', 'ABCBA', 'ABCBA', ' BBB ') 
            .aisle('BBBBB', 'B   B', 'B   B', 'B A B') 
            .aisle('BBBBB', 'C D C', 'C D C', 'BAAAB') 
            .aisle('BBBBB', 'B   B', 'B   B', 'B A B') 
            .aisle('AB@BA', 'ABCBA', 'ABCBA', ' BBB ') 
            .where('A', Predicates.blocks('gtceu:wrought_iron_frame'))
            .where('B', Predicates.blocks('create:brass_casing')
                /*.or(Predicates.abilities(PartAbility.PRIMITIVE_IO).setExactLimit(2))*/)
            .where('C', Predicates.blocks('gtceu:tempered_glass'))
            .where(' ', Predicates.any())
            .where('D', Predicates.blocks('gtceu:bronze_gearbox'))
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .build()
        )
        .workableCasingModel('create:block/brass_casing', 'gtceu:block/multiblock/primitive_blast_furnace')
        .editableUI(
            global.ui_builder({
                group: 'primitive',
                name: 'large_composter',
                size: [166, 100],
                background: GuiTextures.PRIMITIVE_BACKGROUND,
                progress: {
                    pos: [77, 38],
                    size: [20, 18],
                    texture: GuiTextures.PRIMITIVE_BLAST_FURNACE_PROGRESS_BAR,
                },
                inputs: [
                    { type: 'item', index: 0, pos: [52, 29], texture: GuiTextures.PRIMITIVE_SLOT },
                    { type: 'item', index: 1, pos: [52, 47], texture: GuiTextures.PRIMITIVE_SLOT },
                ],
                outputs: [{ type: 'item', index: 0, pos: [104, 38], texture: GuiTextures.PRIMITIVE_SLOT }],
            })
        );
});