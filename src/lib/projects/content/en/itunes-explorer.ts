import type { TranslatedProject } from './types';

export const itunesExplorerEn = {
  title: 'iTunes Explorer - Music search and collection',
  summary: 'A React Native training project I built independently: search the iTunes API for tracks, save favorites and assign ratings separately.',
  lead: 'A mobile music discovery app combining a public API, filtered search and a small collection stored on the device.',
  sections: [
    { title: 'Purpose and features', blocks: [
      'Users search for an artist or track, browse results from iTunes Search, open track details, add or remove favorites and give ratings from one to five stars. Ratings and favorites are stored separately. The model retains the audio preview URL, but the app does not play it.',
      ['Search and Favorites tabs, with track details accessible from either list.', 'Loading, empty-list and network-error states in the interface.', 'Small artwork in lists and a larger image on the detail screen.'],
    ] },
    { title: 'Context and my role', blocks: [
      'I built this training app independently with React Native, Expo and TypeScript. It has no backend of its own: searches call a public API and personal collection data stays in AsyncStorage on the device. I tested the project on emulators and physical devices through Expo.',
    ] },
    { title: 'System architecture', blocks: [
      'React Navigation combines two tabs with a stack that opens TrackDetailScreen. Reusable components cover the search bar, track rows, detail header, rating stars, and loading, empty and error states.',
      'An API module builds iTunes Search requests with media=music, entity=song and at most 25 results, validates responses and transforms tracks. Two storage modules keep favorites and ratings under separate AsyncStorage keys. Types describe iTunes data, internal tracks and navigation parameters.',
    ] },
    { title: 'Development approach', blocks: [
      'I defined types and response transformation before building screens, then connected the API, storage, components and navigation. A later correction added artist/title selection, client-side filtering and better artwork. Search waits 500 ms after typing or changing a filter before calling the API.',
    ] },
    { title: 'Technical challenges', blocks: [
      'Keeping favorites and ratings locally',
      'AsyncStorage stores only strings, so favorites and ratings are serialized to JSON, read back and indexed by track ID. The detail screen updates after each write, and the Favorites tab reloads its collection on focus. A rating does not require a track to be a favorite.',
      'Working around iTunes search limitations',
      'The API attribute parameter does not always exclude irrelevant results. After validating response fields, the app filters artist names or track titles without case sensitivity. For the detail screen, it replaces the 100x100bb.jpg suffix with 1000x1000bb.jpg when present, while retaining small artwork in lists and the original URL if replacement is impossible.',
    ] },
    { title: 'Results and lessons', blocks: [
      'What I learned',
      'I practiced mobile navigation, validation of third-party API responses, separation of network data from internal models, and persistence of a simple on-device collection.',
      'What I would improve',
      'I would cache searches and cancel obsolete requests: a 500 ms delay cannot stop an older response from arriving after a new one. I would add tests for response transformation, storage, and the search and favorites flows.',
    ] },
  ],
} satisfies TranslatedProject;
