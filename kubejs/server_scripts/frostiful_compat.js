// Frostiful compat: warm foods.
// Frostiful 2.4.0 (1.21.1) only reads frostiful:warm_foods, and of our mods its own list covers just
// farmersdelight:hot_cocoa. This mirrors upstream 26.1.x (food_temperature/warm), which counts all of
// #c:foods/soup plus apple cider as warm, and adds our hot drinks, soups and winter dishes.
// Eating one grants Warmhearted for warmFoodWarmthTime ticks (config/frostiful.json).
ServerEvents.tags('item', event => {
  event.add('frostiful:warm_foods', [
    '#c:foods/soup', // vanilla, Farmer's Delight, Miner's Delight, Brewin' and Chewin', My Nether's Delight, No Man's Land soups/stews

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
    'nomansdelight:lavender_tea',
    'culturaldelights:apple_cider', 'culturaldelights:butterbeer',

    // Soups/stews missing from #c:foods/soup
    'farmersdelight:onion_soup',
    'minersdelight:baked_cod_stew_cup', 'minersdelight:bat_soup_cup', 'minersdelight:beef_stew_cup',
    'minersdelight:beetroot_soup_cup', 'minersdelight:bone_broth_cup', 'minersdelight:cave_soup_cup',
    'minersdelight:chicken_soup_cup', 'minersdelight:fish_stew_cup', 'minersdelight:insect_stew_cup',
    'minersdelight:mushroom_stew_cup', 'minersdelight:noodle_soup_cup', 'minersdelight:onion_soup_cup',
    'minersdelight:pumpkin_soup_cup', 'minersdelight:rabbit_stew_cup', 'minersdelight:vegetable_soup_cup',
    'hybrid_delights:bisque', 'hybrid_delights:chowder', 'hybrid_delights:fishermans_soup',
    'hybrid_delights:lobster_stew',
    'rusticdelight:bell_pepper_soup', 'rusticdelight:calamari_soup',
    'bountifulfares:apple_stew', 'bountifulfares:bountiful_stew', 'bountifulfares:coconut_stew',
    'bountifulfares:fish_stew', 'bountifulfares:leek_stew', 'bountifulfares:stone_stew',
    'bountifulfares:crimson_chow', 'bountifulfares:warped_chow',
    'windswept:chestnut_soup', 'windswept:goat_stew',
    'nomansdelight:living_soup_bowl',
    'culturaldelights:creamed_corn', 'culturaldelights:spicy_curry', 'culturaldelights:cinnamon_mint_curry',
    'kubejs:venison_winter_stew',

    // Hot winter dishes (served hot, though not soups)
    'kubejs:alpine_raclette', 'kubejs:christmas_pudding_bowl',
  ])
})

// Caves as warm shelters.
// Serene Seasons' winter cools non-blacklisted biomes enough for Frostiful's snowy check
// (frostiful:modifier/check_snowy) to cap them at -5 C. SS already blacklists the vanilla caves
// (lush_caves, dripstone_caves, deep_dark), so they stay at Thermoo's default 20 C. Blacklist the
// remaining cave biomes too, so every cave behaves the same.
ServerEvents.tags('worldgen/biome', event => {
  event.add('sereneseasons:blacklisted_biomes', [
    'minecraft:sulfur_caves', // Vanilla Backport
    'nomansland:caves',
    'nomansland:cave_depths',
    'nomansland:alchemist_ruins',
    'quark:glimmering_weald',
    'hybrid_aquatic:sulfuric_caves',
    'galosphere:crystal_canyons',
    'galosphere:lichen_caves',
    'galosphere:pink_salt_caves',
  ])
})
