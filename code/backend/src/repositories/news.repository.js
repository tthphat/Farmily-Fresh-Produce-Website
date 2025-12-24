import { supabase } from "../config/supabase.js";

export const NewsRepository = {
	async getAllNews() {
		const { data, error } = await supabase
			.from('news')
			.select('*')
			.order('createdat', { ascending: false });
		if (error) throw new Error(error.message);
		return data;
	},

	async getNewsById(id) {
		const {data, error} = await supabase
			.from('news')
			.select('*')
			.eq('newsid', id)
			.single();
		if (error) throw new Error(error.message);
		return data;
	},

	async createNews(news) {
		const { data, error } = await supabase
			.from('news')
			.insert(news)
			.select()
			.single();
		if (error) throw new Error(error.message);
		return data;
	},

	async updateNews(id, news) {
		const { data, error } = await supabase
			.from("news")
			.update(news)
			.eq("newsid", id)
			.select()
			.single();
		if (error) throw new Error(error.message);
		return data;
	},

	async deleteNews(id) {
		const { error } = await supabase
			.from('news')
			.delete()
			.eq('newsid', id);
		if (error) throw new Error(error.message);
		return { success: true };
	},

	async get3News() {
		const { data, error } = await supabase
			.from('news')
			.select('*')
			.order('created_at', { ascending: false })
			.limit(3);
		if (error) throw new Error(error.message);
		return data;
	}
}