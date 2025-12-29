"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { SearchInput } from "@/components/search-input";
import { Card, CardContent } from "@/components/ui/card";
import { CalendarDays, User, ArrowRight } from "lucide-react";
import { Pagination } from "@/components/pagination";
import { motion } from "framer-motion";

const ITEMS_PER_PAGE = 10;

interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  coverImage?: string;
}

interface BlogSearchProps {
  posts: BlogPost[];
}

export default function BlogSearch({ posts }: BlogSearchProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [shuffledPosts, setShuffledPosts] = useState<BlogPost[]>(Array.isArray(posts) ? posts : []);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const postsArray = Array.isArray(posts) ? posts : [];
    const shuffled = [...postsArray];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setShuffledPosts(shuffled);
    setIsHydrated(true);
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const postsToFilter = Array.isArray(shuffledPosts) ? shuffledPosts : [];
    if (!searchQuery.trim()) return postsToFilter;

    const query = searchQuery.toLowerCase();
    return postsToFilter.filter((post) =>
      post.title.toLowerCase().includes(query) ||
      post.excerpt.toLowerCase().includes(query) ||
      post.author.toLowerCase().includes(query)
    );
  }, [shuffledPosts, searchQuery]);

  const totalPages = Math.ceil(filteredPosts.length / ITEMS_PER_PAGE);
  const paginatedPosts = useMemo(() => {
    const postsArray = Array.isArray(filteredPosts) ? filteredPosts : [];
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return postsArray.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredPosts, currentPage]);

  return (
    <div className="space-y-8">
      <div className="max-w-md mx-auto">
        <SearchInput
          placeholder="Cari artikel berdasarkan judul, isi, atau penulis..."
          onSearch={(query) => {
            setSearchQuery(query);
            setCurrentPage(1);
          }}
        />
      </div>

      {filteredPosts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            {searchQuery
              ? "Tidak ada artikel yang cocok dengan pencarian Anda."
              : "Belum ada artikel."}
          </p>
        </div>
      ) : (
        <>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {paginatedPosts.map((post, index) => (
              <motion.div
                key={post.slug}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
              >
                <Link href={`/blog/${post.slug}`}>
                  <motion.div
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card
                      className="group h-full overflow-hidden bg-card/50 backdrop-blur-sm border-border/50 hover:border-accent/50 hover:shadow-2xl hover:shadow-accent/10 transition-all duration-500 cursor-pointer"
                    >
                      <motion.div 
                        className="relative aspect-video overflow-hidden"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.5 }}
                      >
                        <Image
                          src={post.coverImage || "/placeholder.svg"}
                          alt={post.title}
                          fill
                          className="object-cover transition-transform duration-700"
                        />
                        <motion.div 
                          className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0"
                          whileHover={{ opacity: 1 }}
                          transition={{ duration: 0.5 }}
                        />
                      </motion.div>
                      <CardContent className="p-6">
                        <motion.div 
                          className="flex items-center gap-4 text-sm text-muted-foreground mb-3"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.1 }}
                        >
                          <div className="flex items-center gap-1">
                            <CalendarDays size={14} />
                            <span>
                              {new Date(post.date).toLocaleDateString("id-ID", {
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                              })}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <User size={14} />
                            <span>{post.author}</span>
                          </div>
                        </motion.div>
                        <motion.h2 
                          className="font-heading font-semibold text-xl text-foreground mb-2 group-hover:text-accent transition-colors duration-300 line-clamp-2"
                          whileHover={{ color: "var(--accent)" }}
                        >
                          {post.title}
                        </motion.h2>
                        <p className="text-muted-foreground text-sm line-clamp-3 mb-4">{post.excerpt}</p>
                        <motion.div 
                          className="flex items-center gap-2 text-accent font-medium text-sm"
                          whileHover={{ gap: "0.75rem" }}
                          transition={{ duration: 0.3 }}
                        >
                          <span>Baca selengkapnya</span>
                          <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.3 }}>
                            <ArrowRight size={16} />
                          </motion.div>
                        </motion.div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />

          {searchQuery && filteredPosts.length > 0 && (
            <motion.p 
              className="text-center text-sm text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              Ditemukan {filteredPosts.length} artikel (menampilkan {paginatedPosts.length})
            </motion.p>
          )}
        </>
      )}
    </div>
  );
}
