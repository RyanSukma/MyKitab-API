import { supabase } from "../config/supabaseClient.js";

export const PengarangModel = {
  async create(payload) {
    const { data, error } = await supabase
      .from("pengarang")
      .insert([payload])
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async getAll() {
    const { data, error } = await supabase
      .from("pengarang")
      .select("id, nama, biodata, created_at")
      .order("nama", { ascending: true });
    if (error) throw error;
    return data;
  },

  async getById(id) {
    const { data, error } = await supabase
      .from("pengarang")
      .select("id, nama, biodata, created_at")
      .eq("id", id)
      .single();
    if (error) throw error;
    return data;
  },

  async update(id, payload) {
    const { data, error } = await supabase
      .from("pengarang")
      .update(payload)
      .eq("id", id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async remove(id) {
    const { error } = await supabase.from("pengarang").delete().eq("id", id);
    if (error) throw error;
    return { success: true };
  }
};
