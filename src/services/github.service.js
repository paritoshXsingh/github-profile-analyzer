const axios = require("axios");
const AppError = require("../utils/AppError");

const GITHUB_BASE_URL = "https://api.github.com";

const fetchGitHubUser = async (username) => {
  try {
    const { data } = await axios.get(`${GITHUB_BASE_URL}/users/${username}`);

    return data;
  } catch (error) {
    if (error.response?.status === 404) {
      throw new AppError("GitHub user not found", 404);
    }

    if (error.response?.status === 403) {
      throw new AppError("GitHub API rate limit exceeded", 403);
    }

    throw new AppError("Unable to fetch GitHub profile", 500);
  }
};

const fetchUserRepos = async (username) => {
  try {
    const { data } = await axios.get(
      `${GITHUB_BASE_URL}/users/${username}/repos?per_page=100`,
    );

    return data;
  } catch (error) {
    throw new AppError("Unable to fetch GitHub repositories", 500);
  }
};

module.exports = {
  fetchGitHubUser,
  fetchUserRepos,
};
