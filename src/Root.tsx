import React from 'react';
import { Composition, Still } from 'remotion';
import { BrowserDemo } from './scenes/BrowserDemo';
import { FullWorkflowDemo } from './scenes/FullWorkflowDemo';
import { PromoHeroGrid, PromoSocialPreview } from './scenes/PromoAssets';
import { Step1Preview } from './scenes/Step1Preview';
import { Step2Preview } from './scenes/Step2Preview';
import { Step3Preview } from './scenes/Step3Preview';
import { WindowAnimDemo } from './scenes/WindowAnimDemo';

const FPS = 60;
const DEMO_DURATION_FRAMES = Math.round(FPS * 12.5);
const WORKFLOW_DURATION_FRAMES = Math.round(FPS * 15);
const WINDOW_ANIM_DURATION_FRAMES = Math.round(FPS * 7);
const STEP3_DURATION_FRAMES = FPS * 9;
const STEP2_DURATION_FRAMES = FPS * 7;
const STEP1_DURATION_FRAMES = FPS * 5;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Main Milestone 1 Demo: Start -> Launch Browser -> Type URL -> Page Loads */}
      <Composition
        id="WinScene-16x9"
        component={BrowserDemo}
        durationInFrames={DEMO_DURATION_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{ colorMode: 'light' }}
      />
      <Composition
        id="WinScene-16x9-Dark"
        component={BrowserDemo}
        durationInFrames={DEMO_DURATION_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{ colorMode: 'dark' }}
      />
      <Composition
        id="WinScene-16x9-4K"
        component={BrowserDemo}
        durationInFrames={DEMO_DURATION_FRAMES}
        fps={FPS}
        width={3840}
        height={2160}
        defaultProps={{ colorMode: 'light' }}
      />
      <Composition
        id="WinScene-9x16"
        component={BrowserDemo}
        durationInFrames={DEMO_DURATION_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ colorMode: 'light' }}
      />
      <Composition
        id="WinScene-9x16-4K"
        component={BrowserDemo}
        durationInFrames={DEMO_DURATION_FRAMES}
        fps={FPS}
        width={2160}
        height={3840}
        defaultProps={{ colorMode: 'light' }}
      />

      {/* Full Multi-App Workflow: Explorer + Start Search + Windows Terminal + Browser */}
      <Composition
        id="WinScene-Workflow-16x9"
        component={FullWorkflowDemo}
        durationInFrames={WORKFLOW_DURATION_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{ colorMode: 'dark' }}
      />
      <Composition
        id="WinScene-Workflow-9x16"
        component={FullWorkflowDemo}
        durationInFrames={WORKFLOW_DURATION_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ colorMode: 'dark' }}
      />

      {/* Window lifecycle showcase (open / minimize / restore / close) */}
      <Composition
        id="WinScene-WindowAnim"
        component={WindowAnimDemo}
        durationInFrames={WINDOW_ANIM_DURATION_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{}}
      />

      {/* Earlier step previews */}
      <Composition
        id="Step3-Typing"
        component={Step3Preview}
        durationInFrames={STEP3_DURATION_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{}}
      />
      <Composition
        id="Step2-Pointer"
        component={Step2Preview}
        durationInFrames={STEP2_DURATION_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{}}
      />
      <Composition
        id="Step1-Foundation"
        component={Step1Preview}
        durationInFrames={STEP1_DURATION_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{}}
      />

      {/* Repo promo assets (100% original vector art, safe for public docs) */}
      <Still
        id="Promo-HeroGrid"
        component={PromoHeroGrid}
        width={1920}
        height={1080}
      />
      <Still
        id="Promo-SocialPreview"
        component={PromoSocialPreview}
        width={1280}
        height={640}
      />
    </>
  );
};
