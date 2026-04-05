// server/services/openalexService.js
import axios from 'axios';

const OPENALEX_API = 'https://api.openalex.org';
const API_KEY = process.env.OPENALEX_API_KEY;

async function searchArticles(keyword, limit = 20) {
  try {
    const response = await axios.get(`${OPENALEX_API}/works`, {
      params: {
        search: keyword,
        'per-page': limit,
        sort: 'cited_by_count:desc',
        'api_key': API_KEY,
      },
    });

    const results = response.data.results || [];
    
    return results.map(article => ({
      title: article.title || 'No title',
      authors: article.authorships?.map(a => a.author.display_name).join(', ') || 'Unknown',
      year: article.publication_year || 'N/A',
      journal: article.host_venue?.display_name || 'Unknown journal',
      citedBy: article.cited_by_count || 0,
      isOpenAccess: article.open_access?.is_oa || false,
      doi: article.doi,
      url: article.doi ? `https://doi.org/${article.doi}` : article.id,
      abstract: article.abstract_inverted_index ? 'Abstract available' : 'No abstract',
    }));
  } catch (error) {
    console.error('OpenAlex Error:', error.message);
    return [];
  }
}

export default searchArticles;