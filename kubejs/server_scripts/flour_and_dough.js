// Flour & Dough: baked goods take real flour (#c:flours/wheat), any egg (#c:eggs) and the FD pie crust instead of raw wheat.
// Integrated from the "Flour and Dough Recipes" datapack (modrinth.com/project/Qkl2V5oh). Its other parts live in:
// - kubejs/assets/bountifulfares/lang: Bountiful Fares' flour is maize flour, so it is renamed to Cornmeal
// - kubejs/data/{neoforge,nomansland,farmersdelight}/loot_modifiers: horse meat and knife leather for Icy's Better Horses

const NEW_PIES = [
  'aethersdelight:white_apple_pie', 'endersdelight:chorus_pie', 'jadensnetherexpansiondelight:wisp_pie',
  'jadensnetherexpansiondelight:lightspores_cheesecake', 'jadensnetherexpansiondelight:nightspores_cheesecake',
]

ServerEvents.tags('item', event => {
  // Naturalist's venison replaces No Man's Land's
  event.removeAll('c:foods/raw_venison')
  event.add('c:foods/raw_venison', ['naturalist:venison', 'nomansdelight:venison_chop'])
  event.removeAll('c:foods/cooked_venison')
  event.add('c:foods/cooked_venison', ['naturalist:cooked_venison', 'nomansdelight:cooked_venison_chop'])

  event.add('c:hidden_from_recipe_viewers', 'create:dough') // no recipe makes it any more

  // A tag, because Cooking Pot recipes reject a list of alternatives in one slot
  event.add('kubejs:dumpling_fillings', [
    '#c:foods/raw_chicken', '#c:foods/raw_pork', '#c:foods/raw_beef',
    'minecraft:brown_mushroom', '#nomansland:edible_mushrooms',
    '#c:foods/raw_moa', // Aether's Delight already puts it in cabbage rolls
  ])

  // Aether's Delight still uses Farmer's Delight's old milk tag, which no longer includes milk bottles
  event.add('c:foods/milk', ['#c:drinks/milk', '#c:buckets/milk'])
  event.add('c:crops/leek', 'bountifulfares:leek')

  // Drinks and pies the Aether, Ender's and Nether Expansion Delights leave out of the shared tags
  const juices = ['endersdelight:chorus_juice', 'jadensnetherexpansiondelight:lightspores_juice', 'jadensnetherexpansiondelight:nightspores_juice']
  event.add('c:drinks/juice', juices)
  event.add('c:drinks/tea', 'aethersdelight:peppermint_tea')
  event.add('farmersdelight:drinks', juices.concat(['aethersdelight:peppermint_tea', 'aethersdelight:ginger_ale']))
  event.add('farmersdelight:pies', NEW_PIES)
  event.add('c:foods/pie', NEW_PIES.map(id => `${id}_slice`))
})

ServerEvents.tags('block', event => {
  event.add('farmersdelight:pies', NEW_PIES)
  event.add('farmersdelight:mineable/knife', NEW_PIES)
})

ServerEvents.tags('entity_type', event => {
  // Every living breed from Icy's Better Horses, read from the mod's own tags so new breeds are included.
  // The loot modifiers in kubejs/data/{nomansland,farmersdelight} use this tag too.
  const undead = event.get('icys-better-horses:undead_horses').getObjectIds().map(id => String(id))
  const living = event.get('icys-better-horses:breed_horses').getObjectIds().map(id => String(id)).filter(id => undead.indexOf(id) < 0)
  event.add('kubejs:living_horse_breeds', living)
  event.add('nomansland:offering/horse_like', living.filter(id => !id.endsWith('_mule'))) // like the vanilla mule
  event.add('nomansland:offering/tamed_mob', living)
})

