// codEEnum Privacy PIN lock: Argon2id hash only, PIN never stored.
use argon2::{Algorithm, Argon2, Params, Version};
use base64::{engine::general_purpose::STANDARD as B64, Engine};
use rand::{rngs::OsRng, RngCore};
use serde::{Deserialize, Serialize};
use std::path::PathBuf;
use tauri::{AppHandle, Manager};

#[derive(Serialize, Deserialize)]
struct PinRecord {
  salt: String,
  hash: String,
  #[serde(default)]
  failed: u32,
  #[serde(default)]
  locked_until_ms: u64,
}

fn path(app: &AppHandle) -> Result<PathBuf, String> {
  let dir = app.path().app_data_dir().map_err(|e| e.to_string())?;
  std::fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
  Ok(dir.join("privacy-pin.json"))
}
fn load(app: &AppHandle) -> Result<Option<PinRecord>, String> {
  let p = path(app)?;
  if !p.exists() { return Ok(None); }
  let raw = std::fs::read_to_string(&p).map_err(|e| e.to_string())?;
  serde_json::from_str(&raw).map(Some).map_err(|_| "Privacy PIN data is corrupted".to_string())
}
fn save(app: &AppHandle, rec: &PinRecord) -> Result<(), String> {
  let p = path(app)?;
  let tmp = p.with_extension("json.tmp");
  std::fs::write(&tmp, serde_json::to_string(rec).map_err(|e| e.to_string())?).map_err(|e| e.to_string())?;
  std::fs::rename(&tmp, &p).map_err(|e| e.to_string())
}
fn hash_pin(pin: &str, salt: &[u8]) -> Result<[u8; 32], String> {
  let params = Params::new(19_456, 2, 1, Some(32)).map_err(|_| "PIN hashing failed".to_string())?;
  let argon = Argon2::new(Algorithm::Argon2id, Version::V0x13, params);
  let mut out = [0u8; 32];
  argon.hash_password_into(pin.as_bytes(), salt, &mut out).map_err(|_| "PIN hashing failed".to_string())?;
  Ok(out)
}
fn valid(pin: &str) -> bool { (4..=12).contains(&pin.len()) && pin.bytes().all(|b| b.is_ascii_digit()) }
fn now_ms() -> u64 { std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).map(|d| d.as_millis() as u64).unwrap_or(0) }
fn check(rec: &PinRecord, pin: &str) -> Result<bool, String> {
  let salt = B64.decode(&rec.salt).map_err(|_| "Privacy PIN data is corrupted".to_string())?;
  let expected = B64.decode(&rec.hash).map_err(|_| "Privacy PIN data is corrupted".to_string())?;
  let got = hash_pin(pin, &salt)?;
  let mut diff = (got.len() ^ expected.len()) as u8;
  for i in 0..got.len().min(expected.len()) { diff |= got[i] ^ expected[i]; }
  Ok(diff == 0)
}

#[tauri::command]
pub fn privacy_pin_status(app: AppHandle) -> Result<bool, String> { Ok(load(&app)?.is_some()) }

#[tauri::command]
pub fn privacy_pin_verify(app: AppHandle, pin: String) -> Result<bool, String> {
  let Some(mut rec) = load(&app)? else { return Ok(true) };
  if now_ms() < rec.locked_until_ms { return Err("Too many attempts. Try again later.".into()); }
  if check(&rec, &pin)? {
    if rec.failed != 0 { rec.failed = 0; rec.locked_until_ms = 0; save(&app, &rec)?; }
    Ok(true)
  } else {
    rec.failed += 1;
    if rec.failed >= 5 { rec.locked_until_ms = now_ms() + 60_000; rec.failed = 0; }
    save(&app, &rec)?;
    Ok(false)
  }
}

#[tauri::command]
pub fn privacy_pin_set(app: AppHandle, pin: String, current_pin: Option<String>) -> Result<(), String> {
  if !valid(&pin) { return Err("PIN must be 4-12 digits".into()); }
  if let Some(rec) = load(&app)? {
    let cur = current_pin.ok_or("Current PIN required")?;
    if !check(&rec, &cur)? { return Err("Current PIN is incorrect".into()); }
  }
  let mut salt = [0u8; 16];
  OsRng.fill_bytes(&mut salt);
  save(&app, &PinRecord { salt: B64.encode(salt), hash: B64.encode(hash_pin(&pin, &salt)?), failed: 0, locked_until_ms: 0 })
}

#[tauri::command]
pub fn privacy_pin_remove(app: AppHandle, current_pin: String) -> Result<(), String> {
  let Some(rec) = load(&app)? else { return Ok(()) };
  if !check(&rec, &current_pin)? { return Err("Current PIN is incorrect".into()); }
  std::fs::remove_file(path(&app)?).map_err(|e| e.to_string())
}
