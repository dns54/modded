// Renders native Farmer's Delight food-effect tooltips (Comfort, Nourishment, Speed, Regeneration)
// on our 19 buffed festive foods, matching FD's ConsumableItem / DrinkableItem tooltip formatting 1:1.
// Keeping plain Item registration avoids ConsumableItem + usingConvertsTo double-container returns.
const FestiveFDConfig = Java.loadClass('vectorwing.farmersdelight.common.Configuration')
const FestiveFDTextUtils = Java.loadClass('vectorwing.farmersdelight.common.utility.TextUtils')

const FESTIVE_BUFFED_FOODS = [
  // Warm & Festive Drinks (7)
  'kubejs:mulled_wine',
  'kubejs:mulled_cider',
  'kubejs:peppermint_mocha',
  'kubejs:marshmallow_hot_cocoa',
  'kubejs:winter_spiced_tea',
  'kubejs:poppy_milk',
  'kubejs:berry_kissel',
  // Cozy Snacks (1 buffed; candied_walnuts has warmth only)
  'kubejs:peppermint_bark',
  // Hearty Bowls & Plates (3)
  'kubejs:venison_winter_stew',
  'kubejs:alpine_raclette',
  'kubejs:herring_in_a_fur_coat',
  // Pie & Cake Slices (5)
  'kubejs:mince_pie_slice',
  'kubejs:yule_log_slice',
  'kubejs:tree_cake_slice',
  'kubejs:layered_honey_cake_slice',
  'kubejs:lazy_cake_slice',
  // Christmas Table Feast Servings (3)
  'kubejs:roast_duck_plate',
  'kubejs:glazed_venison_roast_plate',
  'kubejs:christmas_pudding_bowl',
]

ItemEvents.modifyTooltips(event => {
  FESTIVE_BUFFED_FOODS.forEach(id => {
    event.modify(id, tooltip => {
      tooltip.dynamic('festive_food_effects')
    })
  })
})

ItemEvents.dynamicTooltips('festive_food_effects', event => {
  if (!FestiveFDConfig.ENABLE_FOOD_EFFECT_TOOLTIP.get()) return
  const tickRate = Client.level ? Client.level.tickRateManager().tickrate() : 20.0
  FestiveFDTextUtils.addFoodEffectTooltip(event.item, line => event.lines.add(line), 1.0, tickRate)
})
