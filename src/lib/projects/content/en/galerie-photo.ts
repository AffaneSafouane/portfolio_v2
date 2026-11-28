import type { TranslatedProject } from './types';

export const galeriePhotoEn = {
  title: 'Photo Gallery - Mobile capture and folders',
  summary: 'A React Native training project I built independently: a gallery with camera capture, nested folders and a full-screen photo viewer.',
  lead: 'A small photo app whose main challenge is keeping its folder tree consistent when items are moved or deleted.',
  sections: [
    { title: 'Purpose and features', blocks: [
      'After permission is granted, the app opens the camera, switches between front and rear lenses, takes a photo and adds it to the current folder. The gallery can create nested folders, rename, move and delete folders or photos, and display pictures full screen.',
      ['Camera and Gallery tabs provide access to capture and organization.', 'The current folder path serves as a breadcrumb; modals group item actions.', 'A photo retains its URI, width and height after capture.'],
    ] },
    { title: 'Context and my role', blocks: [
      'I built this coursework project independently with React Native, Expo and Redux Toolkit to practice camera access and hierarchical state management. The store lives only in memory and photos remain referenced by the URIs returned at capture: neither the folder tree nor the files are persisted durably.',
    ] },
    { title: 'System architecture', blocks: [
      'A Redux gallery slice stores items in a dictionary keyed by ID, along with currentFolderId. Each folder or photo has a parentId; null represents the root. This flat representation avoids recursive objects in state and simplifies reducers and selectors.',
      'CameraView handles permissions and capture through expo-camera. GalleryView displays folder contents, the path, modals and the viewer. Reducers create, rename, move and delete entries; selectors calculate the current list and path.',
    ] },
    { title: 'Development approach', blocks: [
      'I defined types, actions and selectors around a single source of state, checked them with strict TypeScript and verified the flow on an emulator and a device. The interface filters out invalid destinations, while the reducer checks the same constraints before every move.',
    ] },
    { title: 'Technical challenges', blocks: [
      'Preventing cycles when moving folders',
      'Moving a folder into itself or one of its descendants would create a cycle. A traversal of subfolders computes excluded destinations for the modal; moveItem rejects those cases again in state, along with destinations that are not folders.',
      'Deleting an entire subtree',
      'Deleting only a folder would leave orphaned children. removeItem recursively collects subfolders and photos, then moves the current folder to its parent if navigation was inside that subtree. This removes Redux references but does not delete image files from the phone.',
    ] },
    { title: 'Results and lessons', blocks: [
      'What I learned',
      'The project taught me to represent a tree in flat state, integrate the camera, and connect tabs, breadcrumbs and modals in a mobile interface.',
      'What I would improve',
      'I would persist the store and copy captures to durable storage before saving their URIs. I would also combine the two descendant traversals and test reducers against forbidden moves and subtree deletion.',
    ] },
  ],
} satisfies TranslatedProject;
