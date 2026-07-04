const prisma = require("../config/prisma");

const saveProfile = async (profile, insights) => {
  return await prisma.profile.upsert({
    where: {
      username: profile.login,
    },

    update: {
      name: profile.name,
      bio: profile.bio,
      publicRepos: profile.public_repos,
      followers: profile.followers,
      following: profile.following,
      publicGists: profile.public_gists,

      totalStars: insights.totalStars,
      totalForks: insights.totalForks,
      mostStarredRepo: insights.mostStarredRepo,
      mostUsedLanguage: insights.mostUsedLanguage,

      profileUrl: profile.html_url,
      avatarUrl: profile.avatar_url,

      accountCreatedAt: new Date(profile.created_at),
      analyzedAt: new Date(),
    },

    create: {
      githubId: profile.id,
      username: profile.login,

      name: profile.name,
      bio: profile.bio,

      publicRepos: profile.public_repos,
      followers: profile.followers,
      following: profile.following,
      publicGists: profile.public_gists,

      totalStars: insights.totalStars,
      totalForks: insights.totalForks,
      mostStarredRepo: insights.mostStarredRepo,
      mostUsedLanguage: insights.mostUsedLanguage,

      profileUrl: profile.html_url,
      avatarUrl: profile.avatar_url,

      accountCreatedAt: new Date(profile.created_at),
    },
  });
};

const getAllProfiles = async () => {
  return await prisma.profile.findMany({
    orderBy: {
      analyzedAt: "desc",
    },
  });
};

const getProfileByUsername = async (username) => {
  return await prisma.profile.findUnique({
    where: {
      username,
    },
  });
};

const deleteProfile = async (username) => {
  const profile = await prisma.profile.findUnique({
    where: {
      username,
    },
  });

  if (!profile) {
    return null;
  }

  await prisma.profile.delete({
    where: {
      username,
    },
  });

  return profile;
};

module.exports = {
  saveProfile,
  getAllProfiles,
  getProfileByUsername,
  deleteProfile,
};
