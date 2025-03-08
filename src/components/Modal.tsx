import React from 'react'

const Modal = ({
  selectedCard,
  closeModal,
}: {
  selectedCard: string | null
  closeModal: () => void
}) => {
  return (
    <div className={`modal ${selectedCard ? 'open' : ''}`}>
      <div className="modal-content">
        <span className="close" onClick={closeModal}>
          &times;
        </span>
        <p>{selectedCard}</p>
      </div>
    </div>
  )
}

export default Modal
