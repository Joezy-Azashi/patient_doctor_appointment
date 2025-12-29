import { Box, Card, CircularProgress, Grid, Typography } from "@mui/material";
import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import type { DoctorSelectOption, SelectedSlot, Slots } from "../../types";
import { getDoctorSlots } from "../../services/api";

interface Props {
  slot: SelectedSlot;
  setSlot: Dispatch<SetStateAction<SelectedSlot>>;
  selectedDoctor: DoctorSelectOption | null
}

export default function SelectSlot({
  slot,
  setSlot,
  selectedDoctor
}: Props) {
  const [availabilities, setAvailabilities] = useState<Slots[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!selectedDoctor) return;

    setLoading(true);
    getDoctorSlots(selectedDoctor.id)
      .then((res) => {
        setAvailabilities(res.slots)
      })
      .finally(() => setLoading(false));
  }, [selectedDoctor]);

  return (
    <Box>
      {loading ?
        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
          <CircularProgress />
        </Box> :
        <>
          <Typography variant="h6" textAlign={"center"} color="#fff" fontWeight="bold" mb={5}>
            Choose an available date and time that works best for you.
          </Typography>

          <Grid container spacing={3}>
            {availabilities.map((el) => (
              <Grid size={{ xs: 6, sm: 6, md: 4, lg: 3 }}>
                <Card
                  key={el.id}
                  sx={{
                    borderRadius: "4px",
                    p: 4,
                    backgroundColor: slot.id === el.id ? "#155dfc" : "",
                    cursor: "pointer",
                    opacity: el.is_available ? 1 : 0.4,
                  }}
                  onClick={() => el.is_available && setSlot(prev => ({ ...prev, id: el.id, slot_id: el.slot_id, day: el.day_name, date: el.date, start_time: el.start_time, end_time: el.end_time }))}
                >
                  <Typography
                    variant="body2"
                    color={slot.id === el.id ? "#fff" : "#000"}
                    textAlign="center"
                    fontWeight={700}
                  >
                    {el.day_name}
                  </Typography>

                  <Typography
                    variant="body2"
                    color={slot.id === el.id ? "#fff" : "#000"}
                    textAlign="center"
                    fontWeight={700}
                  >
                    {el.date}
                  </Typography>

                  <Typography
                    variant="body2"
                    color={slot.id === el.id ? "#fff" : "#000"}
                    textAlign="center"
                  >
                    {el.start_time} - {el.end_time}
                  </Typography>

                  <Typography
                    variant="body2"
                    color={slot.id === el.id ? "#fff" : "#000"}
                    textAlign="center"
                  >
                    {el.is_available ? "Available" : "Not Available"}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </>
      }
    </Box>
  );
}
