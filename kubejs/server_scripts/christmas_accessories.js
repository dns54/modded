// Christmas accessories: which Curios slot each goes in, and recipes.
// kubejs/data/kubejs/curios/entities/players.json ensures players have the head + necklace slots (default size 1).
const ACCESSORY_SLOTS = {
  'kubejs:santa_hat': 'head',
  'kubejs:elf_hat': 'head',
  'kubejs:reindeer_antlers': 'head',
  'kubejs:earmuffs': 'head',
  'kubejs:winter_scarf': 'necklace',
}

ServerEvents.tags('item', event => {
  Object.entries(ACCESSORY_SLOTS).forEach(([item, slot]) => event.add(`curios:${slot}`, item))
})

ServerEvents.recipes(event => {
  // (Rhino has no {R, W} shorthand properties: write R: R)
  const R = 'minecraft:red_wool', W = 'minecraft:white_wool', G = 'minecraft:green_wool'
  event.shaped('kubejs:santa_hat', [' RW', 'RRR', 'WWW'], { R: R, W: W }).id('kubejs:accessories/santa_hat')
  event.shaped('kubejs:elf_hat', [' GN', 'GGG', 'RRR'], { G: G, R: R, N: 'minecraft:gold_nugget' }).id('kubejs:accessories/elf_hat')
  event.shaped('kubejs:reindeer_antlers', ['S S', 'SLS'], { S: 'minecraft:stick', L: 'minecraft:leather' }).id('kubejs:accessories/reindeer_antlers')
  event.shaped('kubejs:earmuffs', ['LLL', 'L L', 'W W'], { L: 'minecraft:leather', W: W }).id('kubejs:accessories/earmuffs')
  event.shaped('kubejs:winter_scarf', ['RWR', 'R  ', 'W  '], { R: R, W: W }).id('kubejs:accessories/winter_scarf')
})
