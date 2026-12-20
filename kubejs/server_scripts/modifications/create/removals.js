ServerEvents.recipes((event) => {
    const id = global.id;

    // Removals
    const CreateRemoval = [
		'windmill_bearing', 'spout', 'fluid_pipe', 'chute', 'depot', 'basin', 'mechanical_mixer', 'mechanical_press', 'hand_crank', 'millstone',
		'crushing_wheel', 'smart_chute', 'fluid_tank', 'steam_engine', 'piston_extension_pole', 'mechanical_bearing', 'clockwork_bearing', 'weighted_ejector',
		'encased_fan', 'large_water_wheel', 'encased_chain_drive', 'gearshift', 'gantry_shaft', 'gantry_carriage', 'mechanical_drill', 'sticker', 'mechanical_saw',
		'deployer', 'andesite_casing', 'brass_casing', 'mechanical_crafter', 'copper_casing', 'sequenced_gearshift', 'nozzle', 'adjustable_chain_gearshift', 'water_wheel',
		'andesite_funnel', 'mechanical_arm', 'item_vault', 'flywheel', 'brass_hand', 'whisk', 'propeller', 'electron_tube', 'rotation_speed_controller', 'brass_tunnel',
		'andesite_tunnel', 'brass_funnel', 'white_sail', 'wrench', 'hose_pulley', 'transmitter', 'pulp', 'cardboard', 'item_hatch', 'elevator_pulley', 'redstone_contact',
		'schematicannon', 'display_board', 'chain_conveyor', 'redstone_link', 'package_frogport', 'display_link', 'packager', 'repackager', 'brown_toolbox','cart_assembler',
        'controller_rail', 'rose_quartz', 'polished_rose_quartz','nixie_tube'
	];
    CreateRemoval.forEach((item) => {
        event.remove({ output: `create:${item}` });
    });
    const CreateIDRemoval = [
        'crafting/logistics/stock_link','crafting/logistics/stock_ticker','crafting/logistics/redstone_requester','crafting/logistics/factory_gauge',
        'milling/gravel','milling/dripstone_block','milling_calcite','smelting/scoria','crafting/palettes/scorchia','milling/andesite','splashing/crushed_raw_iron',
        'splashing/sand','splashing/gravel','splashing/crushed_raw_copper','splashing/crushed_raw_gold','splashing/crushed_raw_zinc','splashing/red_sand',
        'haunting/infested_stone_bricks','haunting/infested_stone','haunting/infested_chiseled_stone_bricks','haunting/lapis_recycling','haunting/blackstone',
        'haunting/infested_deepslate','haunting/infested_mossy_stone_bricks','haunting/infested_cracked_stone_bricks','mixing/compat/ae2/fluix_crystal','conversion_0',
        'crafting/kinetics/empty_blaze_burner'
    ];
    CreateIDRemoval.forEach((item) => {
        event.remove({ id: `create:${item}` });
    });
    const CreateCrushingIDRemoval = [
        'asurine_recycling','prismarine_crystals','compat/exnihilsequentia/crushed_diorite','raw_nickel_block','deepslate_coal_ore','zinc_ore','raw_zinc',
        'raw_iron_block','raw_silver','gold_ore','gravel','tuff','raw_copper','raw_gold_block','raw_aluminum','raw_tin','iron_ore','deepslate_emerald_ore',
        'platinum_ore','coal_ore','raw_zinc_block','deepslate_gold_ore','raw_lead_block','silver_ore','raw_silver_block','deepslate_zinc_ore','raw_platinum',
        'copper_ore','tin_ore','deepslate_diamond_ore','veridium','lapis_ore','raw_gold','tuff_recycling','crimsite','ochrum','raw_tin_block','raw_copper_block',
        'nickel_ore','diamond_ore','nether_quartz_ore','gilded_blackstone','emerald_ore','raw_iron','deepslate_iron_ore','deepslate_copper_ore','nether_gold_ore',
        'lead_ore','raw_nickel','deepslate_lapis_ore','redstone_ore','deepslate_redstone_ore','raw_lead','crimsite_recycling','asurine','obsidian',
        'ochrum_recycling','veridium_recycling','raw_uranium'
    ];
    CreateCrushingIDRemoval.forEach((item) => {
        event.remove({ id: `create:crushing/${item}` });
    });
    
});
