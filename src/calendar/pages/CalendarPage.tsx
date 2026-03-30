

import { useState, type SyntheticEvent } from "react";
import { localizer } from "../../helpers/calendarLocalizer";
import { getMessages } from "../../helpers/getMessages";
import { CalendarEvent } from "../components/CalendarEvent";
import { NavBar } from "../components/NavBar"
import { Calendar, type View } from "react-big-calendar";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { CalendarModal } from "../components/CalendarModal";
import { useUiStore } from "../../hooks/useUIStore";
import { useCalendarStore } from "../../hooks/useCalendarStore";
import { FabAddNew } from "../components/FabAddNew";
import { FabDelete } from "../components/FabDelete";


export const CalendarPage = () => {

  const {openDateModal} = useUiStore();
  const { events,setActiveEvent} = useCalendarStore();

  const [lastView,setLastView] = useState(localStorage.getItem("view") || "week");;

  const eventStyleGetter =(event,tart,end,isSelected)=>{
    const style ={
          backgroundColor: "#347CF7",
          borderRadius : "0px",
          opacity:"white"
    }

    return {style}
  };

  const onDoubleClick =(event:SyntheticEvent<HTMLElement>)=>{
    openDateModal();
  }

  const onSelect=(event:SyntheticEvent<HTMLElement, Event>)=>{
    setActiveEvent(event);
  }

  const opnViewChanged =(event:View)=>{
    localStorage.setItem("lastView", event);
    setLastView(event);
  }

  return (
    <>
      <NavBar></NavBar>
      <Calendar
      culture="es"
      localizer={localizer}
      events={}
      defaultView={lastView}
      startAccessor="start"
      endAccessor="end"
      style={{ height: 'calc(100vh-80px)' }}
      messages={getMessages()}
      eventPropGetter={eventStyleGetter}
      components={{
        event:CalendarEvent
      }}
      onDoubleClickEvent={onDoubleClick}
      onSelectEvent={onSelect}
      onView={opnViewChanged}
    />
    <CalendarModal></CalendarModal>
    <FabAddNew></FabAddNew>
    <FabDelete></FabDelete>
    </>
    
  )
}


