import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";

const ConfirmContext = createContext(null);

export const ConfirmProvider = ({ children }) => {
    const confirmBtnRef = useRef(null);

    const [state, setState] = useState({
        message: "",
        resolve: null,
        show: false,
    });

    const confirm = useCallback((message) => {
        return new Promise((resolve) => {
        setState({
            message,
            resolve,
            show: true,
        });
        });
    }, []);

    const close = useCallback((result) => {
        state.resolve?.(result);
        setState((prev) => ({ ...prev, show: false }));
    }, [state.resolve]);

    const contextValue = useMemo(() => ({ confirm }), [confirm]);

  return (
    <ConfirmContext.Provider value={contextValue}>
        {children}

        {state.show && (
            <div
            className="modal custom-modal show d-block"
            style={{ background: "rgba(0,0,0,0.5)" }}
            >
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">

                <div className="modal-header">
                    <h5 className="modal-title">Confirm Action</h5>
                    <button className="btn-close" onClick={() => close(false)} />
                </div>

                <div className="modal-body">
                    <p className="text-dark">{state.message}</p>
                </div>

                <div className="modal-footer">
                    <button className="btn btn-secondary" onClick={() => close(false)}>
                    Cancel
                    </button>
                    <button
                    ref={confirmBtnRef}
                    className="btn btn-danger"
                    onClick={() => close(true)}
                    autoFocus
                    >
                    Yes, Confirm
                    </button>
                </div>

                </div>
            </div>
            </div>
        )}
    </ConfirmContext.Provider>
  );
};

export const useConfirmAlert = () => {
    const ctx = useContext(ConfirmContext);
    if (!ctx) {
        throw new Error("useConfirm must be used inside ConfirmProvider");
    }
    return ctx;
};
