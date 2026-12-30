// Frostiful compat: warm foods, and which biomes are cold.
// Frostiful 2.4.0 (1.21.1) only reads frostiful:warm_foods, and of our mods its own list covers just
// farmersdelight:hot_cocoa. This mirrors upstream 26.1.x (food_temperature/warm), which counts all of
// #c:foods/soup plus apple cider as warm, and adds our hot drinks, soups and winter dishes.
// Eating one grants Warmhearted for warmFoodWarmthTime ticks (config/frostiful.json).
ServerEvents.tags('item', event => {
  // Every soup and stew, also used by scorchful_compat.js
  event.add('kubejs:soups', [
    '#c:foods/soup', // vanilla, Farmer's Delight, Miner's Delight, Brewin' and Chewin', My Nether's Delight, No Man's Land soups/stews

    // Soups/stews missing from #c:foods/soup
    'farmersdelight:onion_soup',
    'minersdelight:baked_cod_stew_cup', 'minersdelight:bat_soup_cup', 'minersdelight:beef_stew_cup',
    'minersdelight:beetroot_soup_cup', 'minersdelight:bone_broth_cup', 'minersdelight:cave_soup_cup',
    'minersdelight:chicken_soup_cup', 'minersdelight:fish_stew_cup', 'minersdelight:insect_stew_cup',
    'minersdelight:mushroom_stew_cup', 'minersdelight:noodle_soup_cup', 'minersdelight:onion_soup_cup',
    'minersdelight:pumpkin_soup_cup', 'minersdelight:rabbit_stew_cup', 'minersdelight:vegetable_soup_cup',
    'minersdelight:egg_soup_cup', 'minersdelight:rock_soup_cup', 'minersdelight:spicy_hoglin_stew_cup',
    'minersdelight:spicy_noodle_soup_cup', 'minersdelight:strider_stew_cup',
    'mynethersdelight:spicy_curry', 'mynethersdelight:spicy_hoglin_stew', 'mynethersdelight:strider_stew',
    'lendersdelight:maledictus_heart_stew', 'lendersdelight:red_coral_stew',
    'farmers_spell:bowl_of_pumpkin_soup', 'farmers_spell:cinderous_hotpot', 'farmers_spell:wine_beef_stew',
    'abyssal_decor:muckroot_soup',
    'hybrid_delights:bisque', 'hybrid_delights:chowder', 'hybrid_delights:fishermans_soup',
    'hybrid_delights:lobster_stew',
    'rusticdelight:bell_pepper_soup', 'rusticdelight:calamari_soup',
    'bountifulfares:apple_stew', 'bountifulfares:bountiful_stew', 'bountifulfares:coconut_stew',
    'bountifulfares:dirt_stew',
    'bountifulfares:fish_stew', 'bountifulfares:leek_stew', 'bountifulfares:stone_stew',
    'bountifulfares:crimson_chow', 'bountifulfares:warped_chow',
    'windswept:chestnut_soup', 'windswept:goat_stew',
    'nomansdelight:living_soup_bowl',
    'endersdelight:amberveil_stew', 'endersdelight:amberveiled_curry', 'endersdelight:chicken_curry',
    'jadensnetherexpansiondelight:hogham_stew', 'jadensnetherexpansiondelight:wraithing_flesh_stew',
    'kubejs:venison_winter_stew',
  ])

  event.add('frostiful:warm_foods', [
    '#kubejs:soups',

    // Hot drinks
    'farmersdelight:apple_cider', // warm upstream
    'kubejs:marshmallow_hot_cocoa', 'kubejs:mulled_wine', 'kubejs:mulled_cider',
    'kubejs:peppermint_mocha', 'kubejs:winter_spiced_tea', 'kubejs:berry_kissel',
    'create:builders_tea',
    'rusticdelight:coffee', 'rusticdelight:dark_coffee', 'rusticdelight:milk_coffee',
    'rusticdelight:honey_coffee', 'rusticdelight:syrup_coffee', 'rusticdelight:pumpkin_coffee',
    'rusticdelight:chocolate_coffee', 'rusticdelight:cherry_blossom_coffee',
    'bountifulfares:apple_cider_cup', 'bountifulfares:plum_cider_cup', 'bountifulfares:hoary_cider_cup',
    'bountifulfares:green_tea_cup', 'bountifulfares:black_tea_cup', 'bountifulfares:chamomile_tea_cup',
    'bountifulfares:honeysuckle_tea_cup', 'bountifulfares:bellflower_tea_cup',
    'bountifulfares:torchflower_tea_cup', 'bountifulfares:mistletoe_tea_cup',
    'windswept:ginger_tea', 'windswept:lavender_tea',
    'abyssal_decor:cinnamon_tea', 'abyssal_decor:fever_blossom_tea',
    'nomansdelight:lavender_tea',
    'aethersdelight:peppermint_tea',

    // Hot winter dishes (served hot, though not soups)
    'kubejs:alpine_raclette', 'kubejs:christmas_pudding_bowl',
  ])
})

// Caves as warm shelters.
// Serene Seasons' winter cools non-blacklisted biomes enough for Frostiful's snowy check
// (frostiful:modifier/check_snowy) to cap them at -5 C. SS already blacklists the vanilla caves
// (lush_caves, dripstone_caves, deep_dark), so they stay at Thermoo's default 20 C. Blacklist every
// other cave-only biome too, so they all behave the same: No Man's Land, Galosphere, Hybrid Aquatic,
// Quark and Vanilla Backport all tag theirs as underground. (Caverns & Chasms adds no biomes.)
ServerEvents.tags('worldgen/biome', event => {
  event.add('sereneseasons:blacklisted_biomes', '#c:is_underground')

  // Jaden's Nether Expansion's ice biome, as cold as the other icy biomes. scorchful_compat.js takes its Nether heat away.
  event.add('frostiful:is_climate/freezing', 'netherexp:black_ice_glaciers')
})
