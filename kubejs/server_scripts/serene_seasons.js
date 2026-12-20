// Season fertility for modded crops.
ServerEvents.tags('block', event => {
  event.add('sereneseasons:winter_crops', [
    'snowyspirit:ginger',
    'windswept:ginger',
    'windswept:wild_berry_bush',
  ])
  event.add('sereneseasons:year_round_crops', 'minersdelight:cave_carrots')
})

ServerEvents.tags('item', event => {
  event.add('sereneseasons:winter_crops', [
    'snowyspirit:ginger_flower',
    'windswept:ginger_root',
    'windswept:wild_berry_pips',
  ])
  event.add('sereneseasons:year_round_crops', 'minersdelight:cave_carrot')
})
