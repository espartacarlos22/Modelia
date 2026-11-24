import Swal from 'sweetalert2'; // Se import libreria de alerta

export function SweetAlert(tipo: any, texto: any, posicion: any) { // Componente para mostrar tipo de alerta
    const Toast = Swal.mixin({
        toast: true,
        customClass: {
            title: 'titleSweet',
        },
        position: posicion,
        showConfirmButton: false,
        timer: 1500,
        timerProgressBar: true,
        didOpen: (toast) => {
            toast.onmouseenter = Swal.stopTimer;
            toast.onmouseleave = Swal.resumeTimer;
        },
    });

    Toast.fire({
        icon:
            tipo === 'error'
                ? 'error'
                : tipo === 'confirmar'
                    ? 'success'
                    : tipo === 'informar'
                        ? 'info'
                        : 'question',
        title: texto,
        background:
            tipo === 'error'
                ? 'rgba(94, 8, 8, 0.98)'
                : 'rgba(2, 46, 1, 0.98)'
    });
}