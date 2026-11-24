import { useMemo, useEffect, ReactElement, useState } from 'react';
import { Stack, Avatar, Tooltip, Typography, CircularProgress } from '@mui/material';
import {
  GridApi,
  DataGrid,
  GridSlots,
  GridColDef,
  useGridApiRef,
  GridRenderCellParams
} from '@mui/x-data-grid';
import { rows } from '../../../../data/operaciones-data';
import { stringAvatar } from '../../../../helpers/string-avatar';
import { currencyFormat } from '../../../../helpers/format-functions';
import CustomPagination from '../../../common/CustomPagination';
import CustomNoResultsOverlay from '../../../common/CustomNoResultsOverlay';
import { obtenerDatosOperacionesArbitraje } from '@server/server';

type Props = {
  searchText: string;
  userData: any;
};

const OperationTable: React.FC<Props> = ({ searchText, userData }) => {
  const [datosOperaciones, setDatosOperaciones] = useState<any[]>([]); // Ahora será un array de objetos
  const apiRef = useGridApiRef();
  const idUsuario = userData?.idUser;

  // ✅ useEffect para cargar operaciones solo una vez
  useEffect(() => {
    const cargarDatos = async () => {
      if (!idUsuario) return;
      const data = await obtenerDatosOperacionesArbitraje("Operaciones_arbitraje", "usuario_id", idUsuario);
      if (data) {
        const rows = Object.entries(data).map(([id, obj]) => ({
          id,
          ...obj,
        }));
        setDatosOperaciones(rows);
      }
    };
    cargarDatos();
  }, [idUsuario]);

  const columns: GridColDef[] = [
    { field: 'idRegistro', headerName: 'ID', resizable: false, minWidth: 60 },
    { field: 'usuario_id', headerName: 'Id usuario', resizable: false, minWidth: 60 },
    {
      field: 'fecha_operacion',
      headerName: 'Fecha operación',
      resizable: false,
      align: 'left',
      headerAlign: 'center',
      minWidth: 180
    },
    {
      field: 'crypto',
      headerName: 'Crypto',
      renderCell: (params: GridRenderCellParams<any, any, any>) => (
        <Stack direction="row" gap={1} alignItems="center">
          <Tooltip title={params.row.crypto} placement="top" arrow style={{marginRight: "5px"}}>
            <Avatar {...stringAvatar(params.row.crypto)} />
          </Tooltip>
          <Typography variant="body2">{params.row.crypto}</Typography>
        </Stack>
      ),
      resizable: false,
      align: 'center',
      headerAlign: 'center',
      flex: 1,
      minWidth: 110,
    },
    {
      field: 'exchange_compra',
      headerName: 'Exchange compra',
      resizable: false,
      align: 'center',
      headerAlign: 'center',
      flex: 0.5,
      minWidth: 160
    },
    {
      field: 'precio_compra',
      headerName: 'Precio compra',
      resizable: false,
      align: 'center',
      headerAlign: 'center',
      flex: 1,
      minWidth: 160
    },
    {
      field: 'exchange_venta',
      headerName: 'Exchange venta',
      sortable: false,
      resizable: false,
      align: 'center',
      headerAlign: 'center',
      flex: 1,
      minWidth: 150
    },
    {
      field: 'precio_venta',
      headerName: 'Precio venta',
      resizable: false,
      sortable: false,
      align: 'center',
      headerAlign: 'center',
      flex: 1,
      minWidth: 150,
      valueFormatter: (value) => currencyFormat(value, { minimumFractionDigits: 2 }),
    },
    {
      field: 'ganancia',
      headerName: 'Ganancia',
      sortable: false,
      resizable: false,
      align: 'center',
      headerAlign: 'center',
      flex: 1,
      minWidth: 95
    },
    {
      field: 'monto',
      headerName: 'Monto',
      sortable: false,
      resizable: false,
      align: 'center',
      headerAlign: 'center',
      flex: 1,
      minWidth: 95
    },
    {
      field: 'roi',
      headerName: 'Roi',
      sortable: false,
      resizable: false,
      align: 'center',
      headerAlign: 'center',
      flex: 1,
      minWidth: 50
    },
    {
      field: 'saldo_futuro',
      headerName: 'Saldo futuro',
      sortable: false,
      resizable: false,
      align: 'center',
      headerAlign: 'center',
      flex: 1,
      minWidth: 130
    },
    {
      field: 'estado',
      headerName: 'Estado',
      sortable: false,
      resizable: false,
      flex: 1,
      minWidth: 80
    },
  ];

  const visibleColumns = useMemo(
    () => columns.filter((column) => column.field !== 'idRegistro' && column.field !== 'usuario_id'),
    [columns]
  );

  // ✅ Aplica el filtro cada vez que searchText cambie
  useEffect(() => {
    if (apiRef.current) {
      apiRef.current.setQuickFilterValues(
        searchText.split(/\b\W+\b/).filter((word) => word !== ''),
      );
    }
  }, [searchText]);

  // ✅ Resize del DataGrid al cambiar el tamaño de la ventana
  useEffect(() => {
    const handleResize = () => {
      if (apiRef.current) {
        apiRef.current.resize();
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <DataGrid
      apiRef={apiRef}
      density="standard"
      columns={visibleColumns}      
      rows={datosOperaciones}
      autoHeight={false}
      rowHeight={56}
      checkboxSelection={false} // <- esto puede omitirse si nunca se activó
      disableRowSelectionOnClick // <- evita selección al hacer clic (opcional)
      disableColumnMenu
      onResize={() => {
        apiRef.current.autosizeColumns({
          includeOutliers: true,
          expand: true,
        });
      }}
      initialState={{
        pagination: { paginationModel: { page: 0, pageSize: 4 } },
        sorting: {
          sortModel: [{ field: 'fecha_operacion', sort: 'desc' }]
        },
      }}
      slots={{
        loadingOverlay: CircularProgress as GridSlots['loadingOverlay'],
        pagination: CustomPagination as GridSlots['pagination'],
        noResultsOverlay: CustomNoResultsOverlay as GridSlots['noResultsOverlay'],
      }}
      slotProps={{
        pagination: { labelRowsPerPage: datosOperaciones.length },
      }}
      sx={{
        height: 1,
        width: 1,
        tableLayout: 'fixed',
        scrollbarWidth: 'thin',
      }}
    />
  );
};

export default OperationTable;