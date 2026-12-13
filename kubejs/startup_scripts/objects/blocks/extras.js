StartupEvents.registry('block', (event) => {
    // Extras
    event
        .create('meshblock')
        .hardness(2)
        .resistance(2)
        .soundType('wood')
        .tagBlock('mineable/axe')
        .tagBlock('minecraft:needs_stone_tool')
        .transparent(true)
        .defaultTranslucent()
        .requiresTool(true)
        .noValidSpawns(true)
        .textureAll('kubejs:block/misc/meshblock');

    event
        .create('generator_coil_block')
        .hardness(5)
        .resistance(10)
        .soundType('metal')
        .requiresTool(true)
        .noValidSpawns(true)
        .tagBlock('mineable/pickaxe')
        .tagBlock('minecraft:needs_iron_tool')
        .textureAll('kubejs:block/misc/generator_coil_block');

});
