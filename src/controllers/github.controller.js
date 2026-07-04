const calculateInsights = require("../utils/calculateInsights");

const {
  fetchGitHubUser,
  fetchUserRepos,
} = require("../services/github.service");

const {
  saveProfile,
  getAllProfiles,
  getProfileByUsername,
  deleteProfile,
} = require("../services/profile.service");

const asyncHandler = require("../utils/asyncHandler");
const AppError = require("../utils/AppError");

const analyzeProfile = asyncHandler(async (req, res) => {
  const { username } = req.params;

  const profile = await fetchGitHubUser(username);

  const repos = await fetchUserRepos(username);

  const insights = calculateInsights(repos);

  const savedProfile = await saveProfile(profile, insights);

  return res.status(201).json({
    success: true,
    message: "Profile analyzed and saved successfully",
    data: savedProfile,
  });
});

const getProfiles = asyncHandler(async (req, res) => {
  const profiles = await getAllProfiles();

  return res.status(200).json({
    success: true,
    count: profiles.length,
    data: profiles,
  });
});

const getProfile = asyncHandler(async (req, res) => {
  const { username } = req.params;

  const profile = await getProfileByUsername(username);

  if (!profile) {
    throw new AppError("Profile not found in database", 404);
  }

  return res.status(200).json({
    success: true,
    data: profile,
  });
});

const deleteGithubProfile = asyncHandler(async (req, res) => {
  const { username } = req.params;

  const profile = await deleteProfile(username);

  if (!profile) {
    throw new AppError("Profile not found in database", 404);
  }

  return res.status(200).json({
    success: true,
    message: "Profile deleted successfully",
  });
});

module.exports = {
  analyzeProfile,
  getProfiles,
  getProfile,
  deleteGithubProfile
};
