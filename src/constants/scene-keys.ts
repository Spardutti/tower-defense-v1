export const SCENE_KEYS = {
  MAIN_SCENE: 'mainScene',
  GAME_SCENE: 'gameScene',
};

export type SceneKey = (typeof SCENE_KEYS)[keyof typeof SCENE_KEYS];
