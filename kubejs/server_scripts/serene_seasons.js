// Season fertility for modded crops. A crop in none of these tags ignores the seasons and always grows at full speed.
// The pack is locked to winter (winter_lock.js), so outdoors everything but winter and year-round crops grows slowly
// (out_of_season_crop_behavior in config/sereneseasons/fertility.toml). Greenhouse glass and deep underground are unaffected.
const CROP_SEASONS = [
  // block, seed item, seasons
  ['snowyspirit:ginger', 'snowyspirit:ginger_flower', ['winter']],
  ['windswept:ginger', 'windswept:ginger_root', ['winter']],
  ['windswept:wild_berry_bush', 'windswept:wild_berry_pips', ['winter']],
  ['minersdelight:cave_carrots', 'minersdelight:cave_carrot', ['year_round']],
  ['bountifulfares:leeks', 'bountifulfares:leek_seeds', ['autumn', 'winter']],
  ['bountifulfares:turnip', 'bountifulfares:turnip_seeds', ['autumn', 'winter']],
  ['aethersdelight:ginger_crop', 'aethersdelight:ginger', ['winter']], // these three also grow on Overworld farmland
  ['aethersdelight:leek_crop', 'aethersdelight:leek', ['autumn', 'winter']],
  ['aethersdelight:parsnip_crop', 'aethersdelight:parsnip', ['autumn', 'winter']],
  ['bountifulfares:maize_crop', 'bountifulfares:maize_seeds', ['summer', 'autumn']],
  ['bountifulfares:spongekin_stem', 'bountifulfares:spongekin_seeds', ['autumn']],
  ['bountifulfares:tea_shrub', 'bountifulfares:tea_berries', ['spring', 'summer']],
  ['deep_aether:squash_stem', 'deep_aether:squash_seeds', ['autumn']],
  ['etcetera:cotton', 'etcetera:cotton_seeds', ['spring', 'summer']], // same as Rustic Delight's cotton
]

ServerEvents.tags('block', event => {
  CROP_SEASONS.forEach(([block, seed, seasons]) => seasons.forEach(s => event.add(`sereneseasons:${s}_crops`, block)))
})

ServerEvents.tags('item', event => {
  CROP_SEASONS.forEach(([block, seed, seasons]) => seasons.forEach(s => event.add(`sereneseasons:${s}_crops`, seed)))
})
