// PROTOTYPE - NOT FOR PRODUCTION
// Question: 拧着拧着掉进手表里，再来回进出解一个小谜，手感像游戏还是像看动画？
// Date: 2026-12-03
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },
  // --- 拧螺丝：进去和出来 ---
  turns_to_enter: { value: 2.5, min: 0.5, max: 6, step: 0.25 },     // 绕着螺丝拖几圈，才从店里完全进到表里
  key_turn_rate: { value: 0.3, min: 0.05, max: 1, step: 0.05 },     // 按住 A/D 时每秒拧进多少（0 到 1 是全程）
  wheel_turn: { value: 0.0007, min: 0.0001, max: 0.003, step: 0.0001 }, // 滚轮每一格拧多少
  shop_reach: { value: 0.2, min: 0, max: 0.45, step: 0.05 },        // 深度低于它，才碰得到店里的东西
  inside_reach: { value: 0.8, min: 0.55, max: 1, step: 0.05 },      // 深度高于它，才碰得到表里的东西
  // --- 化开的样子 ---
  melt_spread: { value: 0.5, min: 0, max: 0.9, step: 0.05 },        // 毛一根根先后散开的错开程度
  melt_scatter: { value: 60, min: 0, max: 200, step: 5 },           // 散开时飞出去多远（像素）
  boil_rate: { value: 5, min: 0, max: 12, step: 1 },                // 毛每秒抖几次（定格动画的感觉）
  hair_size: { value: 17, min: 8, max: 30, step: 1 },               // 一团毛的半径（像素）
  // --- 小谜 ---
  dig_time: { value: 0.7, min: 0.1, max: 3, step: 0.1 },            // 挖掉一块雪要按住几秒
  wind_rate: { value: 0.4, min: 0.05, max: 2, step: 0.05 },         // 按住表冠，每秒上多少发条（1 是上满）
  spring_seconds: { value: 20, min: 5, max: 60, step: 1 },          // 上满的发条，够表里的时间走几秒
  walk_speed: { value: 0.05, min: 0.01, max: 0.2, step: 0.01 },     // 路上的人每秒走多少（整条路是 1）
  gap_u: { value: 0.72, min: 0.5, max: 0.85, step: 0.01 },          // 表带裂口在路上的位置
  bridge_tolerance: { value: 0.04, min: 0.01, max: 0.15, step: 0.01 }, // 镊子放得离裂口多近才算搭上
  end_pause: { value: 6, min: 1, max: 15, step: 0.5 },              // 客人变回来后，停几秒再出结束画面
};
