// Season fertility for modded crops.
ServerEvents.tags('block', event => {
  event.add('sereneseasons:winter_crops', 'snowyspirit:ginger')
  event.add('sereneseasons:year_round_crops', 'minersdelight:cave_carrots')
})

ServerEvents.tags('item', event => {
  event.add('sereneseasons:winter_crops', 'snowyspirit:ginger_flower')
  event.add('sereneseasons:year_round_crops', 'minersdelight:cave_carrot')
})
