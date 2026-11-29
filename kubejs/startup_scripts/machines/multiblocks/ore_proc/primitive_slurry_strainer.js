GTCEuStartupEvents.registry('gtceu:recipe_type', (event) => {
    event
        .create('primitive_slurry_strainer')
        .category('ore_processing')
        .setMaxIOSize(1, 4, 1, 2)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)
		.setSound(GTSoundEntries.FURNACE)
});

GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('primitive_slurry_strainer', 'primitive')
        .rotationState(RotationState.ALL)
        .recipeType('primitive_slurry_strainer')
		.appearanceBlock(() => Block.getBlock('kubejs:reinforced_stone_bricks'))
        .pattern(definition => FactoryBlockPattern.start()
            .aisle('AAAAA', 'B B B', 'B B B', 'BCBCB') 
            .aisle('AAAAA', '     ', ' C C ', 'CDCDC') 
            .aisle('AAAAA', '     ', ' C C ', 'C C C') 
            .aisle('AAAAA', 'B B B', 'BCBCB', 'C C C') 
            .aisle('AAAAA', ' C C ', 'CDCDC', 'BEBEB') 
            .aisle('AAAAA', ' C C ', 'C C C', '     ') 
            .aisle('AAAAA', 'BCBCB', 'C C C', '     ') 
            .aisle('AAAAA', 'AFAFA', 'AEAEA', '     ') 
            .aisle('AAAAA', 'AA@AA', 'AAAAA', '     ') 
            .where('A', Predicates.blocks('kubejs:reinforced_stone_bricks')
                /*.or(Predicates.abilities(PartAbility.PRIMITIVE_IO).setExactLimit(2))*/)
            .where('B', Predicates.blocks('gtceu:treated_wood_frame'))
            .where(' ', Predicates.any())
            .where('C', Predicates.blocks('create:brass_casing'))
            .where('D', Predicates.blocks('minecraft:water'))
            .where('E', Predicates.blocks('kubejs:meshblock'))
            .where('F', Predicates.blocks('create:chute'))
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .build()
        )
		.workableCasingModel('kubejs:block/hardmode/reinforced_stone_bricks', 'kubejs:block/multiblock/primitive_blast_furnace')
        .editableUI(
            global.ui_builder({
                group: 'primitive',
                name: 'primitive_slurry_strainer',
                size: [166, 100],
                background: GuiTextures.PRIMITIVE_BACKGROUND,
                progress: {
                    pos: [55, 38],
                    size: [20, 18],
                    texture: GuiTextures.PRIMITIVE_BLAST_FURNACE_PROGRESS_BAR,
                },
                inputs: [
                    { type: 'item', index: 0, pos: [30, 47], texture: GuiTextures.PRIMITIVE_SLOT },
                    { 
                        type: 'fluid', index: 0, pos: [30, 29], 
                        texture: GuiTextureGroup(GuiTextures.PRIMITIVE_SLOT,GuiTextures.PRIMITIVE_LARGE_FLUID_TANK_OVERLAY.getSubTexture(0, 0.04, 1, 0.22))
                    }
                ],
                outputs: [
                    { type: 'item', index: 0, pos: [82, 29], texture: GuiTextures.PRIMITIVE_SLOT },
                    { type: 'item', index: 1, pos: [100, 29], texture: GuiTextures.PRIMITIVE_SLOT },
                    { type: 'item', index: 2, pos: [82, 47], texture: GuiTextures.PRIMITIVE_SLOT },
                    { type: 'item', index: 3, pos: [100, 47], texture: GuiTextures.PRIMITIVE_SLOT },
                    { 
                        type: 'fluid', index: 0, pos: [118, 29], 
                        texture: GuiTextureGroup(GuiTextures.PRIMITIVE_SLOT,GuiTextures.PRIMITIVE_LARGE_FLUID_TANK_OVERLAY.getSubTexture(0, 0.04, 1, 0.22))
                    },
                    { 
                        type: 'fluid', index: 1, pos: [118, 47], 
                        texture: GuiTextureGroup(GuiTextures.PRIMITIVE_SLOT,GuiTextures.PRIMITIVE_LARGE_FLUID_TANK_OVERLAY.getSubTexture(0, 0.04, 1, 0.22))
                    }
                ]
            })
        );

});
