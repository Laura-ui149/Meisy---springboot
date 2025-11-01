import { initToaster } from "./toaster.js";

export function initNotifications() {
  const toaster = initToaster(document.body);

  document.addEventListener("event-create", () => {
    toaster.success("Evento foi criado!");
  });

  document.addEventListener("event-delete", () => {
    toaster.success("Evento foi deletado!");
  });

  document.addEventListener("event-edit", () => {
    toaster.success("Evento foi editado!");
  });
}