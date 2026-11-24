import { Grid, Stack, Chip, Typography } from '@mui/material';
import { ReactElement } from 'react';
import SellIcon from '@mui/icons-material/Sell';

export const EtiquetaChip = (param: any): ReactElement => {
  const widthScreen = param.widthScreen;

  return (
    <>
      <Grid item xs={5} ml={0} mt={param.marginTop}>
        <Stack direction="row" spacing={1} mb={5}>
          <Chip
            icon={
              <SellIcon
                style={{
                  margin: '1.5px',
                  fontSize:
                    widthScreen < 331
                      ? 'calc(0.62rem + 0.62vw)'
                      : widthScreen < 738
                      ? 'calc(0.68rem + 0.68vw)'
                      : widthScreen < 1600
                      ? 'calc(0.56rem + 0.56vw)'
                      : widthScreen < 2001
                      ? 'calc(0.55rem + 0.55vw)'
                      : 'calc(0.46rem + 0.46vw)'
                }}
              />
            }
            label={
              <Typography
                component="h3"
                style={{
                  fontSize:
                    widthScreen < 331
                      ? 'calc(0.62rem + 0.62vw)'
                      : widthScreen < 738
                      ? 'calc(0.68rem + 0.68vw)'
                      : widthScreen < 1600
                      ? 'calc(0.56rem + 0.56vw)'
                      : widthScreen < 2001
                      ? 'calc(0.49rem + 0.49vw)'
                      : 'calc(0.46rem + 0.46vw)'
                }}
              >
                {' '}
                {param.text}{' '}
              </Typography>
            }
            size="medium"
            variant="outlined"
            color="primary"
          />
        </Stack>
      </Grid>
    </>
  );
};
