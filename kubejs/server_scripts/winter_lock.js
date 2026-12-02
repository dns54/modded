// Permanent mid winter.
// New worlds start in Mid Winter (config/sereneseasons/seasons.toml, starting_sub_season = 11), and on
// every server start this stops the season cycle and puts the season back to Mid Winter, so existing
// worlds (and anyone who ran /season set) end up there too.
// Mid Winter is also one of Snowy Spirit's festive sub-seasons, so its Christmas content stays active.
// To unlock: remove this script and run /gamerule doSeasonCycle true
ServerEvents.loaded(event => {
  event.server.runCommandSilent('gamerule doSeasonCycle false')
  event.server.runCommandSilent('season set mid_winter')
})
