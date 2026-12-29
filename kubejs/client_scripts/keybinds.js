// Default keybinds (KeybindJS). Only defaults: whatever a player sets in Controls wins.
// Same format as options.txt: key, then optionally :SHIFT, :CONTROL or :ALT.
// Kept where they are: backpack B, curios G, map M, waypoints U, shader packs O, spell wheel R, cast spell V.
// Rarely used screens and toggles moved to Alt + their old letter.
const DEFAULT_KEYS = {
  // Grappling hook (no default from the mod)
  'key.yo_hooks.climb': 'key.keyboard.w:SHIFT',
  'key.yo_hooks.climb_down': 'key.keyboard.s:SHIFT',

  // Combat and movement abilities (were on R, V, C and Left Alt)
  'key.irons_artifice.reload': 'key.keyboard.x',
  'key.irons_artifice.open_modifier_menu': 'key.keyboard.o:ALT',
  'key.cataclysm.ability': 'key.keyboard.c',
  'key.cataclysm.boots_ability': 'key.keyboard.c', // the mod shares one key for these two
  'key.cataclysm.helmet_ability': 'key.keyboard.c:ALT',
  'key.deep_aether.stratus_dash_ability.desc': 'key.keyboard.grave.accent',
  'key.deep_aether.slider_eye_ability': 'key.keyboard.grave.accent:ALT',
  'supplementaries.keybind.quiver': 'key.keyboard.n',

  // Horses: P whistle (unchanged) and H rear (unchanged), the rest around the arrow keys
  'key.icys-better-horses.gear': 'key.keyboard.up',
  'key.icys-better-horses.gear_down': 'key.keyboard.down',
  'key.icys-better-horses.radial': 'key.keyboard.right',
  'key.icys-better-horses.manage': 'key.keyboard.left',
  'key.icys-better-horses.charge': 'key.keyboard.period',
  'key.icys-better-horses.cart_menu': 'key.keyboard.j',

  // Building
  'quark.keybind.variant_selector': 'key.keyboard.semicolon',
  'key.sophisticatedbackpacks.inventory_interaction': 'key.keyboard.b:ALT',

  // Map
  'gui.xaero_new_waypoint': 'key.keyboard.comma',
  'gui.xaero_enlarge_map': 'key.keyboard.equal',
  'gui.xaero_minimap_settings': 'key.keyboard.y:ALT',

  // Screens and toggles
  'key.corpse.death_history': 'key.keyboard.u:ALT',
  'key.lendersdelight.open_stat': 'key.keyboard.l:ALT',
  'key.socialInteractions': 'key.keyboard.p:ALT',
  'key.aether.invisibility_toggle.desc': 'key.keyboard.i:ALT',
  'key.deep_aether.toggle_skyjade_transparency': 'key.keyboard.j:ALT',
  'iris.keybind.toggleShaders': 'key.keyboard.k:ALT',
  'iris.keybind.reload': 'key.keyboard.r:ALT',
  'key.voice_chat': 'key.keyboard.v:ALT',
  'key.voice_chat_group': 'key.keyboard.g:ALT',
  'key.mute_microphone': 'key.keyboard.m:ALT',
  'key.disable_voice_chat': 'key.keyboard.n:ALT',
  'key.hide_icons': 'key.keyboard.h:ALT',

  // Plain keys nothing else uses: these two mods ignore Alt/Shift/Ctrl, so Alt + T would also fire on T (chat)
  'key.fieldguide.open': 'key.keyboard.apostrophe',
  'treechop.key.open_settings_overlay': 'key.keyboard.minus',

  // Unbound: Aether's own screen (I) covers Accessories, and Kubedex is a pack developer tool
  'accessories.key.open_accessories_screen': 'key.keyboard.unknown',
  'key.kubejs.kubedex': 'key.keyboard.unknown',
}

// Our own earlier defaults that didn't work. Anyone still on them is moved to the ones above.
const RETIRED_KEYS = {
  'key.fieldguide.open': 'key.keyboard.f:ALT',
  'treechop.key.open_settings_overlay': 'key.keyboard.t:ALT',
}

// Which of the keys above were already moved in an existing options.txt (see the bottom of this file)
const MOVED_KEYS_FILE = 'local/kubejs/moved_keybinds.json'

const KbInputConstants = Java.loadClass('com.mojang.blaze3d.platform.InputConstants')
const KbKeyMapping = Java.loadClass('net.minecraft.client.KeyMapping')
const KbModifier = Java.loadClass('net.neoforged.neoforge.client.settings.KeyModifier')

const kbOriginals = {}
const kbCurrent = mapping => `${mapping.getKey().getName()}:${mapping.getKeyModifier().name()}`
const kbSet = (mapping, bind) =>
  mapping.setKeyModifierAndCode(KbModifier.valueFromString(bind.split(':')[1] || 'NONE'), KbInputConstants.getKey(bind.split(':')[0]))

// Runs before options.txt is applied to modded keys, so saved keys still win over these.
KeyBindJSEvents.modify(event => {
  Object.keys(DEFAULT_KEYS).forEach(name => {
    const mapping = KeyBindUtil.findKeyMappingInAllKeyMapping(name)
    if (!mapping) {
      console.warn(`No keybind called ${name}`)
      return
    }
    kbOriginals[name] = `${mapping.getDefaultKey().getName()}:${mapping.getDefaultKeyModifier().name()}`
    kbSet(mapping, DEFAULT_KEYS[name])
    event.modifyKey(name, mapping.getKey().getValue())
    event.modifyModifier(name, mapping.getKeyModifier())
  })

  // A Shift+W bind swallows W for everything else, so without this you couldn't sneak forwards or backwards.
  // The climb keys therefore only count while a hook is out.
  ;['key.yo_hooks.climb', 'key.yo_hooks.climb_down'].forEach(name => {
    const mapping = KeyBindUtil.findKeyMappingInAllKeyMapping(name)
    if (mapping) mapping.setKeyConflictContext({
      isActive: () => Client.screen == null && Client.player != null && Client.player.yo_hooks$getHook() != null,
      conflicts: other => false,
    })
  })

  KbKeyMapping.resetMapping()
})

// options.txt stores every key, so players who already have one would never see new defaults.
// Once per key: if it is still on the mod's own default, move it to ours.
ClientEvents.loggedIn(event => {
  const saved = JsonIO.read(MOVED_KEYS_FILE)
  const done = saved && saved.moved ? saved.moved.map(name => String(name)) : []
  const todo = Object.keys(kbOriginals).filter(name => done.indexOf(name) < 0)
  const retired = Object.keys(RETIRED_KEYS).filter(name =>
    kbOriginals[name] && kbCurrent(KeyBindUtil.findKeyMappingInAllKeyMapping(name)) === RETIRED_KEYS[name])
  if (todo.length === 0 && retired.length === 0) return
  retired.forEach(name => kbSet(KeyBindUtil.findKeyMappingInAllKeyMapping(name), DEFAULT_KEYS[name]))
  todo.forEach(name => {
    const mapping = KeyBindUtil.findKeyMappingInAllKeyMapping(name)
    if (kbCurrent(mapping) === kbOriginals[name]) kbSet(mapping, DEFAULT_KEYS[name])
  })
  KbKeyMapping.resetMapping()
  Client.options.save()
  JsonIO.write(MOVED_KEYS_FILE, { moved: done.concat(todo) })
})
