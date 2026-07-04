const calculateInsights = (repos) => {
  let totalStars = 0;
  let totalForks = 0;

  let mostStarredRepo = "";
  let highestStars = -1;

  const languageCount = {};

  repos.forEach((repo) => {
    totalStars += repo.stargazers_count;
    totalForks += repo.forks_count;

    if (repo.stargazers_count > highestStars) {
      highestStars = repo.stargazers_count;
      mostStarredRepo = repo.name;
    }

    if (repo.language) {
      languageCount[repo.language] = (languageCount[repo.language] || 0) + 1;
    }
  });

  let mostUsedLanguage = null;
  let maxCount = 0;

  for (const language in languageCount) {
    if (languageCount[language] > maxCount) {
      maxCount = languageCount[language];
      mostUsedLanguage = language;
    }
  }

  return {
    totalStars,
    totalForks,
    mostStarredRepo,
    mostUsedLanguage,
  };
};

module.exports = calculateInsights;
