import React, { useState, useCallback, useMemo } from "react";
import { Table, Select, Tooltip, Tag } from "antd";
import { EyeOutlined, LoginOutlined, UserSwitchOutlined, LogoutOutlined, BellOutlined } from "@ant-design/icons";
import { Label } from "semantic-ui-react";
import { useNavigate } from "react-router-dom";
import { useHospital } from "../context/HospitalContext";
import SearchBar from "../components/SearchBar";
import { PageWrapper, PageTitle, TableWrapper, ActionGroup, ActionBtn, StatsRow, QuickStat } from "./Patients.styles";

const ADMISSION_TAG_COLORS = { Admitted: "blue", Outpatient: "cyan", Discharged: "default" };

// Patients – full interactive patient management
// useState – search query
// useCallback – memoized action handlers
// useMemo – filtered patient list
const Patients = () => {
  const { patients, updateHealthStatus, updateAdmissionStatus, dischargePatient, alerts } = useHospital();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  // useMemo – filter patients on query change
  const filteredPatients = useMemo(() => {
    console.log("[Patients] useMemo – filtering patients with query:", searchQuery);
    if (!searchQuery.trim()) return patients;
    const q = searchQuery.toLowerCase();
    return patients.filter(
      (p) => p.name.toLowerCase().includes(q) || p.address?.city?.toLowerCase().includes(q)
    );
  }, [patients, searchQuery]);

  // Quick stats derived from patients
  const quickStats = useMemo(() => ({
    admitted: patients.filter((p) => p.admissionStatus === "Admitted").length,
    outpatient: patients.filter((p) => p.admissionStatus === "Outpatient").length,
    discharged: patients.filter((p) => p.admissionStatus === "Discharged").length,
    critical: patients.filter((p) => p.healthStatus === "Critical").length,
  }), [patients]);

  const handleView = useCallback((id) => { navigate(`/patient/${id}`); }, [navigate]);

  const handleStatusChange = useCallback((patientId, newStatus) => {
    console.log("[Patients] useCallback – handleStatusChange", patientId, newStatus);
    updateHealthStatus(patientId, newStatus);
  }, [updateHealthStatus]);

  // Admit patient (re-admit if discharged/outpatient)
  const handleAdmit = useCallback((patientId) => {
    console.log("[Patients] useCallback – handleAdmit", patientId);
    updateAdmissionStatus(patientId, "Admitted");
  }, [updateAdmissionStatus]);

  // Set patient as outpatient
  const handleOutpatient = useCallback((patientId) => {
    console.log("[Patients] useCallback – handleOutpatient", patientId);
    updateAdmissionStatus(patientId, "Outpatient");
  }, [updateAdmissionStatus]);

  const handleDischarge = useCallback((patientId) => {
    console.log("[Patients] useCallback – handleDischarge", patientId);
    dischargePatient(patientId);
  }, [dischargePatient]);

  const columns = [
    {
      title: "Patient", dataIndex: "name", key: "name",
      render: (name, r) => (
        <div>
          <strong style={{ color: "#e0f7fa", display: "block" }}>{name}</strong>
          <span style={{ color: "#4a7a8a", fontSize: 11 }}>{r.address?.city}</span>
        </div>
      ),
    },
    {
      title: "Hospital", dataIndex: "hospital", key: "hospital",
      render: (h) => <span style={{ color: "#7ecfdf", fontSize: 12 }}>{h}</span>,
    },
    {
      title: "Health",
      dataIndex: "healthStatus", key: "healthStatus",
      render: (status, record) => (
        <Select size="small" value={status}
          onChange={(val) => handleStatusChange(record.id, val)}
          style={{ width: 130 }}
          options={[
            { value: "Stable", label: <Label size="mini" color="green">Stable</Label> },
            { value: "Observation", label: <Label size="mini" color="yellow">Observation</Label> },
            { value: "Critical", label: <Label size="mini" color="red">Critical</Label> },
          ]}
        />
      ),
    },
    {
      title: "Admission", dataIndex: "admissionStatus", key: "admissionStatus",
      render: (s) => <Tag color={ADMISSION_TAG_COLORS[s] || "default"}>{s}</Tag>,
    },
    {
      title: "Alerts", key: "alertCount",
      render: (_, r) => {
        const count = alerts.filter((a) => a.patientId === r.id && !a.resolved).length;
        return count > 0
          ? <Tag color="orange"><BellOutlined /> {count} active</Tag>
          : <span style={{ color: "#70848f", fontSize: 12 }}>—</span>;
      },
    },
    {
      title: "Actions", key: "actions",
      render: (_, record) => {
        const isAdmitted = record.admissionStatus === "Admitted";
        const isOutpatient = record.admissionStatus === "Outpatient";
        const isDischarged = record.admissionStatus === "Discharged";
        return (
          <ActionGroup>
            <Tooltip title="View Details">
              <ActionBtn onClick={() => handleView(record.id)}>
                <EyeOutlined /> View
              </ActionBtn>
            </Tooltip>
            <Tooltip title="Admit Patient">
              <ActionBtn $color="#34d399" onClick={() => handleAdmit(record.id)} disabled={isAdmitted}>
                <LoginOutlined /> Admit
              </ActionBtn>
            </Tooltip>
            <Tooltip title="Set as Outpatient">
              <ActionBtn $color="#a78bfa" onClick={() => handleOutpatient(record.id)} disabled={isOutpatient}>
                <UserSwitchOutlined /> Outpatient
              </ActionBtn>
            </Tooltip>
            <Tooltip title="Discharge Patient">
              <ActionBtn $color="#ff5252" onClick={() => handleDischarge(record.id)} disabled={isDischarged}>
                <LogoutOutlined /> Discharge
              </ActionBtn>
            </Tooltip>
          </ActionGroup>
        );
      },
    },
  ];

  return (
    <PageWrapper>
      <PageTitle>Patient Management</PageTitle>

      {/* Live quick stats — update as you click actions */}
      <StatsRow>
        <QuickStat $color="#34d399">Admitted <strong>{quickStats.admitted}</strong></QuickStat>
        <QuickStat $color="#a78bfa">Outpatient <strong>{quickStats.outpatient}</strong></QuickStat>
        <QuickStat $color="#6b7280">Discharged <strong>{quickStats.discharged}</strong></QuickStat>
        <QuickStat $color="#ff5252">Critical <strong>{quickStats.critical}</strong></QuickStat>
      </StatsRow>

      <SearchBar value={searchQuery} onChange={setSearchQuery} />
      <TableWrapper>
        <Table
          dataSource={filteredPatients}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 7, showSizeChanger: false }}
          size="middle"
        />
      </TableWrapper>
    </PageWrapper>
  );
};

export default Patients;