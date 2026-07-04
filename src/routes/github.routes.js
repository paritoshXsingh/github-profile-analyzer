const express = require("express");

const {
  analyzeProfile,
  getProfiles,
  getProfile,
  deleteGithubProfile,
} = require("../controllers/github.controller");

const router = express.Router();

/**
 * @swagger
 * /api/github:
 *   get:
 *     summary: Get all analyzed profiles
 *     tags:
 *       - GitHub
 *     responses:
 *       200:
 *         description: List of profiles
 */
router.get("/", getProfiles);

/**
 * @swagger
 * /api/github/{username}:
 *   get:
 *     summary: Get analyzed profile by username
 *     tags:
 *       - GitHub
 *     parameters:
 *       - in: path
 *         name: username
 *         required: true
 *         schema:
 *           type: string
 *         example: octocat
 *     responses:
 *       200:
 *         description: Profile found
 *       404:
 *         description: Profile not found
 */
router.get("/:username", getProfile);

/**
 * @swagger
 * /api/github/{username}:
 *   post:
 *     summary: Analyze a GitHub profile
 *     tags:
 *       - GitHub
 *     parameters:
 *       - in: path
 *         name: username
 *         required: true
 *         schema:
 *           type: string
 *         example: octocat
 *     responses:
 *       201:
 *         description: Profile analyzed successfully
 *       404:
 *         description: GitHub user not found
 */
router.post("/:username", analyzeProfile);

/**
 * @swagger
 * /api/github/{username}:
 *   delete:
 *     summary: Delete an analyzed profile
 *     tags:
 *       - GitHub
 *     parameters:
 *       - in: path
 *         name: username
 *         required: true
 *         schema:
 *           type: string
 *         example: octocat
 *     responses:
 *       200:
 *         description: Profile deleted successfully
 *       404:
 *         description: Profile not found
 */
router.delete("/:username", deleteGithubProfile);
router.delete("/:username", deleteGithubProfile);

module.exports = router;
