import * as React from 'react';
import { Box, Button, Typography, Modal, IconButton, TextField } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { SiReactivex } from 'react-icons/si';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import  {SweetAlert} from '../../../../common/SweetAlert';
import styles from '../styles.module.css';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

export default function OpenExecute({
  widthScreen,
  textBtn,
  eventClickExecute,
  eventInputOperation,
  valueRoi,
  selectCrypto,
  setInputOperation,
  setSelectCrypto,
  setValueRoi,
  setSelectExchangeBuy,
  setSelectValueBuy,
  setSelectExchangeSell,
  setSelectValueSell,
}: any) {
  const [open, setOpen] = React.useState(false); // Se crea estado para abrir modal de confirmar operación

  // Función para abrir modal de confirmar operación
  const handleOpen = () => {
    // Se valida si hay una moneda selccionada
    if (Object.keys(selectCrypto).length !== 0) {
      setOpen(true); // Se abre modal
    } else {      
      SweetAlert("error","Seleccione una moneda", "top-end"); // Se muestra alerta de error     
    }
  };

  // Función para cerrar modal de confirmar operación con botón x
  const handleClose = () => {
    setOpen(false); // Se cierra modal
    setInputOperation(''); // Se deja vacío estado que almacena el valor de la operación
  };

  return (
    <div>
      <Button
        variant="contained"
        startIcon={
          <SiReactivex
            style={{
              marginRight: '0.5vw',
              fontSize:
                widthScreen < 331
                  ? 'calc(0.8rem + 0.8vw)'
                  : widthScreen < 738
                  ? 'calc(1rem + 1vw)'
                  : widthScreen < 1300
                  ? 'calc(0.8rem + 1vw)'
                  : widthScreen < 1600
                  ? 'calc(1rem + 1vw)'
                  : widthScreen < 2000
                  ? 'calc(1.1rem + 1vw)'
                  : 'calc(1.2rem + 1vw)',
            }}
          />
        }
        className={styles.buttonExecute}
        onClick={handleOpen}
      >
        <Typography
          style={{
            fontSize:
              widthScreen < 331
                ? 'calc(0.55rem + 0.55vw)'
                : widthScreen < 738
                ? 'calc(0.71rem + 0.71vw)'
                : widthScreen < 1300
                ? 'calc(0.60rem + 0.60vw)'
                : widthScreen < 1600
                ? 'calc(0.72rem + 0.72vw)'
                : widthScreen < 2001
                ? 'calc(0.65rem + 0.65vw)'
                : 'calc(0.70rem + 0.70vw)',
            fontWeight: 'bold', // ✅ Negrita
          }}
        >
          {textBtn}
        </Typography>
      </Button>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
        className={styles.modalExecute}
      >
        <Box sx={style} className={styles.boxExecute}>
          <Typography
            id="modal-modal-title"
            className={styles.tittleOperation}
            sx={{ display: 'flex', justifyContent: 'space-between' }}
            component="div"
          >
            <Typography
              style={{
                fontSize:
                  widthScreen < 331
                    ? 'calc(0.73rem + 0.73vw)'
                    : widthScreen < 738
                    ? 'calc(0.85rem + 0.85vw)'
                    : widthScreen < 1300
                    ? 'calc(0.70rem + 0.70vw)'
                    : widthScreen < 1600
                    ? 'calc(0.72rem + 0.72vw)'
                    : widthScreen < 2001
                    ? 'calc(0.63rem + 0.63vw)'
                    : 'calc(0.72rem + 0.72vw)',
                fontWeight: 'bold', // ✅ Negrita
              }}
            >
              Ejecutar operación
            </Typography>

            <IconButton onClick={handleClose} className={styles.iconCloseOperation}>
              <CloseIcon
                className={styles.iconCloseFont}
                style={{
                  fontSize:
                    widthScreen < 331
                      ? 'calc(0.73rem + 0.73vw)'
                      : widthScreen < 738
                      ? 'calc(0.85rem + 0.85vw)'
                      : widthScreen < 1300
                      ? 'calc(0.70rem + 0.70vw)'
                      : widthScreen < 1600
                      ? 'calc(0.72rem + 0.72vw)'
                      : widthScreen < 2001
                      ? 'calc(0.63rem + 0.63vw)'
                      : 'calc(0.72rem + 0.72vw)',
                }}
              />
            </IconButton>
          </Typography>

          <Typography
            className={styles.tittleMount}
            style={{
              fontSize:
                widthScreen < 331
                  ? 'calc(0.63rem + 0.63vw)'
                  : widthScreen < 738
                  ? 'calc(0.68rem + 0.68vw)'
                  : widthScreen < 1300
                  ? 'calc(0.57rem + 0.57vw)'
                  : widthScreen < 1600
                  ? 'calc(0.60rem + 0.60vw)'
                  : widthScreen < 2001
                  ? 'calc(0.50rem + 0.50vw)'
                  : 'calc(0.58rem + 0.58vw)',
              fontWeight: 'bold',
            }}
          >
            Monto:
          </Typography>

          <TextField
            variant="standard"
            InputProps={{ disableUnderline: true }}
            size="small"
            className={styles.textFieldExecute}
            fullWidth
            onChange={(e) => eventInputOperation(e)}
          />

          <span className={styles.spanButtonConfirm}>
            <Button
              variant="contained"
              startIcon={
                <CheckCircleIcon
                  style={{
                    fontSize:
                      widthScreen < 331
                        ? 'calc(0.73rem + 0.73vw)'
                        : widthScreen < 738
                        ? 'calc(0.82rem + 0.82vw)'
                        : widthScreen < 1300
                        ? 'calc(0.70rem + 0.70vw)'
                        : widthScreen < 1600
                        ? 'calc(0.72rem + 0.72vw)'
                        : widthScreen < 2001
                        ? 'calc(0.63rem + 0.63vw)'
                        : 'calc(0.72rem + 0.72vw)',
                  }}
                />
              }
              style={{
                fontWeight: 'bold',
                fontSize:
                  widthScreen < 331
                    ? 'calc(0.73rem + 0.73vw)'
                    : widthScreen < 738
                    ? 'calc(0.82rem + 0.82vw)'
                    : widthScreen < 1300
                    ? 'calc(0.70rem + 0.70vw)'
                    : widthScreen < 1600
                    ? 'calc(0.72rem + 0.72vw)'
                    : widthScreen < 2001
                    ? 'calc(0.63rem + 0.63vw)'
                    : 'calc(0.72rem + 0.72vw)',
              }}
              className={styles.buttonConfirm}
              onClick={() =>
                eventClickExecute(
                  valueRoi,
                  setOpen,
                  setSelectCrypto,
                  setValueRoi,
                  setSelectExchangeBuy,
                  setSelectValueBuy,
                  setSelectExchangeSell,
                  setSelectValueSell,
                )
              }
            >
              Confirmar
            </Button>
          </span>
        </Box>
      </Modal>
    </div>
  );
}
