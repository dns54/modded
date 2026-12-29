// A tag that lists a block or item which doesn't exist is dropped whole, so one bad entry from a mod can
// empty a vanilla tag. Take those entries out.

// Integrated Mining 1.3.0 tags its Caverns & Chasms silver blocks without having them (they need Oreganized).
// Without this no block is mineable with a pickaxe, no tool is too weak for iron-level blocks, and walls lose their tag.
ServerEvents.tags('block', event => {
  const missing = []
  ;['blemished', 'tarnished'].forEach(stage => [
    'silver_ingot_placed', 'silver_block', 'silver_bars', 'silver_chain', 'medium_weighted_pressure_plate',
    'silver_bricks', 'chiseled_silver_bricks', 'silver_brick_stairs', 'silver_brick_slab', 'silver_brick_wall',
  ].forEach(block => {
    const id = `integrated_mining:${stage}_${block}`
    if (!Block.getBlock(id) || Block.getBlock(id).id != id) missing.push(id)
  }))
  if (missing.length) ['minecraft:mineable/pickaxe', 'minecraft:needs_iron_tool', 'minecraft:walls'].forEach(tag => { event.remove(tag, missing) })
})

// No Man's Delight tags a steak it doesn't have, which drops Create's list of items that stand upright on belts.
ServerEvents.tags('item', event => {
  if (!Item.exists('nomansdelight:steak_with_sweet_sauce')) event.remove('create:upright_on_belt', 'nomansdelight:steak_with_sweet_sauce')
})
