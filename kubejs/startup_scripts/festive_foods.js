// Festive & Cozy Foods (via Farmer's Delight PieBlock & RotatedFeastBlock custom stepped hitboxes).
// 20 curated dishes (28 items total: 12 standalone foods/drinks + 8 placeable pies/cakes/feasts + 8 slices/servings).
// Item textures: kubejs/assets/kubejs/textures/item/<id>.png.
// 3D block models/textures/blockstates: strict 1:1 FD voxel scale.
// Tags, recipes & loot tables: server_scripts/festive_foods.js.
// Cold Sweat warmth values: config/coldsweat/item.toml.

const FestiveSoundType = Java.loadClass('net.minecraft.world.level.block.SoundType')
const FDPieBlock = Java.loadClass('vectorwing.farmersdelight.common.block.PieBlock')
const FDRotatedFeastBlock = Java.loadClass('vectorwing.farmersdelight.common.block.RotatedFeastBlock')
const FDBlockShapes = Java.loadClass('vectorwing.farmersdelight.common.BlockShapes')
const FDShapeUtils = Java.loadClass('vectorwing.farmersdelight.common.utility.ShapeUtils')
const MCBlock = Java.loadClass('net.minecraft.world.level.block.Block')
const MCShapes = Java.loadClass('net.minecraft.world.phys.shapes.Shapes')
const MCBooleanOp = Java.loadClass('net.minecraft.world.phys.shapes.BooleanOp')
const MCBlockProps = Java.loadClass('net.minecraft.world.level.block.state.BlockBehaviour$Properties')
const MCPushReaction = Java.loadClass('net.minecraft.world.level.material.PushReaction')
const MCBlockItem = Java.loadClass('net.minecraft.world.item.BlockItem')
const MCItemProps = Java.loadClass('net.minecraft.world.item.Item$Properties')
const MCRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
const MCResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')
const JSupplier = Java.loadClass('java.util.function.Supplier')

const CUSTOM_PIE_IDS = ['mince_pie', 'yule_log', 'tree_cake', 'layered_honey_cake', 'lazy_cake']
const CUSTOM_FEAST_IDS = ['roast_duck', 'glazed_venison_roast', 'christmas_pudding']
const CUSTOM_BLOCKS = {}

