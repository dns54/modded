// CC:Tweaked rebalanced around Create (needs KubeJS Create).
// Inspired by "Create: CC Better Recipes" (MIT) and "Create: ComputerCraft Recipes" (MIT); written from scratch.
//
// Progression:
//   Basic Integrated Circuit   (Crafting Table w/ pressed Golden Sheet, pure Andesite Age)
//                              → normal computers, turtles, monitors & peripherals
//   Lapis Sheet                (Mechanical Press)
//   Integrated Circuit         (Sequenced Assembly, Brass Age, 100% deterministic)
//                              → advanced computers, turtles, monitors & upgrades
// Only Lapis Sheet and Integrated Circuit need Create machines (plus pressed sheets from a Press).
// Every CC item is made in a normal crafting table (Mechanical Crafters work too).
//
// Recipes that turn one CC item into another (turtles, normal → advanced upgrades) keep the item's
// data: computer ID, label, files, turtle fuel and upgrades.

const CC_BASIC = 'kubejs:basic_integrated_circuit'
const CC_ADVANCED = 'kubejs:integrated_circuit'

ServerEvents.tags('item', event => {
  event.add('c:plates', 'kubejs:lapis_sheet')
  event.add('c:plates/lapis', 'kubejs:lapis_sheet')
  event.add('c:hidden_from_recipe_viewers', 'kubejs:incomplete_integrated_circuit')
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

  // ───────────── Components ─────────────
  // Andesite Age: pressed Golden Sheet assembled with redstone traces and iron pins (like Electron Tube).
  event.shaped(BASIC, [' R ', 'NGN', ' R '], {
    R: '#c:dusts/redstone', N: '#c:nuggets/iron', G: 'create:golden_sheet',
  }).id('kubejs:basic_integrated_circuit')

  create.pressing('kubejs:lapis_sheet', item('#c:storage_blocks/lapis')).id('kubejs:pressing/lapis_sheet')

  // Brass Age: 100% deterministic Sequenced Assembly (no random scrap loss).
  assemble('kubejs:sequenced_assembly/integrated_circuit', ADVANCED,
    'kubejs:lapis_sheet', 'kubejs:incomplete_integrated_circuit',
    ['create:polished_rose_quartz', 'create:electron_tube', '#c:nuggets/gold', 'press'], 2)

  // Shorthands for Brass-age Create parts.
  const TUBE = 'create:electron_tube', MECH = 'create:precision_mechanism'

  // ───────────── Computers ─────────────
  // Normal: pure Andesite Age (cogwheels + andesite alloy + 1 basic circuit + 1 screen).
  event.shaped('computercraft:computer_normal', ['ACA', 'GXG', 'APA'], {
    A: 'create:andesite_alloy', C: BASIC, G: 'create:cogwheel', X: 'create:andesite_casing', P: '#c:glass_panes',
  }).id('computercraft:computer_normal')

  // Advanced: Brass Age mirror of Normal (integrated circuit + electron tubes + brass casing + 1 screen).
  event.shaped('computercraft:computer_advanced', ['BCB', 'EXE', 'BPB'], {
    B: 'create:brass_sheet', C: ADVANCED, E: TUBE, X: 'create:brass_casing', P: '#c:glass_panes',
  }).id('computercraft:computer_advanced')

  // Pocket computers: keypad button (normal) or Linked Controller (advanced) instead of Golden Apple.
  event.shaped('computercraft:pocket_computer_normal', ['ACA', 'RPR', 'ABA'], {
    A: 'create:andesite_alloy', C: BASIC, R: '#c:dusts/redstone', P: '#c:glass_panes', B: '#minecraft:buttons',
  }).id('computercraft:pocket_computer_normal')

  event.shaped('computercraft:pocket_computer_advanced', ['SCS', 'EPE', 'SKS'], {
    S: 'create:brass_sheet', C: ADVANCED, E: TUBE, P: '#c:glass_panes', K: 'create:linked_controller',
  }).id('computercraft:pocket_computer_advanced')

  // ───────────── Monitors: 1 screen -> 1 monitor (display only, no full CPU needed) ─────────────
  event.shaped('computercraft:monitor_normal', [' R ', 'APA', ' X '], {
    R: '#c:dusts/redstone', A: 'create:andesite_alloy', P: '#c:glass_panes', X: 'create:andesite_casing',
  }).id('computercraft:monitor_normal')

  event.shaped('computercraft:monitor_advanced', [' E ', 'BPB', ' X '], {
    E: TUBE, B: 'create:brass_sheet', P: '#c:glass_panes', X: 'create:brass_casing',
  }).id('computercraft:monitor_advanced')

  // ───────────── Turtles (keep the computer's data): mechanical drive train ─────────────
  keepData('computercraft:turtle_normal', 'computercraft:turtle_normal', ['ABA', 'GCG', 'AHA'], {
    A: 'create:andesite_alloy', B: 'create:mechanical_bearing', G: 'create:cogwheel',
    C: 'computercraft:computer_normal', H: '#c:chests/wooden',
  }, 'computercraft:computer_normal')

  keepData('computercraft:turtle_advanced', 'computercraft:turtle_advanced', ['BMB', 'GCG', 'BHB'], {
    B: 'create:brass_sheet', M: MECH, G: 'create:large_cogwheel',
    C: 'computercraft:computer_advanced', H: '#c:chests/wooden',
  }, 'computercraft:computer_advanced')

  // ───────────── Normal → advanced upgrades (keep data; consistent brass upgrade kit) ─────────────
  keepData('computercraft:computer_advanced_upgrade', 'computercraft:computer_advanced', [' C ', 'BNB', 'E E'], {
    C: ADVANCED, B: 'create:brass_sheet', N: 'computercraft:computer_normal', E: TUBE,
  }, 'computercraft:computer_normal')

  keepData('computercraft:pocket_computer_advanced_upgrade', 'computercraft:pocket_computer_advanced', [' C ', 'BNB', 'EKE'], {
    B: 'create:brass_sheet', C: ADVANCED, E: TUBE,
    N: 'computercraft:pocket_computer_normal', K: 'create:linked_controller',
  }, 'computercraft:pocket_computer_normal')

  keepData('computercraft:turtle_advanced_upgrade', 'computercraft:turtle_advanced', [' C ', 'BTB', 'EME'], {
    B: 'create:brass_sheet', C: ADVANCED, E: TUBE, T: 'computercraft:turtle_normal', M: MECH,
  }, 'computercraft:turtle_normal')

  // ───────────── Peripherals ─────────────
  event.shaped('computercraft:disk_drive', [' C ', 'AXA', ' H '], {
    C: BASIC, A: 'create:andesite_alloy', X: 'create:andesite_casing', H: 'create:chute',
  }).id('computercraft:disk_drive')

  event.shaped('computercraft:printer', ['PCP', 'BXB', 'ADA'], {
    P: 'minecraft:paper', C: BASIC, B: 'create:belt_connector',
    X: 'create:andesite_casing', A: 'create:andesite_alloy', D: '#c:dyes',
  }).id('computercraft:printer')

  event.shaped('computercraft:speaker', [' W ', 'NXN', ' C '], {
    W: 'create:steam_whistle', N: 'minecraft:note_block', X: 'create:andesite_casing', C: BASIC,
  }).id('computercraft:speaker')

  event.shaped('computercraft:redstone_relay', ['ARA', 'RCR', 'ARA'], {
    A: 'create:andesite_alloy', R: '#c:dusts/redstone', C: BASIC,
  }).id('computercraft:redstone_relay')

  // Cable and wired modems are placed in bulk/pairs, so they stay cheap.
  event.shaped('8x computercraft:cable', [' K ', 'RSR', ' K '], {
    K: 'minecraft:dried_kelp', R: '#c:dusts/redstone', S: 'create:copper_sheet',
  }).id('computercraft:cable')

  event.shaped('2x computercraft:wired_modem', [' S ', 'SCS', ' S '], {
    S: 'create:copper_sheet', C: BASIC,
  }).id('computercraft:wired_modem')

  event.shaped('computercraft:wireless_modem_normal', [' T ', 'ACA', 'RER'], {
    T: 'create:transmitter', A: 'create:andesite_alloy', C: BASIC, R: '#c:dusts/redstone', E: '#c:ender_pearls',
  }).id('computercraft:wireless_modem_normal')

  event.shaped('computercraft:wireless_modem_advanced', [' T ', 'BCB', 'EYE'], {
    T: 'create:transmitter', B: 'create:brass_sheet', C: ADVANCED, E: TUBE, Y: 'minecraft:ender_eye',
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
    // let, not const: in Rhino a const inside a loop keeps its first value
    for (let i = 0; i < event.grid.size(); i++) {
      let stack = event.grid.getItem(i)
      if (String(stack.id) === source) {
        result.applyComponentsAndValidate(stack.getComponentsPatch())
        break
      }
    }
    return event.success(result)
  })
})
