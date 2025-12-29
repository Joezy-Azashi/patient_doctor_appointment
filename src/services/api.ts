import { http } from "./http";
import { endpoints } from "./endpoints";
import type { AppointmentResponse, AvailabileSlots, CreateAppointmentPayload, DoctorOption } from "../types";

//list doctors
export const getDoctors = async () => {
  const res = await http.get<DoctorOption[]>(endpoints.doctors.search);
  return res.data;
};

// 🕒 Get doctor slots by id
export const getDoctorSlots = async (doctorId: number) => {
  const res = await http.get<AvailabileSlots>(
    endpoints.doctors.slots(doctorId)
  );
  return res.data;
};

// 📅 Create appointment
export const createAppointment = async (
  payload: CreateAppointmentPayload
) => {
  const res = await http.post<AppointmentResponse>(
    endpoints.appointments.create,
    payload
  );
  return res.data;
};
