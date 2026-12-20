// Block Runner: run faster on modded path blocks too.
// nomansland:paths covers vanilla dirt path plus all NML paths (dirt, podzol, mycelium, snowy grass,
// snow, gravel, sand, red sand, silt). Windswept adds gelisol_path. quick_blocks = 1.35x speed.

ServerEvents.tags('block', event => {
  event.add('blockrunner:quick_blocks', [
    '#nomansland:paths',
    'windswept:gelisol_path',
  ])
})
