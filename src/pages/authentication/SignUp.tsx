import { useMemo, useState } from 'react';
import type { ChangeEvent, FormEvent, ReactNode } from 'react';
import {
  Alert,
  Box,
  Button,
  ButtonBase,
  Checkbox,
  Chip,
  CircularProgress,
  FormControlLabel,
  Grid,
  IconButton,
  LinearProgress,
  MenuItem,
  Paper,
  Radio,
  Stack,
  Step,
  StepLabel,
  Stepper,
  TextField,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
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
const LOGIN = '/modelia/authentication/login';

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

// ===== Identidad visual =====
const C = {
  bg: '#090b10',
  card: '#11151f',
  raised: '#171c29',
  input: '#0d1018',
  gold: '#f2c14e',
  coral: '#ff8a65',
  text: '#f5f7fb',
  muted: '#9aa4b8',
  border: 'rgba(255,255,255,0.08)',
};
const gradient = `linear-gradient(90deg, ${C.gold}, ${C.coral})`;
const pageGold = 'linear-gradient(135deg, #e5c358, #b89228)';

const rootSx = {
  minHeight: '100vh',
  width: '100vw',
  position: 'relative',
  left: '50%',
  transform: 'translateX(-50%)',
  boxSizing: 'border-box',
  overflowX: 'hidden',
  px: { xs: 1.5, sm: 3, md: 4 },
  py: { xs: 3, md: 5 },
  bgcolor: C.bg,
  backgroundImage: 'radial-gradient(circle at 50% -10%, rgba(242,193,78,.11), transparent 48%)',
  color: C.text,
  '& .MuiTypography-root, & .MuiButton-root, & .MuiInputBase-root, & .MuiFormLabel-root': {
    fontFamily: 'Inter, sans-serif',
  },
  '& .MuiOutlinedInput-root': { bgcolor: C.input, color: C.text, borderRadius: '10px' },
  '& .MuiOutlinedInput-notchedOutline': { borderColor: C.border },
  '& .Mui-focused:not(.Mui-error) .MuiOutlinedInput-notchedOutline': { borderColor: C.gold },
  '& .MuiInputLabel-root, & .MuiSelect-icon': { color: C.muted },
  '& .MuiFormControl-root > .MuiInputLabel-root': {
    position: 'static',
    transform: 'none',
    fontSize: 12,
    fontWeight: 500,
    mb: 0.75,
    maxWidth: '100%',
  },
  '& .MuiOutlinedInput-notchedOutline': { top: 0, borderColor: C.border },
  '& .MuiOutlinedInput-notchedOutline legend': { display: 'none' },
  '& .MuiOutlinedInput-input': { py: '13px', fontSize: 14 },
  '& .MuiCheckbox-root, & .MuiRadio-root': { color: C.muted },
  '& .Mui-checked': { color: `${C.gold} !important` },
  '& .MuiStepLabel-label': { color: `${C.muted} !important` },
  '& .MuiStepIcon-root': { color: C.raised },
  '& .MuiStepLabel-label.MuiStepLabel-alternativeLabel': {
    fontSize: { xs: '0.7rem', sm: '0.875rem' },
  },
  '& .MuiChip-root': { maxWidth: '100%' },
  '& .MuiStepIcon-root.Mui-active, & .MuiStepIcon-root.Mui-completed': { color: C.gold },
  '& .MuiStepIcon-text': { fill: C.text },
  '& .Mui-active .MuiStepIcon-text': { fill: C.bg },
};

const primarySx = {
  minHeight: 48,
  px: 4,
  borderRadius: '10px',
  textTransform: 'none',
  fontWeight: 700,
  color: C.bg,
  background: pageGold,
  '&:hover': { background: pageGold, filter: 'brightness(1.06)' },
  '&.Mui-disabled': { background: C.raised, color: C.muted },
};

function NovakLogo({ size = 'large' }: { size?: 'large' | 'small' }) {
  const small = size === 'small';
  const tile = small ? 40 : { xs: 52, sm: 62 };
  // Baja el emblema para que la base de la N quede sobre la línea del texto
  const drop = small ? '8px' : { xs: '10.5px', sm: '12.5px' };
  const big = small ? '23px' : { xs: '28px', sm: '34px' };
  const little = small ? '15px' : { xs: '18px', sm: '22px' };
  const word = { fontFamily: 'Sora, sans-serif', fontWeight: 700, lineHeight: 1.2 };

  return (
    <Stack
      direction="row"
      alignItems="baseline"
      justifyContent="center"
      role="img"
      aria-label="NÓVAK Admin"
    >
      <style>
        {
          "@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@700&display=swap');"
        }
      </style>
      <Box
        component="svg"
        viewBox="0 0 64 64"
        aria-hidden="true"
        sx={{ width: tile, height: tile, flexShrink: 0, position: 'relative', top: drop }}
      >
        <defs>
          <linearGradient id={`novak-${size}`} x1="0" y1="1" x2="1" y2="0">
            <stop stopColor={C.gold} />
            <stop offset="1" stopColor={C.coral} />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="20" fill={`url(#novak-${size})`} />
        <path
          d="M20 47V17L44 47V17"
          fill="none"
          stroke={C.bg}
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Box>
      <Box component="span" sx={{ ...word, fontSize: big, ml: 0.5, color: C.text }}>
        ÓVAK
      </Box>
      <Box
        component="span"
        sx={{
          ...word,
          fontSize: little,
          ml: 1,
          background: gradient,
          WebkitBackgroundClip: 'text',
          color: 'transparent',
        }}
      >
        Admin
      </Box>
    </Stack>
  );
}

function Section({
  num,
  title,
  description,
  children,
}: {
  num: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, sm: 3, lg: 4 },
        borderRadius: '12px',
        bgcolor: C.raised,
        border: `1px solid ${C.border}`,
      }}
    >
      <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 2.5 }}>
        <Box
          sx={{
            px: 1.1,
            py: 0.4,
            borderRadius: '6px',
            bgcolor: 'rgba(212,175,55,.12)',
            color: '#f0d77b',
            fontSize: 11,
            fontWeight: 700,
          }}
        >
          {num}
        </Box>
        <Box>
          <Typography color={C.text} fontSize={15} fontWeight={600}>
            {title}
          </Typography>
          <Typography color={C.muted} fontSize={12}>
            {description}
          </Typography>
        </Box>
      </Stack>
      {children}
    </Paper>
  );
}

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
    if (!password) return { value: 0, label: 'Sin contraseña', color: '#646979' };
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    if (score <= 2) return { value: 30, label: 'Débil', color: '#EF6464' };
    if (score <= 3) return { value: 65, label: 'Media', color: '#E9B65D' };
    return { value: 100, label: 'Fuerte', color: '#22c55e' };
  }, [form.password]);

  const updateField = <K extends keyof SignUpFormData>(field: K, value: SignUpFormData[K]) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
    setFeedback(null);
  };

  const handleChange =
    (field: keyof SignUpFormData) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      updateField(field, event.target.value as SignUpFormData[keyof SignUpFormData]);
    };

  const validateStep = (step: number): boolean => {
    const e: FormErrors = {};
    if (step === 0) {
      if (!form.nombre.trim()) e.nombre = 'Ingresa tu nombre.';
      if (!form.apellido.trim()) e.apellido = 'Ingresa tus apellidos.';
      if (!form.nombreArtistico.trim()) e.nombreArtistico = 'Ingresa tu nombre artístico.';
      if (!form.email.trim()) e.email = 'Ingresa tu correo electrónico.';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
        e.email = 'Ingresa un correo electrónico válido.';
      if (!form.telefono.trim()) e.telefono = 'Ingresa tu número de teléfono.';
      if (!form.pais) e.pais = 'Selecciona tu país.';
      if (!form.ciudad.trim()) e.ciudad = 'Ingresa tu ciudad.';
      if (form.workMode === 'estudio' && !form.nombreEstudio.trim())
        e.nombreEstudio = 'Ingresa el nombre del estudio.';
    }
    if (step === 1) {
      if (!form.experiencia) e.experiencia = 'Selecciona tu experiencia.';
      if (!form.plataforma) e.plataforma = 'Selecciona una plataforma.';
      if (form.idiomas.length === 0) e.idiomas = 'Selecciona al menos un idioma.';
      if (!form.disponibilidad) e.disponibilidad = 'Selecciona tu disponibilidad.';
    }
    if (step === 2) {
      if (!form.password) e.password = 'Crea una contraseña.';
      else if (form.password.length < 8)
        e.password = 'La contraseña debe tener al menos 8 caracteres.';
      if (!form.confirmPassword) e.confirmPassword = 'Confirma tu contraseña.';
      else if (form.password !== form.confirmPassword)
        e.confirmPassword = 'Las contraseñas no coinciden.';
      if (!form.mayorEdad) e.mayorEdad = 'Debes confirmar que eres mayor de edad.';
      if (!form.aceptaTerminos) e.aceptaTerminos = 'Debes aceptar los términos y condiciones.';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const goTo = (step: number) => {
    setActiveStep(step);
    setFeedback(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const handleNext = () => {
    if (validateStep(activeStep)) goTo(Math.min(activeStep + 1, 2));
  };
  const handleBack = () => goTo(Math.max(activeStep - 1, 0));

  // API: se conserva la lógica original del registro.
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validateStep(2)) return;
    setLoading(true);
    setFeedback(null);
    try {
      const studio = form.workMode === 'estudio';
      const payload = {
        ...form,
        nombre: form.nombre.trim(),
        apellido: form.apellido.trim(),
        nombreArtistico: form.nombreArtistico.trim(),
        email: form.email.trim().toLowerCase(),
        telefono: form.telefono.trim(),
        ciudad: form.ciudad.trim(),
        nombreEstudio: studio ? form.nombreEstudio.trim() : '',
        codigoEstudio: studio ? form.codigoEstudio.trim() : '',
        aceptaMayorEdad: form.mayorEdad,
        aceptaTerminos: form.aceptaTerminos,
      };
      const response = await fetch('/realizaRegistroUsuario', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      let result: Record<string, unknown> = {};
      try {
        result = await response.json();
      } catch {
        result = {};
      }
      if (!response.ok) {
        throw new Error(
          typeof result.message === 'string'
            ? result.message
            : typeof result.error === 'string'
              ? result.error
              : 'No fue posible completar el registro.',
        );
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

  const field = (
    label: string,
    name: keyof SignUpFormData,
    placeholder = '',
    type = 'text',
    autoComplete?: string,
    md = 6,
  ) => (
    <Grid item xs={12} sm={md}>
      <TextField
        fullWidth
        label={label}
        placeholder={placeholder}
        type={type}
        autoComplete={autoComplete}
        value={form[name] as string}
        onChange={handleChange(name)}
        error={Boolean(errors[name])}
        helperText={errors[name]}
      />
    </Grid>
  );

  const select = (label: string, name: keyof SignUpFormData, options: string[], md = 6) => (
    <Grid item xs={12} sm={md}>
      <TextField
        fullWidth
        select
        label={label}
        value={form[name] as string}
        onChange={handleChange(name)}
        error={Boolean(errors[name])}
        helperText={errors[name]}
      >
        {options.map((o) => (
          <MenuItem key={o} value={o}>
            {o}
          </MenuItem>
        ))}
      </TextField>
    </Grid>
  );

  const passwordField = (
    label: string,
    name: 'password' | 'confirmPassword',
    show: boolean,
    toggle: () => void,
  ) => (
    <TextField
      fullWidth
      label={label}
      type={show ? 'text' : 'password'}
      value={form[name]}
      onChange={handleChange(name)}
      error={Boolean(errors[name])}
      helperText={errors[name]}
      autoComplete="new-password"
      InputProps={{
        endAdornment: (
          <Button
            size="small"
            onClick={toggle}
            sx={{
              background: '#8A6A14', // dorado oscuro
              color: '#FFFFFF', // letra blanca
              fontWeight: 700,
              textTransform: 'none',
              borderRadius: '8px',
              border: `1px solid ${C.gold}`, // borde dorado de la página
              px: 2.5,
              transition: 'all 0.2s ease',
              '&:hover': {
                background: '#725710', // un tono más oscuro
                boxShadow: '0 0 10px rgba(245, 196, 81, 0.5)',
              },
            }}
          >
            {show ? 'Ocultar' : 'Mostrar'}
          </Button>
        ),
      }}
    />
  );

  const check = (name: 'mayorEdad' | 'aceptaTerminos', label: string) => (
    <Box>
      <FormControlLabel
        label={label}
        control={
          <Checkbox checked={form[name]} onChange={(e) => updateField(name, e.target.checked)} />
        }
      />
      {errors[name] && (
        <Typography variant="caption" color="#EF7777" display="block">
          {errors[name]}
        </Typography>
      )}
    </Box>
  );

  if (registrationCompleted) {
    return (
      <Box sx={{ ...rootSx, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Paper
          elevation={0}
          sx={{
            position: 'relative',
            width: '100%',
            maxWidth: 560,
            p: { xs: 3, sm: 5 },
            textAlign: 'center',
            borderRadius: '18px',
            bgcolor: C.card,
            border: `1px solid ${C.border}`,
          }}
        >
          <IconButton
            onClick={() => {
              window.location.href = LOGIN;
            }}
            aria-label="Cerrar y volver al inicio de sesión"
            sx={{ position: 'absolute', top: 12, right: 12, color: C.muted }}
          >
            <CloseIcon />
          </IconButton>
          <Box sx={{ my: 2 }}>
            <NovakLogo />
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
  <CheckCircleIcon
    sx={{ fontSize: 72, color: '#22c55e', mb: 2 }}
  />
</Box>
          <Typography variant="h4" fontWeight={700} color={C.text}>
            ¡Registro exitoso!
          </Typography>
          <Typography color={C.gold} fontWeight={700} sx={{ my: 1.5 }}>
            BIENVENIDO A NOVAK ADMIN
          </Typography>
          <Typography color={C.muted} sx={{ mb: 3 }}>
            Tu información ha sido recibida correctamente. Gracias por iniciar tu proceso de
            registro en NOVAK. Estamos encantados de tenerte con nosotros.
          </Typography>
          {feedback && (
            <Alert severity={feedback.severity} sx={{ mb: 3, textAlign: 'left' }}>
              {feedback.message}
            </Alert>
          )}
          <Button
            fullWidth
            onClick={() => {
              window.location.href = LOGIN;
            }}
            sx={primarySx}
          >
            Ir al inicio de sesión
          </Button>
          <Typography variant="caption" color={C.muted} display="block" sx={{ mt: 4 }}>
            Gracias por confiar en NOVAK.
          </Typography>
        </Paper>
      </Box>
    );
  }

  const progress = ((activeStep + 1) / steps.length) * 100;

  return (
    <Box sx={rootSx}>
      <Box sx={{ width: '100%', maxWidth: { md: 960, lg: 1140, xl: 1280 }, mx: 'auto' }}>
        <Stack alignItems="center" textAlign="center" spacing={2} sx={{ mb: 4 }}>
          <NovakLogo />
          <Chip
            label="• PORTAL DE GESTIÓN & REGISTRO"
            size="small"
            sx={{
              color: '#F6C453',
              border: '1.8px solid transparent',
              background: `
                linear-gradient(#1C1A17, #1C1A17) padding-box,
                linear-gradient(225deg, #FF8A65, #F6C453) border-box
              `,
              borderRadius: '20px',
              marginTop: '10px',
              padding: '15px',
              '& .MuiChip-label': {
                fontWeight: 900,
              },
            }}
          />
          <Typography
            component="h1"
            sx={{ fontSize: { xs: '1.75rem', sm: '2.25rem' }, fontWeight: 700 }}
          >
            Tu operación en un solo lugar
          </Typography>
          <Typography color={C.muted}>
            Crea tu perfil en NÓVAK Admin. Regístrate de manera independiente o vincula tu cuenta a
            un estudio.
          </Typography>
        </Stack>

        <Paper
          elevation={0}
          sx={{
            overflow: 'hidden',
            borderRadius: '18px',
            bgcolor: C.card,
            border: `1px solid ${C.border}`,
          }}
        >
          <Box
            sx={{
              p: { xs: 2.5, sm: 4 },
              borderTop: '2px solid #d4af37',
              background: 'linear-gradient(135deg, #161b28, #10141e)',
              borderBottom: `1px solid ${C.border}`,
            }}
          >
            <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={2}>
              <Stack direction="row" alignItems="center" spacing={1.5}>
                <Box
                  sx={{
                    width: 36,
                    height: 36,
                    flexShrink: 0,
                    borderRadius: '10px',
                    display: 'grid',
                    placeItems: 'center',
                    fontWeight: 700,
                    color: '#f0d77b',
                    bgcolor: 'rgba(212,175,55,.12)',
                    border: '1px solid rgba(212,175,55,.35)',
                  }}
                >
                  {activeStep + 1}
                </Box>
                <Box>
                  <Typography color={C.text} fontSize={18} fontWeight={700}>
                    {['Crear cuenta', 'Perfil profesional', 'Seguridad'][activeStep]}
                  </Typography>
                  <Typography color={C.muted} fontSize={13}>
                    Registro exclusivo para mayores de edad
                  </Typography>
                </Box>
              </Stack>
              <Chip
                label={`Paso ${activeStep + 1} de ${steps.length}`}
                sx={{ color: C.gold, border: `1px solid ${C.border}` }}
              />
            </Stack>
            <Stack direction="row" justifyContent="space-between" sx={{ mt: 2, mb: 1 }}>
              <Typography color={C.muted} fontSize={12}>
                Progreso del registro
              </Typography>
              <Typography color={C.muted} fontSize={12}>
                {Math.round(progress)}%
              </Typography>
            </Stack>
            <LinearProgress
              variant="determinate"
              value={progress}
              sx={{
                height: 6,
                borderRadius: 8,
                bgcolor: C.border,
                '& .MuiLinearProgress-bar': {
                  background: 'linear-gradient(90deg, #b89228, #f0d77b)',
                },
              }}
            />
          </Box>

          <Box sx={{ p: { xs: 1.5, sm: 3, md: 4, lg: 5 } }}>
            <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 4 }}>
              {steps.map((s) => (
                <Step key={s}>
                  <StepLabel>{s}</StepLabel>
                </Step>
              ))}
            </Stepper>
            {feedback && (
              <Alert severity={feedback.severity} onClose={() => setFeedback(null)} sx={{ mb: 3 }}>
                {feedback.message}
              </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit} noValidate>
              {activeStep === 0 && (
                <Stack spacing={2.5}>
                  <Section
                    num="01"
                    title="Modalidad de trabajo"
                    description="Selecciona cómo deseas formar parte de NOVAK."
                  >
                    <Grid container spacing={2}>
                      {(['independiente', 'estudio'] as const).map((mode) => (
                        <Grid item xs={12} sm={6} key={mode}>
                          <ButtonBase
                            onClick={() => updateField('workMode', mode)}
                            aria-pressed={form.workMode === mode}
                            sx={{
                              width: '100%',
                              p: 2,
                              textAlign: 'left',
                              borderRadius: '10px',
                              bgcolor: C.input,
                              border: `1px solid ${form.workMode === mode ? C.gold : C.border}`,
                            }}
                          >
                            <Box flex={1}>
                              <Typography color={C.text} fontWeight={600}>
                                {mode === 'estudio' ? 'Con un estudio' : 'Independiente'}
                              </Typography>
                              <Typography color={C.muted} variant="body2">
                                {mode === 'estudio'
                                  ? 'Formo parte de un estudio webcam.'
                                  : 'Gestiono mi propio perfil.'}
                              </Typography>
                            </Box>
                            <Radio checked={form.workMode === mode} />
                          </ButtonBase>
                        </Grid>
                      ))}
                    </Grid>
                  </Section>
                  <Section
                    num="02"
                    title="Información personal"
                    description="Completa tus datos para crear tu identidad en NOVAK."
                  >
                    <Grid container spacing={2}>
                      {field('Nombre', 'nombre', 'Tu nombre', 'text', 'given-name')}
                      {field('Apellidos', 'apellido', 'Tus apellidos', 'text', 'family-name')}
                      {field(
                        'Nombre artístico',
                        'nombreArtistico',
                        'Nombre con el que deseas presentarte',
                      )}
                      {field('Correo electrónico', 'email', 'correo@ejemplo.com', 'email', 'email')}
                      {field(
                        'Número de teléfono',
                        'telefono',
                        'Tu número de contacto',
                        'tel',
                        'tel',
                      )}
                      {select('País', 'pais', countries)}
                      {field(
                        'Ciudad',
                        'ciudad',
                        'Ciudad donde resides',
                        'text',
                        'address-level2',
                        12,
                      )}
                    </Grid>
                  </Section>
                  {form.workMode === 'estudio' && (
                    <Section
                      num="03"
                      title="Información del estudio"
                      description="Indica los datos del estudio al que perteneces."
                    >
                      <Grid container spacing={2}>
                        {field('Nombre del estudio', 'nombreEstudio', 'Nombre del estudio')}
                        {field(
                          'Código del estudio',
                          'codigoEstudio',
                          'Código de invitación (si tienes uno)',
                        )}
                      </Grid>
                    </Section>
                  )}
                </Stack>
              )}

              {activeStep === 1 && (
                <Stack spacing={2.5}>
                  <Section
                    num="03"
                    title="Perfil profesional"
                    description="Cuéntanos un poco sobre tu trayectoria y experiencia."
                  >
                    <Grid container spacing={2}>
                      {select('Experiencia', 'experiencia', experienceOptions)}
                      {select('Plataforma principal', 'plataforma', platformOptions)}
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          select
                          label="Idiomas que hablas"
                          value={form.idiomas}
                          onChange={(event) => {
                            const value = event.target.value as unknown as string | string[];
                            updateField(
                              'idiomas',
                              typeof value === 'string' ? value.split(',') : value,
                            );
                          }}
                          error={Boolean(errors.idiomas)}
                          helperText={errors.idiomas}
                          SelectProps={{
                            multiple: true,
                            renderValue: (selected) => (selected as string[]).join(', '),
                          }}
                        >
                          {languages.map((l) => (
                            <MenuItem key={l} value={l}>
                              <Checkbox checked={form.idiomas.includes(l)} />
                              {l}
                            </MenuItem>
                          ))}
                        </TextField>
                      </Grid>
                      {select('Disponibilidad', 'disponibilidad', availabilityOptions, 12)}
                    </Grid>
                  </Section>
                  <Section
                    num="04"
                    title="Tu perfil en NOVAK"
                    description="Esta información nos ayudará a conocer tu perfil profesional y facilitar el proceso de registro."
                  >
                    {null}
                  </Section>
                </Stack>
              )}

              {activeStep === 2 && (
                <Stack spacing={2.5}>
                  <Section
                    num="04"
                    title="Crea tu contraseña"
                    description="Utiliza una contraseña segura para proteger tu cuenta."
                  >
                    <Stack spacing={2}>
                      {passwordField('Contraseña', 'password', showPassword, () =>
                        setShowPassword((p) => !p),
                      )}
                      <Box>
                        <Typography variant="caption" sx={{ color: passwordStrength.color }}>
                          Seguridad de la contraseña: {passwordStrength.label}
                        </Typography>
                        <LinearProgress
                          variant="determinate"
                          value={passwordStrength.value}
                          sx={{
                            height: 6,
                            borderRadius: 8,
                            bgcolor: C.border,
                            '& .MuiLinearProgress-bar': { bgcolor: passwordStrength.color },
                          }}
                        />
                        <Typography variant="caption" color={C.muted}>
                          Usa al menos 8 caracteres, combinando letras, números y símbolos.
                        </Typography>
                      </Box>
                      {passwordField(
                        'Confirmar contraseña',
                        'confirmPassword',
                        showConfirmPassword,
                        () => setShowConfirmPassword((p) => !p),
                      )}
                    </Stack>
                  </Section>
                  <Section
                    num="05"
                    title="Confirmaciones"
                    description="Antes de finalizar, necesitamos que confirmes lo siguiente."
                  >
                    {check('mayorEdad', 'Confirmo que soy mayor de edad.')}
                    {check(
                      'aceptaTerminos',
                      'Acepto los términos y condiciones y la política de privacidad de NOVAK.',
                    )}
                  </Section>
                </Stack>
              )}

              <Stack
                direction={{ xs: 'column-reverse', sm: 'row' }}
                justifyContent="space-between"
                spacing={2}
                sx={{ mt: 3 }}
              >
                <Button
                  type="button"
                  variant="outlined"
                  onClick={handleBack}
                  disabled={activeStep === 0 || loading}
                  sx={{
                    minHeight: 48,
                    px: 4,
                    borderRadius: '10px',
                    textTransform: 'none',
                    color: C.muted,
                    borderColor: C.border,
                  }}
                >
                  ← Anterior
                </Button>
                {activeStep < steps.length - 1 ? (
                  <Button key="next" type="button" onClick={handleNext} sx={primarySx}>
                    Continuar →
                  </Button>
                ) : (
                  <Button key="submit" type="submit" disabled={loading} sx={primarySx}>
                    {loading ? (
                      <>
                        <CircularProgress size={18} sx={{ mr: 1 }} />
                        Registrando...
                      </>
                    ) : (
                      'Finalizar registro ✓'
                    )}
                  </Button>
                )}
              </Stack>
            </Box>
          </Box>
        </Paper>

        <Stack alignItems="center" spacing={1.5} sx={{ mt: 4 }}>
          <Typography variant="caption" color={C.muted}>
            © {new Date().getFullYear()} NOVAK Admin. Todos los derechos reservados.
          </Typography>
        </Stack>
      </Box>
    </Box>
  );
}
