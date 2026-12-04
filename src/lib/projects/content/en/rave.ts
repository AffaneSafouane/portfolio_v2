import type { TranslatedProject } from './types';

export const raveEn = {
  title: 'RAVE - Audio transformation on mobile',
  summary: 'A React Native training project I built independently. The app records or imports audio, sends it to a separate RAVE server, and plays the result.',
  lead: 'A mobile interface for choosing an audio source and model, running a transformation on a local server, and comparing the original with the output.',
  sections: [
    { title: 'Purpose and features', blocks: [
      'RAVE lets users set the IP address and port of a separately supplied Python RAVE server, retrieve its models and select one. They can choose a bundled clip, a local recording or an imported file, start processing, then listen to the source and transformed audio separately.',
      ['Record, name, play and delete clips stored in the app document directory.', 'Check the server connection, upload an audio file as multipart data and download the result when processing is complete.', 'Compare the two tracks with separate playback controls.'],
    ] },
    { title: 'Context and my role', blocks: [
      'I built the mobile client independently for a React Native and Expo coursework project. The Python server runs the model separately and must be reachable on the local network: inference does not run on the phone. The project brought together microphone permissions, local files, networking and audio player lifecycle management.',
    ] },
    { title: 'System architecture', blocks: [
      'React Native, Expo and TypeScript form the client. Three tabs - Home, Record and Rave - separate server connection, recording and transformation. Redux Toolkit and Redux Persist store the host, models, selection and recording list in AsyncStorage. Clips are copied into the app document directory; services isolate HTTP calls and file operations.',
      'The client calls GET / to check the server, GET /getmodels and /selectModel for the model, POST /upload for the file, then polls GET /download until the output is available. Audio.Sound instances are managed in the screens and released when a track changes or a screen closes.',
    ] },
    { title: 'Development approach', blocks: [
      'I separated navigation, persistent state, networking and file services. I tested the app on a physical device with Expo Go and the local Python server; an EAS Build configuration prepares packaging. The interface shows connection and processing states while requests run.',
    ] },
    { title: 'Technical challenges', blocks: [
      'Waiting for asynchronous processing',
      'After an upload, the server can return 202 while processing continues. The client polls /download at one-second intervals, up to 30 times, then downloads the output after a 200 response. An in-memory Map associates a source and model with an output URI, although the Transfer button still uploads the file on every use.',
      'Releasing audio resources',
      'Two Audio.Sound references keep the original and output separate. Before replacement or when a screen closes, the app stops and unloads each instance; the recording screen also releases its player and recorder.',
    ] },
    { title: 'Results and lessons', blocks: [
      'What I learned',
      'I learned to coordinate audio capture, files, persistent state and communication with an external processing service in a mobile interface.',
      'What I would improve',
      'Downloads always use the same file, so multiple cache entries can point to an overwritten result. I would create a distinct file for each source/model pair, check it exists before reuse and make polling cancellable. Temporary processing states should not be restored as though an operation were still running.',
    ] },
  ],
} satisfies TranslatedProject;
