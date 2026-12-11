import { useEffect } from 'react';
import { mountTrackerEngine } from '../../engine/trackerEngine';
import BackgroundBubbles from './BackgroundBubbles';
import TopClockNamazBar from './TopClockNamazBar';
import BottomNav from './BottomNav';
import LockOverlay from '../common/LockOverlay';
import WelcomeOverlay from '../common/WelcomeOverlay';
import ModalContainer from '../common/ModalContainer';

export default function MainLayout() {
  useEffect(() => {
    const cleanup = mountTrackerEngine();
    return () => {
      cleanup();
    };
  }, []);

  return (
    <>
      <BackgroundBubbles />
      <TopClockNamazBar />
      <main id="app" />
      <BottomNav />
      <LockOverlay />
      <WelcomeOverlay />
      <ModalContainer />
    </>
  );
}
