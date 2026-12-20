
// //Steam => EU - Waiting for ULV Holder to be done
// .pattern(definition => FactoryBlockPattern.start()
// 	.aisle('AAAAAAAAAAA', 'BB    BCCCB', 'BBBB  BCCCB', 'BB    BCCCB', 'AAAAAAAAAAA') 
// 	.aisle('BB    BCCCB', ' ABBB BDDDB', ' EFFBBBDDDB', ' ABBB BDDDB', 'BB    BCCCB') 
// 	.aisle('BBBB  BCCCB', ' EFFBBBDDDB', ' GHHHHHHHHI', ' EFFBBBDDDB', 'BBBB  BCCCB') 
// 	.aisle('BB    BCCCB', ' ABBB BDDDB', ' EFFBBBDDDB', ' ABBB BDDDB', 'BB    BCCCB') 
// 	.aisle('AAAAAABAAAA', 'BB    BCCCB', 'BBBB  @CCCB', 'BB    BCCCB', 'AAAAAAAAAAA') 
// 	.where('A', Predicates.blocks('gtceu:steel_frame'))
// 	.where('B', Predicates.blocks('gtceu:solid_machine_casing'))
// 	.where(' ', Predicates.any())
// 	.where('C', Predicates.blocks('gtceu:tempered_glass')) //add tiers?? (multivariable power scaling ig) //efficiency
// 	.where('D', Predicates.blocks('kubejs:generator_coil_block')) //add tiers?? (multivariable power scaling ig) //power
// 	.where('E', Predicates.blocks('gtceu:steel_firebox_casing'))
// 	.where('F', Predicates.blocks('gtceu:steel_pipe_casing'))
// 	.where('G', Predicates.blocks('gtceu:uhv_rotor_holder')) //temp craft, later will be ULV holder
// 	.where('H', Predicates.blocks('gtceu:steel_gearbox'))
// 	.where('I', Predicates.blocks('gtceu:ulv_energy_output_hatch')) //any energy hatch
// 	.where('@', Predicates.controller(Predicates.blocks(definition.get()))) //later to be actual turbine machine
//     .build()
// )