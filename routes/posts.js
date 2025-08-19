import express from 'express'
import { getAllPosts, getPost, createPost, updatePost, deletePost } from '../controllers/postController.js'
const router = express.Router()


// GET ALL
router.get('/', getAllPosts)

// GET
router.get('/:id', getPost)

// POST
router.post('/', createPost)

// PUT
router.put('/:id', updatePost)

// DELETE
router.delete('/:id', deletePost)

export default router