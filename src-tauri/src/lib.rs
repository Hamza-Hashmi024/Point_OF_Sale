mod commands;
mod services;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            commands::db_commands::get_database_health,
            commands::file_commands::get_receipt_export_target,
            commands::printer_commands::list_printers,
            commands::printer_commands::print_receipt,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
