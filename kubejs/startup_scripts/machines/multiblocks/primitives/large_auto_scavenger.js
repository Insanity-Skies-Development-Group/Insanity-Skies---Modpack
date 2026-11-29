GTCEuStartupEvents.registry('gtceu:recipe_type', (event) => {

    event
        .create('large_auto_scavenger')
        .category('primitive')
        .setEUIO('in')
        .setMaxIOSize(2, 1, 0, 0)
        .setProgressBar(GuiTextures.PROGRESS_BAR_SIFT, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.MINER);

});

GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('large_auto_scavenger', 'primitive')
        .rotationState(RotationState.ALL)
        .recipeType('large_auto_scavenger')
		.appearanceBlock(() => Block.getBlock('create:brass_casing'))
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('AAAAA', 'AAAAA', 'AAAAA') 
            .aisle('AAAAA', 'ABBBA', 'ACCCA') 
            .aisle('AAAAA', 'ABBBA', 'ACDCA') 
            .aisle('AAAAA', 'ABBBA', 'ACCCA') 
            .aisle('AAAAA', 'AA@AA', 'AAAAA') 
            .where('A', Predicates.blocks('create:brass_casing')
                /*.or(Predicates.abilities(PartAbility.PRIMITIVE_IO).setExactLimit(1))*/)
            .where('B', Predicates.blocks('minecraft:coarse_dirt'))
            .where('C', Predicates.blocks('gtceu:treated_wood_frame'))
            .where('D', Predicates.blocks('kubejs:meshblock'))
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .build()
        )
        .workableCasingModel('create:block/brass_casing', 'gtceu:block/multiblock/primitive_blast_furnace')
        .editableUI(
            global.ui_builder({
                group: 'primitive',
                name: 'large_auto_scavenger',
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