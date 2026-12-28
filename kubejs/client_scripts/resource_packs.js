// Forces on resource packs that ship inside a mod jar but are off by default.
//
// This has to run at the top level, not in an event: client scripts load while mods are being constructed,
// after options.txt is read but before Minecraft works out which packs to enable.
//
// Packs that are separate downloads don't belong here. Put their .pw.toml in kubejs/assets instead:
// KubeJS always loads the zips in that folder, above every mod's own resources.
const ForcedPacks = [
  // Most of Industrial Hellscape's block textures exist only in this pack, so they are missing without it.
  // It needs ConnectedTexturesMod; the mod's Fusion pack is the alternative.
  'mod/industrialhellscape:resourcepacks/inhell_ctm_textures'
]

ForcedPacks.forEach(id => {
  if (!Client.options.resourcePacks.contains(id)) Client.options.resourcePacks.add(id)
})
