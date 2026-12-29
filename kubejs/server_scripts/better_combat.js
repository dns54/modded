// Better Combat weapon_attributes for modded melee weapons missed by Better Combat's
// built-in fallback regexes (FallbackConfig). All other melee weapons in the pack either ship
// explicit weapon_attributes (Iron's Spells, FD skillet, Supplementaries wrench) or match
// Better Combat's default fallbacks (FD/Hybrid Delights/Caverns & Chasms knives -> dagger,
// Hybrid Aquatic coral_blade/axes/seashell_spear, VanillaBackport & Caverns & Chasms copper/silver/
// necromium swords, axes & spears, Tide swordfish, Nomansland ancestral_oath_sword, Create
// cardboard_sword).
const BETTER_COMBAT_WEAPONS = [
  // Tide sailfish: in #minecraft:swords alongside swordfish/blazing_swordfish, but misses *sword* regex
  { id: 'tide:sailfish', parent: 'bettercombat:sword' },
  { id: 'aether:pig_slayer', parent: 'bettercombat:sword' },
  { id: 'cataclysm_spellbooks:spellstealer', parent: 'bettercombat:sword' },
  { id: 'nomansdelight:cleaver', parent: 'bettercombat:axe' },
  // Farmer's Spell: butterknife, ladle and fork
  { id: 'farmers_spell:gospel', parent: 'bettercombat:dagger' },
  { id: 'farmers_spell:cherry_spoon', parent: 'bettercombat:mace' },
  { id: 'farmers_spell:iris_fork', parent: 'bettercombat:trident' },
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