StartupEvents.registry('item', event => {
  const drink = (id, nutrition, saturation, effects) => {
    event.create(id)
      .maxStackSize(16)
      .useAnimation('drink')
      .containerItem('minecraft:glass_bottle')
      .food(f => {
        f.nutrition(nutrition)
          .saturation(saturation)
          .alwaysEdible()
          .usingConvertsTo('minecraft:glass_bottle')
        effects.forEach(e => f.effect(e[0], e[1], e[2], 1.0))
      })
  }

  const snack = (id, nutrition, saturation, effects) => {
    event.create(id)
      .food(f => {
        f.nutrition(nutrition)
          .saturation(saturation)
          .fastToEat()
        effects.forEach(e => f.effect(e[0], e[1], e[2], 1.0))
      })
  }

  const bowl = (id, nutrition, saturation, effects) => {
    event.create(id)
      .maxStackSize(16)
      .containerItem('minecraft:bowl')
      .food(f => {
        f.nutrition(nutrition)
          .saturation(saturation)
          .usingConvertsTo('minecraft:bowl')
        effects.forEach(e => f.effect(e[0], e[1], e[2], 1.0))
      })
  }

  // 1. Warm & Festive Drinks (7)
  drink('mulled_wine', 4, 0.5, [
    ['farmersdelight:comfort', 3000, 0],
  ])
  drink('mulled_cider', 4, 0.5, [
    ['farmersdelight:comfort', 2400, 0],
  ])
  drink('peppermint_mocha', 5, 0.6, [
    ['minecraft:speed', 1200, 0],
    ['farmersdelight:comfort', 1800, 0],
  ])
  drink('marshmallow_hot_cocoa', 6, 0.7, [
    ['farmersdelight:comfort', 3000, 0],
  ])
  drink('winter_spiced_tea', 4, 0.5, [
    ['farmersdelight:comfort', 2400, 0],
    ['minecraft:regeneration', 160, 0],
  ])
  drink('poppy_milk', 5, 0.6, [
    ['farmersdelight:comfort', 2400, 0],
    ['farmersdelight:nourishment', 1800, 0],
  ])
  drink('berry_kissel', 6, 0.6, [
    ['farmersdelight:comfort', 3000, 0],
  ])

  // 2. Cozy Snacks (2)
  snack('candied_walnuts', 5, 0.6, [])
  snack('peppermint_bark', 5, 0.6, [
    ['minecraft:speed', 600, 0],
  ])

  // 3. Hearty Bowls & Plates (3)
  bowl('venison_winter_stew', 12, 0.8, [
    ['farmersdelight:comfort', 6000, 0],
  ])
  bowl('alpine_raclette', 14, 0.85, [
    ['farmersdelight:nourishment', 6000, 0],
  ])
  bowl('herring_in_a_fur_coat', 13, 0.85, [
    ['farmersdelight:nourishment', 6000, 0],
    ['farmersdelight:comfort', 2400, 0],
  ])

  // 4. Pie & Cake Slices (5)
  snack('mince_pie_slice', 4, 0.4, [
    ['farmersdelight:comfort', 1200, 0],
  ])
  snack('yule_log_slice', 5, 0.5, [
    ['farmersdelight:comfort', 1800, 0],
  ])
  snack('tree_cake_slice', 5, 0.5, [
    ['farmersdelight:nourishment', 1800, 0],
  ])
  snack('layered_honey_cake_slice', 5, 0.5, [
    ['farmersdelight:comfort', 1800, 0],
    ['minecraft:regeneration', 80, 0],
  ])
  snack('lazy_cake_slice', 4, 0.5, [
    ['minecraft:speed', 400, 0],
    ['farmersdelight:comfort', 1200, 0],
  ])

  // 5. Christmas Table Feast Servings (3)
  bowl('roast_duck_plate', 14, 0.85, [
    ['farmersdelight:nourishment', 6000, 0],
    ['farmersdelight:comfort', 3600, 0],
  ])
  bowl('glazed_venison_roast_plate', 15, 0.9, [
    ['farmersdelight:nourishment', 6000, 0],
    ['farmersdelight:comfort', 4800, 0],
  ])
  bowl('christmas_pudding_bowl', 12, 0.8, [
    ['farmersdelight:comfort', 6000, 0],
    ['farmersdelight:nourishment', 3600, 0],
  ])

  // BlockItems for custom-hitbox PieBlocks & RotatedFeastBlocks
  // (item/generated models & block.kubejs.* lang already provided in kubejs/assets/kubejs/)
  CUSTOM_PIE_IDS.forEach(id => {
    const blkKey = MCResourceLocation.parse(`kubejs:${id}`)
    event.createCustom(id, () => {
      const blk = CUSTOM_BLOCKS[id] || MCRegistries.BLOCK.get(blkKey)
      return new MCBlockItem(blk, new MCItemProps())
    })
  })
  CUSTOM_FEAST_IDS.forEach(id => {
    const blkKey = MCResourceLocation.parse(`kubejs:${id}`)
    event.createCustom(id, () => {
      const blk = CUSTOM_BLOCKS[id] || MCRegistries.BLOCK.get(blkKey)
      return new MCBlockItem(blk, new MCItemProps().stacksTo(1))
    })
  })
})

