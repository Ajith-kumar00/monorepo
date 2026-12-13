import { useContext } from 'react';
import { ShellBridgeContext } from '../shell/ShellBridge';

export function useShellBridge() {
  const context = useContext(ShellBridgeContext);
  if (!context) {
    throw new Error('useShellBridge must be used inside ShellBridgeProvider');
  }
  return context;
}
