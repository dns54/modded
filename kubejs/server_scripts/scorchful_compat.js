// Scorchful compat: which of our biomes, food, armor and mobs its heat and thirst mechanics know about.
// Follows the mod's own choices: juice, tea, cider and milk hydrate, soups sustain, fruit refreshes, alcohol and coffee parch.
ServerEvents.tags('worldgen/biome', event => {
  // Nether heat (50 C) and dry air. The mod reads #c:is_nether; this also catches biomes that only have the vanilla tag.
  event.add('scorchful:is_climate/hell', '#minecraft:is_nether')
  // ...except Jaden's Nether Expansion's ice biome, which frostiful_compat.js makes freezing cold
  event.add('scorchful:is_never_warm', 'netherexp:black_ice_glaciers')
  // Humid air in caves. Quark's Glimmering Weald is underground but not in #c:is_cave.
  event.add('scorchful:is_climate/humid_cave', '#c:is_underground')
})

ServerEvents.tags('item', event => {
  event.add('scorchful:is_sustaining', '#kubejs:soups') // frostiful_compat.js; the mod looks for #c:food/soup, which doesn't exist

  event.add('scorchful:is_hydrating', [
    '#c:drinks/juice', '#c:drinks/milk', '#c:drinks/tea', '#c:drinks/cider', '#c:drinks/eggnog',
    'abyssal_decor:cinnamon_tea', 'abyssal_decor:clam_juice_bottle', 'abyssal_decor:fever_blossom_tea',
    'aethersdelight:ginger_ale', // a soft drink: just ginger and sugar
    /^bountifulfares:.+_tea_cup$/, 'bountifulfares:coconut_milk_bottle', 'bountifulfares:water_cup',
    'brewinandchewin:kombucha',
    'farmers_spell:arcane_cocoa', 'farmers_spell:evasion_milk', 'farmers_spell:goodberry_juice',
    'farmers_spell:holy_milkshake', 'farmers_spell:pumpkin_juice',
    'kubejs:berry_kissel', 'kubejs:marshmallow_hot_cocoa', 'kubejs:mulled_cider', 'kubejs:poppy_milk',
    'kubejs:winter_spiced_tea',
    'minersdelight:water_cup',
    'nomansdelight:lavender_tea', 'nomansland:pear_juice',
    'windswept:ginger_tea', 'windswept:lavender_tea',
  ])

  event.add('scorchful:is_refreshing', [
    'bountifulfares:coconut_half', 'bountifulfares:lapisberries', 'bountifulfares:passion_fruit',
    /^bountifulfares:.+_compote_cup$/,
    'farmers_spell:goodberry', 'nomansdelight:orange',
    'farmersdelight:fruit_salad', 'farmersdelight:mixed_salad', 'rusticdelight:sweet_salad',
    /^hybrid_delights:.*fishsicle$/,
  ])

  // Cools you down on the spot, so only things that are really frozen
  event.add('scorchful:is_cooling_food', [
    'aethersdelight:aechor_ice_cream',
    'farmersdelight:melon_popsicle', 'farmers_spell:permafrost_popsicle', 'farmers_spell:glided_divine_ice_cream',
    'jadensnetherexpansiondelight:banshee_powder_ice_cream', 'jadensnetherexpansiondelight:lightspores_popsicle',
    'jadensnetherexpansiondelight:nightspores_popsicle',
    'lendersdelight:void_popsicle', 'mynethersdelight:tear_popsicle',
    'windswept:minty_snow_cone', 'windswept:sweet_snow_cone',
  ])

  event.add('scorchful:is_parching', [
    '#c:drinks/festive_spirit', '#c:drinks/red_wine',
    'bountifulfares:lapisberry_wine_bottle',
    'brewinandchewin:beer', 'brewinandchewin:rice_wine', 'brewinandchewin:steel_toe_stout',
    'brewinandchewin:strongroot_ale', 'brewinandchewin:vodka',
    'farmers_spell:amethyst_tequila', 'farmers_spell:butter_beer', 'farmers_spell:catacombs_wine',
    'farmers_spell:ice_venom_wine', 'farmers_spell:ink_beer',
    'irons_spellbooks:fire_ale',
    'kubejs:mulled_wine', 'kubejs:peppermint_mocha',
    /^rusticdelight:(?!wild_)(.+_)?coffee$/,
  ])

  // Armor. Anything not listed counts as hot to wear, like iron. The mod's own lists here are empty,
  // because the #c:armor/... tags they point to don't exist.
  event.add('scorchful:heat_resistance/very_protective', [ // like turtle armor
    /^aether:phoenix_(helmet|chestplate|leggings|boots)$/,
    /^cataclysm:ignitium_(helmet|chestplate|leggings|boots|elytra_chestplate)$/, /^cataclysm_spellbooks:ignis_(helmet|chestplate|leggings|boots|chestplate_elytra)$/,
    /^hybrid_aquatic:turtle_(helmet|chestplate|leggings|boots)$/, 'nomansland:tortoise_shell',
  ])
  event.add('scorchful:heat_resistance/protective', [ // like netherite
    /^create:netherite_(diving_helmet|diving_boots|backtank)$/,
    /^caverns_and_chasms:necromium_(helmet|chestplate|leggings|boots)$/,
    /^irons_spellbooks:(netherite_mage|pyromancer|infernal_sorcerer)_(helmet|chestplate|leggings|boots)$/,
    'cataclysm:monstrous_helm', 'cataclysm_spellbooks:monstrous_wizard_hat',
    'irons_artifice:cowboy_hat', // not in is_sun_protecting_hat: that draws Scorchful's straw hat over it
  ])
  event.add('scorchful:heat_resistance/neutral', /^cataclysm_spellbooks:pharaoh_/)
  event.add('scorchful:heat_resistance/very_harmful', '#frostiful:fur_armor')
})

ServerEvents.tags('entity_type', event => {
  // Fire, wither and desert mobs, like the blazes, wither skeletons and husks the mod lists
  const fiery = [
    'cataclysm:ignited_berserker', 'cataclysm:ignited_revenant', 'cataclysm:netherite_ministrosity',
    'cataclysm_spellbooks:summoned_ignited_berserker', 'cataclysm_spellbooks:summoned_ignited_revenant',
  ]
  event.add('thermoo:heat_immune', fiery)
  event.add('thermoo:heat_immune', [
    'cataclysm:kobolediator', 'cataclysm:koboleton', 'cataclysm:wadjet',
    'cataclysm_spellbooks:summoned_kobolediator', 'cataclysm_spellbooks:summoned_koboleton',
    'irons_spellbooks:pyromancer', 'naturalist:desert_scorpion',
    '#netherexp:possessed', 'netherexp:apparition', 'netherexp:carcass', 'netherexp:wisp', // fireproof Nether undead
  ])
  event.add('scorchful:crimson_lily_hurts', fiery)
})
