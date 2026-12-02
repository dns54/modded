// Horse meat with Icy's Better Horses.
// Nomansland adds raw horse meat with a loot modifier that only fires on minecraft:entities/horse.
// Better Horses registers every breed as its own entity with its own loot table (which just nests the
// vanilla horse table), so that modifier never matched and horses dropped no meat.
// This regenerates Nomansland's modifier (same ID, so it replaces theirs) to match every breed too.
const HORSE_BREEDS = [
  'american_paint', 'andalusian', 'appaloosa', 'arabian', 'belgian', 'clydesdale', 'friesian', 'haflinger',
  'icelandic', 'morgan', 'mustang', 'percheron', 'quarter', 'shire', 'thoroughbred',
]

ServerEvents.generateData('after_mods', event => {
  const tables = ['minecraft:entities/horse'].concat(HORSE_BREEDS.map(b => `icys-better-horses:entities/${b}_horse`))
  event.json('nomansland:loot_modifiers/mobs/horse', {
    type: 'neoforge:add_table',
    conditions: [{
      condition: 'minecraft:any_of',
      terms: tables.map(id => ({ condition: 'neoforge:loot_table_id', loot_table_id: id })),
    }],
    table: 'nomansland:entities/horse_addition',
  })
})
