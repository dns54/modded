// Block Runner: run faster on No Man's Land paths too.
// nomansland:paths covers vanilla dirt path plus all NML paths (dirt, podzol, mycelium, snowy grass,
// snow, gravel, sand, red sand, silt). quick_blocks = 1.35x speed.

ServerEvents.tags('block', event => {
  event.add('blockrunner:quick_blocks', '#nomansland:paths')
})
