import { supabase } from "../config/supabaseClient.js";

export const KitabModel = {
  async create(payload) {
    const { data, error } = await supabase
      .from("kitab")
      .insert([payload])
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async getAll() {
    const { data, error } = await supabase
      .from("kitab")
      .select("id, judul, pengarang_id, deskripsi, created_at")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return data;
  },

  async getById(id) {
    const { data, error } = await supabase
      .from("kitab")
      .select(`
        id,
        judul,
        deskripsi,
        pengarang_id,
        created_at,
        pengarang:pengarang(id, nama)
      `)
      .eq("id", id)
      .single();
    if (error) throw error;
    return data;
  },

  async update(id, payload) {
    const { data, error } = await supabase
      .from("kitab")
      .update(payload)
      .eq("id", id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async remove(id) {
    const { error } = await supabase.from("kitab").delete().eq("id", id);
    if (error) throw error;
    return { success: true };
  }
};
