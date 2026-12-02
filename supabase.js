const SUPABASE_URL = "https://ahymswdtvkpnkolxzekg.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_eJ4EIuXmg4YfRXCJKcGaUQ_IzGcVp5L";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

console.log("CECYTO VIAL conectado con Supabase");

supabaseClient.auth.getSession()
    .then(({ data, error }) => {
        if (error) {
            console.error("Error de conexión:", error.message);
        } else {
            console.log("¡Conexión con Supabase exitosa!");
        }
    });