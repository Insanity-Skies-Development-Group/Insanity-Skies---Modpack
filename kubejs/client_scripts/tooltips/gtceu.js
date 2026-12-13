// priority -100

ItemEvents.tooltip((event) => {

    event.addAdvanced(/gtceu:.*_macerator/, (item, advanced, text) => {
        text.add(1, Text.translate('block.gtceu.macerators.tooltip.1'));
    });

    event.addAdvanced('gtceu:ulv_fluid_input', (item, advanced, text) => {
        text.add(1, Text.translate('block.gtceu.ulv_fluid_input.tooltip.1'));
        text.add(2, Text.translate('block.gtceu.ulv_fluid_input.tooltip.2'));
    });

    event.addAdvanced('gtceu:ulv_fluid_output', (item, advanced, text) => {
        text.add(1, Text.translate('block.gtceu.ulv_fluid_output.tooltip.1'));
        text.add(2, Text.translate('block.gtceu.ulv_fluid_output.tooltip.2'));
    });

    event.addAdvanced('gtceu:ulv_auto_scavenger', (item, advanced, text) => {
        text.add(1, Text.translate('block.gtceu.ulv_auto_scavenger.tooltip.1'));
    });

});
