const labels = {
  'common.close': '关闭',
  'shellUi.captionPreview': '字幕预览',
  'modelsSettingsUi.previewSource': '这里是字幕样式预览',
  'modelsSettingsUi.previewTranslation': 'This is a preview of the caption style.',
  'modelsSettingsUi.previewHidden': '原文和译文均已隐藏',
  'workspace.modeBoth': '双语对照',
  'workspace.modeSource': '仅原文',
  'workspace.modeTranslation': '仅译文',
  'workspace.layoutSplit': '分区对照',
  'workspace.layoutSentence': '逐句对照',
};

export function useI18n() {
  return { t: (key: keyof typeof labels) => labels[key] };
}
