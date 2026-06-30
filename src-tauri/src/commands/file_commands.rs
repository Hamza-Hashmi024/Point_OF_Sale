use crate::services::file_service::{self, FileExportTarget};

#[tauri::command]
pub fn get_receipt_export_target(file_name: String) -> Result<FileExportTarget, String> {
    file_service::build_receipt_export_target(file_name)
}
