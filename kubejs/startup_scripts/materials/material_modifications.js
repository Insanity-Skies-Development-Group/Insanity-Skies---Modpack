// priority: 150

// Flag Modification
GTCEuStartupEvents.registry('gtceu:material', (event) => {
    
    const matFlagAdd = (mat, flag) => {GTMaterials.get(mat).addFlags(flag)};

    matFlagAdd('iron', [foil, frame]);
    matFlagAdd('brass', [ring, foil, frame]);
    matFlagAdd('tin_alloy', [ring, foil, rotor]);
    matFlagAdd('potin', [foil, ring, small_gear]);
    matFlagAdd('cupronickel', [ring]);
    matFlagAdd('nickel', [foil]);
    matFlagAdd('wrought_iron', [frame, small_gear]);
    matFlagAdd('red_alloy', [spring]);
    matFlagAdd('lead', [small_gear, gear]);
    matFlagAdd('black_steel', [bolt_and_screw, rotor, gear, small_gear]);
    matFlagAdd('hsla_steel', [bolt_and_screw, rotor]);
    matFlagAdd('ultimet', [gear, small_gear]);
    matFlagAdd('magnalium', [gear, small_gear]);
    matFlagAdd('damascus_steel', [gear, small_gear, fine_wire, foil]);
    matFlagAdd('blue_alloy', [fine_wire, foil]);
    matFlagAdd('silver', gear);
    matFlagAdd('gold', gear);
    matFlagAdd('copper', [gear, frame]);
    // matFlagAdd('naquadah', dense_plate);
    // matFlagAdd('enriched_naquadah', [dense_plate, rotor, gear, small_gear, frame, long_rod]);
    // matFlagAdd('naquadria', dense_plate);
    // matFlagAdd('neutronium', [foil, small_gear,rotor, dense_plate]);
    // matFlagAdd('europium', [small_spring,bolt_and_screw]);
    // matFlagAdd('zirconium', fine_wire);
    // matFlagAdd('hafnium', fine_wire);
    // matFlagAdd('rhenium', fine_wire);
    // matFlagAdd('red_steel', [rod, frame]);
    // matFlagAdd('sterling_silver', [rod, frame]);
    // matFlagAdd('nether_star', foil);
    // matFlagAdd('netherite', no_decomp);
    // matFlagAdd('echo_shard', [lens, foil]);
    // matFlagAdd('certus_quartz', lens);
    // matFlagAdd('vanadium_gallium', fine_wire);
    // matFlagAdd('titanium', foil);
    // matFlagAdd('rhodium_plated_palladium', [frame, foil]);
    // matFlagAdd('palladium', [rotor]);
    // matFlagAdd('darmstadtium', [frame, foil]);
    // matFlagAdd('ruthenium_trinium_americium_neutronate', fine_wire);
    // matFlagAdd('electrum', gear);
    // matFlagAdd('blue_alloy', gear);
    // matFlagAdd('cupronickel', small_spring);
    // matFlagAdd('kanthal', small_spring);
    // matFlagAdd('nichrome', small_spring);
    // matFlagAdd('tantalum_carbide', foil);
    // matFlagAdd('dysprosium', long_rod);
    // matFlagAdd('trinium', fine_wire);
    // matFlagAdd('naquadah_alloy', round);
    // matFlagAdd('ruridit', [small_gear, rotor]);
    // matFlagAdd('iridium', rotor);
    // matFlagAdd('netherite', no_decomp);
    // matFlagAdd('naquadah', frame);
    // matFlagAdd('uranium_triplatinum', fine_wire);
    // matFlagAdd('samarium_iron_arsenic_oxide', fine_wire);

    const matFlagRemove = (mat, flag) => {GTMaterials.get(mat).removeFlags(flag)};

    // // Blast Properties of periodic table metals
    // const blast = global.blastProperty;
    // blast('zirconium', 8100, 'higher', VA('uv'), 1200);
    // blast('tellurium', 10700, 'higher', VA('uhv'), 900);
    // blast('polonium', 13400, 'higher', VHA('uiv'), 1350);
    // blast('astatine', 12800, 'higher', VA('uhv'), 1400);
    // blast('hafnium', 11900, 'higher', VA('uv'), 750);
    // blast('rhenium', 14800, 'highest', VA('uiv'), 1200);
    // blast('seaborgium', 13300, 'higher', VA('uev'), 1500);
    // blast('flerovium', 12200, 'higher', VA('uhv'), 1200);
    // blast('dysprosium', 6200, 'mid', VHA('luv'), 144);
    // blast('lutetium', 6600, 'mid', VA('luv'), 120);

    // Rotors
    let rotorRemovals = [
        'steel','chromium','wrought_iron','tritanium','bronze','naquadah','osmium','vanadium_steel','stainless_steel','hsss',
        'invar','tungsten_steel','iridium','osmiridium','tungsten_carbide','tungsten','manganese','brass','rhodium_plated_palladium',
        'magnalium','black_bronze','cobalt_brass','aluminium','sterling_silver','neutronium','hsse','titanium','neodymium','iron',
        'ultimet','molybdenum','bismuth_bronze','rose_gold','naquadah_alloy','hssg'
    ]

    rotorRemovals.forEach((material) => {GTMaterials.get(material).removeProperty(PropertyKey.ROTOR)});

    //power, efficiency, damage, durability
    GTMaterials.Steel.setProperty(PropertyKey.ROTOR, new RotorProperty(100,100,5,500))

    // Fluid Pipes
    GTMaterials.NaquadahEnriched.setProperty(PropertyKey.FLUID_PIPE, new FluidPipeProperties(8000, 500, true, true, true, false));

    // Chemical Modifications (Reflected in autogen)
    // GTMaterials.Netherrite.setComponents('1x debris', '1x gold');
    
});