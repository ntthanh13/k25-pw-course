export function getEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Thiếu biến ${name} trong file .env`);
  }
  return value;
}