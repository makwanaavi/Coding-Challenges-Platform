import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Confetti from 'react-confetti';
import { RootState } from '../../store';
import { stopConfetti } from '../../store/slices/gameSlice';

const ConfettiAnimation: React.FC = () => {
  const dispatch = useDispatch();
  const { confettiActive } = useSelector((state: RootState) => state.game);

  useEffect(() => {
    if (confettiActive) {
      const timer = setTimeout(() => {
        dispatch(stopConfetti());
      }, 5000);
      
      return () => clearTimeout(timer);
    }
  }, [confettiActive, dispatch]);

  if (!confettiActive) return null;

  return (
    <Confetti
      width={window.innerWidth}
      height={window.innerHeight}
      recycle={false}
      numberOfPieces={200}
      gravity={0.3}
      colors={['#8B5CF6', '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#EC4899']}
    />
  );
};

export default ConfettiAnimation;