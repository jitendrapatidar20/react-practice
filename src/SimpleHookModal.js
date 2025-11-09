import React,{useEffect,useState} from 'react';
import {
    ModalProvider,
    Modal,
    useModal,
    ModalTransition,
  } from 'react-simple-hook-modal';

  const SimpleHookModal = () => {

    const { isModalOpen, openModal, closeModal } = useModal();
  
    return (
      <>
        <button onClick={openModal}>Open</button>
        <Modal
          id="any-unique-identifier"
          isOpen={isModalOpen}
          transition={ModalTransition.BOTTOM_UP}
        >
          <button onClick={openModal}>Open</button>
        </Modal>
      </>
    );
  };
export default SimpleHookModal;
