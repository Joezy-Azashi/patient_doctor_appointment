import type { DoctorSelectOption, PatientInfo } from '../../types';
import { Typography } from '@mui/material';

type Props = {
    selectedDoctor: DoctorSelectOption | null;
    patientInfo: PatientInfo;
};

const ConfirmPage = ({ selectedDoctor,
    patientInfo }: Props) => {
    return (
        <div>
            <Typography color='#fff' variant="h6" textAlign={"center"} fontWeight={700} gutterBottom>
                Your appointment has been successfully booked!
            </Typography>
            <Typography color='#fff' textAlign={"center"}>
                A confirmation email will be sent to <span style={{ fontWeight: 700, fontStyle: "italic" }}>{patientInfo.email + " "}</span>
                when <span style={{ fontWeight: 700, fontStyle: "italic" }}>{selectedDoctor ? selectedDoctor.label : "the doctor"}</span> confirms the appointment.
            </Typography>
        </div>
    )
}

export default ConfirmPage
