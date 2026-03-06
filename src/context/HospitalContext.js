import React, { createContext, useState, useEffect, useContext, useCallback, useRef } from "react";
import { fetchPatients } from "../api/api";

export const HospitalContext = createContext(null);

// ── localStorage helpers ──────────────────────────────────────────────────────

// Loads manually added patients (survives refresh, not from API)
const loadCustomPatients = () => {
  try {
    const saved = localStorage.getItem("medicommand_custom_patients");
    return saved ? JSON.parse(saved) : [];
  } catch { return []; }
};

// Saves only the custom (non-API) patients back to localStorage
const persistCustomPatients = (allPatients, apiPatientIds) => {
  try {
    const customOnly = allPatients.filter((p) => !apiPatientIds.includes(p.id));
    localStorage.setItem("medicommand_custom_patients", JSON.stringify(customOnly));
    console.log("[Context] Custom patients persisted to localStorage:", customOnly.length);
  } catch { /* silent */ }
};

const loadSavedAppointments = () => {
  try {
    const saved = localStorage.getItem("medicommand_appointments");
    return saved ? JSON.parse(saved) : null;
  } catch { return null; }
};

// ── Provider ──────────────────────────────────────────────────────────────────
export const HospitalProvider = ({ children }) => {
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  // useRef – stores the set of API patient IDs so we can distinguish
  // API patients from manually added patients when persisting to localStorage
  const apiPatientIdsRef = useRef([]);

  // useEffect – on mount: fetch API patients, merge with saved custom patients
  useEffect(() => {
    const loadData = async () => {
      try {
        const apiData = await fetchPatients();

        // Track which IDs came from the API
        apiPatientIdsRef.current = apiData.map((p) => p.id);

        // Merge: custom patients prepended so they appear at top of list
        const customPatients = loadCustomPatients();
        const merged = [...customPatients, ...apiData];
        setPatients(merged);

        // Appointments: prefer localStorage (user may have added/cancelled)
        const savedAppts = loadSavedAppointments();
        if (savedAppts) {
          setAppointments(savedAppts);
          console.log("[Context] useEffect – Loaded appointments from localStorage:", savedAppts.length);
        } else {
          const allAppts = apiData.flatMap((p) =>
            p.appointments.map((a) => ({ ...a, patientId: p.id, patientName: p.name }))
          );
          setAppointments(allAppts);
        }

        // Alerts: derive from merged patient list
        const allAlerts = merged.flatMap((p) =>
          (p.alerts || []).map((a) => ({ ...a, patientId: p.id, patientName: p.name }))
        );
        setAlerts(allAlerts);

        console.log(
          `[Context] useEffect – Loaded ${apiData.length} API patients + ${customPatients.length} custom patients`
        );
      } catch (err) {
        console.error("[Context] Failed to load patients", err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // useEffect – persist custom patients whenever the patients list changes
  // Only custom (non-API) patients are saved — API patients are always re-fetched
  useEffect(() => {
    if (apiPatientIdsRef.current.length > 0) {
      persistCustomPatients(patients, apiPatientIdsRef.current);
    }
  }, [patients]);

  // useEffect – persist appointments whenever they change
  useEffect(() => {
    if (appointments.length > 0) {
      localStorage.setItem("medicommand_appointments", JSON.stringify(appointments));
    }
  }, [appointments]);

  // ── Actions ──────────────────────────────────────────────────────────────────

  const updateHealthStatus = useCallback((patientId, newStatus) => {
    console.log("[Context] useCallback – updateHealthStatus", patientId, newStatus);
    setPatients((prev) =>
      prev.map((p) => {
        if (p.id !== patientId) return p;
        if (newStatus === "Critical") {
          setAlerts((a) => [...a, {
            id: Date.now(),
            patientId,
            patientName: p.name,
            message: `${p.name} requires immediate attention — Critical condition`,
            resolved: false,
          }]);
        }
        return { ...p, healthStatus: newStatus };
      })
    );
  }, []);

  const updateAdmissionStatus = useCallback((patientId, newStatus) => {
    console.log("[Context] useCallback – updateAdmissionStatus", patientId, newStatus);
    setPatients((prev) =>
      prev.map((p) => p.id === patientId ? { ...p, admissionStatus: newStatus } : p)
    );
  }, []);

  const dischargePatient = useCallback((patientId) => {
    console.log("[Context] useCallback – dischargePatient", patientId);
    setPatients((prev) =>
      prev.map((p) =>
        p.id === patientId ? { ...p, admissionStatus: "Discharged", healthStatus: "Stable" } : p
      )
    );
  }, []);

  const resolveAlert = useCallback((alertId) => {
    console.log("[Context] useCallback – resolveAlert", alertId);
    setAlerts((prev) => prev.map((a) => a.id === alertId ? { ...a, resolved: true } : a));
  }, []);

  // Blocks duplicate appointments (same patient + date + time)
  const addAppointment = useCallback((appointment) => {
    console.log("[Context] useCallback – addAppointment", appointment);
    setAppointments((prev) => {
      const duplicate = prev.find(
        (a) =>
          a.patientId === appointment.patientId &&
          a.date === appointment.date &&
          a.time === appointment.time
      );
      if (duplicate) {
        console.warn("[Context] Duplicate appointment blocked");
        return prev;
      }
      return [...prev, appointment];
    });
  }, []);

  const cancelAppointment = useCallback((appointmentId) => {
    console.log("[Context] useCallback – cancelAppointment", appointmentId);
    setAppointments((prev) => {
      const updated = prev.filter((a) => a.id !== appointmentId);
      localStorage.setItem("medicommand_appointments", JSON.stringify(updated));
      return updated;
    });
  }, []);

  // addPatient – creates new patient, saves to localStorage via the patients useEffect
  const addPatient = useCallback((formData) => {
    console.log("[Context] useCallback – addPatient", formData);
    const newPatient = {
      id: Date.now(),                  // unique id — won't clash with API ids (1–10)
      name: formData.name,
      email: `${formData.name.toLowerCase().replace(/\s/g, ".")}@hospital.com`,
      phone: "N/A",
      username: formData.name.split(" ")[0].toLowerCase(),
      address: { city: formData.city || "Unknown" },
      company: { name: "Walk-in" },
      hospital: formData.hospital,
      healthStatus: formData.healthStatus || "Stable",
      admissionStatus: formData.admissionStatus || "Admitted",
      alerts: [],
      appointments: [],
    };

    // Prepend so new patient appears at the top of the table
    setPatients((prev) => [newPatient, ...prev]);

    // Auto-alert if admitted as Critical
    if (newPatient.healthStatus === "Critical") {
      setAlerts((prev) => [...prev, {
        id: Date.now() + 1,
        patientId: newPatient.id,
        patientName: newPatient.name,
        message: `${newPatient.name} requires immediate attention — Critical condition`,
        resolved: false,
      }]);
    }
  }, []);

  return (
    <HospitalContext.Provider value={{
      patients, appointments, alerts, loading,
      updateHealthStatus, updateAdmissionStatus, dischargePatient,
      resolveAlert, addAppointment, cancelAppointment, addPatient,
    }}>
      {children}
    </HospitalContext.Provider>
  );
};

// ── Custom Hook ───────────────────────────────────────────────────────────────
export const useHospital = () => {
  const ctx = useContext(HospitalContext);
  if (!ctx) throw new Error("useHospital must be used inside HospitalProvider");
  return ctx;
};