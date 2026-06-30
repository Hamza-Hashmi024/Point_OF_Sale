use serde::Serialize;
use std::path::PathBuf;

#[derive(Serialize)]
pub struct FileExportTarget {
    pub path: String,
}

pub fn build_receipt_export_target(file_name: String) -> Result<FileExportTarget, String> {
    if file_name.trim().is_empty() || file_name.contains('/') || file_name.contains('\\') {
        return Err("Invalid file name.".to_string());
    }

    let mut path: PathBuf = std::env::temp_dir();
    path.push(file_name);

    Ok(FileExportTarget {
        path: path.to_string_lossy().to_string(),
    })
}
