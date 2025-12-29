import {
  Card,
  Typography,
  Divider,
  Stack
} from "@mui/material";
import type { DoctorSelectOption, PatientInfo, SelectedSlot } from "../../types";

type Props = {
  selectedDoctor: DoctorSelectOption | null;
  slot: SelectedSlot;
  patientInfo: PatientInfo;
};

const AppointmentPreview = ({
  selectedDoctor,
  slot,
  patientInfo
}: Props) => {
  return (
    <Card sx={{ p: 3, maxWidth: 600, mx: "auto" }}>
      <Typography variant="h6" fontWeight={700} gutterBottom>
        Appointment Preview
      </Typography>

      <Divider sx={{ mb: 2 }} />

      {/* Doctor */}
      <Stack spacing={0.5}>
        <Typography variant="subtitle2" color="text.secondary">
          Doctor
        </Typography>
        <Typography fontWeight={600}>
          Dr. {selectedDoctor ? selectedDoctor.label : "-"}
        </Typography>
      </Stack>

      <Divider sx={{ my: 2 }} />

      {/* Slot */}
      <Stack spacing={0.5}>
        <Typography variant="subtitle2" color="text.secondary">
          Appointment Time
        </Typography>
        <Typography fontWeight={600}>
          {slot.day}, {slot.date}
        </Typography>
        <Typography>
          {slot.start_time} – {slot.end_time}
        </Typography>
      </Stack>

      <Divider sx={{ my: 2 }} />

      {/* Patient */}
      <Stack spacing={0.5}>
        <Typography variant="subtitle2" color="text.secondary">
          Patient Details
        </Typography>
        <Typography>
          Name: {patientInfo.firstName} {patientInfo.lastName}
        </Typography>
        <Typography textTransform={"capitalize"}>Gender: {patientInfo.gender}</Typography>
        <Typography>Phone Number: {patientInfo.phoneNumber}</Typography>
        {patientInfo.email && (
          <Typography>Email: {patientInfo.email}</Typography>
        )}
        <Typography>Reason: {patientInfo.reason}</Typography>
      </Stack>
    </Card>
  );
};

export default AppointmentPreview;
