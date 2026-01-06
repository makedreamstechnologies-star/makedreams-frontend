import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const AlertContext = createContext(null);

export const AlertProvider = ({ children }) => {
    const [alerts, setAlerts] = useState([]);
    const isMobile = window.innerWidth <= 490;

    const hideAlert = useCallback((id) => {
        setAlerts(prev =>
            prev.map(a =>
            a.id === id ? { ...a, visible: false } : a
            )
        );

        setTimeout(() => {
            setAlerts(prev => prev.filter(a => a.id !== id));
        }, 400);
    }, []);

    const showAlert = useCallback((message, type, duration = 3000) => {
        const id = Date.now() + Math.random();

        setAlerts(prev => [...prev, { id, message, visible: true, type }]);

        setTimeout(() => hideAlert(id), duration);
    }, [hideAlert]);

    const contextValue = useMemo(() => ({ showAlert }), [showAlert]);

  return (
    <AlertContext.Provider value={contextValue}>
        {children}
        <div className="alert-stack-container d-flex justify-content-center aliign-items-center">
            {alerts.map((alert, index) => (
            <div
                key={alert.id}
                className={`alert alert-${alert.type} alert-dismissible ${alert.visible ? "animated fadeInUp1" : "animated fadeOutDown2"}`}
                style={{
                    bottom: `${(isMobile ? 80 : 20) + index * 70}px`,
                    // display: "flex",
                    // justifyContent: "center",
                    position: "fixed",
                    // left: "50%",
                    // transform: "translateX(-50%)",
                    minWidth: "300px",
                    zIndex: 998,
                }}
                role="alert"
            >
                {alert.message}
                <button
                    type="button"
                    className="btn-close mt-1"
                    onClick={() =>
                    hideAlert(alert.id)
                    }
                ></button>
            </div>
            ))}
        </div>
    </AlertContext.Provider>
  )
}

// export const useTimedAlert = () => useContext(AlertContext);
export const useTimedAlert = () => {
    const ctx = useContext(AlertContext);
    if (!ctx) {
        throw new Error("useTimedAlert must be used within AlertProvider");
    }
    return ctx;
};