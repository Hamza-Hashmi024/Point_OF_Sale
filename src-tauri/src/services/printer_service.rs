use serde::{Deserialize, Serialize};

#[derive(Serialize)]
pub struct PrinterDevice {
    pub id: String,
    pub name: String,
    pub is_default: bool,
}

#[derive(Deserialize)]
pub struct ReceiptPrintJob {
    pub terminal_id: String,
    pub printer_id: Option<String>,
    pub receipt_html: String,
}

#[derive(Serialize)]
pub struct ReceiptPrintResult {
    pub accepted: bool,
    pub job_id: Option<String>,
    pub message: String,
}

pub fn list_available_printers() -> Vec<PrinterDevice> {
    Vec::new()
}

pub fn spool_receipt(job: ReceiptPrintJob) -> ReceiptPrintResult {
    let target = job
        .printer_id
        .unwrap_or_else(|| "default-printer".to_string());
    let receipt_size = job.receipt_html.len();

    ReceiptPrintResult {
        accepted: false,
        job_id: None,
        message: format!(
            "Printer service is not configured for terminal {} on {}. Receipt bytes: {}.",
            job.terminal_id, target, receipt_size
        ),
    }
}
