use crate::services::printer_service::{
    self, PrinterDevice, ReceiptPrintJob, ReceiptPrintResult,
};

#[tauri::command]
pub fn list_printers() -> Vec<PrinterDevice> {
    printer_service::list_available_printers()
}

#[tauri::command]
pub fn print_receipt(job: ReceiptPrintJob) -> ReceiptPrintResult {
    printer_service::spool_receipt(job)
}
