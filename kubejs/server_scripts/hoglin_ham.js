// Hoglin ham: with Jaden's Nether Expansion (netherexp) and My Nether's Delight both installed, ham from a hoglin
// is Jaden's Hogham instead of Farmer's Delight's pig ham (github.com/SoyTutta/MyNethersDelight/issues/118).
//   Any kill                       → My Nether's Delight's Hoglin Loin, as before
//   Killed with a knife            → plus 1 Hogham (Cooked Hogham if it was on fire)
//   Bastion hoglin stable chests   → Hogham and Cooked Hogham
// Ham from pigs and phygs stays Farmer's Delight's.
const HOGLIN_HAM = Platform.isLoaded('netherexp') && Platform.isLoaded('mynethersdelight')

ServerEvents.tags('item', event => {
  if (!HOGLIN_HAM) return
  // Whole hams only: one cuts into 3 slices, so slices here would make every pork recipe three times cheaper.
  // My Nether's Delight puts both of these tags into #c:foods/{raw,cooked}_pork and #c:foods/{raw,cooked}_meat.
  event.add('c:foods/raw_hoglin', 'netherexp:hogham')
  event.add('c:foods/cooked_hoglin', 'netherexp:cooked_hogham')
  event.add('c:raw_ham', 'netherexp:hogham') // Farmer's Spell's tag
})

ServerEvents.recipes(event => {
  if (!HOGLIN_HAM) return
  event.replaceInput({ id: 'mynethersdelight:crafting/raw_stuffed_hoglin' }, 'farmersdelight:ham', 'netherexp:hogham')
})

// These replace the mods' own files, so they go in the last pack, above everything else.
ServerEvents.generateData('last', event => {
  if (!HOGLIN_HAM) return

  // Farmer's Delight's knife drops: same conditions, Jaden's item
  const knifeDrop = (name, onFire, item) => event.json(`farmersdelight:loot_modifiers/${name}`, {
    type: 'farmersdelight:add_item',
    conditions: [
      {
        condition: 'minecraft:entity_properties',
        entity: 'attacker',
        predicate: { equipment: { mainhand: { items: '#farmersdelight:tools/knives' } } },
      },
      { condition: 'minecraft:entity_properties', entity: 'this', predicate: { type: 'minecraft:hoglin' } },
      { condition: 'minecraft:entity_properties', entity: 'this', predicate: { flags: { is_on_fire: onFire } } },
    ],
    item: item,
  })
  knifeDrop('scavenging_ham_from_hoglin', false, 'netherexp:hogham')
  knifeDrop('scavenging_smoked_ham_from_hoglin', true, 'netherexp:cooked_hogham')

  // Both mods replace the hoglin's porkchop, and NeoForge runs loot modifiers in hash order, so which one wins changes
  // with the mod list. Jaden's keep their bastion chests and leave the hoglin itself to My Nether's Delight.
  const inTable = id => ({ condition: 'neoforge:loot_table_id', loot_table_id: id })
  event.json('netherexp:loot_modifiers/porkchop_to_hogham', {
    type: 'netherexp:replace_item',
    conditions: [inTable('minecraft:chests/bastion_hoglin_stable')],
    target: 'minecraft:porkchop',
    replacement: 'netherexp:hogham',
  })
  event.json('netherexp:loot_modifiers/cooked_porkchop_to_cooked_hogham', {
    type: 'netherexp:replace_item',
    conditions: [{
      condition: 'minecraft:any_of',
      terms: [inTable('minecraft:chests/bastion_hoglin_stable'), inTable('minecraft:chests/bastion_other')],
    }],
    target: 'minecraft:cooked_porkchop',
    replacement: 'netherexp:cooked_hogham',
  })

  // Farmer's Delight's extra loot for the hoglin stable chest, with the two hams swapped
  const count2to5 = [{
    function: 'minecraft:set_count',
    count: { type: 'minecraft:uniform', min: 2.0, max: 5.0 },
    add: false,
  }]
  const enchant = { function: 'minecraft:enchant_randomly', options: '#minecraft:on_random_loot' }
  event.json('farmersdelight:loot_table/chests/fd_bastion_hoglin_stable', {
    type: 'minecraft:chest',
    pools: [
      {
        rolls: 1.0,
        bonus_rolls: 0.0,
        entries: [
          {
            type: 'minecraft:item',
            name: 'farmersdelight:diamond_knife',
            functions: [
              {
                function: 'minecraft:set_damage',
                damage: { type: 'minecraft:uniform', min: 0.15, max: 0.8 },
                add: false,
              },
              enchant,
            ],
          },
          { type: 'minecraft:item', name: 'farmersdelight:golden_knife', weight: 2, functions: [enchant] },
          { type: 'minecraft:empty', weight: 2 },
        ],
      },
      {
        rolls: { type: 'minecraft:uniform', min: 1.0, max: 2.0 },
        bonus_rolls: 0.0,
        entries: [
          { type: 'minecraft:item', name: 'netherexp:hogham', weight: 4, functions: count2to5 },
          { type: 'minecraft:item', name: 'netherexp:cooked_hogham', weight: 2, functions: count2to5 },
          { type: 'minecraft:empty', weight: 2 },
        ],
      },
    ],
    random_sequence: 'farmersdelight:chests/fd_bastion_hoglin_stable',
  })
})
