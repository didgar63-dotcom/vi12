'use client';
import { ReactNode } from 'react';

export default function Modal({ open, onClose, children }: { open: boolean, onClose: ()=>void, children: ReactNode }){
  if(!open) return null;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e)=>e.stopPropagation()} role="dialog" aria-modal="true">
        <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        <div className="modal-content">{children}</div>
      </div>
    </div>
  );
}
