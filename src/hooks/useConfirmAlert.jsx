import { useEffect, useRef, useState } from "react";

const useConfirmAlert = () => {

    const confirmBtnRef = useRef(null);
    const [confirmState, setConfirmState] = useState({
        message: "",
        resolve: null,
        show: false,
    });

    const confirm = (message) => {
        return new Promise((resolve) => {
            setConfirmState({
                message,
                resolve,
                show: true,
            });
        });
    };

    useEffect(() => {
        if (confirmState.show && confirmBtnRef.current) {
            confirmBtnRef.current.focus();
        }
    }, [confirmState.show]);

    const handleConfirm = () => {
        confirmState.resolve(true);
        setConfirmState((prev) => ({ ...prev, show: false }));
    };

    const handleCancel = () => {
        confirmState.resolve(false);
        setConfirmState((prev) => ({ ...prev, show: false }));
    };

    const handleKeyDown = (e) => {
        if (e.key === "Escape") {
            handleCancel();
        }
    };

    const confirmModal = (
        <div
            className={`modal custom-modal ${confirmState.show ? "show d-block" : ""}`}
            style={{ background: "rgba(0,0,0,0.5)" }}
            onKeyDown={handleKeyDown}
        >
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">

                <div className="modal-header">
                    <h5 className="modal-title">Confirm Action</h5>
                    <button
                    type="button"
                    className="btn-close"
                    onClick={handleCancel}
                    ></button>
                </div>

                <div className="modal-body">
                    <p className="text-dark">{confirmState.message}</p>
                </div>

                <div className="modal-footer">
                    <button className="btn btn-secondary" onClick={handleCancel}>
                    Cancel
                    </button>
                    <button className="btn btn-danger" onClick={handleConfirm} ref={confirmBtnRef} autoFocus>
                    Yes, Confirm
                    </button>
                </div>

                </div>
            </div>
        </div>
    );

    return { confirm, confirmModal };
};

export default useConfirmAlert;