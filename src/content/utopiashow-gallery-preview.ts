import type { GalleryCrop } from '../components/ProjectGallery';

export const utopiashowGalleryPreview: GalleryCrop[] = [
  { id: 'preview-face', source: 'front', label: 'Лицо', alt: 'Лицо фигурки крупным планом', crop: { left: .30, top: .13, size: .34 } },
  { id: 'preview-guitar', source: 'front', label: 'Гитара', alt: 'Синяя гитара фигурки крупным планом', crop: { left: .20, top: .44, size: .40 } },
  { id: 'preview-jacket', source: 'back', label: 'Куртка', alt: 'Спинка джинсовой куртки', crop: { left: .29, top: .21, size: .43 } },
  { id: 'preview-watch', source: 'left', label: 'Часы', alt: 'Наручные часы фигурки', crop: { left: .34, top: .38, size: .29 } },
  { id: 'preview-hair', source: 'back', label: 'Причёска', alt: 'Причёска фигурки сзади крупным планом', crop: { left: .32, top: .02, size: .34 } },
  { id: 'preview-board', source: 'front', label: 'Скейтборд', alt: 'Скейтборд у ног фигурки', crop: { left: .42, top: .56, size: .37 } },
];
