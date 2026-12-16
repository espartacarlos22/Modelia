import { useMemo, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';

import {
  Alert,
  Avatar,
  Box,
  Button,
  ButtonBase,
  Checkbox,
  IconButton,
  Chip,
  CircularProgress,
  Divider,
  FormControl,
  FormControlLabel,
  Grid,
  LinearProgress,
  MenuItem,
  Paper,
  Radio,
  Select,
  Stack,
  Step,
  StepLabel,
  Stepper,
  TextField,
  Typography,
} from '@mui/material';

import CloseIcon from '@mui/icons-material/Close';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

import type { SelectChangeEvent } from '@mui/material/Select';
import type { AlertColor } from '@mui/material/Alert';

type WorkMode = 'independiente' | 'estudio';

interface SignUpFormData {
  nombre: string;
  apellido: string;
  nombreArtistico: string;
  email: string;
  telefono: string;
  pais: string;
  ciudad: string;
  workMode: WorkMode;
  nombreEstudio: string;
  codigoEstudio: string;
  experiencia: string;
  plataforma: string;
  idiomas: string[];
  disponibilidad: string;
  password: string;
  confirmPassword: string;
  mayorEdad: boolean;
  aceptaTerminos: boolean;
}

type FormErrors = Partial<Record<keyof SignUpFormData, string>>;

interface Feedback {
  severity: AlertColor;
  message: string;
}

const steps = ['Información personal', 'Perfil profesional', 'Seguridad'];

const countries = [
  'Colombia',
  'México',
  'Argentina',
  'Chile',
  'Perú',
  'Ecuador',
  'Venezuela',
  'España',
  'Estados Unidos',
  'Otro',
];

const languages = ['Español', 'Inglés', 'Portugués', 'Francés', 'Italiano', 'Alemán', 'Otro'];

const experienceOptions = [
  'Sin experiencia',
  'Menos de 1 año',
  '1 a 2 años',
  '3 a 5 años',
  'Más de 5 años',
];

const platformOptions = [
  'OnlyFans',
  'Fansly',
  'Chaturbate',
  'Stripchat',
  'Otra plataforma',
  'Aún no tengo experiencia en plataformas',
];

const availabilityOptions = [
  'Tiempo completo',
  'Medio tiempo',
  'Fines de semana',
  'Horario flexible',
];

const initialForm: SignUpFormData = {
  nombre: '',
  apellido: '',
  nombreArtistico: '',
  email: '',
  telefono: '',
  pais: 'Colombia',
  ciudad: '',
  workMode: 'independiente',
  nombreEstudio: '',
  codigoEstudio: '',
  experiencia: '',
  plataforma: '',
  idiomas: ['Español'],
  disponibilidad: '',
  password: '',
  confirmPassword: '',
  mayorEdad: false,
  aceptaTerminos: false,
};

const inputSx = {
  '& .MuiOutlinedInput-root': {
    borderRadius: '13px',
    backgroundColor: 'rgba(255,255,255,0.035)',
    color: '#F4F5FA',
    minHeight: 56,
    transition: 'all .2s ease',

    '& fieldset': {
      borderColor: 'rgba(255,255,255,0.13)',
    },

    '&:hover fieldset': {
      borderColor: 'rgba(126,225,214,0.55)',
    },

    '&.Mui-focused fieldset': {
      borderColor: '#80DED2',
      borderWidth: '1.5px',
    },
  },

  '& .MuiInputLabel-root': {
    color: '#A5A8B6',
  },

  '& .MuiInputLabel-root.Mui-focused': {
    color: '#80DED2',
  },

  '& .MuiFormHelperText-root': {
    marginLeft: '4px',
    marginTop: '6px',
  },

  '& .MuiSelect-icon': {
    color: '#A5A8B6',
  },
};

const sectionSx = {
  p: {
    xs: 2.5,
    sm: 3.5,
    md: 4,
    lg: 4.5,
  },
  borderRadius: '20px',
  border: '1px solid rgba(255,255,255,0.075)',
  backgroundColor: 'rgba(255,255,255,0.018)',
};

const sectionTitleSx = {
  color: '#F4F5FA',
  fontSize: '1.12rem',
  fontWeight: 750,
  letterSpacing: '-0.3px',
};

const sectionDescriptionSx = {
  color: '#9297A8',
  fontSize: '0.86rem',
  lineHeight: 1.7,
};

export default function SignUp() {
  const [activeStep, setActiveStep] = useState(0);

  const [form, setForm] = useState<SignUpFormData>(initialForm);

  const [errors, setErrors] = useState<FormErrors>({});

  const [loading, setLoading] = useState(false);

  const [feedback, setFeedback] = useState<Feedback | null>(null);

  const [registrationCompleted, setRegistrationCompleted] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const passwordStrength = useMemo(() => {
    const password = form.password;

    if (!password) {
      return {
        value: 0,
        label: 'Sin contraseña',
        color: '#646979',
      };
    }

    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 2) {
      return {
        value: 30,
        label: 'Débil',
        color: '#EF6464',
      };
    }

    if (score <= 3) {
      return {
        value: 65,
        label: 'Media',
        color: '#E9B65D',
      };
    }

    return {
      value: 100,
      label: 'Fuerte',
      color: '#73D8BD',
    };
  }, [form.password]);

  const updateField = <K extends keyof SignUpFormData>(field: K, value: SignUpFormData[K]) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: undefined,
    }));

    setFeedback(null);
  };

  const handleChange =
    (field: keyof SignUpFormData) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      updateField(field, event.target.value as SignUpFormData[keyof SignUpFormData]);
    };

  const handleLanguagesChange = (event: SelectChangeEvent<string[]>) => {
    const value = event.target.value;

    updateField('idiomas', typeof value === 'string' ? value.split(',') : value);
  };

  const validateStep = (step: number): boolean => {
    const newErrors: FormErrors = {};

    if (step === 0) {
      if (!form.nombre.trim()) {
        newErrors.nombre = 'Ingresa tu nombre.';
      }

      if (!form.apellido.trim()) {
        newErrors.apellido = 'Ingresa tus apellidos.';
      }

      if (!form.nombreArtistico.trim()) {
        newErrors.nombreArtistico = 'Ingresa tu nombre artístico.';
      }

      if (!form.email.trim()) {
        newErrors.email = 'Ingresa tu correo electrónico.';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        newErrors.email = 'Ingresa un correo electrónico válido.';
      }

      if (!form.telefono.trim()) {
        newErrors.telefono = 'Ingresa tu número de teléfono.';
      }

      if (!form.pais) {
        newErrors.pais = 'Selecciona tu país.';
      }

      if (!form.ciudad.trim()) {
        newErrors.ciudad = 'Ingresa tu ciudad.';
      }

      if (form.workMode === 'estudio' && !form.nombreEstudio.trim()) {
        newErrors.nombreEstudio = 'Ingresa el nombre del estudio.';
      }
    }

    if (step === 1) {
      if (!form.experiencia) {
        newErrors.experiencia = 'Selecciona tu experiencia.';
      }

      if (!form.plataforma) {
        newErrors.plataforma = 'Selecciona una plataforma.';
      }

      if (form.idiomas.length === 0) {
        newErrors.idiomas = 'Selecciona al menos un idioma.';
      }

      if (!form.disponibilidad) {
        newErrors.disponibilidad = 'Selecciona tu disponibilidad.';
      }
    }

    if (step === 2) {
      if (!form.password) {
        newErrors.password = 'Crea una contraseña.';
      } else if (form.password.length < 8) {
        newErrors.password = 'La contraseña debe tener al menos 8 caracteres.';
      }

      if (!form.confirmPassword) {
        newErrors.confirmPassword = 'Confirma tu contraseña.';
      } else if (form.password !== form.confirmPassword) {
        newErrors.confirmPassword = 'Las contraseñas no coinciden.';
      }

      if (!form.mayorEdad) {
        newErrors.mayorEdad = 'Debes confirmar que eres mayor de edad.';
      }

      if (!form.aceptaTerminos) {
        newErrors.aceptaTerminos = 'Debes aceptar los términos y condiciones.';
      }
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (!validateStep(activeStep)) return;

    setActiveStep((previous) => Math.min(previous + 1, 2));

    setFeedback(null);

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleBack = () => {
    setActiveStep((previous) => Math.max(previous - 1, 0));

    setFeedback(null);

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // Función API para realizar registro de usuario en la plataforma
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validateStep(2)) return;

    setLoading(true);
    setFeedback(null);

    try {
      const payload = {
        ...form,
        nombre: form.nombre.trim(),
        apellido: form.apellido.trim(),
        nombreArtistico: form.nombreArtistico.trim(),
        email: form.email.trim().toLowerCase(),
        telefono: form.telefono.trim(),
        ciudad: form.ciudad.trim(),

        nombreEstudio: form.workMode === 'estudio' ? form.nombreEstudio.trim() : '',

        codigoEstudio: form.workMode === 'estudio' ? form.codigoEstudio.trim() : '',

        aceptaMayorEdad: form.mayorEdad,
        aceptaTerminos: form.aceptaTerminos,
      };

      const response = await fetch('/realizaRegistroUsuario', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      let result: Record<string, unknown> = {};

      try {
        result = await response.json();
      } catch {
        result = {};
      }

      if (!response.ok) {
        const message =
          typeof result.message === 'string'
            ? result.message
            : typeof result.error === 'string'
              ? result.error
              : 'No fue posible completar el registro.';

        throw new Error(message);
      }

      setRegistrationCompleted(true);

      setFeedback({
        severity: 'success',
        message:
          typeof result.message === 'string'
            ? result.message
            : 'Tu registro se ha enviado correctamente.',
      });
    } catch (error) {
      setFeedback({
        severity: 'error',
        message:
          error instanceof Error ? error.message : 'Ocurrió un error al registrar tu cuenta.',
      });
    } finally {
      setLoading(false);
    }
  };

  const renderField = (
    label: string,
    field: keyof SignUpFormData,
    options?: {
      placeholder?: string;
      type?: string;
      autoComplete?: string;
    },
  ) => (
    <TextField
      fullWidth
      label={label}
      placeholder={options?.placeholder}
      type={options?.type ?? 'text'}
      autoComplete={options?.autoComplete}
      value={form[field] as string}
      onChange={handleChange(field)}
      error={Boolean(errors[field])}
      helperText={errors[field]}
      sx={inputSx}
    />
  );

  const renderSelect = (label: string, field: keyof SignUpFormData, options: string[]) => (
    <TextField
      fullWidth
      select
      label={label}
      value={form[field] as string}
      onChange={handleChange(field)}
      error={Boolean(errors[field])}
      helperText={errors[field]}
      sx={inputSx}
    >
      {options.map((option) => (
        <MenuItem key={option} value={option}>
          {option}
        </MenuItem>
      ))}
    </TextField>
  );

  const renderSectionHeading = (number: string, title: string, description: string) => (
    <Stack direction="row" alignItems="center" spacing={2.2} sx={{ mb: 3.5 }}>
      <Avatar
        variant="rounded"
        sx={{
          width: 48,
          height: 48,
          borderRadius: '14px',
          background: 'linear-gradient(135deg, #83DED0, #B978D9)',
          color: '#17202B',
          fontWeight: 800,
          fontSize: '0.9rem',
          flexShrink: 0,
        }}
      >
        {number}
      </Avatar>

      <Box>
        <Typography sx={sectionTitleSx}>{title}</Typography>

        <Typography sx={sectionDescriptionSx}>{description}</Typography>
      </Box>
    </Stack>
  );

  const renderPersonalStep = () => (
    <Stack spacing={3.5}>
      <Paper elevation={0} sx={sectionSx}>
        {renderSectionHeading(
          '01',
          'Modalidad de trabajo',
          'Selecciona cómo deseas formar parte de Modelia.',
        )}

        <Grid container spacing={2.5}>
          <Grid item xs={12} md={6}>
            <ButtonBase
              onClick={() => updateField('workMode', 'independiente')}
              aria-pressed={form.workMode === 'independiente'}
              sx={{
                width: '100%',
                minHeight: 120,
                p: 2.5,
                textAlign: 'left',
                borderRadius: '15px',
                border:
                  form.workMode === 'independiente'
                    ? '1.5px solid #80DED2'
                    : '1px solid rgba(255,255,255,0.10)',
                backgroundColor:
                  form.workMode === 'independiente'
                    ? 'rgba(128,222,210,0.08)'
                    : 'rgba(255,255,255,0.02)',
                transition: 'all .2s ease',
                '&:hover': {
                  borderColor: '#80DED2',
                  backgroundColor: 'rgba(128,222,210,0.07)',
                },
              }}
            >
              <Stack direction="row" alignItems="center" spacing={2} width="100%">
                <Avatar
                  sx={{
                    bgcolor: 'rgba(128,222,210,0.16)',
                    color: '#80DED2',
                    width: 48,
                    height: 48,
                  }}
                >
                  I
                </Avatar>

                <Box flex={1}>
                  <Typography fontWeight={700} color="#F4F5FA">
                    Independiente
                  </Typography>

                  <Typography variant="body2" sx={{ color: '#A4A8B7', mt: 0.5 }}>
                    Gestiono mi propio perfil.
                  </Typography>
                </Box>

                <Radio
                  checked={form.workMode === 'independiente'}
                  sx={{
                    color: '#777D8F',
                    '&.Mui-checked': { color: '#80DED2' },
                  }}
                />
              </Stack>
            </ButtonBase>
          </Grid>

          <Grid item xs={12} md={6}>
            <ButtonBase
              onClick={() => updateField('workMode', 'estudio')}
              aria-pressed={form.workMode === 'estudio'}
              sx={{
                width: '100%',
                minHeight: 120,
                p: 2.5,
                textAlign: 'left',
                borderRadius: '15px',
                border:
                  form.workMode === 'estudio'
                    ? '1.5px solid #C58BE3'
                    : '1px solid rgba(255,255,255,0.10)',
                backgroundColor:
                  form.workMode === 'estudio' ? 'rgba(197,139,227,0.08)' : 'rgba(255,255,255,0.02)',
                transition: 'all .2s ease',
                '&:hover': {
                  borderColor: '#C58BE3',
                  backgroundColor: 'rgba(197,139,227,0.07)',
                },
              }}
            >
              <Stack direction="row" alignItems="center" spacing={2} width="100%">
                <Avatar
                  sx={{
                    bgcolor: 'rgba(197,139,227,0.16)',
                    color: '#D3A4E9',
                    width: 48,
                    height: 48,
                  }}
                >
                  E
                </Avatar>

                <Box flex={1}>
                  <Typography fontWeight={700} color="#F4F5FA">
                    Con un estudio
                  </Typography>

                  <Typography variant="body2" sx={{ color: '#A4A8B7', mt: 0.5 }}>
                    Formo parte de un estudio webcam.
                  </Typography>
                </Box>

                <Radio
                  checked={form.workMode === 'estudio'}
                  sx={{
                    color: '#777D8F',
                    '&.Mui-checked': { color: '#C58BE3' },
                  }}
                />
              </Stack>
            </ButtonBase>
          </Grid>
        </Grid>
      </Paper>

      <Paper elevation={0} sx={sectionSx}>
        {renderSectionHeading(
          '02',
          'Información personal',
          'Completa tus datos para crear tu identidad en Modelia.',
        )}

        <Grid container columnSpacing={3.5} rowSpacing={3}>
          <Grid item xs={12} md={6}>
            {renderField('Nombre', 'nombre', {
              placeholder: 'Tu nombre',
              autoComplete: 'given-name',
            })}
          </Grid>

          <Grid item xs={12} md={6}>
            {renderField('Apellidos', 'apellido', {
              placeholder: 'Tus apellidos',
              autoComplete: 'family-name',
            })}
          </Grid>

          <Grid item xs={12} md={6}>
            {renderField('Nombre artístico', 'nombreArtistico', {
              placeholder: 'Nombre con el que deseas presentarte',
            })}
          </Grid>

          <Grid item xs={12} md={6}>
            {renderField('Correo electrónico', 'email', {
              placeholder: 'correo@ejemplo.com',
              type: 'email',
              autoComplete: 'email',
            })}
          </Grid>

          <Grid item xs={12} md={6}>
            {renderField('Número de teléfono', 'telefono', {
              placeholder: 'Tu número de contacto',
              type: 'tel',
              autoComplete: 'tel',
            })}
          </Grid>

          <Grid item xs={12} md={6}>
            {renderSelect('País', 'pais', countries)}
          </Grid>

          <Grid item xs={12}>
            {renderField('Ciudad', 'ciudad', {
              placeholder: 'Ciudad donde resides',
              autoComplete: 'address-level2',
            })}
          </Grid>
        </Grid>
      </Paper>

      {form.workMode === 'estudio' && (
        <Paper elevation={0} sx={sectionSx}>
          {renderSectionHeading(
            '03',
            'Información del estudio',
            'Indica los datos del estudio al que perteneces.',
          )}

          <Grid container columnSpacing={3.5} rowSpacing={3}>
            <Grid item xs={12} md={6}>
              {renderField('Nombre del estudio', 'nombreEstudio', {
                placeholder: 'Nombre del estudio',
              })}
            </Grid>

            <Grid item xs={12} md={6}>
              {renderField('Código del estudio', 'codigoEstudio', {
                placeholder: 'Código de invitación (si tienes uno)',
              })}
            </Grid>
          </Grid>
        </Paper>
      )}
    </Stack>
  );

  const renderProfessionalStep = () => (
    <Stack spacing={3.5}>
      <Paper elevation={0} sx={sectionSx}>
        {renderSectionHeading(
          '01',
          'Perfil profesional',
          'Cuéntanos un poco sobre tu trayectoria y experiencia.',
        )}

        <Grid container columnSpacing={3.5} rowSpacing={3}>
          <Grid item xs={12} md={6}>
            {renderSelect('Experiencia', 'experiencia', experienceOptions)}
          </Grid>

          <Grid item xs={12} md={6}>
            {renderSelect('Plataforma principal', 'plataforma', platformOptions)}
          </Grid>

          <Grid item xs={12}>
            <FormControl fullWidth error={Boolean(errors.idiomas)} sx={inputSx}>
              <Typography
                component="label"
                htmlFor="idiomas-select"
                sx={{
                  color: '#A5A8B6',
                  fontSize: '0.85rem',
                  mb: 1.2,
                }}
              >
                Idiomas que hablas
              </Typography>

              <Select
                id="idiomas-select"
                multiple
                value={form.idiomas}
                onChange={handleLanguagesChange}
                displayEmpty
                renderValue={(selected) => (
                  <Box
                    sx={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: 0.8,
                    }}
                  >
                    {selected.length === 0 ? (
                      <Typography color="#9297A8">Selecciona tus idiomas</Typography>
                    ) : (
                      selected.map((language) => (
                        <Chip
                          key={language}
                          label={language}
                          size="small"
                          sx={{
                            backgroundColor: 'rgba(128,222,210,0.13)',
                            color: '#A8E9DF',
                          }}
                        />
                      ))
                    )}
                  </Box>
                )}
              >
                {languages.map((language) => (
                  <MenuItem key={language} value={language}>
                    <Checkbox
                      checked={form.idiomas.includes(language)}
                      sx={{
                        color: '#80DED2',
                        '&.Mui-checked': { color: '#80DED2' },
                      }}
                    />
                    {language}
                  </MenuItem>
                ))}
              </Select>

              {errors.idiomas && (
                <Typography variant="caption" color="#EF7777" sx={{ mt: 0.7 }}>
                  {errors.idiomas}
                </Typography>
              )}
            </FormControl>
          </Grid>

          <Grid item xs={12}>
            {renderSelect('Disponibilidad', 'disponibilidad', availabilityOptions)}
          </Grid>
        </Grid>
      </Paper>

      <Paper
        elevation={0}
        sx={{
          ...sectionSx,
          background: 'linear-gradient(120deg, rgba(128,222,210,0.08), rgba(197,139,227,0.07))',
        }}
      >
        <Stack direction="row" spacing={2.5} alignItems="flex-start">
          <Avatar
            sx={{
              bgcolor: 'rgba(128,222,210,0.16)',
              color: '#80DED2',
              width: 48,
              height: 48,
            }}
          >
            M
          </Avatar>

          <Box>
            <Typography color="#F4F5FA" fontWeight={700}>
              Tu perfil en Modelia
            </Typography>

            <Typography
              sx={{
                color: '#A4A8B7',
                fontSize: '0.9rem',
                lineHeight: 1.8,
                mt: 0.7,
              }}
            >
              Esta información nos ayudará a conocer tu perfil profesional y facilitar el proceso de
              registro.
            </Typography>
          </Box>
        </Stack>
      </Paper>
    </Stack>
  );

  const renderSecurityStep = () => (
    <Stack spacing={3.5}>
      <Paper elevation={0} sx={sectionSx}>
        {renderSectionHeading(
          '01',
          'Crea tu contraseña',
          'Utiliza una contraseña segura para proteger tu cuenta.',
        )}

        <Stack spacing={3}>
          <TextField
            fullWidth
            label="Contraseña"
            type={showPassword ? 'text' : 'password'}
            value={form.password}
            onChange={handleChange('password')}
            error={Boolean(errors.password)}
            helperText={errors.password}
            autoComplete="new-password"
            sx={inputSx}
            InputProps={{
              endAdornment: (
                <Button
                  size="small"
                  onClick={() => setShowPassword((previous) => !previous)}
                  sx={{
                    color: '#80DED2',
                    textTransform: 'none',
                    minWidth: 75,
                  }}
                >
                  {showPassword ? 'Ocultar' : 'Mostrar'}
                </Button>
              ),
            }}
          />

          <Box>
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              sx={{ mb: 1.2 }}
            >
              <Typography variant="caption" color="#A4A8B7">
                Seguridad de la contraseña
              </Typography>

              <Typography
                variant="caption"
                sx={{
                  color: passwordStrength.color,
                  fontWeight: 700,
                }}
              >
                {passwordStrength.label}
              </Typography>
            </Stack>

            <LinearProgress
              variant="determinate"
              value={passwordStrength.value}
              sx={{
                height: 8,
                borderRadius: 10,
                backgroundColor: 'rgba(255,255,255,0.08)',
                '& .MuiLinearProgress-bar': {
                  backgroundColor: passwordStrength.color,
                  borderRadius: 10,
                },
              }}
            />

            <Typography variant="caption" sx={{ color: '#818697', display: 'block', mt: 1.2 }}>
              Usa al menos 8 caracteres, combinando letras, números y símbolos.
            </Typography>
          </Box>

          <TextField
            fullWidth
            label="Confirmar contraseña"
            type={showConfirmPassword ? 'text' : 'password'}
            value={form.confirmPassword}
            onChange={handleChange('confirmPassword')}
            error={Boolean(errors.confirmPassword)}
            helperText={errors.confirmPassword}
            autoComplete="new-password"
            sx={inputSx}
            InputProps={{
              endAdornment: (
                <Button
                  size="small"
                  onClick={() => setShowConfirmPassword((previous) => !previous)}
                  sx={{
                    color: '#80DED2',
                    textTransform: 'none',
                    minWidth: 75,
                  }}
                >
                  {showConfirmPassword ? 'Ocultar' : 'Mostrar'}
                </Button>
              ),
            }}
          />
        </Stack>
      </Paper>

      <Paper elevation={0} sx={sectionSx}>
        {renderSectionHeading(
          '02',
          'Confirmaciones',
          'Antes de finalizar, necesitamos que confirmes lo siguiente.',
        )}

        <Stack spacing={2.5}>
          <Box>
            <FormControlLabel
              control={
                <Checkbox
                  checked={form.mayorEdad}
                  onChange={(event) => updateField('mayorEdad', event.target.checked)}
                  sx={{
                    color: '#777D8F',
                    '&.Mui-checked': { color: '#80DED2' },
                  }}
                />
              }
              label={
                <Typography sx={{ color: '#D9DCE5', fontSize: '0.92rem' }}>
                  Confirmo que soy mayor de edad.
                </Typography>
              }
            />

            {errors.mayorEdad && (
              <Typography variant="caption" color="#EF7777" display="block" sx={{ ml: 4 }}>
                {errors.mayorEdad}
              </Typography>
            )}
          </Box>

          <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)' }} />

          <Box>
            <FormControlLabel
              control={
                <Checkbox
                  checked={form.aceptaTerminos}
                  onChange={(event) => updateField('aceptaTerminos', event.target.checked)}
                  sx={{
                    color: '#777D8F',
                    '&.Mui-checked': { color: '#80DED2' },
                  }}
                />
              }
              label={
                <Typography sx={{ color: '#D9DCE5', fontSize: '0.92rem' }}>
                  Acepto los términos y condiciones y la política de privacidad de Modelia.
                </Typography>
              }
            />

            {errors.aceptaTerminos && (
              <Typography variant="caption" color="#EF7777" display="block" sx={{ ml: 4 }}>
                {errors.aceptaTerminos}
              </Typography>
            )}
          </Box>
        </Stack>
      </Paper>
    </Stack>
  );

  if (registrationCompleted) {
    return (
      <Box
        sx={{
          minHeight: '100vh',
          width: '100vw',
          position: 'relative',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxSizing: 'border-box',
          p: 2,
          background: 'linear-gradient(135deg, #11131F 0%, #1D2030 55%, #151927 100%)',
        }}
      >
        <Paper
          elevation={0}
          sx={{
            position: 'relative',
            width: '100%',
            maxWidth: 520,
            p: { xs: 4, sm: 5 },
            pt: { xs: 5, sm: 6 },
            borderRadius: '28px',
            textAlign: 'center',
            background: 'linear-gradient(145deg, #252838, #1D2030)',
            border: '1px solid rgba(255,255,255,0.09)',
            boxShadow: '0 25px 80px rgba(0,0,0,0.35)',
            overflow: 'hidden',
          }}
        >
          {/* Botón cerrar */}
          <IconButton
            onClick={() => {
              window.location.href = '/modelia/authentication/login';
            }}
            aria-label="Cerrar y volver al inicio de sesión"
            sx={{
              position: 'absolute',
              top: 16,
              right: 16,
              color: '#A4A8B7',
              backgroundColor: 'rgba(255,255,255,0.06)',
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.14)',
                color: '#FFFFFF',
              },
            }}
          >
            <CloseIcon />
          </IconButton>

          {/* Icono de éxito */}
          <Avatar
            sx={{
              width: 88,
              height: 88,
              mx: 'auto',
              mb: 3,
              bgcolor: 'rgba(115,216,189,0.13)',
              color: '#73D8BD',
              border: '1px solid rgba(115,216,189,0.25)',
              fontSize: 44,
              boxShadow: '0 0 35px rgba(115,216,189,0.12)',
            }}
          >
            <CheckCircleIcon sx={{ fontSize: 48 }} />
          </Avatar>

          {/* Título */}
          <Typography
            variant="h4"
            fontWeight={800}
            color="#F4F5FA"
            sx={{ mb: 1.5, letterSpacing: '-0.8px' }}
          >
            ¡Registro exitoso!
          </Typography>

          <Typography
            sx={{
              color: '#73D8BD',
              fontWeight: 600,
              fontSize: 14,
              mb: 2.5,
            }}
          >
            Bienvenido a Modelia
          </Typography>

          {/* Mensaje */}
          <Typography
            sx={{
              color: '#B5B9C9',
              fontSize: 15,
              fontWeight: 500,
              lineHeight: 1.9,
              mb: 3,
            }}
          >
            Tu información ha sido recibida correctamente. Gracias por iniciar tu proceso de
            registro en Modelia. Estamos encantados de tenerte con nosotros.
          </Typography>

          {/* Confirmación */}
          {feedback && (
            <Alert
              severity={feedback.severity}
              sx={{
                mb: 3,
                borderRadius: 3,
                textAlign: 'left',
                gap: 0.5,
                '& .MuiAlert-icon': {
                  mr: 0.5,
                  p: 0,
                  alignItems: 'center',
                },
                '& .MuiAlert-message': {
                  fontSize: 13,
                  p: 0,
                },
              }}
            >
              {feedback.message}
            </Alert>
          )}

          {/* Acción */}
          <Button
            fullWidth
            variant="contained"
            onClick={() => {
              window.location.href = '/modelia/authentication/login';
            }}
            sx={{
              py: 1.7,
              borderRadius: '14px',
              textTransform: 'none',
              fontSize: 15,
              fontWeight: 700,
              color: '#14201E',
              background: 'linear-gradient(90deg, #73D8BD, #8AE5CF)',
              boxShadow: '0 8px 24px rgba(115,216,189,0.18)',
              '&:hover': {
                background: 'linear-gradient(90deg, #63C9AE, #73D8BD)',
                transform: 'translateY(-2px)',
                boxShadow: '0 12px 28px rgba(115,216,189,0.25)',
              },
              transition: 'all 0.2s ease',
            }}
          >
            Ir al inicio de sesión
          </Button>

          <Typography
            sx={{
              color: '#777D90',
              fontSize: 12,
              mt: 5,
            }}
          >
            Gracias por confiar en Modelia.
          </Typography>
        </Paper>
      </Box>
    );
  }

  const progress = ((activeStep + 1) / steps.length) * 100;

  return (
    <Box
      sx={{
        // LIBERAR EL COMPONENTE DEL ANCHO DEL CONTENEDOR PADRE
        width: '100vw',
        maxWidth: 'none',
        minHeight: '100vh',

        position: 'relative',
        left: '50%',
        transform: 'translateX(-50%)',

        boxSizing: 'border-box',
        overflowX: 'hidden',

        py: { xs: 3, sm: 4, md: 6 },
        px: { xs: 1.5, sm: 3, md: 4 },

        backgroundColor: '#151620',

        backgroundImage: `
          radial-gradient(
            ellipse at 10% 5%,
            rgba(86, 193, 185, 0.10),
            transparent 35%
          ),
          radial-gradient(
            ellipse at 90% 90%,
            rgba(179, 106, 205, 0.10),
            transparent 35%
          )
        `,
      }}
    >
      {/* CONTENEDOR PRINCIPAL: HASTA 1600 PX */}

      <Box
        sx={{
          width: '100%',
          maxWidth: '60%',
          mx: 'auto',
          boxSizing: 'border-box',
        }}
      >
        {/* ENCABEZADO */}

        <Stack alignItems="center" textAlign="center" spacing={1.7} sx={{ mb: { xs: 3.5, md: 5 } }}>
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="center"
            spacing={1.5}
            flexWrap="wrap"
          >
            <Typography
              sx={{
                fontSize: { xs: '2rem', sm: '2.4rem' },
                fontWeight: 900,
                letterSpacing: '-1.5px',
                background: 'linear-gradient(90deg, #80DED2, #C58BE3)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
              }}
            >
              Modelia
            </Typography>

            <Chip
              label="INTELIGENCIA ARTIFICIAL"
              size="small"
              sx={{
                color: '#A9E9DF',
                border: '1px solid rgba(128,222,210,0.35)',
                backgroundColor: 'rgba(128,222,210,0.07)',
                fontSize: '0.65rem',
                letterSpacing: 1,
              }}
            />
          </Stack>

          <Chip
            label="REGISTRO DE MODELOS"
            size="small"
            sx={{
              color: '#B5EDE4',
              border: '1px solid rgba(128,222,210,0.35)',
              backgroundColor: 'rgba(128,222,210,0.08)',
              letterSpacing: 1.4,
              fontWeight: 700,
              px: 1,
            }}
          />

          <Typography
            component="h1"
            sx={{
              maxWidth: 1000,
              fontSize: {
                xs: '2rem',
                sm: '2.8rem',
                md: '3.5rem',
              },
              lineHeight: 1.15,
              fontWeight: 850,
              letterSpacing: '-1.8px',
              background: 'linear-gradient(100deg, #A9E9DF 10%, #D8B6E8 90%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
            }}
          >
            Tu próximo capítulo comienza aquí
          </Typography>

          <Typography
            sx={{
              maxWidth: 850,
              color: '#A5A8B6',
              fontSize: { xs: '0.9rem', sm: '1rem' },
              lineHeight: 1.9,
            }}
          >
            Crea tu perfil profesional en Modelia. Comienza tu registro de manera independiente o a
            través de un estudio.
          </Typography>
        </Stack>

        {/* TARJETA PRINCIPAL */}

        <Paper
          elevation={0}
          sx={{
            width: '100%',
            maxWidth: '100%',
            boxSizing: 'border-box',
            overflow: 'hidden',
            borderRadius: { xs: '18px', md: '26px' },
            backgroundColor: '#20212D',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: '0 25px 80px rgba(0,0,0,0.30)',
          }}
        >
          {/* CABECERA DE PROGRESO */}

          <Box
            sx={{
              p: {
                xs: 2.5,
                sm: 3.5,
                md: 4,
                lg: 4.5,
              },
              background: 'linear-gradient(110deg, #70CFC0 0%, #9AD9D0 48%, #CA70CB 100%)',
              color: '#19212A',
            }}
          >
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              justifyContent="space-between"
              alignItems={{ xs: 'flex-start', sm: 'center' }}
              spacing={2.5}
            >
              <Stack direction="row" alignItems="center" spacing={2.2}>
                <Avatar
                  variant="rounded"
                  sx={{
                    width: 58,
                    height: 58,
                    borderRadius: '16px',
                    backgroundColor: 'rgba(255,255,255,0.24)',
                    color: '#FFFFFF',
                    fontWeight: 800,
                    fontSize: '1.2rem',
                  }}
                >
                  {activeStep + 1}
                </Avatar>

                <Box>
                  <Typography
                    sx={{
                      fontWeight: 850,
                      fontSize: { xs: '1.4rem', sm: '1.7rem' },
                      lineHeight: 1.2,
                    }}
                  >
                    Crear cuenta
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: '0.9rem',
                      opacity: 0.82,
                      mt: 0.6,
                    }}
                  >
                    Registro para modelos mayores de edad
                  </Typography>
                </Box>
              </Stack>

              <Chip
                label={`Paso ${activeStep + 1} de ${steps.length}`}
                sx={{
                  color: '#FFFFFF',
                  backgroundColor: 'rgba(255,255,255,0.17)',
                  border: '1px solid rgba(255,255,255,0.35)',
                  fontWeight: 700,
                  height: 36,
                }}
              />
            </Stack>

            <Box sx={{ mt: 3.5 }}>
              <Stack direction="row" justifyContent="space-between" sx={{ mb: 1.2 }}>
                <Typography fontSize="0.85rem" fontWeight={600}>
                  Progreso del registro
                </Typography>

                <Typography fontSize="0.85rem" fontWeight={800}>
                  {Math.round(progress)}%
                </Typography>
              </Stack>

              <LinearProgress
                variant="determinate"
                value={progress}
                sx={{
                  height: 9,
                  borderRadius: 10,
                  backgroundColor: 'rgba(255,255,255,0.3)',
                  '& .MuiLinearProgress-bar': {
                    backgroundColor: '#FFFFFF',
                    borderRadius: 10,
                  },
                }}
              />
            </Box>
          </Box>

          {/* CONTENIDO DEL FORMULARIO */}

          <Box
            sx={{
              width: '100%',
              boxSizing: 'border-box',
              p: {
                xs: 2,
                sm: 3.5,
                md: 4.5,
                lg: 5.5,
              },
            }}
          >
            <Stepper
              activeStep={activeStep}
              alternativeLabel
              sx={{
                mb: { xs: 3.5, md: 5 },

                '& .MuiStepLabel-label': {
                  color: '#9297A8',
                  fontSize: { xs: '0.68rem', sm: '0.9rem' },
                  mt: 1.2,
                },

                '& .MuiStepLabel-label.Mui-active': {
                  color: '#A9E9DF',
                  fontWeight: 700,
                },

                '& .MuiStepLabel-label.Mui-completed': {
                  color: '#A9E9DF',
                },

                '& .MuiStepIcon-root': {
                  color: '#353744',
                  fontSize: '1.8rem',
                },

                '& .MuiStepIcon-root.Mui-active': {
                  color: '#80DED2',
                },

                '& .MuiStepIcon-root.Mui-completed': {
                  color: '#80DED2',
                },

                '& .MuiStepIcon-text': {
                  fill: '#171A25',
                  fontWeight: 800,
                },

                '& .MuiStepConnector-line': {
                  borderColor: '#444654',
                  borderTopWidth: 2,
                },
              }}
            >
              {steps.map((step) => (
                <Step key={step}>
                  <StepLabel>{step}</StepLabel>
                </Step>
              ))}
            </Stepper>

            {feedback && !registrationCompleted && (
              <Alert
                severity={feedback.severity}
                onClose={() => setFeedback(null)}
                sx={{
                  mb: 3.5,
                  borderRadius: '12px',
                }}
              >
                {feedback.message}
              </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit} noValidate>
              {activeStep === 0 && renderPersonalStep()}

              {activeStep === 1 && renderProfessionalStep()}

              {activeStep === 2 && renderSecurityStep()}

              <Divider
                sx={{
                  my: { xs: 3.5, md: 5 },
                  borderColor: 'rgba(255,255,255,0.08)',
                }}
              />

              {/* BOTONES DE NAVEGACIÓN */}

              <Stack
                direction={{ xs: 'column-reverse', sm: 'row' }}
                justifyContent="space-between"
                alignItems={{ xs: 'stretch', sm: 'center' }}
                spacing={2.5}
              >
                <Button
                  type="button"
                  variant="outlined"
                  onClick={handleBack}
                  disabled={activeStep === 0 || loading}
                  sx={{
                    minWidth: { xs: '100%', sm: 170 },
                    minHeight: 54,
                    borderRadius: '13px',
                    borderColor: 'rgba(255,255,255,0.18)',
                    color: '#D4D7E1',
                    textTransform: 'none',
                    fontWeight: 700,
                    fontSize: '0.95rem',

                    '&:hover': {
                      borderColor: '#80DED2',
                      backgroundColor: 'rgba(128,222,210,0.05)',
                    },

                    '&.Mui-disabled': {
                      color: '#626777',
                      borderColor: 'rgba(255,255,255,0.07)',
                    },
                  }}
                >
                  Volver
                </Button>

                {activeStep < steps.length - 1 ? (
                  <Button
                    type="button"
                    variant="contained"
                    onClick={handleNext}
                    sx={{
                      minWidth: { xs: '100%', sm: 210 },
                      minHeight: 54,
                      borderRadius: '13px',
                      color: '#17202B',
                      fontWeight: 800,
                      fontSize: '0.95rem',
                      textTransform: 'none',
                      background: 'linear-gradient(100deg, #80DED2, #B98AD9)',
                      boxShadow: 'none',

                      '&:hover': {
                        background: 'linear-gradient(100deg, #9AE9DF, #CBA0E5)',
                        boxShadow: '0 8px 25px rgba(128,222,210,0.16)',
                      },
                    }}
                  >
                    Continuar
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    variant="contained"
                    disabled={loading}
                    sx={{
                      minWidth: { xs: '100%', sm: 240 },
                      minHeight: 54,
                      borderRadius: '13px',
                      color: '#17202B',
                      fontWeight: 800,
                      fontSize: '0.95rem',
                      textTransform: 'none',
                      background: 'linear-gradient(100deg, #80DED2, #B98AD9)',
                      boxShadow: 'none',

                      '&:hover': {
                        background: 'linear-gradient(100deg, #9AE9DF, #CBA0E5)',
                      },

                      '&.Mui-disabled': {
                        color: '#777D8F',
                        background: '#454653',
                      },
                    }}
                  >
                    {loading ? (
                      <Stack direction="row" spacing={1} alignItems="center">
                        <CircularProgress size={19} sx={{ color: '#FFFFFF' }} />
                        <span>Registrando...</span>
                      </Stack>
                    ) : (
                      'Crear mi cuenta'
                    )}
                  </Button>
                )}
              </Stack>
            </Box>
          </Box>
        </Paper>

        {/* PIE DE PÁGINA */}

        <Typography
          textAlign="center"
          sx={{
            mt: 4,
            color: '#73798B',
            fontSize: '0.8rem',
          }}
        >
          © {new Date().getFullYear()} Modelia. Todos los derechos reservados.
        </Typography>
      </Box>
    </Box>
  );
}
