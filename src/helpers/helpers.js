//Time
const formatHourMinute = (hour, min, indicateHandM = false) => {
    if (indicateHandM) {
      return `${hour < 10 ? `0${hour}` : hour}ч  ${min < 10 ? `0${min}` : min}м`;
    }
    return `${hour < 10 ? `0${hour}` : hour}:${min < 10 ? `0${min}` : min}`;
  };

  export const getTravelTime = (duration) => {
    const hours = Math.trunc(duration / 60);
    const min = duration % 60;
    return formatHourMinute(hours, min, true);
  };
  
  export const getDepartureTime = (departureDate) => {
    const date = new Date(departureDate);
    const hours = date.getHours();
    const min = date.getMinutes();
    return formatHourMinute(hours, min);
  };
  
  export const getArrivalTime = (departureDate, duration) => {
    const date = new Date(departureDate);
    let hours = date.getHours() + Math.trunc(duration / 60);
    const min = (date.getMinutes() + duration) % 60;
    if (hours > 24) hours -= 24;
  
    return formatHourMinute(hours, min);
  };
  
  

//Saidebar
  export  const enumeration = (num) => {
    switch (num) {
      case 1:
        return 'ПЕРСАДКА';
      case 2:
      case 3:
      case 4:
        return 'ПЕРЕСАДКИ';
      default:
        return 'ПРЕСАДОК';
    }
  };


  //filter ticket
  const getNumOfStop = (ticket) =>
    ticket.segments
      .map((element) => element.stops.length)
      .reduce((previousValue, currentValue) => previousValue + currentValue, 0);

  export const filterTicketByTransfer = (ticket, showAllTickets, valueFilterTransfer) => {
    if (!showAllTickets) {
      return valueFilterTransfer.includes(getNumOfStop(ticket));
    }
    return true;
  };

  

  export const deleteCookie = (name) => {
    document.cookie = `${name} =; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;`;
  };