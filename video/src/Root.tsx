import React from 'react';
import {Composition} from 'remotion';
import {HeroLoop} from './HeroLoop';
import {theme} from './theme';
export const Root: React.FC = () => (
  <Composition id="HeroLoop" component={HeroLoop} durationInFrames={theme.fps * theme.seconds} fps={theme.fps} width={theme.size} height={theme.size} />
);
