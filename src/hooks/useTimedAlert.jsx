import { useState } from "react";

const useTimedAlert = (initialDuration = 3000) => {
  const [alerts, setAlerts] = useState([]);

  const hideAlert = (id) => {
    setAlerts(prev =>
      prev.map(a =>
        a.id === id ? { ...a, visible: false } : a
      )
    );

    setTimeout(() => {
      setAlerts(prev => prev.filter(a => a.id !== id));
    }, 400);
  };

  const showAlert = (message, type, duration = initialDuration) => {
    const id = Date.now() + Math.random();

    setAlerts(prev => [...prev, { id, message, visible: true, type }]);

    setTimeout(() => hideAlert(id), duration);
  };

  const alertElement = (
    <div className="alert-stack-container">
        {alerts.map((alert, index) => (
          <div
            key={alert.id}
            className={`alert alert-${alert.type} alert-dismissible show alert-centered-bottom ${alert.visible ? "animated fadeInUp1" : "animated fadeOutDown2"}`}
            style={{
                bottom: `${20 + index * 70}px`,
                position: "fixed",
                minWidth: "300px",
                zIndex: 2000,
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
  );

  return { showAlert, alertElement };
};

export default useTimedAlert;