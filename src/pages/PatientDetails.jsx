import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Tabs, Tag } from "antd";
import { Label, Message, Icon } from "semantic-ui-react";
import { useHospital } from "../context/HospitalContext";
import {
  PageWrapper, BackBtn, PatientHeader, Avatar, PatientName, PatientSub,
  TabsWrapper, InfoRow, InfoItem, InfoLabel, InfoValue,
} from "./PatientDetails.styles";

const STATUS_COLORS = { Stable: "green", Observation: "yellow", Critical: "red" };

// PatientDetails – detailed view for a single patient
// useNavigate – go back to patients list
// useContext (via useHospital) – access patient data globally
const PatientDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { patients, appointments, alerts, resolveAlert } = useHospital();

  console.log("[PatientDetails] useNavigate + useContext – rendering for patient id:", id);

  const patient = patients.find((p) => p.id === Number(id));
  if (!patient) {
    return (
      <PageWrapper>
        <BackBtn onClick={() => navigate("/patients")}>← Back</BackBtn>
        <p style={{ color: "#ff5252" }}>Patient not found.</p>
      </PageWrapper>
    );
  }

  const patientAppointments = appointments.filter((a) => a.patientId === patient.id);
  const patientAlerts = alerts.filter((a) => a.patientId === patient.id);

  const tabItems = [
    {
      key: "profile",
      label: "Profile",
      children: (
        <InfoRow>
          <InfoItem><InfoLabel>Full Name</InfoLabel><InfoValue>{patient.name}</InfoValue></InfoItem>
          <InfoItem><InfoLabel>Email</InfoLabel><InfoValue>{patient.email}</InfoValue></InfoItem>
          <InfoItem><InfoLabel>Phone</InfoLabel><InfoValue>{patient.phone}</InfoValue></InfoItem>
          <InfoItem><InfoLabel>City</InfoLabel><InfoValue>{patient.address?.city}</InfoValue></InfoItem>
          <InfoItem><InfoLabel>Hospital</InfoLabel><InfoValue>{patient.hospital}</InfoValue></InfoItem>
          <InfoItem>
            <InfoLabel>Health Status</InfoLabel>
            <Label size="small" color={STATUS_COLORS[patient.healthStatus] || "grey"}>
              {patient.healthStatus}
            </Label>
          </InfoItem>
          <InfoItem><InfoLabel>Admission</InfoLabel><InfoValue>{patient.admissionStatus}</InfoValue></InfoItem>
          <InfoItem><InfoLabel>Company</InfoLabel><InfoValue>{patient.company?.name}</InfoValue></InfoItem>
        </InfoRow>
      ),
    },
    {
      key: "appointments",
      label: `Appointments (${patientAppointments.length})`,
      children: patientAppointments.length === 0 ? (
        <p style={{ color: "#4a7a8a" }}>No appointments scheduled.</p>
      ) : (
        patientAppointments.map((appt) => (
          <InfoRow key={appt.id} style={{ marginBottom: 10 }}>
            <InfoItem><InfoLabel>Date</InfoLabel><InfoValue>{appt.date}</InfoValue></InfoItem>
            <InfoItem><InfoLabel>Time</InfoLabel><InfoValue>{appt.time}</InfoValue></InfoItem>
            <InfoItem><InfoLabel>Doctor</InfoLabel><InfoValue>{appt.doctor}</InfoValue></InfoItem>
            <InfoItem><InfoLabel>Type</InfoLabel><InfoValue>{appt.type}</InfoValue></InfoItem>
          </InfoRow>
        ))
      ),
    },
    {
      key: "alerts",
      label: `Alerts (${patientAlerts.filter((a) => !a.resolved).length} active)`,
      children: patientAlerts.length === 0 ? (
        <p style={{ color: "#4caf50" }}>✔️ No alerts for this patient.</p>
      ) : (
        patientAlerts.map((alert) => (
          <Message
            key={alert.id}
            negative={!alert.resolved}
            positive={alert.resolved}
            style={{ marginBottom: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}
          >
            <div>
              <Icon name={alert.resolved ? "check circle" : "warning sign"} />
              {alert.message}
              {alert.resolved && <Tag color="green" style={{ marginLeft: 8 }}>Resolved</Tag>}
            </div>
            {!alert.resolved && (
              <button
                onClick={() => resolveAlert(alert.id)}
                style={{ marginLeft: 10, cursor: "pointer", padding: "2px 10px", borderRadius: 4,
                  background: "transparent", border: "1px solid #00e5ff", color: "#00e5ff", fontSize: 11 }}
              >
                Resolve
              </button>
            )}
          </Message>
        ))
      ),
    },
  ];

  return (
    <PageWrapper>
      <BackBtn onClick={() => navigate("/patients")}>← Back to Patients</BackBtn>
      <PatientHeader>
        <Avatar>{patient.name.charAt(0)}</Avatar>
        <div>
          <PatientName>{patient.name}</PatientName>
          <PatientSub>{patient.hospital} · {patient.address?.city}</PatientSub>
        </div>
      </PatientHeader>
      <TabsWrapper>
        <Tabs items={tabItems} />
      </TabsWrapper>
    </PageWrapper>
  );
};

export default PatientDetails;