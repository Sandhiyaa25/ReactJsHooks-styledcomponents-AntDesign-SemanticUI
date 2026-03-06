import React, { useMemo } from "react";
import { CheckCircleOutlined, WarningOutlined } from "@ant-design/icons";
import { useHospital } from "../context/HospitalContext";
import {
  AlertWrapper, AlertHeader, NoAlerts, AlertItem,
  AlertText, AlertMeta, ResolveBtn, ResolvedBadge, AlertCount,
} from "./AlertPanel.styles";

// AlertPanel – shows all alerts; useMemo recomputes only when alerts array changes
const AlertPanel = () => {
  const { alerts, resolveAlert } = useHospital();

  // useMemo – split into active vs resolved
  const { active, resolved } = useMemo(() => {
    console.log("[AlertPanel] useMemo – computing active alerts");
    return {
      active: alerts.filter((a) => !a.resolved),
      resolved: alerts.filter((a) => a.resolved),
    };
  }, [alerts]);

  return (
    <div>
      <AlertHeader>
        Active Alerts
        {active.length > 0 && <AlertCount>{active.length}</AlertCount>}
      </AlertHeader>

      <AlertWrapper>
        {active.length === 0 ? (
          <NoAlerts>
            <CheckCircleOutlined style={{ marginRight: 8, color: "#4caf50" }} />
            No active alerts — all patients stable
          </NoAlerts>
        ) : (
          active.map((alert) => (
            <AlertItem key={alert.id} $active>
              <WarningOutlined style={{ color: "#ff5252", fontSize: 16, flexShrink: 0, marginTop: 2 }} />
              <div style={{ flex: 1 }}>
                <AlertText>{alert.message}</AlertText>
                <AlertMeta>{alert.patientName}</AlertMeta>
              </div>
              <ResolveBtn onClick={() => resolveAlert(alert.id)}>
                Resolve
              </ResolveBtn>
            </AlertItem>
          ))
        )}

        {/* Show resolved alerts so user can see what "Mark Resolved" actually did */}
        {resolved.length > 0 && (
          <div style={{ marginTop: 12 }}>
            <div style={{ color: "#2a4a5a", fontSize: 11, letterSpacing: 1, marginBottom: 6 }}>
              RESOLVED ({resolved.length})
            </div>
            {resolved.map((alert) => (
              <AlertItem key={alert.id} $resolved>
                <CheckCircleOutlined style={{ color: "#4caf50", fontSize: 14, flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <AlertText $resolved>{alert.message}</AlertText>
                </div>
                <ResolvedBadge>Resolved</ResolvedBadge>
              </AlertItem>
            ))}
          </div>
        )}
      </AlertWrapper>
    </div>
  );
};

export default AlertPanel;