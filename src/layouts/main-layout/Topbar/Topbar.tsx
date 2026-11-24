import { Box, Badge, Stack, AppBar, Toolbar, IconButton, Typography } from '@mui/material';
import { TbHexagonLetterC } from 'react-icons/tb';
import IconifyIcon from '../../../components/base/IconifyIcon';
import { ReactElement, useEffect, useState } from 'react';
import { drawerCloseWidth, drawerOpenWidth } from '..';
import UserDropdown from './UserDropdown';
import { useBreakpoints } from '../../../providers/BreakpointsProvider';

const Topbar = ({
  open,
  handleDrawerToggle,
}: {
  open: boolean;
  handleDrawerToggle: () => void;
}): ReactElement => {
  const { down } = useBreakpoints();

  const isMobileScreen = down('sm');

  // Se obtiene resolución de pantalla

  const [widthScreen, setWidthScreen] = useState(window.innerWidth);
  const updateDimensions = () => {
    setWidthScreen(window.innerWidth);
  };
  useEffect(() => {
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  return (
    <AppBar
      position="fixed"
      sx={{
        left: 0,
        ml: isMobileScreen ? 0 : open ? 60 : 27.5,
        width: isMobileScreen
          ? 1
          : open
          ? `calc(100% - ${drawerOpenWidth}px)`
          : `calc(100% - ${drawerCloseWidth}px)`,
        paddingRight: '0 !important',
      }}
    >
      <Toolbar
        component={Stack}
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{
          bgcolor: 'background.default',
          height: 116,
        }}
      >
        <Stack direction="row" gap={2} alignItems="center" ml={2.5} flex="1 1 52.5%">
          <IconButton
            color="inherit"
            aria-label="open drawer"
            onClick={handleDrawerToggle}
            edge="start"
          >
            <IconifyIcon
              icon={open ? 'ri:menu-unfold-4-line' : 'ri:menu-unfold-3-line'}
              color="common.white"
            />
          </IconButton>
          <Box className="">
            <Typography
              variant="h3"
              color="#3c78f2"
              aria-label="centered"
              className="font-weight-bold align-middle"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0px',
                fontSize:
                  widthScreen < 290
                    ? 'calc(0.30rem + 0.30vw)'
                    : widthScreen < 331
                    ? 'calc(0.50rem + 0.50vw)'
                    : widthScreen < 738
                    ? 'calc(0.85rem + 0.85vw)'
                    : widthScreen < 1500
                    ? 'calc(0.85rem + 0.85vw)'
                    : widthScreen < 2001
                    ? 'calc(0.9rem + 0.9vw)'
                    : 'calc(1rem + 1vw)',
              }}
            >
              <TbHexagonLetterC
                size={
                  widthScreen < 290
                    ? 'calc(1.30rem + 1.30vw)'
                    : widthScreen < 331
                    ? 'calc(1.50rem + 1.50vw)'
                    : widthScreen < 738
                    ? 'calc(1.65rem + 1.65vw)'
                    : widthScreen < 1500
                    ? 'calc(1.65rem + 1.65vw)'
                    : widthScreen < 2001
                    ? 'calc(1.7rem + 1.7vw)'
                    : 'calc(1.8rem + 1.8vw)'
                }
              />
              RYPTOARB
            </Typography>
          </Box>
        </Stack>
        <Stack
          direction="row"
          gap={3.75}
          alignItems="center"
          justifyContent="flex-end"
          mr={3.75}
          flex="1 1 20%"
        >
          <Badge
            color="error"
            badgeContent=" "
            variant="dot"
            sx={{
              '& .MuiBadge-badge': {
                top: 11,
                right: 11,
              },
            }}
          >
            <IconButton
              sx={{
                padding: 1,
              }}
            >
              <IconifyIcon icon="ph:bell-bold" width={29} height={32} />
            </IconButton>
          </Badge>
          <UserDropdown />
        </Stack>
      </Toolbar>
    </AppBar>
  );
};

export default Topbar;
