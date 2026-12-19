GTCEuStartupEvents.registry('gtceu:recipe_type', (event) => {
    event
        .create('primitive_ore_processing')
        .category('ore_processing')
        .setMaxIOSize(3, 4, 1, 0)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)
		.setSound(GTSoundEntries.FURNACE)
});

GTCEuStartupEvents.registry('gtceu:machine', (event) => {

    event
        .create('primitive_ore_factory', 'primitive')
        .rotationState(RotationState.ALL)
        .recipeType('primitive_ore_processing')
		.appearanceBlock(() => Block.getBlock('gtceu:firebricks'))
        .pattern(definition => FactoryBlockPattern.start()
            .aisle(' BCDCB ', ' BCCCB ', '  CCC  ', '   C   ', '   C   ', '       ', '       ', '       ') 
            .aisle('CCCCCCC', 'CCE ECC', ' C   C ', ' CC CC ', '  CCC  ', '  CCC  ', '   C   ', '   F   ') 
            .aisle('DCCCCCD', 'CE G EC', 'C     C', ' C   C ', ' C   C ', '  C C  ', '  C C  ', '  F F  ') 
            .aisle('CCCCCCC', 'CCE ECC', ' C   C ', ' CC CC ', '  CCC  ', '  CCC  ', '   C   ', '   F   ') 
            .aisle(' BCDCB ', ' BC@CB ', '  CCC  ', '   C   ', '   C   ', '       ', '       ', '       ') 
            .where('B', Predicates.blocks('gtceu:bronze_frame'))
            .where('C', Predicates.blocks('gtceu:firebricks')
                .or(Predicates.blocks('gtceu:primitive_hatch').setMaxGlobalLimited(2).setPreviewCount(1)))
            .where('D', Predicates.blocks('gtceu:bronze_firebox_casing'))
            .where(' ', Predicates.any())
            .where('E', Predicates.blocks('gtceu:bronze_pipe_casing'))
            .where('F', Predicates.blocks('gtceu:bronze_machine_casing'))
            .where('G', Predicates.blocks('gtceu:bronze_gearbox'))
            .where('@', Predicates.controller(Predicates.blocks(definition.get())))
            .build()
        )
        .workableCasingModel('gtceu:block/casings/solid/machine_primitive_bricks','kubejs:block/multiblock/primitive_blast_furnace')
        .editableUI(
            global.ui_builder({
                group: 'primitive',
                name: 'primitive_ore_factory',
                size: [166, 100],
                background: GuiTextures.PRIMITIVE_BACKGROUND,
                progress: {
                    pos: [73, 38],
                    size: [20, 18],
                    texture: GuiTextures.PRIMITIVE_BLAST_FURNACE_PROGRESS_BAR,
                },
                inputs: [
                    { type: 'item', index: 0, pos: [30, 29], texture: GuiTextures.PRIMITIVE_SLOT },
                    { type: 'item', index: 1, pos: [48, 29], texture: GuiTextures.PRIMITIVE_SLOT },
                    { type: 'item', index: 2, pos: [39, 47], texture: GuiTextures.PRIMITIVE_SLOT },
                    { 
                        type: 'fluid', index: 0, pos: [73, 62], 
                        texture: GuiTextureGroup(GuiTextures.PRIMITIVE_SLOT,GuiTextures.PRIMITIVE_LARGE_FLUID_TANK_OVERLAY.getSubTexture(0, 0.04, 1, 0.22))
                    }
                ],
                outputs: [
                    { type: 'item', index: 0, pos: [100, 29], texture: GuiTextures.PRIMITIVE_SLOT },
                    { type: 'item', index: 1, pos: [118, 29], texture: GuiTextures.PRIMITIVE_SLOT },
                    { type: 'item', index: 2, pos: [100, 47], texture: GuiTextures.PRIMITIVE_SLOT },
                    { type: 'item', index: 3, pos: [118, 47], texture: GuiTextures.PRIMITIVE_SLOT }
                ]
            })
        );

});
