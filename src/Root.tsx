import React from 'react';
import {Composition, AbsoluteFill, Audio, staticFile} from 'remotion';
import meta from '../handoff/meta.json';

// Placeholder until Stage C/D: plays the voice-over over a blank frame.
const Main: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#F3E3C3'}}>
    <Audio src={staticFile('vo.mp3')} />
  </AbsoluteFill>
);

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Main" component={Main} durationInFrames={meta.totalFrames} fps={30} width={1920} height={1080} />
    <Composition id="Preview30s" component={Main} durationInFrames={900} fps={30} width={1920} height={1080} />
  </>
);
