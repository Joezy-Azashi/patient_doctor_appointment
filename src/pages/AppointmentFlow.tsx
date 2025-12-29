import { useState } from "react";
import SelectSlot from "../components/steps/SelectSlot";
import PatientDetails from "../components/steps/ParientDetails";
import { Button } from "../components/ui/Button";
import SelectDoctor from "../components/steps/SelectDoctor";
import type { DoctorSelectOption, MessageType, PatientInfo, SelectedSlot } from "../types";
import { Alert, CircularProgress, Snackbar, Typography } from "@mui/material";
import AppointmentPreview from "../components/steps/AppointmentPreview";
import { createAppointment } from "../services/api";
import { EMAIL_REGEX, GH_PHONE_REGEX } from "../constants/Regex";
import ConfirmPage from "../components/steps/ConfirmPage";

export default function AppointmentFlow() {
  const [step, setStep] = useState(0);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<DoctorSelectOption | null>(null)
  const [slot, setSlot] = useState<SelectedSlot>({
    id: "",
    slot_id: 0,
    day: "",
    date: "",
    start_time: "",
    end_time: ""
  })
  const [patientInfo, setPatientInfo] = useState<PatientInfo>({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    gender: "",
    reason: ""
  })
  const [message, setMessage] = useState<MessageType>({
    text: "",
    severity: "info",
  })

  const canNext =
    (step === 0 && selectedDoctor !== null) ||
    (step === 1 && slot !== null) ||
    (step === 2 && patientInfo !== null);

  const handleSubmit = () => {
    setSubmitLoading(true)

    const dataToSend = {
      first_name: patientInfo.firstName,
      last_name: patientInfo.lastName,
      email: patientInfo.email,
      gender: patientInfo.gender,
      phone: patientInfo.phoneNumber,
      doctor: selectedDoctor ? selectedDoctor.id : 0,
      time_slot: slot.slot_id,
      appointment_date: slot.date,
      reason: patientInfo.reason
    }

    createAppointment(dataToSend)
      .then(() => {
        setMessage({ text: "Appointment created successfully", severity: "success" })
        setOpenSnackbar(true)
        setStep(4)
      })
      .finally(() => setSubmitLoading(false));
  }

  const clearForm = () => {
    setSelectedDoctor(null)
    setSlot({
      id: "",
      slot_id: 0,
      day: "",
      date: "",
      start_time: "",
      end_time: ""
    })
    setPatientInfo({
      firstName: "",
      lastName: "",
      email: "",
      gender: "",
      phoneNumber: "",
      reason: "",
    })
  }

  return (
    <div className="min-h-screen w-full bg-[url('/img/doct_patient_img.jpg')] bg-cover bg-center px-4 py-8">
      <div>
        <Snackbar anchorOrigin={{ vertical: "top", horizontal: "right" }} open={openSnackbar} autoHideDuration={5000} onClose={() => setOpenSnackbar(false)}>
          <Alert
            onClose={() => setOpenSnackbar(false)}
            severity={message.severity}
            variant="filled"
            sx={{ width: '100%' }}
          >
            {message.text}
          </Alert>
        </Snackbar>
      </div>

      <div className="flex justify-center">
        <div className="w-full max-w-3xl">
          <div className="bg-black/30 backdrop-blur-3xl p-4 mb-4 rounded-md">
            <Typography variant="h4" textAlign="center" fontWeight={700} color="#fff">
              Book a Doctor's Appointment
            </Typography>
          </div>

          <div className="bg-black/30 backdrop-blur-3xl rounded-md p-6 sm:p-10 max-h-[75vh] overflow-y-auto">
            {step === 0 && (
              <SelectDoctor
                selectedDoctor={selectedDoctor}
                setSelectedDoctor={setSelectedDoctor}
              />
            )}

            {step === 1 && (
              <SelectSlot
                slot={slot}
                setSlot={setSlot}
                selectedDoctor={selectedDoctor}
              />
            )}

            {step === 2 && (
              <PatientDetails
                patientInfo={patientInfo}
                setPatientInfo={setPatientInfo}
              />
            )}

            {step === 3 && (
              <AppointmentPreview
                selectedDoctor={selectedDoctor}
                slot={slot}
                patientInfo={patientInfo}
              />
            )}

            {step === 4 && (
              <ConfirmPage
                selectedDoctor={selectedDoctor}
                patientInfo={patientInfo}
              />
            )}
          </div>

          {/* Navigation */}
          <div className="flex gap-3 mt-7">
            {step > 0 && step !== 4 && (
              <Button variant="outline" onClick={() => setStep(step - 1)}>
                Back
              </Button>
            )}

            {step === 4 && (
              <Button variant="outline" onClick={() => { setStep(0); clearForm() }}>
                Close
              </Button>
            )}

            {step > 0 && step === 3 && (
              <Button variant="primary" onClick={() => handleSubmit()} disabled={submitLoading}>
                {submitLoading ? <CircularProgress color="secondary" size={20} /> : "Submit"}
              </Button>
            )}

            {step < 3 && (
              <Button
                variant="primary"
                disabled={!canNext}
                onClick={() => {
                  if (step === 2 && (!EMAIL_REGEX.test(patientInfo.email) || !GH_PHONE_REGEX.test(patientInfo.phoneNumber))) {
                    setMessage({ text: "Enter a valid phone number and Email", severity: "error" })
                    setOpenSnackbar(true)
                    return
                  }
                  setStep(step + 1)
                }}>
                Next
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
