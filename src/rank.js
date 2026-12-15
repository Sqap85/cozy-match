import "react-native-url-polyfill/auto";
import { createClient } from "@supabase/supabase-js";
import AsyncStorage from "@react-native-async-storage/async-storage";
const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_KEY;
export const online = Boolean(url && key);
const api = online
  ? createClient(url, key, {
      auth: {
        storage: AsyncStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
      },
    })
  : null;
export async function rank(level, nickname, score) {
  if (!online) throw Error("Supabase ayarları eksik.");
  const { data } = await api.auth.getSession();
  if (!data.session) {
    const sign = await api.auth.signInAnonymously();
    if (sign.error) throw sign.error;
  }
  if (score) {
    const put = await api.rpc("submit_cozy", {
      lvl: level,
      nick: nickname,
      points: score,
    });
    if (put.error) throw put.error;
  }
  const res = await api
    .from("cozy_scores")
    .select("nickname,score")
    .eq("level", level)
    .order("score", { ascending: false })
    .limit(10);
  if (res.error) throw res.error;
  return res.data;
}
