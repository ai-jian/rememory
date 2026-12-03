// PROTOTYPE - NOT FOR PRODUCTION
// Question: 用毛毛笔刷的立体画风，拧进手表里来回解一个小谜，看得懂吗，像游戏吗？
// Date: 2026-12-03
// Every tuning value lives here, each with value, min, max and step. The game reads them live through tune.<name>.
window.CONFIG = {
  seed: 1, // nothing in the puzzle is random; the hairs use their own fixed sequence
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },
  // --- 拧螺丝：进去和出来 ---
  turns_to_enter: { value: 2.5, min: 0.5, max: 6, step: 0.25 },     // 绕着螺丝拖几圈，才从店里完全进到表里
  key_turn_rate: { value: 0.3, min: 0.05, max: 1, step: 0.05 },     // 按住 A/D 时每秒拧进多少（0 到 1 是全程）
  wheel_turn: { value: 0.0007, min: 0.0001, max: 0.003, step: 0.0001 }, // 滚轮每一格拧多少
  shop_reach: { value: 0.2, min: 0, max: 0.45, step: 0.05 },        // 深度低于它，才碰得到店里的东西
  inside_reach: { value: 0.8, min: 0.55, max: 1, step: 0.05 },      // 深度高于它，才碰得到表里的东西
  // --- 画面 ---
  render_fps: { value: 30, min: 4, max: 60, step: 1 },              // 画面在动的时候每秒最多重画几次
  idle_fps: { value: 0, min: 0, max: 12, step: 1 },                 // 什么都没动的时候每秒重画几次（0 是不重画）
  boil_rate: { value: 0, min: 0, max: 12, step: 1 },                // 毛每秒换几次位置（0 是毛不动；大于 0 是定格动画那种抖）
  touch_radius: { value: 46, min: 20, max: 90, step: 2 },           // 点到东西附近多少像素算点中
  // --- 小谜 ---
  dig_time: { value: 0.7, min: 0.1, max: 3, step: 0.1 },            // 挖掉一块雪要按住几秒
  wind_rate: { value: 0.4, min: 0.05, max: 2, step: 0.05 },         // 按住表冠，每秒上多少发条（1 是上满）
  spring_seconds: { value: 20, min: 5, max: 60, step: 1 },          // 上满的发条，够表里的时间走几秒
  walk_speed: { value: 0.05, min: 0.01, max: 0.2, step: 0.01 },     // 路上的人每秒走多少（整条路是 1）
  gap_u: { value: 0.6, min: 0.45, max: 0.8, step: 0.01 },           // 路上的裂缝在哪（要和画面里的裂缝一致）
  drop_radius: { value: 1.3, min: 0.5, max: 3, step: 0.1 },         // 镊子放得离表盘中心多近算搭上
  melt_time: { value: 2.5, min: 0.5, max: 8, step: 0.5 },           // 客人的雪化开要几秒
  end_pause: { value: 4, min: 1, max: 15, step: 0.5 },              // 客人变回来后，停几秒再出结束画面
};
