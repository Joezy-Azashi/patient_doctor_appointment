export type DoctorOption = {
    first_name: string,
    last_name: string,
    id: number
    specialties: string[];
};

export type DoctorSelectOption = {
    id: number;
    label: string;
};

export type SelectedSlot = {
    id: string,
    slot_id: number,
    day: string,
    date: string,
    start_time: string,
    end_time: string
};

export type AvailabileSlots = {
    doctor: {
        id: number,
        name: string,
        last_name: string
    },
    slots: Slots[]
};

export type Slots = {
    id: string,
    date: string,
    day_name: string,
    slot_id: number,
    start_time: string,
    end_time: string,
    is_available: boolean
}

export type AppointmentForm = {
    selectedDoctor: string,
    slot: string,
    patientInfo: string,
}

export type PatientInfo = {
    firstName: string,
    lastName: string,
    email: string,
    phoneNumber: string,
    gender: string,
    reason: string
}



export interface Slot {
    id: string;
    startTime: string;
    endTime: string;
    available: boolean;
}

export interface CreateAppointmentPayload {
    first_name: string,
    last_name: string,
    email: string,
    phone: string,
    doctor: number,
    time_slot: number,
    appointment_date: string,
    reason: string
}

export interface MessageType {
  text: string;
  severity: "error" | "info" | "success" | "warning";
};

export interface AppointmentResponse {
    id: string;
    doctorId: string;
    slotId: string;
    status: "confirmed" | "pending";
}
