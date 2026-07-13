import { RoughBox } from './Sketchy';

function Modal({ onClose, children }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <RoughBox
        className="modal-content"
        stroke="#1f2933"
        strokeWidth={2.4}
        roughness={2.2}
        seed={99}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </RoughBox>
    </div>
  );
}

export default Modal;
