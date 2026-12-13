//priority: 1
StartupEvents.registry('block', (event) => {
    function wroughted_casing(id, texture) {
        event
            .create(id)
            .hardness(5)
            .resistance(10)
            .lightLevel(0)
            .soundType('metal')
            .requiresTool(true)
            .noValidSpawns(true)
            .tagBlock('mineable/pickaxe')
            .tagBlock('minecraft:needs_iron_tool')
            .textureAll(`kubejs:block/casings/wroughted/${texture}`);
    }

    wroughted_casing('wroughted_pipe_casing', 'pipe_casing');
    wroughted_casing('wroughted_gearbox', 'gearbox');

    event
        .create('wroughted_machine_casing')
        .hardness(5)
        .resistance(10)
        .soundType('metal')
        .requiresTool(true)
        .noValidSpawns(true)
        .tagBlock('mineable/pickaxe')
        .tagBlock('minecraft:needs_stone_tool')
        .textureAll('kubejs:block/casings/wroughted/machine_casing');

    event
        .create('primitive_heat_escape_casing', 'gtceu:active')
        .hardness(5)
        .resistance(10)
        .soundType('metal')
        .requiresTool(true)
        .noValidSpawns(true)
        .tagBlock('mineable/pickaxe')
        .tagBlock('minecraft:needs_iron_tool')
        .bloom('kubejs:block/casings/wroughted/primitive_heat_escape');


});