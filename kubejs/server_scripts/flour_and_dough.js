// Flour & Dough: baked goods take real flour (#c:flours/wheat), any egg (#c:eggs) and the FD pie crust instead of raw wheat.
// Integrated from the "Flour and Dough Recipes" datapack (modrinth.com/project/Qkl2V5oh). Its other parts live in:
// - kubejs/assets/bountifulfares/lang: Bountiful Fares' flour is maize flour, so it is renamed to Cornmeal
// - kubejs/data/{neoforge,nomansland}/loot_modifiers: No Man's Land horse drops for Icy's Better Horses

ServerEvents.tags('item', event => {
  // Naturalist's venison replaces No Man's Land's
  event.removeAll('c:foods/raw_venison')
  event.add('c:foods/raw_venison', ['naturalist:venison', 'nomansdelight:venison_chop'])
  event.removeAll('c:foods/cooked_venison')
  event.add('c:foods/cooked_venison', ['naturalist:cooked_venison', 'nomansdelight:cooked_venison_chop'])
})

ServerEvents.tags('entity_type', event => {
  const horses = [
    'quarter', 'andalusian', 'appaloosa', 'percheron', 'arabian', 'thoroughbred', 'mustang', 'friesian',
    'clydesdale', 'shire', 'belgian', 'morgan', 'haflinger', 'icelandic', 'american_paint',
  ].map(breed => `icys-better-horses:${breed}_horse`)
  event.add('nomansland:offering/horse_like', horses)
  event.add('nomansland:offering/tamed_mob', horses)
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
  const cooking = (id, tab, ingredients, result, container) => {
    event.remove({ id: id })
    return (container
      ? fd.cooking(tab, ingredients, result, 1.0, 200, container)
      : fd.cooking(tab, ingredients, result, 1.0, 200)).id(id)
  }

  // =========================================================================
  // 1. Removed: duplicate cakes, and flour/dough/bread shortcuts
  // =========================================================================
  ;[
    'minecraft:bread',
    'minecraft:pumpkin_pie',
    'bountifulfares:flour_from_maize_milling',
    'bountifulfares:flour_from_wheat_milling',
    'caverns_and_chasms:cake',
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
  ].forEach(id => event.remove({ id: id }))

  // =========================================================================
  // 2. Dough, crust, cookies & cakes
  // =========================================================================
  shapeless('farmersdelight:wheat_dough_from_egg', '3x farmersdelight:wheat_dough', [FLOUR, FLOUR, FLOUR, EGG]).group('fd_dough')
  shaped('farmersdelight:pie_crust', CRUST, ['wMw', ' w '], { w: FLOUR, M: [MILK, '#c:buckets/milk'] })

  shaped('minecraft:cookie', '8x minecraft:cookie', ['#X#'], { '#': FLOUR, X: 'minecraft:cocoa_beans' })
  shapeless('farmersdelight:honey_cookie', '8x farmersdelight:honey_cookie', ['minecraft:honey_bottle', FLOUR, FLOUR])
  shapeless('farmersdelight:sweet_berry_cookie', '8x farmersdelight:sweet_berry_cookie', ['minecraft:sweet_berries', FLOUR, FLOUR])
  shapeless('windswept:gingerbread_cookie', '8x windswept:gingerbread_cookie', ['windswept:ginger_root', FLOUR, FLOUR])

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

  shapeless('nomansland:food/pear_cobbler', 'nomansland:pear_cobbler', ['nomansland:pear', 'nomansland:walnuts', EGG, FLOUR, CRUST])
  shapeless('nomansland:food/maple_tart', '2x nomansland:maple_tart', ['nomansland:maple_syrup_bottle', EGG, FLOUR])
  shapeless('nomansland:food/sweet_tart', '2x nomansland:sweet_tart', ['nomansland:pine_nuts', 'minecraft:sweet_berries', EGG, FLOUR])
  shapeless('nomansland:integration/farmersdelight/pancake', '2x nomansland:pancake', [
    'farmersdelight:wheat_dough', 'farmersdelight:milk_bottle', EGG, 'nomansland:maple_syrup_bottle',
  ])
  shapeless('nomansdelight:crafting/fruit_tart', '2x nomansdelight:fruit_tart', ['nomansland:pear', 'minecraft:apple', EGG, FLOUR])
  shapeless('nomansdelight:crafting/nut_bun', 'nomansdelight:nut_bun', ['#c:foods/nuts', EGG, FLOUR])
  shapeless('supplementaries:integration/pancake_fd', '3x supplementaries:pancake', [SUGAR, MILK, FLOUR, EGG])
  shapeless('windswept:christmas_pudding', 'windswept:christmas_pudding', [
    'windswept:holly_berries', 'windswept:ginger_root', 'windswept:roasted_chestnuts', SUGAR, EGG, FLOUR,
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

  // Raw JSON: the Cooking Pot rejects the plain list that Ingredient.of([...]) is written as, and needs a compound ingredient
  event.remove({ id: 'farmersdelight:cooking/dumplings' })
  event.custom({
    type: 'farmersdelight:cooking',
    ingredients: [
      { tag: 'c:flours/wheat' },
      { tag: 'c:crops/cabbage' },
      { tag: 'c:crops/onion' },
      {
        type: 'neoforge:compound',
        children: [
          { tag: 'c:foods/raw_chicken' },
          { tag: 'c:foods/raw_pork' },
          { tag: 'c:foods/raw_beef' },
          { item: 'minecraft:brown_mushroom' },
          { tag: 'nomansland:edible_mushrooms' },
        ],
      },
    ],
    result: { id: 'farmersdelight:dumplings', count: 2 },
    experience: 1.0,
  }).id('farmersdelight:cooking/dumplings')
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
})