ServerEvents.recipes(event => {
  const fd = event.recipes.farmersdelight
  const create = event.recipes.create
  const FLOUR = '#c:flours/wheat'
  const EGG = '#c:eggs'
  const MILK = '#c:drinks/milk'
  const SUGAR = 'minecraft:sugar'
  const CRUST = 'farmersdelight:pie_crust'

  // Replace a mod's recipe, keeping its id
  const shapeless = (id, result, ingredients) => {
    event.remove({ id: id })
    return event.shapeless(result, ingredients).id(id)
  }
  const shaped = (id, result, pattern, key) => {
    event.remove({ id: id })
    return event.shaped(result, pattern, key).id(id)
  }
  const cooking = (id, tab, ingredients, result, container, xp, time) => {
    event.remove({ id: id })
    return (container
      ? fd.cooking(tab, ingredients, result, xp || 1.0, time || 200, container)
      : fd.cooking(tab, ingredients, result, xp || 1.0, time || 200)).id(id)
  }

  // =========================================================================
  // 1. Removed: duplicate cakes (ours takes any milk bucket and any egg), and flour/dough/bread shortcuts
  // =========================================================================
  ;[
    'minecraft:bread',
    'minecraft:pumpkin_pie',
    'bountifulfares:flour_from_maize_milling',
    'bountifulfares:flour_from_wheat_milling',
    'aether:moa_egg_cake',
    'aether:skyroot_milk_bucket_cake',
    'aether:skyroot_milk_bucket_moa_egg_cake',
    'caverns_and_chasms:cake',
    'deep_aether:cake',
    'naturalist:cake',
    'vanillabackport:cake',
    'farmersdelight:cake_from_milk_bottle',
    'farmersdelight:wheat_dough_from_water',
    'create:crafting/curiosities/cake',
    'create:crafting/appliances/dough',
    'create:crafting/appliances/slime_ball',
    'create:mixing/dough_by_mixing',
    'create:splashing/wheat_flour',
    'create:smelting/bread',
    'create:smoking/bread',
    'create:campfire_cooking/bread',
    'quark:tweaks/crafting/utility/bent/bread',
    'snowyspirit:gingerbread_compressed', // from a hay bale
  ].forEach(id => event.remove({ id: id }))

  // =========================================================================
  // 2. Dough, crust, cookies & cakes
  // =========================================================================
  shapeless('farmersdelight:wheat_dough_from_egg', '3x farmersdelight:wheat_dough', [FLOUR, FLOUR, FLOUR, EGG]).group('fd_dough')
  shaped('farmersdelight:pie_crust', CRUST, ['wMw', ' w '], { w: FLOUR, M: [MILK, '#c:buckets/milk'] })

  shaped('minecraft:cookie', '8x minecraft:cookie', ['#X#'], { '#': FLOUR, X: 'minecraft:cocoa_beans' })
  shapeless('farmersdelight:honey_cookie', '8x farmersdelight:honey_cookie', ['minecraft:honey_bottle', FLOUR, FLOUR])
  shapeless('farmersdelight:sweet_berry_cookie', '8x farmersdelight:sweet_berry_cookie', ['minecraft:sweet_berries', FLOUR, FLOUR])
  shapeless('windswept:gingerbread_cookie', '8x windswept:gingerbread_cookie', ['#c:crops/ginger', FLOUR, FLOUR])

  shaped('minecraft:cake', 'minecraft:cake', ['AAA', 'BEB', 'CCC'], { A: '#c:buckets/milk', B: SUGAR, C: FLOUR, E: EGG })
  shaped('bountifulfares:cocoa_cake', 'bountifulfares:cocoa_cake', ['MMM', 'CEC', 'FFF'], {
    M: ['#c:foods/milk', '#c:buckets/milk'], C: 'minecraft:cocoa_beans', E: EGG, F: FLOUR,
  })
  shaped('bountifulfares:coconut_cake', 'bountifulfares:coconut_cake', ['CCC', 'SES', 'FFF'], { C: '#c:coconut_halves', S: SUGAR, E: EGG, F: FLOUR })
  shaped('bountifulfares:sponge_cake', 'bountifulfares:sponge_cake', ['PPP', 'SES', '###'], {
    P: 'minecraft:water_bucket', S: SUGAR, E: EGG, '#': 'bountifulfares:spongekin',
  })
  shaped('nomansland:food/fruit_cake', 'nomansland:fruit_cake', ['PBA', 'MEM', 'WWW'], {
    P: 'nomansland:pear', B: 'minecraft:sweet_berries', A: 'minecraft:apple', M: MILK, E: EGG, W: FLOUR,
  })

  // =========================================================================
  // 3. Pies, tarts & pastries
  // =========================================================================
  // Bountiful Fares: filling + flour + egg + sugar + crust
  const fillings = {
    apple_pie: 'minecraft:apple',
    hoary_pie: 'bountifulfares:hoary_apple',
    lemon_pie: '#c:foods/lemons',
    melon_pie: 'minecraft:melon_slice',
    orange_pie: '#c:foods/oranges',
    plum_pie: '#c:foods/plums',
    elderberry_tart: '#c:foods/elderberries',
    glow_berry_tart: 'minecraft:glow_berries',
    lapisberry_tart: 'bountifulfares:lapisberries',
    passion_fruit_tart: '#c:foods/passion_fruit',
    sweet_berry_tart: 'minecraft:sweet_berries',
  }
  Object.keys(fillings).forEach(pie =>
    shapeless(`bountifulfares:${pie}`, `bountifulfares:${pie}`, [fillings[pie], FLOUR, EGG, SUGAR, CRUST]))
  // Not in the original datapack: Bountiful Fares 3.1+ mince pie, in the same style
  shapeless('bountifulfares:mince_pie', 'bountifulfares:mince_pie', [
    '#bountifulfares:cooked_meat_ingredients', FLOUR, EGG, '#c:foods/walnuts', CRUST,
  ])
  shapeless('bountifulfares:artisan_bread', 'bountifulfares:artisan_bread', ['#c:flour', '#c:flour', '#c:flour', EGG]) // cornmeal

  shapeless('nomansland:food/pear_cobbler', 'nomansland:pear_cobbler', ['nomansland:pear', '#c:foods/walnuts', EGG, FLOUR, CRUST])
  shapeless('nomansland:food/maple_tart', '2x nomansland:maple_tart', ['nomansland:maple_syrup_bottle', EGG, FLOUR])
  shapeless('nomansland:food/sweet_tart', '2x nomansland:sweet_tart', ['nomansland:pine_nuts', 'minecraft:sweet_berries', EGG, FLOUR])
  shapeless('nomansland:integration/farmersdelight/pancake', '2x nomansland:pancake', [
    'farmersdelight:wheat_dough', MILK, EGG, 'nomansland:maple_syrup_bottle',
  ])
  shapeless('nomansdelight:crafting/fruit_tart', '2x nomansdelight:fruit_tart', ['nomansland:pear', 'minecraft:apple', EGG, FLOUR])
  shapeless('nomansdelight:crafting/nut_bun', 'nomansdelight:nut_bun', ['#c:foods/nuts', EGG, FLOUR])
  shapeless('supplementaries:integration/pancake_fd', '3x supplementaries:pancake', [SUGAR, MILK, FLOUR, EGG])
  shapeless('windswept:christmas_pudding', 'windswept:christmas_pudding', [
    'windswept:holly_berries', '#c:crops/ginger', 'windswept:roasted_chestnuts', SUGAR, EGG, FLOUR,
  ])
  shapeless('windswept:mutton_pie', 'windswept:mutton_pie', ['#c:foods/cooked_mutton', FLOUR, SUGAR, EGG])

  // =========================================================================
  // 4. Pizza, quiche & Cooking Pot meals
  // =========================================================================
  const CHEESE = '#brewinandchewin:foods/cheese_wedge'
  shaped('brewinandchewin:pizza', 'brewinandchewin:pizza', [' f ', 'ptp', 'www'], {
    f: CHEESE, p: '#brewinandchewin:foods/pizza_topping', t: 'farmersdelight:tomato_sauce', w: FLOUR,
  })
  shaped('nomansdelight:crafting/pesto_pizza', 'nomansdelight:pesto_pizza', ['%$%', '#@#'], {
    '%': '#c:foods/cooked_venison', $: 'nomansland:pesto_bottle', '#': FLOUR, '@': EGG,
  })
  shaped('brewinandchewin:quiche_from_bacon', 'brewinandchewin:quiche', ['blb', 'mcm', 'eCe'], {
    b: 'farmersdelight:cooked_bacon', l: '#c:crops/cabbage', m: MILK, c: CHEESE, e: EGG, C: CRUST,
  })
  shaped('brewinandchewin:quiche_from_mushroom', 'brewinandchewin:quiche', ['blb', 'mcm', 'eCe'], {
    b: 'minecraft:brown_mushroom', l: 'farmersdelight:cabbage_leaf', m: MILK, c: CHEESE, e: EGG, C: CRUST,
  })

  cooking('farmersdelight:cooking/dumplings', 'meals', [
    FLOUR, '#c:crops/cabbage', '#c:crops/onion', '#kubejs:dumpling_fillings',
  ], '2x farmersdelight:dumplings')
  cooking('brewinandchewin:cooking/scarlet_pierogi', 'meals', [
    'brewinandchewin:scarlet_cheese_wedge', '#c:crops/potato', FLOUR, 'minecraft:nether_wart', '#c:foods/cabbage',
  ], 'brewinandchewin:scarlet_pierogi', 'minecraft:bowl')
  cooking('mynethersdelight:cooking/fried_hoglin_chop', 'meals', [
    'mynethersdelight:hoglin_loin', FLOUR, MILK, EGG, 'mynethersdelight:bullet_pepper',
  ], 'mynethersdelight:fried_hoglin_chop')

  // =========================================================================
  // 5. Create processing
  // =========================================================================
  // KubeJS Create reads a bare '#tag' string as a fluid tag, so item tags go through Ingredient.of
  create.mixing('3x farmersdelight:wheat_dough', [
    'create:wheat_flour', 'create:wheat_flour', 'create:wheat_flour', Ingredient.of(EGG),
  ]).id('flour_and_dough_recipes:create/mixing/wheat_dough_from_flour')

  const milling = (name, input, results, time) =>
    create.milling(results, [input], time).id(`flour_and_dough_recipes:create/milling/${name}`)
  milling('cornmeal_from_maize', 'bountifulfares:maize', [
    CreateItem.of('bountifulfares:flour'), CreateItem.of('2x bountifulfares:flour', 0.25),
  ], 150)
  milling('coconut_coir_from_coconut', 'bountifulfares:coconut', [CreateItem.of('2x bountifulfares:coconut_coir')], 100)
  milling('palm_mulch_from_palm_frond', 'bountifulfares:palm_frond', [CreateItem.of('bountifulfares:palm_mulch')], 50)
  milling('walnut_mulch_from_walnut', 'bountifulfares:walnut', [CreateItem.of('bountifulfares:walnut_mulch')], 50)
  ;['andesite', 'diorite', 'granite', 'tuff'].forEach(stone =>
    milling(`feldspar_from_${stone}`, `minecraft:${stone}`, [
      CreateItem.of('bountifulfares:feldspar'), CreateItem.of('bountifulfares:feldspar', 0.5),
    ], 100))

  // =========================================================================
  // 6. No Man's Land / No Man's Delight: Naturalist venison & Windswept lavender
  // =========================================================================
  shapeless('nomansland:food/seared_venison', 'nomansland:seared_venison', [
    '#nomansland:edible_mushrooms', '#nomansland:edible_mushrooms', 'farmersdelight:onion', 'minecraft:carrot',
    'minecraft:baked_potato', '#c:foods/cooked_venison', 'minecraft:bowl',
  ])
  ;['venison', 'cooked_venison'].forEach(meat => {
    event.remove({ id: `nomansdelight:cutting/${meat}` })
    fd.cutting([`naturalist:${meat}`], '#c:tools/knife', [`2x nomansdelight:${meat}_chop`]).id(`nomansdelight:cutting/${meat}`)
  })
  cooking('nomansdelight:cooking/lavender_tea', 'meals', ['windswept:lavender', 'windswept:lavender', SUGAR],
    'nomansdelight:lavender_tea', 'minecraft:glass_bottle')
  shaped('nomansland:light_blue_dye_from_flowerbed', 'minecraft:purple_dye', ['###', '###', '###'], { '#': 'windswept:lavender' }).group('purple_dye')

  // =========================================================================
  // 7. Everything else that still baked with raw wheat (same recipe, flour instead)
  // =========================================================================
  // Wheat stays for straw (hats, thatch, burlap, rope, scarecrows, packed mud, daub), feed and bait, and brewing.
  ;[
    'abyssal_decor:bog_apple_pie_recipe',
    'abyssal_decor:cinnamon_roll_recipe',
    'aethersdelight:blue_berry_muffin',
    'aethersdelight:enchanted_berry_muffin',
    'aethersdelight:gingerbread_dough',
    'aethersdelight:white_apple_pie',
    'endersdelight:chorus_pie',
    'endersdelight:strange_eclair',
    'endersdelight:uncanny_cookies',
    'farmersdelight:apple_pie',
    'farmersdelight:cooking/flying_beef_stew', // Aether's Delight; thickens the stew
    'hybrid_delights:cooking/crab_cake',
    'jadensnetherexpansiondelight:banshee_cookie',
    'jadensnetherexpansiondelight:ochre_cookie',
    'jadensnetherexpansiondelight:pearlescent_cookie',
    'jadensnetherexpansiondelight:verdant_cookie',
    'lendersdelight:crystallized_coral_pie',
    'minersdelight:bat_cookie',
    'minersdelight:nutritional_bar',
    'quark:tweaks/crafting/utility/bent/cookie',
    'rusticdelight:cherry_blossom_cookie',
    'rusticdelight:coffee_cookie',
    'rusticdelight:syrup_cookie',
    'snowyspirit:gingerbread',
  ].forEach(id => event.replaceInput({ id: id }, 'minecraft:wheat', FLOUR))

  // Corn bread from cornmeal, not whole maize
  event.replaceInput({ id: 'bountifulfares:maize_bread' }, 'bountifulfares:maize', '#c:flour')

  // KubeJS can't edit these in place (no recipe book tab, or a recipe type it doesn't know), so they are rewritten
  cooking('rusticdelight:cooking/batter', 'misc', [MILK, EGG, FLOUR, FLOUR], '2x rusticdelight:batter', 'minecraft:bowl', 0.35, 100)
  // Create's dough has no other source left, so fermented dough is Farmer's Delight's
  event.remove({ id: 'createdieselgenerators:basin_fermenting/dough' })
  event.custom({
    type: 'createdieselgenerators:basin_fermenting',
    ingredients: [{ item: 'create:wheat_flour' }, { type: 'fluid_stack', fluid: 'minecraft:water', amount: 100 }],
    processing_time: 200,
    results: [{ id: 'farmersdelight:wheat_dough' }, { id: 'create:wheat_flour', chance: 0.1 }],
  }).id('createdieselgenerators:basin_fermenting/dough')

  // =========================================================================
  // 8. Same ingredient from another mod: accept any of them
  // =========================================================================
  const accept = (item, tag, ids) => ids.forEach(id => event.replaceInput({ id: id }, item, tag))
  // Chicken eggs only: strider, duck and other eggs have their own cooked versions
  accept('minecraft:egg', '#minecraft:eggs', [
    'farmersdelight:fried_egg', 'farmersdelight:fried_egg_from_smoking', 'farmersdelight:fried_egg_from_campfire_cooking',
    'bountifulfares:cooked_egg_from_smelting_egg', 'bountifulfares:cooked_egg_from_smoking_egg',
    'bountifulfares:cooked_egg_from_campfire_cooking_egg',
  ])
  // Naturalist's cooked egg takes every egg, but moa eggs fry into Aether's Delight's own
  ;['cooked_egg', 'cooked_egg_from_smoking', 'cooked_egg_from_campfire_cooking'].forEach(id =>
    event.replaceInput({ id: `naturalist:${id}` }, 'aether:blue_moa_egg', Ingredient.of('#c:eggs').except('#aether:moa_eggs')))
  accept('minecraft:milk_bucket', '#c:buckets/milk', ['abyssal_decor:clam_and_cheese_sandwich_recipe', 'netherexp:glowcheese'])
  accept('farmersdelight:milk_bottle', MILK, [
    'hybrid_delights:cooking/chowder', 'hybrid_delights:cooking/crab_rangoon'
  ])
  accept('windswept:ginger_root', '#c:crops/ginger', [
    'windswept:ginger_tea', 'windswept:spicy_snow_cone',
  ])
  // Aether's Delight's recipes, some of which it keeps under Farmer's Delight's name
  accept('aethersdelight:ginger', '#c:crops/ginger', ['farmersdelight:cooking/flying_beef_stew', 'farmersdelight:cooking/ginger_soup'])
  event.remove({ id: 'farmersdelight:cutting/ginger' })
  fd.cutting(['#c:crops/ginger'], '#c:tools/knife', ['2x aethersdelight:ginger_spice']).id('farmersdelight:cutting/ginger')
  accept('aethersdelight:leek', '#c:crops/leek', [
    'aethersdelight:moa_egg_omelette', 'aethersdelight:roast_moa_block', 'farmersdelight:cooking/parsnip_pasta',
  ])
  accept('bountifulfares:leek', '#c:crops/leek', [
    'bountifulfares:coconut_stew', 'bountifulfares:leek_stew', 'bountifulfares:meadow_medley', 'bountifulfares:sea_salad',
  ])
  accept('nomansland:walnuts', '#c:foods/walnuts', [
    'nomansland:food/trail_mix', 'nomansdelight:crafting/shroomburger',
  ])
  accept('bountifulfares:walnut', '#c:foods/walnuts', ['bountifulfares:boreal_medley', 'bountifulfares:cooking/crusted_beef'])

  // Rewritten for the same reason as the batter above
  cooking('rusticdelight:cooking/fried_egg_from_cooking_oil', 'meals', ['#minecraft:eggs', '#c:cooking_oil'], 'farmersdelight:fried_egg', null, 0.35, 100)
  cooking('hybrid_delights:cooking/chicken_nugget', 'meals', ['#c:cooking_oil', 'farmersdelight:chicken_cuts'], '3x hybrid_delights:chicken_nugget')
  cooking('hybrid_delights:cooking/fried_chicken', 'meals', ['#c:cooking_oil', 'minecraft:chicken'], '2x hybrid_delights:fried_chicken')
})
