

export const CalendarEvent = ({evento}:any) => {

    const {title,user} = evento;
  return (
    <>
        <strong>{title}</strong>
        <span>{user.name}</span>
    </>
  )
}
