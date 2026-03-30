import { addHours, differenceInSeconds } from "date-fns";
import { useEffect, useMemo, useState } from "react";
import 'sweetalert2/src/sweetalert2.scss';
import Modal from "react-modal"
import DatePicker, { registerLocale } from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { es } from "date-fns/locale";
import Swal from "sweetalert2";
import { useUiStore } from "../../hooks/useUIStore";
import { useCalendarStore } from "../../hooks/useCalendarStore";

registerLocale("es", es);
const customStyles = {
    content: {
        top: '50%',
        left: '50%',
        right: 'auto',
        bottom: 'auto',
        marginRight: '-50%',
        transform: 'translate(-50%, -50%)',
    },
};

Modal.setAppElement("#root");



export const CalendarModal = () => {

    const {isDateModalOpen,closeDateModal} = useUiStore();
    const {activeEvent,startSavingEvent} = useCalendarStore();

    const [formValues, setFormValues] = useState({
        title: "",
        notes: "",
        start: new Date(),
        end: addHours(new Date(), 2)
    });

    const [formSubmitted, setFormSubmitted] = useState(false);

    const titleClass = useMemo(() => {
        if (!formSubmitted) return "";
        return (formValues.title.length > 0 ? ("") : ("is-invalid"));
    }, [formValues.title, formSubmitted]);

    const onInputChange = ({ target }: any) => {
        setFormValues({
            ...formValues, [target.name]: target.value
        })
    }


    useEffect(()=>{
        if(activeEvent !== null){
            setFormValues({...activeEvent});        
        }
    },[activeEvent]);

    const onCloseModal = () => {
        closeDateModal();
    }

    const onDateChange = (event: any, changing: string) => {
        setFormValues({
            ...formValues, [changing]: event
        });
    }

    const onSubmit = async (event) => {
        event.preventDefault();
        setFormSubmitted(true);

        const difference = differenceInSeconds(formValues.end, formValues.start);

        if (Number.isNaN(difference) || difference <= 0) {
            Swal.fire("Fechas incorrectas", "revisar las fechas ingresadas");
            return;
        }

        if (formValues.title.length <= 0) {
            Swal.fire("Titulo incorrecto");
            return;
        }

        await startSavingEvent(formValues);
        closeDateModal();
        setFormSubmitted(false);
    }

    return (
        <Modal className="modal" overlayClassName="modal-fondo" closeTimeoutMS={200} isOpen={isDateModalOpen} onRequestClose={onCloseModal} style={customStyles}>
            <h1> Nuevo evento </h1>
            <hr />
            <form onSubmit={onSubmit} className="container">

                <div className="form-group mb-2">
                    <label>Fecha y hora inicio</label>
                    <DatePicker locale="es" selected={formValues.start} className="form-control" onChange={(event: any) => onDateChange(event, "start")} dateFormat="Pp" showTimeSelect ></DatePicker>
                </div>

                <div className="form-group mb-2">
                    <label>Fecha y hora fin</label>
                    <DatePicker locale="es" minDate={formValues.start} selected={formValues.end} className="form-control" onChange={(event: any) => onDateChange(event, "end")} dateFormat="Pp" showTimeSelect ></DatePicker>
                </div>

                <hr />
                <div className="form-group mb-2">
                    <label>Titulo y notas</label>
                    <input
                        type="text"
                        className={`form-control ${titleClass}`}
                        placeholder="Título del evento"
                        name="title"
                        autoComplete="off"
                        value={formValues.title}
                        onChange={onInputChange}
                    />
                    <small id="emailHelp" className="form-text text-muted">Una descripción corta</small>
                </div>

                <div className="form-group mb-2">
                    <textarea
                        className="form-control"
                        placeholder="Notas"
                        rows={5}
                        name="notes"
                        value={formValues.notes}
                    ></textarea>
                    <small id="emailHelp" className="form-text text-muted">Información adicional</small>
                </div>

                <button
                    type="submit"
                    className="btn btn-outline-primary btn-block"
                >
                    <i className="far fa-save"></i>
                    <span> Guardar</span>
                </button>

            </form>
        </Modal>
    )
}
