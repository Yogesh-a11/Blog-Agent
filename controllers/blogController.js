import Blog from "../models/blogModel.js";
import blogAgent  from "../agent/emailAgent.js";

export const createBlog = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const userEmail = req.user?.email;
    const userId = req.user?.id;

    if (!userEmail || !userId) {
      return res.status(401).json({ error: "User email or user ID not found" });
    }

    const agentInput = `
        Rewrite the following blog content professionally.
        Generate the best possible title.
        Send the final result to this email: ${userEmail}

        Blog content:
        ${content}
    `;

    const result = await blogAgent.run(agentInput);

    const blog = await Blog.create({
      user: userId,
      title,
      content: result.finalOutput
    });

    res.status(201).json({ blog });

  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Something went wrong" });
  }
};
