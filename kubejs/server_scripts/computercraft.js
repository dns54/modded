// CC:Tweaked rebalanced around Create (needs KubeJS Create).
// Inspired by "Create: CC Better Recipes" (MIT) and "Create: ComputerCraft Recipes" (MIT); written from scratch.
//
// Progression:
//   Lapis Sheet                (Mechanical Press)
//   Basic Integrated Circuit   (assembly line, andesite age)  → normal computers & peripherals
//   Integrated Circuit         (assembly line, brass age)     → advanced computers
// Only these components need Create machines. Every CC item is then made in a normal crafting table
// (Mechanical Crafters work too, since they run crafting recipes).
//
// Recipes that turn one CC item into another (turtles, normal → advanced upgrades) keep the item's
// data: computer ID, label, files, turtle fuel and upgrades.

const CC_BASIC = 'kubejs:basic_integrated_circuit'
const CC_ADVANCED = 'kubejs:integrated_circuit'

ServerEvents.tags('item', event => {
  event.add('c:plates', 'kubejs:lapis_sheet')
  event.add('c:plates/lapis', 'kubejs:lapis_sheet')
  event.add('c:hidden_from_recipe_viewers', [
    'kubejs:incomplete_basic_integrated_circuit',
    'kubejs:incomplete_integrated_circuit',
  ])
})

