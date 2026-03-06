import React, { useMemo, useState } from "react";
import { Progress, Spin } from "antd";
import { UserOutlined, CalendarOutlined, MedicineBoxOutlined, AlertOutlined, PlusOutlined, CloseOutlined } from "@ant-design/icons";
import { useHospital } from "../context/HospitalContext";
import AlertPanel from "../components/AlertPanel";
import {
  PageWrapper, PageTitle, PageSubtitle,
  StatsGrid, StatCard, StatIcon, StatValue, StatLabel,
  SectionGrid, Panel, PanelTitle, ProgressLabel, AddPatientBtn,
  ModalOverlay, ModalBox, ModalHeader, ModalTitle, ModalCloseBtn,
  ModalBody, ModalField, FieldLabel, FieldInput, FieldSelect,
  ModalFooter, CancelModalBtn, ConfirmModalBtn, ValidationMsg, ProgressRow,
} from "./Dashboard.styles";

const HOSPITALS = [
  "City General Hospital", "St. Mary Medical Center",
  "Riverside Health", "Metro Care Hospital", "Sunrise Clinic",
];

const EMPTY_FORM = {
  name: "", city: "", hospital: HOSPITALS[0],
  healthStatus: "Stable", admissionStatus: "Admitted",
};

// Dashboard – Hospital command center overview
// useMemo   – compute stats only when patients/appointments change
// useState  – modal open state + form fields
const Dashboard = () => {
  const { patients, appointments, loading, addPatient } = useHospital();
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [nameError, setNameError] = useState("");

  // useMemo – derive live statistics from patients array
  const stats = useMemo(() => {
    console.log("[Dashboard] useMemo – computing stats from patients");
    const total       = patients.length;
    const critical    = patients.filter((p) => p.healthStatus === "Critical").length;
    const admitted    = patients.filter((p) => p.admissionStatus === "Admitted").length;
    const stable      = patients.filter((p) => p.healthStatus === "Stable").length;
    const observation = patients.filter((p) => p.healthStatus === "Observation").length;
    const bedOccupancy = total > 0 ? Math.round((admitted / total) * 100) : 0;
    return { total, critical, admitted, stable, observation, bedOccupancy };
  }, [patients]);

  // useMemo – count today's appointments
  const todayAppointments = useMemo(() => {
    const today = new Date().toISOString().split("T")[0];
    return appointments.filter((a) => a.date === today).length;
  }, [appointments]);

  const openModal  = () => { setForm(EMPTY_FORM); setNameError(""); setModalOpen(true); };
  const closeModal = () => setModalOpen(false);

  const handleField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key === "name") setNameError("");
  };

  const handleAddPatient = () => {
    // if (!form.name.trim()) {
    //   setNameError("Full name is required.");
    //   return;
    // }
    if (!form.name.trim() || form.name.trim().length < 3) {
  setNameError("Name must be at least 3 characters.");
  return;
}
    addPatient(form);
    closeModal();
  };

  if (loading) {
    return (
      <PageWrapper>
        <Spin size="large" description="Loading Please Wait..." />
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <PageTitle>MediCommand</PageTitle>
      <PageSubtitle>Smart Hospital Operations Dashboard</PageSubtitle>

      {/* ── Stat Cards ─────────────────────────────────────────────── */}
      <StatsGrid>
        <StatCard>
          <StatIcon $color="#00e5ff"><UserOutlined /></StatIcon>
          <StatLabel>Total Patients</StatLabel>
          <StatValue>{stats.total}</StatValue>
        </StatCard>
        <StatCard>
          <StatIcon $color="#a78bfa"><CalendarOutlined /></StatIcon>
          <StatLabel>Today's Appointments</StatLabel>
          <StatValue>{todayAppointments}</StatValue>
        </StatCard>
        <StatCard>
          <StatIcon $color="#34d399"><MedicineBoxOutlined /></StatIcon>
          <StatLabel>Admitted</StatLabel>
          <StatValue>{stats.admitted}</StatValue>
        </StatCard>
        <StatCard $critical>
          <StatIcon $color="#ff5252"><AlertOutlined /></StatIcon>
          <StatLabel>Critical</StatLabel>
          <StatValue $critical>{stats.critical}</StatValue>
        </StatCard>
      </StatsGrid>

      <AddPatientBtn onClick={openModal}>
        <PlusOutlined /> Add New Patient
      </AddPatientBtn>

      <SectionGrid>
        {/* ── Bed Occupancy ──────────────────────────────────────────── */}
        <Panel>
          <PanelTitle>Bed Occupancy & Health Status</PanelTitle>
          <ProgressLabel>
            <span>Bed Occupancy (Admitted / Total)</span>
            <span>{stats.bedOccupancy}%</span>
          </ProgressLabel>
          <ProgressRow $mb="20">
            <Progress percent={stats.bedOccupancy} strokeColor={{ "0%": "#00e5ff", "100%": "#0072ff" }}
              railColor="rgba(0,229,255,0.1)" />
          </ProgressRow>
          <ProgressLabel><span>Stable</span><span>{stats.stable}</span></ProgressLabel>
          <ProgressRow $mb="12">
            <Progress percent={stats.total ? Math.round((stats.stable / stats.total) * 100) : 0}
              strokeColor="#4caf50" railColor="rgba(76,175,80,0.1)" />
          </ProgressRow>
          <ProgressLabel><span>Observation</span><span>{stats.observation}</span></ProgressLabel>
          <ProgressRow $mb="12">
            <Progress percent={stats.total ? Math.round((stats.observation / stats.total) * 100) : 0}
              strokeColor="#ffc107" railColor="rgba(255,193,7,0.1)" />
          </ProgressRow>
          <ProgressLabel><span>Critical</span><span>{stats.critical}</span></ProgressLabel>
          <Progress percent={stats.total ? Math.round((stats.critical / stats.total) * 100) : 0}
            strokeColor="#ff5252" railColor="rgba(255,82,82,0.1)" />
        </Panel>

        {/* ── Alert Panel ────────────────────────────────────────────── */}
        <Panel>
          <AlertPanel />
        </Panel>
      </SectionGrid>

      {/* ── Custom Add Patient Modal ──────────────────────────────────    */}
      {modalOpen && (
        <ModalOverlay onClick={closeModal}>
          <ModalBox onClick={(e) => e.stopPropagation()}>

            <ModalHeader>
              <ModalTitle>Add New Patient</ModalTitle>
              <ModalCloseBtn onClick={closeModal}>
                <CloseOutlined />
              </ModalCloseBtn>
            </ModalHeader>

            <ModalBody>
              <ModalField>
                <FieldLabel>Full Name *</FieldLabel>
                <FieldInput
                  placeholder="e.g. Sarah Johnson"
                  value={form.name}
                  onChange={(e) => handleField("name", e.target.value)}
                />
                {nameError && <ValidationMsg>{nameError}</ValidationMsg>}
              </ModalField>

              <ModalField>
                <FieldLabel>City</FieldLabel>
                <FieldInput
                  placeholder="e.g. Chennai"
                  value={form.city}
                  onChange={(e) => handleField("city", e.target.value)}
                />
              </ModalField>

              <ModalField>
                <FieldLabel>Hospital</FieldLabel>
                <FieldSelect value={form.hospital} onChange={(e) => handleField("hospital", e.target.value)}>
                  {HOSPITALS.map((h) => <option key={h} value={h}>{h}</option>)}
                </FieldSelect>
              </ModalField>

              <ModalField>
                <FieldLabel>Health Status</FieldLabel>
                <FieldSelect value={form.healthStatus} onChange={(e) => handleField("healthStatus", e.target.value)}>
                  <option value="Stable">Stable</option>
                  <option value="Observation">Observation</option>
                  <option value="Critical">Critical</option>
                </FieldSelect>
              </ModalField>

              <ModalField>
                <FieldLabel>Admission Status</FieldLabel>
                <FieldSelect value={form.admissionStatus} onChange={(e) => handleField("admissionStatus", e.target.value)}>
                  <option value="Admitted">Admitted</option>
                  <option value="Outpatient">Outpatient</option>
                </FieldSelect>
              </ModalField>
            </ModalBody>

            <ModalFooter>
              <CancelModalBtn onClick={closeModal}>Cancel</CancelModalBtn>
              <ConfirmModalBtn onClick={handleAddPatient} disabled={!form.name.trim()}>
                Add Patient
              </ConfirmModalBtn>
            </ModalFooter>

          </ModalBox>
        </ModalOverlay>
      )}
    </PageWrapper>
  );
};

export default Dashboard;