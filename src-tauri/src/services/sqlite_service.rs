use serde::Serialize;

#[derive(Serialize)]
pub struct DatabaseHealth {
    pub driver: String,
    pub status: String,
}

pub fn database_health() -> DatabaseHealth {
    DatabaseHealth {
        driver: "sqlite".to_string(),
        status: "not_configured".to_string(),
    }
}
