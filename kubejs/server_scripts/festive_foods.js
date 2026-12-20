// Festive & Cozy Foods: cross-mod unification tags, recipes (FD Cooking Pot, Cutting Board, Crafting),
// and FD-coherent block loot tables (prevents infinite-food re-breaking exploit on partially eaten blocks).

const FESTIVE_PIES = [
  'mince_pie',
  'yule_log',
  'tree_cake',
  'layered_honey_cake',
  'lazy_cake',
]

const FESTIVE_FEASTS = [
  { id: 'roast_duck', hasBones: true },
  { id: 'glazed_venison_roast', hasBones: true },
  { id: 'christmas_pudding', hasBones: false },
]

ServerEvents.tags('item', event => {
  // Cross-mod ingredient unification tags
  // Undo flouranddoughrecipes's Naturalist-deer preference (Naturalist deer is disabled in
  // config/naturalist-server.toml; only No Man's Land deer exist in this pack).
  event.remove('c:foods/raw_venison', 'naturalist:venison')
  event.add('c:foods/raw_venison', 'nomansland:raw_venison')
  event.remove('c:foods/cooked_venison', 'naturalist:cooked_venison')
  event.add('c:foods/cooked_venison', 'nomansland:cooked_venison')
  event.add('c:drinks/syrup', [
    'nomansland:maple_syrup_bottle',
    'rusticdelight:syrup',
  ])
  event.add('rusticdelight:syrup', ['#c:drinks/syrup'])
  event.add('c:cooking_oil', [
    'rusticdelight:cooking_oil',
    'hybrid_delights:sunflower_oil',
    'culturaldelights:cooking_oil',
  ])
  event.add('rusticdelight:cooking_oil', ['#c:cooking_oil'])
  event.add('c:foods/cheese', [
    '#brewinandchewin:foods/cheese_wedge',
    'culturaldelights:cheese_wedge',
  ])
  event.add('c:foods/nuts', [
    'bountifulfares:walnut',
  ])
  event.add('c:foods/cooked_sausage', [
    'culturaldelights:cooked_sausage',
  ])
  event.add('c:foods/candy_cane', [
    'snowyspirit:candy_cane',
    'windswept:candy_cane',
  ])
  event.add('c:foods/berry', [
    'bountifulfares:elderberries',
  ])
  event.add('c:drinks/red_wine', [
    'bountifulfares:elderberry_wine_bottle',
    'culturaldelights:wine',
  ])
  event.add('c:drinks/cider', [
    'farmersdelight:apple_cider',
    'bountifulfares:apple_cider_cup',
    'bountifulfares:plum_cider_cup',
    'bountifulfares:hoary_cider_cup',
    'culturaldelights:apple_cider',
  ])
  event.add('c:drinks/festive_spirit', [
    '#c:drinks/red_wine',
    'brewinandchewin:mead',
    'brewinandchewin:red_rum',
    'brewinandchewin:saccharine_rum',
    'bountifulfares:mead_bottle',
    'nomansland:maple_mead_bottle',
    'culturaldelights:mead',
    'culturaldelights:brandy',
    'culturaldelights:rum',
  ])
  event.add('c:foods/berry_jam', [
    'brewinandchewin:sweet_berry_jam',
    'brewinandchewin:glow_berry_marmalade',
  ])
  event.add('c:foods/marshmallow', [
    'culturaldelights:marshmallow',
    'culturaldelights:marshmallow_on_a_stick',
    'culturaldelights:caramelized_marshmallow_on_a_stick',
  ])
  event.add('c:foods/raclette_onion', [
    'farmersdelight:onion',
    'brewinandchewin:pickled_pickles',
    'culturaldelights:pickle',
    'bountifulfares:pickled_beetroot',
  ])

  // Tag our own festive drinks, meals, pies, slices & feasts into standard categories
  // (also feeds Create's upright_on_belt via #farmersdelight:{drinks,meals,feasts})
  const drinks = [
    'kubejs:mulled_wine',
    'kubejs:mulled_cider',
    'kubejs:peppermint_mocha',
    'kubejs:marshmallow_hot_cocoa',
    'kubejs:winter_spiced_tea',
    'kubejs:poppy_milk',
    'kubejs:berry_kissel',
  ]
  const meals = [
    'kubejs:venison_winter_stew',
    'kubejs:alpine_raclette',
    'kubejs:herring_in_a_fur_coat',
    'kubejs:roast_duck_plate',
    'kubejs:glazed_venison_roast_plate',
    'kubejs:christmas_pudding_bowl',
  ]
  const slices = FESTIVE_PIES.map(id => `kubejs:${id}_slice`)
  const pieItems = FESTIVE_PIES.map(id => `kubejs:${id}`)
  const feastItems = FESTIVE_FEASTS.map(f => `kubejs:${f.id}`)

  event.add('c:drinks', drinks)
  event.add('farmersdelight:drinks', drinks)
  event.add('farmersdelight:meals', meals)
  event.add('farmersdelight:pies', pieItems)
  event.add('farmersdelight:feasts', feastItems)
  event.add('farmersdelight:snacks', ['kubejs:candied_walnuts', 'kubejs:peppermint_bark'])
  event.add('farmersdelight:sweets', slices.concat(['kubejs:peppermint_bark']))
  event.add('c:foods/pie', slices)
  event.add('c:foods/edible_when_placed', pieItems.concat(feastItems))

  event.add('c:foods', [
    'kubejs:candied_walnuts',
    'kubejs:peppermint_bark',
  ].concat(meals, slices))
})

