import Modal from './Modal.jsx';
import Button from './Button.jsx';

// "Are you sure?" dialog. Cancel comes first so it gets the focus,
// which means pressing Enter by accident does not delete anything.
const ConfirmDialog = ({
  title,
  message,
  confirmLabel = 'Delete',
  busyLabel = 'Deleting…',
  busy = false,
  onConfirm,
  onCancel,
}) => (
  <Modal title={title} size="sm" onClose={onCancel}>
    <p className="confirm__message">{message}</p>
    <div className="modal__actions">
      <Button variant="secondary" onClick={onCancel} disabled={busy}>
        Cancel
      </Button>
      <Button variant="danger" onClick={onConfirm} disabled={busy}>
        {busy ? busyLabel : confirmLabel}
      </Button>
    </div>
  </Modal>
);

export default ConfirmDialog;
