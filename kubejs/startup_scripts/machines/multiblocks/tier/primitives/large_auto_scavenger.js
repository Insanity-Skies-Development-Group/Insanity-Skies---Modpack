GTCEuStartupEvents.registry('gtceu:recipe_type', (event) => {

    event
        .create('large_auto_scavenger')
        .category('resource_gen')
        .setEUIO('in')
        .setMaxIOSize(1, 1, 0, 0)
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
                .or(Predicates.blocks('gtceu:primitive_hatch').setMaxGlobalLimited(1))
                .or(Predicates.blocks('create:andesite_encased_shaft').setMaxGlobalLimited(1)))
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
                size: [166, 76],
                background: GuiTextures.PRIMITIVE_BACKGROUND,
                progress: {
                    pos: [77, 29],
                    size: [20, 18],
                    texture: GuiTextures.PRIMITIVE_BLAST_FURNACE_PROGRESS_BAR,
                },
                inputs: [{ type: 'item', index: 0, pos: [52, 29], texture: GuiTextures.PRIMITIVE_SLOT }],
                outputs: [{ type: 'item', index: 0, pos: [104, 29], texture: GuiTextures.PRIMITIVE_SLOT }]
            })
        );

});