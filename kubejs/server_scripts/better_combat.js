// Better Combat weapon_attributes for modded melee weapons missed by Better Combat's
// built-in fallback regexes (FallbackConfig). All other melee weapons in the pack either ship
// explicit weapon_attributes (Iron's Spells, FD skillet, Supplementaries wrench) or match
// Better Combat's default fallbacks (FD/Hybrid Delights knives -> dagger, Hybrid Aquatic
// coral_blade/axes/seashell_spear, VanillaBackport copper tools & spears, Tide swordfish,
// Nomansland ancestral_oath_sword, Create cardboard_sword).
const BETTER_COMBAT_WEAPONS = [
  // Hearth & Harvest butcher cleavers: one-handed heavy chop combo
  { id: 'hearthandharvest:flint_cleaver', parent: 'bettercombat:axe' },
  { id: 'hearthandharvest:iron_cleaver', parent: 'bettercombat:axe' },
  { id: 'hearthandharvest:golden_cleaver', parent: 'bettercombat:axe' },
  { id: 'hearthandharvest:diamond_cleaver', parent: 'bettercombat:axe' },
  { id: 'hearthandharvest:netherite_cleaver', parent: 'bettercombat:axe' },

  // Hearth & Harvest pitchfork: one-handed trident thrust (preserves offhand & throwing)
  { id: 'hearthandharvest:pitchfork', parent: 'bettercombat:trident' },

  // Tide sailfish: in #minecraft:swords alongside swordfish/blazing_swordfish, but misses *sword* regex
  { id: 'tide:sailfish', parent: 'bettercombat:sword' },
]

ServerEvents.generateData('after_mods', event => {
  BETTER_COMBAT_WEAPONS.forEach(entry => {
    const parts = entry.id.split(':')
    const ns = parts[0]
    const item = parts[1]
    event.json(`${ns}:weapon_attributes/${item}`, {
      parent: entry.parent,
    })
  })
})
