"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import {
  INITIAL_ARTICLES,
  INITIAL_DESTINATIONS,
} from "../../../data/mockData";
import { Article, ArticleStatus } from "../../../types/tourism";
import { StatusBadge } from "../../../components/admin/StatusBadge";

export default function AdminArticlesPage() {
  const [articles, setArticles] = useState<Article[]>(INITIAL_ARTICLES);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Article | null>(null);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("Raden Mas Satria");
  const [tagsInput, setTagsInput] = useState("");
  const [coverImage, setCoverImage] = useState("/images/gerbang-laweyan.jpg");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState<ArticleStatus>("Published");
  const [relatedIds, setRelatedIds] = useState<string[]>([]);

  const openModal = (article: Article | null) => {
    setEditing(article);
    setTitle(article?.title ?? "");
    setAuthor(article?.author ?? "Raden Mas Satria");
    setTagsInput(article?.tags.join(", ") ?? "Sejarah, Budaya");
    setCoverImage(article?.coverImage ?? "/images/gerbang-laweyan.jpg");
    setContent(article?.content ?? "");
    setStatus(article?.status ?? "Published");
    setRelatedIds(article?.relatedDestinationIds ?? []);
    setModalOpen(true);
  };

  const toggleRelated = (destId: string) => {
    setRelatedIds((prev) =>
      prev.includes(destId)
        ? prev.filter((id) => id !== destId)
        : [...prev, destId]
    );
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const newArticle: Article = {
      id: editing?.id ?? `art-${Date.now()}`,
      title: title.trim(),
      author: author.trim(),
      tags: tagsInput
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      publishedAt:
        editing?.publishedAt ?? new Date().toISOString().slice(0, 10),
      status,
      coverImage: coverImage.trim() || "/images/gerbang-laweyan.jpg",
      content: content.trim(),
      relatedDestinationIds: relatedIds,
    };

    setArticles((prev) =>
      editing
        ? prev.map((a) => (a.id === newArticle.id ? newArticle : a))
        : [newArticle, ...prev]
    );
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#1c1917]">
            Manajemen Artikel Wisata
          </h2>
          <p className="text-sm text-[#57534e]">
            Publikasikan cerita sejarah, panduan wisata, dan tautkan ke destinasi terkait.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openModal(null)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1c1917] text-[#c5a059] text-xs font-semibold hover:bg-[#c5a059] hover:text-white transition-colors"
        >
          <Plus className="w-4 h-4" />
          Tulis Artikel
        </button>
      </div>

      <div className="bg-white border border-[#e7e5e4] rounded-xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#faf7f2] border-b border-[#e7e5e4] text-[11px] uppercase tracking-wider text-[#78716c]">
                <th className="py-3.5 px-4 font-semibold">Judul Artikel</th>
                <th className="py-3.5 px-4 font-semibold">Penulis</th>
                <th className="py-3.5 px-4 font-semibold">Tag</th>
                <th className="py-3.5 px-4 font-semibold">Tanggal Terbit</th>
                <th className="py-3.5 px-4 font-semibold">Status</th>
                <th className="py-3.5 px-4 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e7e5e4] text-sm">
              {articles.map((art) => (
                <tr key={art.id} className="hover:bg-[#faf7f2]/50">
                  <td className="py-3.5 px-4 font-semibold text-[#1c1917] max-w-xs">
                    {art.title}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[#57534e]">
                    {art.author}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex flex-wrap gap-1">
                      {art.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded bg-[#faf7f2] border border-[#e7e5e4] text-[11px] text-[#57534e]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[#78716c]">
                    {art.publishedAt}
                  </td>
                  <td className="py-3.5 px-4">
                    <StatusBadge status={art.status} />
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openModal(art)}
                        className="p-2 rounded-lg border border-[#e7e5e4] text-[#57534e] hover:text-[#1c1917] hover:border-[#c5a059]"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setArticles((prev) =>
                            prev.filter((a) => a.id !== art.id)
                          )
                        }
                        className="p-2 rounded-lg border border-[#e7e5e4] text-rose-600 hover:bg-rose-50"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-[#e7e5e4] rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="px-6 py-4 border-b border-[#e7e5e4] flex items-center justify-between">
              <h3 className="font-serif text-xl font-bold text-[#1c1917]">
                {editing ? "Edit Artikel" : "Tambah Artikel Baru"}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg text-[#78716c] hover:bg-[#faf7f2]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4 text-sm">
              <div>
                <label className="block text-xs font-semibold mb-1">
                  Judul Artikel
                </label>
                <input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#e7e5e4] focus:outline-none focus:border-[#c5a059]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Penulis
                  </label>
                  <input
                    required
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-[#e7e5e4]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as ArticleStatus)}
                    className="w-full px-3 py-2 rounded-lg border border-[#e7e5e4] bg-white"
                  >
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    URL Gambar Sampul
                  </label>
                  <input
                    value={coverImage}
                    onChange={(e) => setCoverImage(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-[#e7e5e4]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Tag (pisahkan dengan koma)
                  </label>
                  <input
                    value={tagsInput}
                    onChange={(e) => setTagsInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-[#e7e5e4]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">
                  Konten Artikel
                </label>
                <textarea
                  required
                  rows={5}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#e7e5e4] focus:outline-none focus:border-[#c5a059]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-2">
                  Tautkan ke Destinasi Wisata Terkait (Multi-select)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-36 overflow-y-auto p-3 rounded-lg border border-[#e7e5e4] bg-[#faf7f2]">
                  {INITIAL_DESTINATIONS.map((dest) => (
                    <label
                      key={dest.id}
                      className="flex items-center gap-2 text-xs text-[#1c1917] cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={relatedIds.includes(dest.id)}
                        onChange={() => toggleRelated(dest.id)}
                        className="accent-[#1c1917]"
                      />
                      <span>{dest.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[#e7e5e4] flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-[#e7e5e4] text-xs font-semibold text-[#57534e]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#1c1917] text-[#c5a059] text-xs font-semibold hover:bg-[#c5a059] hover:text-white transition-colors"
                >
                  Simpan Artikel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
