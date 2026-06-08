import fs from "fs";
import path from "path";
import matter from "gray-matter";

const booksDir = path.join(process.cwd(), "content", "books");

export type BookMeta = {
    slug: string;
    title?: string;
    subtitle?: string;
    img?: string;
    author?: string;
    year?: number;
    active: boolean;
};

export function getAllBooksMeta(): BookMeta[] {
    const files = fs.readdirSync(booksDir).filter(f => f.endsWith(".md"));

    return files
        .map((file) => {
            const slug = file.replace(/\.md$/, "");
            const fullPath = path.join(booksDir, file);
            const raw = fs.readFileSync(fullPath, "utf-8");
            const {data} = matter(raw);

            return {slug, ...(data as Omit<BookMeta, "slug">)};
        })
        .filter((book) => book.active);
}

export function getBookBySlug(slug: string) {
    const fullPath = path.join(booksDir, `${slug}.md`);
    const raw = fs.readFileSync(fullPath, "utf-8");
    const {data, content} = matter(raw);

    return {
        slug,
        meta: data as Omit<BookMeta, "slug">,
        content,
    };
}