ServerEvents.recipes(event => {
  const BASIC = CC_BASIC, ADVANCED = CC_ADVANCED
  const create = event.recipes.create

  // CC recipes replaced below (all IDs exist in CC:Tweaked 1.122).
  ;[
    'cable', 'computer_advanced', 'computer_advanced_upgrade', 'computer_normal', 'disk_drive',
    'monitor_advanced', 'monitor_normal', 'pocket_computer_advanced', 'pocket_computer_advanced_upgrade',
    'pocket_computer_normal', 'printer', 'redstone_relay', 'speaker', 'turtle_advanced',
    'turtle_advanced_upgrade', 'turtle_normal', 'wired_modem', 'wireless_modem_advanced', 'wireless_modem_normal',
  ].forEach(id => event.remove({ id: `computercraft:${id}` }))

  // Create recipe inputs accept fluids too, and KubeJS Create reads a bare '#tag' string as a FLUID tag
  // ("Recipe has more fluid inputs (1) than supported (0)"), so item tags go through Ingredient.of.
  const item = i => (String(i).startsWith('#') ? Ingredient.of(i) : i)

  // Sequenced assembly helper: steps are item ids to deploy, or 'press'.
  const assemble = (id, results, input, transitional, steps, loops) =>
    create.sequenced_assembly(results, input, steps.map(step => step === 'press'
      ? create.pressing(transitional, transitional)
      : create.deploying(transitional, [transitional, item(step)])))
      .transitionalItem(transitional)
      .loops(loops)
      .id(id)

  // Crafting-table recipe that carries the data of `copyFrom` (a CC item in the grid) onto the result.
  const keepData = (id, result, pattern, keys, copyFrom) =>
    event.shaped(result, pattern, keys).modifyResult(`copy_from_${copyFrom.split(':')[1]}`).id(id)

  // ───────────── Components: Create machines ─────────────
  create.pressing('kubejs:lapis_sheet', item('#c:storage_blocks/lapis')).id('kubejs:pressing/lapis_sheet')

  assemble('kubejs:sequenced_assembly/basic_integrated_circuit', BASIC,
    'create:golden_sheet', 'kubejs:incomplete_basic_integrated_circuit',
    ['#c:dusts/redstone', '#c:nuggets/iron', 'press'], 2)

  assemble('kubejs:sequenced_assembly/integrated_circuit', [
    CreateItem.of(ADVANCED, 0.9),
    CreateItem.of('kubejs:lapis_sheet', 0.05),   // scrap, like Create's precision mechanism
    CreateItem.of('minecraft:gold_nugget', 0.05),
  ], 'kubejs:lapis_sheet', 'kubejs:incomplete_integrated_circuit',
    ['create:polished_rose_quartz', 'create:electron_tube', '#c:nuggets/gold', 'press'], 2)

  // Shorthands for the Create parts that make these recipes heavier.
  const TUBE = 'create:electron_tube', MECH = 'create:precision_mechanism'

  // ───────────── Computers: 2 circuits, electron tubes, precision mechanisms, a casing, glass ─────────────
  event.shaped('computercraft:computer_normal', ['ECE', 'PXP', 'GCG'], {
    E: TUBE, C: BASIC, P: MECH, X: 'create:andesite_casing', G: '#c:glass_panes',
  }).id('computercraft:computer_normal')

  event.shaped('computercraft:computer_advanced', ['ECE', 'PXP', 'GCG'], {
    E: TUBE, C: ADVANCED, P: MECH, X: 'create:brass_casing', G: '#c:glass_panes',
  }).id('computercraft:computer_advanced')

  event.shaped('computercraft:pocket_computer_normal', ['SCS', 'EAE', 'SGS'], {
    S: 'create:iron_sheet', C: BASIC, E: TUBE, A: 'minecraft:golden_apple', G: '#c:glass_panes',
  }).id('computercraft:pocket_computer_normal')

  event.shaped('computercraft:pocket_computer_advanced', ['SCS', 'EAE', 'SGS'], {
    S: 'create:brass_sheet', C: ADVANCED, E: TUBE, A: 'minecraft:golden_apple', G: '#c:glass_panes',
  }).id('computercraft:pocket_computer_advanced')

  // ───────────── Monitors: built in walls, so more parts but more output ─────────────
  event.shaped('2x computercraft:monitor_normal', ['SGS', 'RXR'], {
    S: 'create:iron_sheet', G: '#c:glass_panes', R: '#c:dusts/redstone', X: 'create:andesite_casing',
  }).id('computercraft:monitor_normal')

  event.shaped('4x computercraft:monitor_advanced', ['SGS', 'EXE'], {
    S: 'create:brass_sheet', G: '#c:glass_panes', E: TUBE, X: 'create:brass_casing',
  }).id('computercraft:monitor_advanced')

  // ───────────── Turtles (keep the computer's data): cogwheels for the drive train ─────────────
  keepData('computercraft:turtle_normal', 'computercraft:turtle_normal', ['SPS', 'GCG', 'SHS'], {
    S: 'create:iron_sheet', P: MECH, G: 'create:cogwheel', C: 'computercraft:computer_normal', H: '#c:chests/wooden',
  }, 'computercraft:computer_normal')

  keepData('computercraft:turtle_advanced', 'computercraft:turtle_advanced', ['SPS', 'GCG', 'SHS'], {
    S: 'create:brass_sheet', P: MECH, G: 'create:large_cogwheel', C: 'computercraft:computer_advanced', H: '#c:chests/wooden',
  }, 'computercraft:computer_advanced')

  // ───────────── Normal → advanced upgrades (keep data) ─────────────
  keepData('computercraft:computer_advanced_upgrade', 'computercraft:computer_advanced', ['BEB', 'BCB', 'BRB'], {
    B: 'create:brass_ingot', E: TUBE, C: 'computercraft:computer_normal', R: ADVANCED,
  }, 'computercraft:computer_normal')

  keepData('computercraft:pocket_computer_advanced_upgrade', 'computercraft:pocket_computer_advanced', ['BEB', 'BCB', 'BRB'], {
    B: 'create:brass_ingot', E: TUBE, C: 'computercraft:pocket_computer_normal', R: ADVANCED,
  }, 'computercraft:pocket_computer_normal')

  keepData('computercraft:turtle_advanced_upgrade', 'computercraft:turtle_advanced', ['BKB', 'GCG', 'ERE'], {
    B: 'create:brass_ingot', K: 'create:brass_block', G: 'create:large_cogwheel', E: TUBE,
    C: 'computercraft:turtle_normal', R: ADVANCED,
  }, 'computercraft:turtle_normal')

  // ───────────── Peripherals ─────────────
  event.shaped('computercraft:disk_drive', [' C ', 'SXS', ' R '], {
    C: BASIC, S: 'create:iron_sheet', X: 'create:andesite_casing', R: '#c:dusts/redstone',
  }).id('computercraft:disk_drive')

  event.shaped('computercraft:printer', ['PCP', 'SXS', ' D '], {
    P: 'minecraft:paper', C: BASIC, S: 'create:iron_sheet', X: 'create:andesite_casing', D: '#c:dyes',
  }).id('computercraft:printer')

  event.shaped('computercraft:speaker', [' C ', 'NXN', ' S '], {
    C: BASIC, N: 'minecraft:note_block', X: 'create:andesite_casing', S: 'create:iron_sheet',
  }).id('computercraft:speaker')

  event.shaped('computercraft:redstone_relay', ['ARA', 'RCR', 'ARA'], {
    A: 'create:andesite_alloy', R: '#c:dusts/redstone', C: BASIC,
  }).id('computercraft:redstone_relay')

  // Cable and wired modems are placed in bulk, so they stay cheap.
  event.shaped('8x computercraft:cable', [' S ', 'SRS', ' S '], {
    S: 'create:copper_sheet', R: '#c:dusts/redstone',
  }).id('computercraft:cable')

  event.shaped('computercraft:wired_modem', [' S ', 'SCS', ' S '], {
    S: 'create:copper_sheet', C: BASIC,
  }).id('computercraft:wired_modem')

  event.shaped('computercraft:wireless_modem_normal', [' T ', 'ACA', 'RER'], {
    T: 'create:transmitter', A: 'create:andesite_alloy', C: BASIC, R: '#c:dusts/redstone', E: '#c:ender_pearls',
  }).id('computercraft:wireless_modem_normal')

  event.shaped('computercraft:wireless_modem_advanced', [' T ', 'BCB', 'EYE'], {
    T: 'create:transmitter', B: 'create:brass_ingot', C: ADVANCED, E: TUBE, Y: 'minecraft:ender_eye',
  }).id('computercraft:wireless_modem_advanced')
})

// Copies the whole component patch of the source CC item onto the result, the same thing CC's own
// computercraft:copy_components recipe function does.
;[
  'computercraft:computer_normal', 'computercraft:computer_advanced',
  'computercraft:pocket_computer_normal', 'computercraft:turtle_normal',
].forEach(source => {
  ServerEvents.modifyRecipeResult(`copy_from_${source.split(':')[1]}`, event => {
    const result = event.item.copy()
    for (let i = 0; i < event.grid.size(); i++) {
      const stack = event.grid.getItem(i)
      if (String(stack.id) === source) {
        result.applyComponentsAndValidate(stack.getComponentsPatch())
        break
      }
    }
    return event.success(result)
  })
})
