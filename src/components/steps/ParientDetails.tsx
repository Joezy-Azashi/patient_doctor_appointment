import type { Dispatch, SetStateAction } from "react";
import type { PatientInfo } from "../../types";
import { Box, FormControl, Grid, InputLabel, MenuItem, Select, TextareaAutosize, TextField, Typography, type SelectChangeEvent } from "@mui/material";

const textfieldWhiteTheme = {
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
}

const selectWhiteTheme = {
  backgroundColor: "#fff",
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: "#ccc",
  },
  "&:hover .MuiOutlinedInput-notchedOutline": {
    borderColor: "#999",
  },
  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: "#1976d2",
  },
}

const labPropStyle = {
  sx: {
    backgroundColor: "#fff",
    px: 0.5,
  },
}

interface Props {
  patientInfo: PatientInfo;
  setPatientInfo: Dispatch<SetStateAction<PatientInfo>>
}

export default function PatientDetails({
  patientInfo,
  setPatientInfo
}: Props) {
  return (
    <Box>
      <Typography variant="h6" textAlign={"center"} color="#fff" fontWeight="bold" mb={5}>
        Please provide your personal details so we can contact you about your appointment.
      </Typography>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            id="firstName"
            size="small"
            fullWidth
            label="First Name"
            variant="outlined"
            value={patientInfo.firstName}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setPatientInfo(prev => ({
                ...prev,
                firstName: e.target.value,
              }))
            }
            InputLabelProps={labPropStyle}
            sx={textfieldWhiteTheme}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            id="lastName"
            size="small"
            fullWidth
            label="Last Name"
            variant="outlined"
            value={patientInfo.lastName}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setPatientInfo(prev => ({
                ...prev,
                lastName: e.target.value,
              }))
            }
            InputLabelProps={labPropStyle}
            sx={textfieldWhiteTheme}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <FormControl fullWidth size="small">
            <InputLabel id="gender">Gender</InputLabel>
            <Select
              labelId="gender"
              id="gender"
              value={patientInfo.gender}
              label="Gender"
              onChange={(e: SelectChangeEvent) =>
                setPatientInfo(prev => ({
                  ...prev,
                  gender: e.target.value,
                }))
              }
              sx={selectWhiteTheme}
            >
              <MenuItem value="male">Male</MenuItem>
              <MenuItem value="female">Female</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            id="email"
            size="small"
            type="email"
            fullWidth
            label="Email"
            variant="outlined"
            value={patientInfo.email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setPatientInfo(prev => ({
                ...prev,
                email: e.target.value,
              }))
            }
            InputLabelProps={labPropStyle}
            sx={textfieldWhiteTheme}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            id="phoneNumber"
            size="small"
            fullWidth
            required
            type="number"
            label="Phone Number"
            variant="outlined"
            value={patientInfo.phoneNumber}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setPatientInfo(prev => ({
                ...prev,
                phoneNumber: e.target.value,
              }))
            }
            InputLabelProps={labPropStyle}
            sx={textfieldWhiteTheme}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <TextareaAutosize
            minRows={3}
            placeholder="Reason for visit"
            value={patientInfo.reason}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
              setPatientInfo(prev => ({
                ...prev,
                reason: e.target.value,
              }))
            }
            style={{ width: "100%", backgroundColor: "#fff" }}
          />
        </Grid>
      </Grid>
    </Box>
  );
}
