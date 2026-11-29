import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { cacheLife } from "next/cache";
import { marked } from "marked";

// 一篇文章的数据长什么样
export type Post = {
  slug: string; // 网址里用的标识，就是文件名（不带 .md）
  title: string;
  date: string;
  tag: string;
  summary: string;
};

// markdown 文件所在的文件夹：项目根目录/content/posts
const postsDir = path.join(process.cwd(), "content/posts");

// 解析文件开头那一段 --- 包起来的"元信息"
function parseFrontmatter(raw: string) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {} as Record<string, string>;

  const result: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const index = line.indexOf(":");
    if (index === -1) continue;
    const key = line.slice(0, index).trim();
    const value = line.slice(index + 1).trim().replace(/^["']|["']$/g, "");
    result[key] = value;
  }
  return result;
}

// 读全部文章，按日期从新到旧排序
export async function getAllPosts(): Promise<Post[]> {
  "use cache"; // ← 告诉 Next：结果可以缓存，不用每次请求都重新读文件
  cacheLife("days"); // ← 博客内容一天更新一次就够了

  const files = await readdir(postsDir);

  const posts = await Promise.all(
    files
      .filter((file) => file.endsWith(".md")) // 只处理 .md 文件
      .map(async (file) => {
        const raw = await readFile(path.join(postsDir, file), "utf8");
        const data = parseFrontmatter(raw);

        return {
          slug: file.replace(/\.md$/, ""), // flexbox-notes.md → flexbox-notes
          title: data.title ?? "无标题",
          date: data.date ?? "",
          tag: data.tag ?? "笔记",
          summary: data.summary ?? "",
        };
      })
  );

  // 日期大的排前面
  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

// 一篇文章的完整内容 = 元信息 + 正文（已转成 HTML）
export type PostDetail = Post & { html: string };

// 读单篇文章。找不到返回 null
export async function getPost(slug: string): Promise<PostDetail | null> {
  "use cache";
  cacheLife("days");

  // 只允许字母、数字、横线，防止有人用 ../../ 之类的路径读到别的文件
  if (!/^[a-z0-9-]+$/i.test(slug)) return null;

  try {
    const raw = await readFile(path.join(postsDir, `${slug}.md`), "utf8");
    const data = parseFrontmatter(raw);

    // 把开头的 --- 元信息那段删掉，剩下的才是正文
    const body = raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "");

    // markdown 转成 HTML 字符串
    const html = await marked.parse(body);

    return {
      slug,
      title: data.title ?? "无标题",
      date: data.date ?? "",
      tag: data.tag ?? "笔记",
      summary: data.summary ?? "",
      html,
    };
  } catch {
    return null; // 文件不存在
  }
}
