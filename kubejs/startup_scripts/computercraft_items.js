// Crafting components for the Create-based CC:Tweaked recipes (see server_scripts/computercraft.js).
StartupEvents.registry('item', event => {
  event.create('lapis_sheet')
  event.create('basic_integrated_circuit')
  event.create('integrated_circuit').rarity('uncommon')

  // Transitional items shown while a circuit is on a Create sequenced-assembly line (KubeJS Create type).
  event.create('incomplete_basic_integrated_circuit', 'create:sequenced_assembly')
  event.create('incomplete_integrated_circuit', 'create:sequenced_assembly')
})

// Match Create's own sequenced-assembly items: keep incomplete items out of Creative tabs.
StartupEvents.modifyCreativeTab('kubejs:tab', event => {
  event.remove('kubejs:incomplete_basic_integrated_circuit')
  event.remove('kubejs:incomplete_integrated_circuit')
})
