import { Autocomplete, Box, CircularProgress, TextField, Typography } from "@mui/material";
import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import type { DoctorOption, DoctorSelectOption } from "../../types";
import { getDoctors } from "../../services/api";

interface Props {
    selectedDoctor: DoctorSelectOption | null;
    setSelectedDoctor: Dispatch<SetStateAction<DoctorSelectOption | null>>;
}

export default function SelectDoctor({
    selectedDoctor,
    setSelectedDoctor,
}: Props) {

    const [inputValue, setInputValue] = useState('');
    const [doctors, setDoctors] = useState<DoctorOption[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setLoading(true);
        getDoctors()
            .then(setDoctors)
            .finally(() => setLoading(false));
    }, []);

    const doctorOptions: DoctorSelectOption[] = doctors.map((d) => ({
        id: d.id,
        label: `${d.first_name} – ${d.last_name}`,
    }));

    return (
        <div className="space-y-4">
            {loading ?
                <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                    <CircularProgress />
                </Box> :
                <>
                    <Typography variant="h6" textAlign={"center"} color="#fff" fontWeight="bold" mb={5}>
                        Choose the doctor you want to book an appointment with.
                    </Typography>

                    <Autocomplete<DoctorSelectOption>
                        value={selectedDoctor}
                        onChange={(_, newValue) => {
                            setSelectedDoctor(newValue);
                        }}
                        inputValue={inputValue}
                        onInputChange={(_, newInputValue) => {
                            setInputValue(newInputValue);
                        }}
                        size="small"
                        options={doctorOptions}
                        getOptionLabel={(option) => option.label}
                        isOptionEqualToValue={(o, v) => o.id === v.id}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                fullWidth
                                label="Select a Doctor"
                                InputLabelProps={{
                                    sx: {
                                        backgroundColor: "#fff",
                                        px: 0.5,
                                    },
                                }}
                                sx={{
                                    "& .MuiOutlinedInput-root": {
                                        backgroundColor: "#fff",
                                    },
                                    "& .MuiOutlinedInput-notchedOutline": {
                                        borderColor: "#d1d5db",
                                    },
                                    "&:hover .MuiOutlinedInput-notchedOutline": {
                                        borderColor: "#9ca3af",
                                    },
                                    "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
                                        borderColor: "#2563eb",
                                    },
                                }}
                            />
                        )}
                    />
                </>
            }
        </div>
    );
}
