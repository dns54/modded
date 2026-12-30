// Carry On picks up anything with a block entity (and most entities) on sneak + right-click with empty hands.
// These tags are its blacklist, on top of config/carryon-common.toml. Storage and plain furniture stay carryable.
ServerEvents.tags('block', event => {
  // Sneaking + right-click with an empty hand already does something here
  event.add('carryon:block_blacklist', [
    /^manual_labour:.+/, // mortar and pestle, workstone, millstone
    'farmers_spell:alchemist_pot', 'minersdelight:copper_pot', // handle/tray, like Farmer's Delight's own pot
    'mynethersdelight:blazier_block',
    'brewinandchewin:coaster',
    'bountifulfares:ceramic_dish',
    /^supplementaries:(book_pile|book_pile_horizontal|cannon|doormat|flag_.+|hourglass|notice_board|pulley_block)$/,
    /^alpinewhispers:.*(privy|tree_baubles|wardrobe)$/, 'alpinewhispers:cooked_reindeer_dish',
    /^foundation:(hot_chocolate|mulled_wine)$/,
    'computercraft:lectern',
    'redomesticate:drum',
    'vista:viewfinder',
    /^irons_(patreon_)?lib:player_statue$/,
    'endersdelight:voidpepper_bush', // picking the pepper
  ])

  // Wired, multi-block or kinetic parts: Carry On already leaves create:* alone, these are the same kind of block
  event.add('carryon:block_blacklist', [
    /^(computercraft_cee_addon|dndecor|electroenergetics|railways|simurail|sliceanddice|sta|vista_aero):.+/,
    /^computercraft:(cable|wired_modem_full)$/,
  ])

  // Jaden's Nether Expansion's locked treasure chest and Cierge of Treachery: over twice as hard as obsidian,
  // so they are meant to stay where they generated
  event.add('carryon:block_blacklist', ['netherexp:brazier_chest', 'netherexp:cierge_of_treachery'])
})

ServerEvents.tags('entity_type', event => {
  // Hung or placed on blocks, like the item frames and armor stands Carry On skips by default
  event.add('carryon:entity_blacklist', [
    'labels:label',
    'manual_labour:millstone_hitch',
    'exposure:camera_stand', 'exposure:photograph_frame', 'exposure:glass_photograph_frame',
    'quark:glass_frame', 'quark:dyed_item_frame',
    'galosphere:weapon_rack',
    'supplementaries:hat_stand',
    'irons_spellbooks:cursed_armor_stand',
    'minecraft:cushion',
  ])

  // Invisible seats, corpses, and vehicles with their own sneak-click action
  event.add('carryon:entity_blacklist', [
    'another_furniture:seat', 'foundation:chair', 'industrialhellscape:chair', 'quark:stool',
    'corpse:corpse',
    'yo_hooks:hook_entity',
    'icys-better-horses:horse_cart', 'supplementaries:cannon_boat', 'etcetera:turtle_raft',
  ])
})
