// Importa a função 'isTheSameDay' para comparar se duas datas são iguais
import { isTheSameDay } from "./date.js";

function normalizeDateToUTC(date) {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
}


// Função principal que inicializa o armazenamento de eventos
export function initEventStore() {
  // Escuta o evento personalizado 'event-create' para adicionar um novo evento
  document.addEventListener("event-create", (event) => {
    const createdEvent = event.detail.event; // Extrai o evento criado dos detalhes do evento disparado
    const events = getEventsFromLocalStorage(); // Recupera eventos existentes do localStorage
    events.push(createdEvent); // Adiciona o novo evento à lista
    saveEventsIntoLocalStorage(events); // Salva a nova lista de eventos no localStorage

    // Dispara um evento personalizado indicando que os eventos foram atualizados
    document.dispatchEvent(new CustomEvent("events-change", {
      bubbles: true
    }));
  });

  // Escuta o evento personalizado 'event-delete' para remover um evento existente
  document.addEventListener("event-delete", (event) => {
    const deletedEvent = event.detail.event; // Extrai o evento a ser deletado
    const events = getEventsFromLocalStorage().filter((event) => {
      return event.id !== deletedEvent.id; // Remove o evento com o mesmo id
    });
    saveEventsIntoLocalStorage(events); // Salva a lista atualizada

    // Dispara o evento 'events-change' para notificar que houve alteração
    document.dispatchEvent(new CustomEvent("events-change", {
      bubbles: true
    }));
  });

  // Escuta o evento personalizado 'event-edit' para editar um evento existente
  document.addEventListener("event-edit", (event) => {
    const editedEvent = event.detail.event; // Extrai o evento editado
    const events = getEventsFromLocalStorage().map((event) => {
      return event.id === editedEvent.id ? editedEvent : event; // Substitui o evento correspondente
    });
    saveEventsIntoLocalStorage(events); // Salva a lista com o evento editado

    // Dispara o evento de mudança
    document.dispatchEvent(new CustomEvent("events-change", {
      bubbles: true
    }));
  });

  // Retorna uma função utilitária para buscar eventos por data
  return {
    getEventsByDate(date) {
      const events = getEventsFromLocalStorage(); // Recupera todos os eventos
      const filteredEvents = events.filter((event) => 
        isTheSameDay(event.date, date) // Filtra os eventos pela data
      );

      return filteredEvents;
    }
  };
}

// Função para salvar eventos no localStorage, convertendo a data em timestamp
function saveEventsIntoLocalStorage(events) {
  const safeToStringifyEvents = events.map((event) => ({
    ...event,
    date: event.date.toISOString().split("T")[0] // salva só a parte da data
  }));

  let stringifiedEvents;
  try {
    stringifiedEvents = JSON.stringify(safeToStringifyEvents);
  } catch (error) {
    console.error("Stringify events failed", error);
  }

  localStorage.setItem("events", stringifiedEvents);
}


// Função para recuperar eventos do localStorage, convertendo a data de volta em objeto Date
function getEventsFromLocalStorage() {
  const localStorageEvents = localStorage.getItem("events");
  if (localStorageEvents === null) {
    return [];
  }

  let parsedEvents;
  try {
    parsedEvents = JSON.parse(localStorageEvents);
  } catch (error) {
    console.error("Parse events failed", error);
    return [];
  }

  const events = parsedEvents.map((event) => ({
    ...event,
    date: new Date(event.date + "T12:00:00") // Corrigido: evita erro de fuso
  }));

  return events;
}
