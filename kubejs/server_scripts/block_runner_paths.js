// Block Runner: run faster on modded path blocks too.
// nomansland:paths covers vanilla dirt path plus all NML paths (dirt, podzol, mycelium, snowy grass,
// snow, gravel, sand, red sand, silt). Windswept adds gelisol_path, Etcetera
// has its own gravel, sand and snow paths, the Aether mods have dirt paths, and Jaden's Nether
// Expansion has soul and nylium paths. quick_blocks = 1.35x speed.

ServerEvents.tags('block', event => {
  event.add('blockrunner:quick_blocks', [
    '#nomansland:paths',
    'windswept:gelisol_path',
    'etcetera:gravel_path', 'etcetera:red_sand_path', 'etcetera:sand_path', 'etcetera:snow_path',
    'aether:aether_dirt_path', 'deep_aether:golden_heights_dirt_path',
    'netherexp:crimson_nylium_path', 'netherexp:soul_path', 'netherexp:warped_nylium_path',
  ])
})
