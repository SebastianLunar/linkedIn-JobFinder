import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  FormControlLabel,
  Checkbox,
  Stack,
  Chip,
  Typography,
  FormGroup,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";

function JobSearchForm({ onSearch }) {
  const [keyword, setKeyword] = useState("python");
  const [location, setLocation] = useState("Mexico");

  // ✅ Modalidad
  const [modality, setModality] = useState({
    remoto: false,
    hibrido: false,
    presencial: false,
  });

  // ✅ Filtro de tiempo
  const [timeFilter, setTimeFilter] = useState("");

  // ✅ Exclusiones
  const [excludeInput, setExcludeInput] = useState("");
  const [exclusions, setExclusions] = useState([]);

  const addExclusionsFromInput = () => {
    if (!excludeInput) return;
    const parts = excludeInput
      .split(",")
      .map((p) => p.trim())
      .filter(Boolean);

    const next = Array.from(new Set([...exclusions, ...parts]));
    setExclusions(next);
    setExcludeInput("");
  };

  const handleKeyDownExclude = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addExclusionsFromInput();
    }
  };

  const handleDeleteChip = (chipToDelete) => {
    setExclusions((prev) => prev.filter((c) => c !== chipToDelete));
  };

  const handleModalityChange = (event) => {
    const { name, checked } = event.target;
    // seleccionar solo uno; si se desmarca, todos quedan en false
    if (checked) {
      setModality({ remoto: false, hibrido: false, presencial: false, [name]: true });
    } else {
      setModality({ remoto: false, hibrido: false, presencial: false });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSearch({
      keyword: keyword.trim(),
      location: location.trim(),
      exclude: exclusions,
      modality: Object.keys(modality).find((m) => modality[m]) || "",
      time_filter: timeFilter, // ej: "1h", "2h", etc.
    });
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{ display: "grid", gap: 2, gridTemplateColumns: "1fr", mb: 2 }}
    >
      <TextField
        label="Palabra clave"
        name="keyword"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        fullWidth
      />

      <TextField
        label="Ubicación"
        name="location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        fullWidth
      />

      {/* Exclusiones con chips */}
      <Box>
        <TextField
          label="Excluir palabras (presiona Enter o , para añadir)"
          placeholder="ej: senior, +5 años, angular"
          value={excludeInput}
          onChange={(e) => setExcludeInput(e.target.value)}
          onKeyDown={handleKeyDownExclude}
          onBlur={addExclusionsFromInput}
          fullWidth
        />

        <Stack
          direction="row"
          spacing={1}
          sx={{ mt: 1, flexWrap: "wrap", gap: 1 }}
        >
          {exclusions.length === 0 ? (
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ mt: 0.5 }}
            >
              No hay exclusiones agregadas
            </Typography>
          ) : (
            exclusions.map((ex) => (
              <Chip
                key={ex}
                label={ex}
                onDelete={() => handleDeleteChip(ex)}
                sx={{ maxWidth: 240 }}
              />
            ))
          )}
        </Stack>
      </Box>

      {/* Modalidad */}
      <FormGroup row>
        <FormControlLabel
          control={
            <Checkbox
              checked={modality.remoto}
              onChange={handleModalityChange}
              name="remoto"
            />
          }
          label="Remoto"
        />
        <FormControlLabel
          control={
            <Checkbox
              checked={modality.hibrido}
              onChange={handleModalityChange}
              name="hibrido"
            />
          }
          label="Híbrido"
        />
        <FormControlLabel
          control={
            <Checkbox
              checked={modality.presencial}
              onChange={handleModalityChange}
              name="presencial"
            />
          }
          label="Presencial"
        />
      </FormGroup>

      {/* Select de antigüedad */}
      <FormControl fullWidth>
        <InputLabel>Antigüedad de la oferta</InputLabel>
        <Select
          value={timeFilter}
          label="Antigüedad de la oferta"
          onChange={(e) => setTimeFilter(e.target.value)}
        >
          <MenuItem value="">Sin filtro</MenuItem>
          <MenuItem value="1h">Última hora</MenuItem>
          <MenuItem value="2h">Últimas 2 horas</MenuItem>
          <MenuItem value="6h">Últimas 6 horas</MenuItem>
          <MenuItem value="12h">Últimas 12 horas</MenuItem>
          <MenuItem value="24h">Últimas 24 horas</MenuItem>
        </Select>
      </FormControl>

      <Button type="submit" variant="contained">
        Buscar
      </Button>
    </Box>
  );
}

export default JobSearchForm;
