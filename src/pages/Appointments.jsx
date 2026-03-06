import React, { useState, useEffect, useCallback } from "react";
import { Calendar, Tooltip } from "antd";
import { CloseOutlined, CalendarOutlined, ClockCircleOutlined, UserOutlined, MedicineBoxOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import { useHospital } from "../context/HospitalContext";
import {
  PageWrapper, PageTitle, Layout, CalendarWrapper, SidePanel, Panel, PanelTitle,
  FormGroup, StyledSelect, StyledInput, SubmitBtn, ApptItem, CancelBtn,
  DuplicateMsg, SuccessMsg,
} from "./Appointments.styles";

// Appointments – Calendar with add/cancel, duplicate blocking
// useState – selected date, form fields, feedback messages
// useEffect – clear feedback when date changes
// useCallback – memoize handlers
const Appointments = () => {
  const { patients, appointments, addAppointment, cancelAppointment } = useHospital();
  const [selectedDate, setSelectedDate] = useState(dayjs().format("YYYY-MM-DD"));
  const [selectedPatientId, setSelectedPatientId] = useState("");
  const [selectedTime, setSelectedTime] = useState("09:00");
  const [selectedType, setSelectedType] = useState("Checkup");
  const [feedback, setFeedback] = useState({ type: "", msg: "" }); // type: "success" | "duplicate"

  // useEffect – clear feedback message when user picks a different date
  useEffect(() => {
    console.log("[Appointments] useEffect – selected date changed to:", selectedDate);
    setFeedback({ type: "", msg: "" });
  }, [selectedDate]);

  const handleCalendarSelect = useCallback((date) => {
    setSelectedDate(date.format("YYYY-MM-DD"));
  }, []);

  const handleAddAppointment = useCallback(() => {
    if (!selectedPatientId) {
      setFeedback({ type: "duplicate", msg: "Please select a patient first." });
      return;
    }
    const patient = patients.find((p) => p.id === Number(selectedPatientId));
    if (!patient) return;

    // Check for duplicate before calling context (UI-level guard)
    const isDuplicate = appointments.some(
      (a) => a.patientId === patient.id && a.date === selectedDate && a.time === selectedTime
    );
    if (isDuplicate) {
      setFeedback({ type: "duplicate", msg: `${patient.name} already has a ${selectedTime} appointment on ${selectedDate}.` });
      console.warn("[Appointments] Duplicate blocked in UI layer");
      return;
    }

    const newAppt = {
      id: Date.now(),
      patientId: patient.id,
      patientName: patient.name,
      date: selectedDate,
      time: selectedTime,
      doctor: `Dr. ${patient.username}`,
      type: selectedType,
    };

    addAppointment(newAppt);
    setFeedback({ type: "success", msg: `Appointment booked for ${patient.name} at ${selectedTime}` });
    setSelectedPatientId("");
    console.log("[Appointments] New appointment created:", newAppt);
  }, [selectedPatientId, selectedDate, selectedTime, selectedType, patients, appointments, addAppointment]);

  const handleCancel = useCallback((id) => {
    console.log("[Appointments] useCallback – cancelAppointment", id);
    cancelAppointment(id);
  }, [cancelAppointment]);

  // Appointments for the currently selected date
  const dateAppointments = appointments.filter((a) => a.date === selectedDate);

  return (
    <PageWrapper>
      <PageTitle>Appointment Calendar</PageTitle>
      <Layout>
        {/* ── Calendar ──────────────────────────────────────────────── */}
        <CalendarWrapper>
          <Calendar
            fullscreen={false}
            onSelect={handleCalendarSelect}
            cellRender={(date) => {
              const d = date.format("YYYY-MM-DD");
              const count = appointments.filter((a) => a.date === d).length;
              return count > 0 ? (
                <div style={{
                  background: "rgba(0,229,255,0.18)", borderRadius: 3,
                  fontSize: 9, textAlign: "center", color: "#00e5ff", lineHeight: "14px",
                  fontFamily: "Orbitron, sans-serif",
                }}>
                  {count}
                </div>
              ) : null;
            }}
          />
        </CalendarWrapper>

        {/* ── Side Panel ─────────────────────────────────────────────── */}
        <SidePanel>
          {/* Add Appointment Form */}
          <Panel>
            <PanelTitle>
              <CalendarOutlined style={{ marginRight: 8 }} />
              Add Appointment
            </PanelTitle>
            <FormGroup>
              <StyledSelect value={selectedPatientId} onChange={(e) => setSelectedPatientId(e.target.value)}>
                <option value="">— Select Patient —</option>
                {patients.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </StyledSelect>

              {/* type="time" with color-scheme:dark fixes the black clock icon */}
              <StyledInput
                type="time"
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
              />

              <StyledSelect value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
                <option value="Checkup">Checkup</option>
                <option value="Follow-up">Follow-up</option>
                <option value="Emergency">Emergency</option>
                <option value="Consultation">Consultation</option>
              </StyledSelect>

              <SubmitBtn onClick={handleAddAppointment}>Book Appointment</SubmitBtn>

              {feedback.type === "success" && <SuccessMsg>{feedback.msg}</SuccessMsg>}
              {feedback.type === "duplicate" && <DuplicateMsg>⚠ {feedback.msg}</DuplicateMsg>}
            </FormGroup>
          </Panel>

          {/* Appointments list for selected date */}
          <Panel>
            <PanelTitle>
              <ClockCircleOutlined style={{ marginRight: 8 }} />
              {selectedDate}
              <span style={{ color: "#4a7a8a", fontFamily: "Rajdhani", fontWeight: 400, marginLeft: 8 }}>
                ({dateAppointments.length})
              </span>
            </PanelTitle>

            {dateAppointments.length === 0 ? (
              <p style={{ color: "#2a4a5a", fontSize: 13 }}>No appointments on this date.</p>
            ) : (
              dateAppointments.map((a) => (
                <ApptItem key={a.id}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 3 }}>
                      <UserOutlined style={{ color: "#00e5ff", fontSize: 11 }} />
                      <strong style={{ color: "#e0f7fa", fontSize: 13 }}>{a.patientName}</strong>
                    </div>
                    <div style={{ color: "#7ecfdf", fontSize: 12, marginBottom: 2 }}>
                      <ClockCircleOutlined style={{ marginRight: 4 }} />{a.time}
                      <span style={{ margin: "0 6px", color: "#2a4a5a" }}>·</span>
                      <MedicineBoxOutlined style={{ marginRight: 4 }} />{a.type}
                    </div>
                    <div style={{ color: "#4a7a8a", fontSize: 11 }}>{a.doctor}</div>
                  </div>
                  <Tooltip title="Cancel appointment">
                    <CancelBtn onClick={() => handleCancel(a.id)}>
                      <CloseOutlined style={{ fontSize: 9 }} />
                    </CancelBtn>
                  </Tooltip>
                </ApptItem>
              ))
            )}
          </Panel>
        </SidePanel>
      </Layout>
    </PageWrapper>
  );
};

export default Appointments;