ServerEvents.tags('block', event => {
  const pieBlocks = FESTIVE_PIES.map(id => `kubejs:${id}`)
  const feastBlocks = FESTIVE_FEASTS.map(f => `kubejs:${f.id}`)
  event.add('farmersdelight:mineable/knife', pieBlocks)
  event.add('farmersdelight:pies', pieBlocks)
  event.add('farmersdelight:feasts', feastBlocks)
  event.add('minecraft:mineable/axe', feastBlocks)
})

ServerEvents.recipes(event => {
  const fd = event.recipes.farmersdelight

  // =========================================================================
  // 1. Warm & Festive Drinks (7 — FD Cooking Pot, glass_bottle container)
  // =========================================================================
  fd.cooking(
    'drinks',
    ['#c:drinks/red_wine', 'minecraft:apple', '#c:crops/ginger', 'minecraft:sugar'],
    'kubejs:mulled_wine',
    1.0, 200, 'minecraft:glass_bottle'
  ).id('kubejs:cooking/mulled_wine')

  fd.cooking(
    'drinks',
    ['#c:drinks/cider', 'minecraft:apple', '#c:crops/ginger', 'minecraft:sweet_berries', 'minecraft:sugar'],
    'kubejs:mulled_cider',
    1.0, 200, 'minecraft:glass_bottle'
  ).id('kubejs:cooking/mulled_cider')

  fd.cooking(
    'drinks',
    ['#rusticdelight:coffee_ingredients', '#rusticdelight:coffee_ingredients', '#c:drinks/milk', '#c:foods/chocolate', '#c:foods/candy_cane'],
    'kubejs:peppermint_mocha',
    1.0, 200, 'minecraft:glass_bottle'
  ).id('kubejs:cooking/peppermint_mocha')

  fd.cooking(
    'drinks',
    ['#c:drinks/milk', 'minecraft:cocoa_beans', 'minecraft:cocoa_beans', 'minecraft:sugar', '#c:foods/marshmallow'],
    'kubejs:marshmallow_hot_cocoa',
    1.0, 200, 'minecraft:glass_bottle'
  ).id('kubejs:cooking/marshmallow_hot_cocoa')

  fd.cooking(
    'drinks',
    ['nomansland:wild_mint', '#c:crops/ginger', 'minecraft:apple', 'minecraft:sugar'],
    'kubejs:winter_spiced_tea',
    1.0, 200, 'minecraft:glass_bottle'
  ).id('kubejs:cooking/winter_spiced_tea')

  fd.cooking(
    'drinks',
    ['#c:drinks/milk', 'minecraft:poppy', 'minecraft:poppy', 'minecraft:sugar'],
    'kubejs:poppy_milk',
    1.0, 200, 'minecraft:glass_bottle'
  ).id('kubejs:cooking/poppy_milk')

  fd.cooking(
    'drinks',
    ['#c:foods/berry', '#c:foods/berry', '#c:flours/wheat', 'minecraft:sugar'],
    'kubejs:berry_kissel',
    1.0, 200, 'minecraft:glass_bottle'
  ).id('kubejs:cooking/berry_kissel')

  // =========================================================================
  // 2. Cozy Snacks & Hearty Bowls/Plates (5)
  // =========================================================================
  fd.cooking(
    'misc',
    ['#c:foods/walnuts', '#c:foods/walnuts', 'minecraft:sugar', '#c:butter', '#c:crops/ginger'],
    '2x kubejs:candied_walnuts',
    1.0, 140
  ).id('kubejs:cooking/candied_walnuts')

  event.shapeless('2x kubejs:peppermint_bark', [
    '#c:foods/chocolate',
    '#c:foods/candy_cane',
    'nomansland:wild_mint',
    'minecraft:sugar',
  ]).id('kubejs:crafting/peppermint_bark')

  fd.cooking(
    'meals',
    ['#c:foods/raw_venison', 'minecraft:carrot', 'minecraft:potato', '#c:crops/onion', '#c:foods/berry'],
    'kubejs:venison_winter_stew',
    1.0, 200, 'minecraft:bowl'
  ).id('kubejs:cooking/venison_winter_stew')

  fd.cooking(
    'meals',
    ['#c:foods/cheese', '#c:foods/cheese', 'minecraft:baked_potato', '#c:foods/cooked_sausage', '#c:foods/raclette_onion'],
    'kubejs:alpine_raclette',
    1.0, 200, 'minecraft:bowl'
  ).id('kubejs:cooking/alpine_raclette')

  event.shapeless('kubejs:herring_in_a_fur_coat', [
    'hybrid_delights:pickled_herring',
    'minecraft:beetroot',
    'minecraft:baked_potato',
    'minecraft:carrot',
    '#c:eggs',
    '#c:crops/onion',
    'minecraft:bowl',
  ]).id('kubejs:crafting/herring_in_a_fur_coat')

  // =========================================================================
  // 3. Placeable Pies & Cakes (5 — Shaped 3x3 + Cutting Board + 2x2 Reassembly)
  // =========================================================================
  event.shaped('kubejs:mince_pie', [
    'WGW',
    'AFA',
    'BPS',
  ], {
    W: '#c:flours/wheat',
    G: '#c:crops/ginger',
    A: 'minecraft:apple',
    F: '#c:foods/berry',
    B: '#c:butter',
    P: 'farmersdelight:pie_crust',
    S: 'minecraft:sugar',
  }).id('kubejs:crafting/mince_pie')

  event.shaped('kubejs:yule_log', [
    'CBC',
    'MES',
    'FUF',
  ], {
    C: '#c:foods/chocolate',
    B: 'minecraft:sweet_berries',
    M: '#c:drinks/milk',
    E: '#c:eggs',
    S: 'minecraft:sugar',
    F: '#c:flours/wheat',
    U: '#c:butter',
  }).id('kubejs:crafting/yule_log')

  event.shaped('kubejs:tree_cake', [
    'EBE',
    'FSF',
    'EME',
  ], {
    E: '#c:eggs',
    B: '#c:butter',
    F: '#c:flours/wheat',
    S: 'minecraft:sugar',
    M: '#c:drinks/milk',
  }).id('kubejs:crafting/tree_cake')

  event.shaped('kubejs:layered_honey_cake', [
    'HMH',
    'FBF',
    'SES',
  ], {
    H: 'minecraft:honey_bottle',
    M: '#c:drinks/milk',
    F: '#c:flours/wheat',
    B: '#c:butter',
    S: 'minecraft:sugar',
    E: '#c:eggs',
  }).id('kubejs:crafting/layered_honey_cake')

  event.shaped('kubejs:lazy_cake', [
    'KCK',
    'BMS',
    'KCK',
  ], {
    K: '#c:foods/cookie',
    C: '#c:foods/chocolate',
    B: '#c:butter',
    M: '#c:drinks/milk',
    S: 'minecraft:sugar',
  }).id('kubejs:crafting/lazy_cake')

  // Cutting Board slicing (1 whole -> 4 slices) & 2x2 slice reassembly (4 slices -> 1 whole)
  FESTIVE_PIES.forEach(pieId => {
    fd.cutting(
      [`kubejs:${pieId}`],
      '#c:tools/knife',
      [`4x kubejs:${pieId}_slice`]
    ).id(`kubejs:cutting/${pieId}`)

    event.shaped(`kubejs:${pieId}`, [
      'SS',
      'SS',
    ], {
      S: `kubejs:${pieId}_slice`,
    }).id(`kubejs:crafting/${pieId}_from_slices`)
  })

  // =========================================================================
  // 4. Placeable 4-Serving Christmas Table Feasts (3)
  // =========================================================================
  event.shapeless('kubejs:roast_duck', [
    'naturalist:cooked_duck',
    'minecraft:apple',
    'minecraft:apple',
    'minecraft:baked_potato',
    'minecraft:baked_potato',
    '#c:crops/onion',
    '#c:butter',
    '#c:drinks/syrup',
    'minecraft:bowl',
  ]).id('kubejs:crafting/roast_duck')

  event.shapeless('kubejs:glazed_venison_roast', [
    '#c:foods/cooked_venison',
    '#c:foods/cooked_venison',
    '#c:foods/berry_jam',
    'minecraft:carrot',
    'minecraft:baked_potato',
    '#c:crops/onion',
    'nomansland:wild_mint',
    'minecraft:bowl',
  ]).id('kubejs:crafting/glazed_venison_roast')

  fd.cooking(
    'meals',
    ['#c:foods/walnuts', '#c:foods/berry', '#c:flours/wheat', '#c:butter', '#c:crops/ginger', '#c:drinks/festive_spirit'],
    'kubejs:christmas_pudding',
    2.0, 300, 'minecraft:bowl'
  ).id('kubejs:cooking/christmas_pudding')

  // =========================================================================
  // 5. Compat fixes: undo flouranddoughrecipes's Naturalist-venison cutting overrides
  //    (Naturalist deer is disabled in this pack; only No Man's Land deer exist)
  // =========================================================================
  event.remove({ id: 'nomansdelight:cutting/venison' })
  event.remove({ id: 'nomansdelight:cutting/cooked_venison' })

  fd.cutting(
    ['nomansland:raw_venison'],
    '#c:tools/knife',
    ['2x nomansdelight:venison_chop']
  ).id('nomansdelight:cutting/venison')

  fd.cutting(
    ['nomansland:cooked_venison'],
    '#c:tools/knife',
    ['2x nomansdelight:cooked_venison_chop']
  ).id('nomansdelight:cutting/cooked_venison')
})

