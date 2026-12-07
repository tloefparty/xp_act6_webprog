import Modal from "./Modal";

export default function ConfirmDeleteModal({ onConfirm, onCancel }) {
  return (
    <Modal onClose={onCancel} maxWidth="max-w-[400px]">
      <div className="text-center">
        <h3 className="text-xl">⚠️ Confirm Deletion</h3>
        <p className="mb-6 mt-3.5 text-[0.92rem] text-ink-soft">
          Are you sure you want to remove this quest from the board? You can restore it anytime from the recovery drawer.
        </p>
        <div className="flex justify-center gap-2.5">
          <button onClick={onConfirm} className="cursor-pointer rounded-full bg-coral px-3.5 py-2 text-[0.82rem] font-bold text-white hover:brightness-110">
            Yes, Delete
          </button>
          <button onClick={onCancel} className="cursor-pointer rounded-full border-2 border-primary-deep bg-transparent px-3.5 py-2 text-[0.82rem] font-bold text-primary-deep">
            Cancel
          </button>
        </div>
      </div>
    </Modal>
  );
}
