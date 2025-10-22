import axios from "axios";

const ANILIST_API = "https://graphql.anilist.co";

export class AniListServiceImpl {
    private cache = new Map<string, any>();

    private async queryGraphQL(query: string, variables: any = {}) {
        const key = JSON.stringify({ query, variables });
        if (this.cache.has(key)) return this.cache.get(key);

        const res = await axios.post(ANILIST_API, { query, variables }, {
            headers: { "Content-Type": "application/json" }
        });

        if (res.data.errors) throw new Error(JSON.stringify(res.data.errors));
        this.cache.set(key, res.data.data);
        return res.data.data;
    }

    async search(search: string) {
        const gql = `
      query ($search: String) {
        Page(perPage: 12) {
          media(search: $search, type: ANIME) {
            id
            title { romaji english }
            coverImage { medium large }
            description
            genres
            seasonYear
          }
        }
      }
    `;
        const data = await this.queryGraphQL(gql, { search });
        return data.Page.media;
    }

    async getAnimeById(id: number) {
        const gql = `
      query ($id: Int) {
        Media(id: $id, type: ANIME) {
          id
          title { romaji english }
          coverImage { large medium }
          description
          genres
          seasonYear
        }
      }
    `;
        const data = await this.queryGraphQL(gql, { id });
        return data.Media;
    }

    async getPopular() {
        const gql = `
      query {
        Page(perPage: 10) {
          media(sort: POPULARITY_DESC, type: ANIME) {
            id
            title { romaji }
            coverImage { medium }
          }
        }
      }
    `;
        const data = await this.queryGraphQL(gql);
        return data.Page.media;
    }
}
