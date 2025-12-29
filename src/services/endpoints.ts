export const endpoints = {
  doctors: {
    search: "/doctors",
    details: (id: string) => `/doctors/${id}`,
    slots: (doctorId: number) => `/availabilities/available_slots?doctor=${doctorId}`,
  },

  appointments: {
    create: "/appointments/",
    details: (id: string) => `/appointments/${id}`,
  },
};
