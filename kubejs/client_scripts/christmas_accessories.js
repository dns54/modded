// Draws the Christmas accessories on players (KubeJS Curios renderer).
// Each accessory is rendered exactly like a carved pumpkin in the helmet slot: attach to the model
// part, XmasCustomHeadLayer.translateToHead, then the item model in the HEAD display context. The models
// are built in that space (see docs/tools/accessories_gen.py), so they line up without per-item tuning.
// Names are prefixed because client scripts share one global scope and KubeJS already defines
// some of these (e.g. OverlayTexture) -> "redeclaration of var" error screen at the title screen.
// The scarf attaches to the body instead of the head, so it doesn't turn when you look around.
const XmasHumanoidModel = Java.loadClass('net.minecraft.client.model.HumanoidModel')
const XmasCustomHeadLayer = Java.loadClass('net.minecraft.client.renderer.entity.layers.CustomHeadLayer')
const XmasItemDisplayContext = Java.loadClass('net.minecraft.world.item.ItemDisplayContext')
const XmasOverlayTexture = Java.loadClass('net.minecraft.client.renderer.texture.OverlayTexture')

const XMAS_ACCESSORY_PARTS = {
  'kubejs:santa_hat': 'head',
  'kubejs:elf_hat': 'head',
  'kubejs:reindeer_antlers': 'head',
  'kubejs:earmuffs': 'head',
  'kubejs:winter_scarf': 'body',
}

// Rendering errors are caught and logged once: a broken renderer must never crash the game.
let xmasRenderErrorLogged = false

CuriosJSEvents.registerRenderer(event => {
  Object.entries(XMAS_ACCESSORY_PARTS).forEach(([item, part]) => {
    event.register(item, ctx => {
      if (!ctx.renderLayerParent || !ctx.slotContext) return
      const model = ctx.renderLayerParent.getModel()
      if (!(model instanceof XmasHumanoidModel)) return
      const pose = ctx.matrixStack
      const entity = ctx.slotContext.entity()     // (Rhino: no const/let inside the try block -> "redeclaration of var")
      if (!entity || entity.isInvisible()) return
      pose.pushPose()
      try {
        ;(part === 'head' ? model.head : model.body).translateAndRotate(pose)
        XmasCustomHeadLayer.translateToHead(pose, false)
        // Client.level, not entity.level(): Rhino exposes Entity.level as a field, so calling it throws.
        Client.getItemRenderer().renderStatic(entity, ctx.stack, XmasItemDisplayContext.HEAD, false, pose,
          ctx.renderTypeBuffer, Client.level, ctx.light, XmasOverlayTexture.NO_OVERLAY, entity.getId())
      } catch (err) {
        if (!xmasRenderErrorLogged) { xmasRenderErrorLogged = true; console.error(`Christmas accessory render failed: ${err}`) }
      }
      pose.popPose()
    })
  })
})