// Block loot tables matching Farmer's Delight:
// - Untouched pie (bites=0) drops itself; partially eaten pie drops nothing.
// - Full feast (servings=4) drops itself; partially served/leftover feast drops a bowl (+ bone_meal on meat roasts only).
// Note: use .forEach() instead of `for (const ... of ...)` to avoid Rhino's function-scoped `const` quirk.
ServerEvents.generateData('after_mods', event => {
  FESTIVE_PIES.forEach(pieId => {
    event.json(`kubejs:loot_table/blocks/${pieId}`, {
      type: 'minecraft:block',
      pools: [
        {
          rolls: 1.0,
          bonus_rolls: 0.0,
          conditions: [
            {
              condition: 'minecraft:block_state_property',
              block: `kubejs:${pieId}`,
              properties: { bites: '0' },
            },
          ],
          entries: [
            { type: 'minecraft:item', name: `kubejs:${pieId}` },
          ],
        },
      ],
      random_sequence: `kubejs:blocks/${pieId}`,
    })
  })

  FESTIVE_FEASTS.forEach(feast => {
    const id = feast.id
    const fullCondition = {
      condition: 'minecraft:block_state_property',
      block: `kubejs:${id}`,
      properties: { servings: '4' },
    }
    const notFullCondition = {
      condition: 'minecraft:inverted',
      term: fullCondition,
    }
    const pools = [
      {
        rolls: 1.0,
        bonus_rolls: 0.0,
        conditions: [fullCondition],
        entries: [{ type: 'minecraft:item', name: `kubejs:${id}` }],
      },
      {
        rolls: 1.0,
        bonus_rolls: 0.0,
        conditions: [notFullCondition],
        entries: [{ type: 'minecraft:item', name: 'minecraft:bowl' }],
      },
    ]
    if (feast.hasBones) {
      pools.push({
        rolls: 1.0,
        bonus_rolls: 0.0,
        conditions: [notFullCondition],
        entries: [{ type: 'minecraft:item', name: 'minecraft:bone_meal' }],
      })
    }
    event.json(`kubejs:loot_table/blocks/${id}`, {
      type: 'minecraft:block',
      pools: pools,
      random_sequence: `kubejs:blocks/${id}`,
    })
  })
})
