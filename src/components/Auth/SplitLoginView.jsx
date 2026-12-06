import React from 'react';
import LoginModal from './LoginModal';

export default function SplitLoginView({ onClose }) {
  return <LoginModal isOpen={true} onClose={onClose || (() => {})} />;
}
