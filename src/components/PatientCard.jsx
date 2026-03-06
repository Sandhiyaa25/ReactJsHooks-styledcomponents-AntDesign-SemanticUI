import React from "react";
import { Label } from "semantic-ui-react";
import { useNavigate } from "react-router-dom";
import { CardWrapper, PatientName, PatientMeta, StatusRow } from "./PatientCard.styles";

// STATUS COLOR MAP
const STATUS_COLORS = {
  Stable: "green",
  Observation: "yellow",
  Critical: "red",
};

const ADMISSION_COLORS = {
  Admitted: "blue",
  Outpatient: "teal",
  Discharged: "grey",
};

// React.memo – prevents re-render if patient data hasn't changed
const PatientCard = React.memo(({ patient }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/patient/${patient.id}`);
  };

  return (
    <CardWrapper onClick={handleClick} title="Click to view details">
      <PatientName>{patient.name}</PatientName>
      <PatientMeta>
        {patient.address?.city} · {patient.hospital}
      </PatientMeta>
      <StatusRow>
        <Label
          size="mini"
          color={STATUS_COLORS[patient.healthStatus] || "grey"}
        >
          {patient.healthStatus}
        </Label>
        <Label
          size="mini"
          color={ADMISSION_COLORS[patient.admissionStatus] || "grey"}
        >
          {patient.admissionStatus}
        </Label>
        {patient.alerts?.some((a) => !a.resolved) && (
          <Label size="mini" color="orange">
            ⚠ Alert
          </Label>
        )}
      </StatusRow>
    </CardWrapper>
  );
});

PatientCard.displayName = "PatientCard";

export default PatientCard;