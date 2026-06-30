use crate::services::sqlite_service::{self, DatabaseHealth};

#[tauri::command]
pub fn get_database_health() -> DatabaseHealth {
    sqlite_service::database_health()
}