StartupEvents.registry('block', event => {
  const join = (a, b) => MCShapes.join(a, b, MCBooleanOp.OR)
  const subtract = (a, b) => MCShapes.join(a, b, MCBooleanOp.ONLY_FIRST)

  // Match Farmer's Delight PieBlock (Blocks.CAKE) & FeastBlock (ModBlocks.feastProperties):
  // forceSolidOn() prevents water/fluid washing on thin stages; PushReaction.DESTROY pops cleanly on pistons.
  const pieProps = () => MCBlockProps.of()
    .forceSolidOn()
    .strength(0.5)
    .sound(FestiveSoundType.WOOL)
    .pushReaction(MCPushReaction.DESTROY)
    .noOcclusion()

  // Custom-hitbox PieBlock subclass matching each cake/loaf's clean stepped 3D silhouette across bites 0..3 & facing
  // (pass null northShapes to use Farmer's Delight's built-in 12x4x12 quadrant pie hitbox)
  const customPie = (id, northShapes) => {
    const rotated = northShapes ? northShapes.map(s => FDShapeUtils.getShapesRotatedFromNorth(s)) : null
    const sliceKey = MCResourceLocation.parse(`kubejs:${id}_slice`)
    event.createCustom(id, () => {
      const props = pieProps()
      const sliceSupplier = new JavaAdapter(JSupplier, {
        get: () => MCRegistries.ITEM.get(sliceKey),
      })
      const blk = rotated
        ? new JavaAdapter(FDPieBlock, {
            getShape: (state, level, pos, context) => {
              const bites = state.getValue(FDPieBlock.BITES)
              const facing = state.getValue(FDPieBlock.FACING)
              return (rotated[bites] || rotated[0]).get(facing)
            },
          }, props, sliceSupplier)
        : new FDPieBlock(props, sliceSupplier)
      CUSTOM_BLOCKS[id] = blk
      return blk
    })
  }

  // Native Farmer's Delight RotatedFeastBlock with recessed FD TRAY_SHAPE + per-serving stepped silhouettes
  // shapesByServings is ordered [servings=1 (stage3), servings=2 (stage2), servings=3 (stage1), servings=4 (stage0)]
  // servings=0 (leftovers) automatically renders only FDBlockShapes.TRAY_SHAPE.
  const customFeast = (id, servingId, shapesByServings) => {
    const servingKey = MCResourceLocation.parse(`kubejs:${servingId}`)
    event.createCustom(id, () => {
      const props = MCBlockProps.of()
        .forceSolidOn()
        .strength(0.5)
        .sound(FestiveSoundType.WOOD)
        .pushReaction(MCPushReaction.DESTROY)
        .noOcclusion()
      const servingSupplier = new JavaAdapter(JSupplier, {
        get: () => MCRegistries.ITEM.get(servingKey),
      })
      const blk = new FDRotatedFeastBlock(props, servingSupplier, true, shapesByServings, FDBlockShapes.TRAY_SHAPE)
      CUSTOM_BLOCKS[id] = blk
      return blk
    })
  }

  // 1. Mince Pie — matches standard FD 12x4x12 quadrant pie shape directly
  customPie('mince_pie', null)

  // 2. Yule Log — shrinking log loaf along X (14 -> 11 -> 8 -> 5) + side branch knot on bites 0..1
  const yuleBranch = MCBlock.box(6, 2, 12, 9, 5, 14)
  customPie('yule_log', [
    join(MCBlock.box(2, 0, 4, 14, 6, 12), yuleBranch),
    join(MCBlock.box(2, 0, 4, 11, 6, 12), yuleBranch),
    MCBlock.box(2, 0, 4,  8, 6, 12),
    MCBlock.box(2, 0, 4,  5, 6, 12),
  ])

  // 3. Tree Cake (Šakotis) — 3-tier tapered hollow quadrant silhouette + all chunky spikes 1:1 (y=0..12)
  const treeHollowCore = MCBlock.box(7, 0, 7, 9, 12, 9)
  const treeTier = (y0, y1, hw, bite) => {
    const lo = 8 - hw
    const hi = 8 + hw
    if (bite === 0) return MCBlock.box(lo, y0, lo, hi, y1, hi)
    if (bite === 1) return join(MCBlock.box(lo, y0, 8, 8, y1, hi), MCBlock.box(lo, y0, lo, hi, y1, 8))
    if (bite === 2) return MCBlock.box(lo, y0, lo, hi, y1, 8)
    return MCBlock.box(8, y0, lo, hi, y1, 8)
  }
  const treeHorns = {
    NW: [
      MCBlock.box(2, 1, 5, 4, 3, 7), MCBlock.box(5, 1, 2, 7, 3, 4),
      MCBlock.box(3, 5, 6, 5, 7, 8), MCBlock.box(6, 5, 3, 8, 7, 5),
      MCBlock.box(5, 9, 6, 6, 11, 8), MCBlock.box(6, 9, 5, 8, 11, 6),
    ],
    NE: [
      MCBlock.box(12, 1, 5, 14, 3, 7), MCBlock.box(9, 1, 2, 11, 3, 4),
      MCBlock.box(11, 5, 6, 13, 7, 8), MCBlock.box(8, 5, 3, 10, 7, 5),
      MCBlock.box(10, 9, 6, 11, 11, 8), MCBlock.box(8, 9, 5, 10, 11, 6),
    ],
    SW: [
      MCBlock.box(2, 1, 9, 4, 3, 11), MCBlock.box(5, 1, 12, 7, 3, 14),
      MCBlock.box(3, 5, 8, 5, 7, 10), MCBlock.box(6, 5, 11, 8, 7, 13),
      MCBlock.box(5, 9, 8, 6, 11, 10), MCBlock.box(6, 9, 10, 8, 11, 11),
    ],
    SE: [
      MCBlock.box(12, 1, 9, 14, 3, 11), MCBlock.box(9, 1, 12, 11, 3, 14),
      MCBlock.box(11, 5, 8, 13, 7, 10), MCBlock.box(8, 5, 11, 10, 7, 13),
      MCBlock.box(10, 9, 8, 11, 11, 10), MCBlock.box(8, 9, 10, 10, 11, 11),
    ],
  }
  const treeBiteQuads = [
    ['NW', 'NE', 'SW', 'SE'],
    ['NW', 'NE', 'SW'],
    ['NW', 'NE'],
    ['NE'],
  ]
  customPie('tree_cake', [0, 1, 2, 3].map(b => {
    let shape = subtract(
      join(treeTier(0, 4, 4, b), join(treeTier(4, 8, 3, b), treeTier(8, 12, 2, b))),
      treeHollowCore
    )
    treeBiteQuads[b].forEach(q => {
      treeHorns[q].forEach(horn => { shape = join(shape, horn) })
    })
    return shape
  }))

  // 4. Layered Honey Cake (Medutis) — tall 8px quadrant cake hitbox
  customPie('layered_honey_cake', [
    MCBlock.box(2, 0, 2, 14, 8, 14),
    join(MCBlock.box(2, 0, 8, 8, 8, 14), MCBlock.box(2, 0, 2, 14, 8, 8)),
    MCBlock.box(2, 0, 2, 14, 8, 8),
    MCBlock.box(8, 0, 2, 14, 8, 8),
  ])

  // 5. Lazy Cake (Tinginys) — stepped rounded biscuit-chocolate loaf shrinking cleanly along X (14 -> 11 -> 8 -> 5)
  customPie('lazy_cake', [14, 11, 8, 5].map(xMax =>
    join(MCBlock.box(2, 0, 4, xMax, 5, 12), MCBlock.box(2, 5, 5, xMax, 6, 11))
  ))

  // Placeable 4-Serving Christmas Table Feasts (3 — FD RotatedFeastBlock + recessed TRAY_SHAPE)
  // 1. Roast Duck — matches FD Roast Chicken stepped body shapes 1:1 (plain JS array for Rhino coercion)
  customFeast('roast_duck', 'roast_duck_plate', [
    MCBlock.box(4, 1, 10, 12, 8, 12), // servings=1 (stage3)
    MCBlock.box(4, 1,  8, 12, 8, 12), // servings=2 (stage2)
    MCBlock.box(4, 1,  6, 12, 8, 12), // servings=3 (stage1)
    MCBlock.box(4, 1,  4, 12, 8, 12), // servings=4 (stage0)
  ])

  // 2. Glazed Venison Roast — 2-tier stepped roast base (y=1..6) + narrower crown (y=6..8), shrinking along Z
  customFeast('glazed_venison_roast', 'glazed_venison_roast_plate', [
    join(MCBlock.box(4, 1, 10, 12, 6, 12), MCBlock.box(5, 6, 10, 11, 8, 11)), // servings=1 (stage3)
    join(MCBlock.box(4, 1,  8, 12, 6, 12), MCBlock.box(5, 6,  9, 11, 8, 11)), // servings=2 (stage2)
    join(MCBlock.box(4, 1,  6, 12, 6, 12), MCBlock.box(5, 6,  7, 11, 8, 11)), // servings=3 (stage1)
    join(MCBlock.box(4, 1,  4, 12, 6, 12), MCBlock.box(5, 6,  5, 11, 8, 11)), // servings=4 (stage0)
  ])

  // 3. Christmas Pudding — 2-tier stepped dome (lower 3..13 y=1..6, upper 5..11 y=6..9), quadrant-sliced
  customFeast('christmas_pudding', 'christmas_pudding_bowl', [
    join(MCBlock.box(8, 1, 3, 13, 6, 8), MCBlock.box(8, 6, 5, 11, 9, 8)), // servings=1 (stage3: NE)
    join(MCBlock.box(3, 1, 3, 13, 6, 8), MCBlock.box(5, 6, 5, 11, 9, 8)), // servings=2 (stage2: NW+NE)
    join(
      join(MCBlock.box(3, 1, 3, 13, 6, 8), MCBlock.box(3, 1, 8, 8, 6, 13)),
      join(MCBlock.box(5, 6, 5, 11, 9, 8), MCBlock.box(5, 6, 8, 8, 9, 11))
    ),                                                                     // servings=3 (stage1: NW+NE+SW)
    join(MCBlock.box(3, 1, 3, 13, 6, 13), MCBlock.box(5, 6, 5, 11, 9, 11)), // servings=4 (stage0: full)
  ])
})
