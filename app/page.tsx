"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { Book, books, categories, levels } from "@/lib/data";
import { isSupabaseConfigured, ReviewRow, supabase } from "@/lib/supabase";

type Route =
  | { kind: "home" }
  | { kind: "category"; value: string; secondary: string }
  | { kind: "level"; value: string; secondary: string }
  | { kind: "search"; value: string; secondary: string }
  | { kind: "book"; value: string };

type ScoreSummary = Record<
  "beginner" | "intermediate" | "expert",
  { count: number; average: number | null }
>;

const emptyScores: ScoreSummary = {
  beginner: { count: 0, average: null },
  intermediate: { count: 0, average: null },
  expert: { count: 0, average: null },
};

function categoryName(id: string) {
  return categories.find((item) => item.id === id)?.name ?? id;
}

function levelName(id: string) {
  return levels.find((item) => item.id === id)?.name ?? id;
}

function parseRoute(): Route {
  if (typeof window === "undefined") return { kind: "home" };
  const route = window.location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  const [kind, value, secondary = "all"] = route;

  if (!kind) return { kind: "home" };
  if (kind === "category") return { kind, value, secondary };
  if (kind === "level") return { kind, value, secondary };
  if (kind === "search") return { kind, value, secondary };
  if (kind === "book") return { kind, value };
  return { kind: "home" };
}

function TagRow({ book, limit }: { book: Book; limit?: number }) {
  const tags = limit ? book.tags.slice(0, limit) : book.tags;

  return (
    <div className="tag-row">
      <span className="tag level-tag">{levelName(book.level)}</span>
      {tags.map((tag) => (
        <span className="tag" key={tag}>
          {tag}
        </span>
      ))}
    </div>
  );
}

function calculateScores(book: Book, reviews: ReviewRow[]): ScoreSummary {
  const bookReviews = reviews.filter((review) => review.book_id === book.id);
  const summary: ScoreSummary = structuredClone(emptyScores);

  levels.forEach((level) => {
    const rows = bookReviews.filter((review) => review.pre_read_stage === level.id);
    summary[level.id] = {
      count: rows.length,
      average:
        rows.length > 0
          ? rows.reduce((sum, review) => sum + review.rating, 0) / rows.length
          : null,
    };
  });

  return summary;
}

function ScoreCard({
  label,
  editorial,
  score,
}: {
  label: string;
  editorial: number;
  score: { count: number; average: number | null };
}) {
  const value = score.count >= 3 && score.average ? `${score.average.toFixed(1)} / 5` : `${editorial.toFixed(1)} / 10`;
  const caption = score.count >= 3 ? `${label} · ${score.count}条评价` : `${label} · 编辑标注`;

  return (
    <div className="score-card">
      <strong>{value}</strong>
      <span>{caption}</span>
    </div>
  );
}

function AuthPanel({ session }: { session: Session | null }) {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  async function signIn(event: FormEvent) {
    event.preventDefault();
    setMessage("");

    if (!supabase) {
      setMessage("尚未配置 Supabase，当前只能预览原型。");
      return;
    }

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: window.location.href },
    });

    setMessage(error ? error.message : "登录链接已发送到邮箱。");
  }

  async function signOut() {
    await supabase?.auth.signOut();
  }

  if (session) {
    return (
      <div className="auth-panel">
        <span>{session.user.email}</span>
        <button type="button" onClick={signOut}>
          退出
        </button>
      </div>
    );
  }

  return (
    <form className="auth-panel" onSubmit={signIn}>
      <input
        type="email"
        placeholder="邮箱登录"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
      />
      <button type="submit">发送链接</button>
      {message ? <span>{message}</span> : null}
    </form>
  );
}

function ReviewForm({
  book,
  session,
  onSaved,
}: {
  book: Book;
  session: Session | null;
  onSaved: () => Promise<void>;
}) {
  const [rating, setRating] = useState(0);
  const [stage, setStage] = useState("");
  const [text, setText] = useState("");
  const [message, setMessage] = useState("");

  async function submitReview(event: FormEvent) {
    event.preventDefault();
    setMessage("");

    if (!supabase || !session) {
      setMessage("请先登录后再提交评价。");
      return;
    }

    if (!rating || !stage) {
      setMessage("请先选择评分和读前阶段。");
      return;
    }

    const { error } = await supabase.from("reviews").upsert(
      {
        book_id: book.id,
        user_id: session.user.id,
        pre_read_stage: stage,
        rating,
        review_text: text.trim() || null,
      },
      { onConflict: "book_id,user_id" },
    );

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage("评价已保存。再次提交会更新你的评价。");
    await onSaved();
  }

  return (
    <section className="detail-section">
      <h2>我的评价</h2>
      <form className="review-form" onSubmit={submitReview}>
        <div className="review-field">
          <label>评分</label>
          <div className="star-rating" aria-label="5星评分">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                aria-label={`${value}星`}
                className={value <= rating ? "active" : ""}
                key={value}
                onClick={() => setRating(value)}
                type="button"
              >
                ★
              </button>
            ))}
          </div>
        </div>

        <div className="review-field">
          <label htmlFor={`stage-${book.id}`}>读前阶段</label>
          <select id={`stage-${book.id}`} value={stage} onChange={(event) => setStage(event.target.value)}>
            <option value="">选择阶段</option>
            {levels.map((level) => (
              <option key={level.id} value={level.id}>
                {level.name}
              </option>
            ))}
          </select>
        </div>

        <div className="review-field">
          <label htmlFor={`review-${book.id}`}>简短评价</label>
          <textarea
            id={`review-${book.id}`}
            placeholder="这本书对你现在的阶段有什么帮助？"
            rows={4}
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
        </div>

        <button className="primary-btn review-submit" type="submit">
          提交评价
        </button>
        {message ? <p className="review-state">{message}</p> : null}
      </form>
    </section>
  );
}

export default function Home() {
  const [route, setRoute] = useState<Route>({ kind: "home" });
  const [session, setSession] = useState<Session | null>(null);
  const [reviews, setReviews] = useState<ReviewRow[]>([]);

  async function loadReviews() {
    if (!supabase) return;
    const { data } = await supabase.from("reviews").select("*");
    setReviews((data ?? []) as ReviewRow[]);
  }

  useEffect(() => {
    setRoute(parseRoute());
    const handleHashChange = () => setRoute(parseRoute());
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => setSession(nextSession));
    loadReviews();
    return () => data.subscription.unsubscribe();
  }, []);

  const content = useMemo(() => {
    if (route.kind === "home") {
      return <HomePage />;
    }

    if (route.kind === "book") {
      const book = books.find((item) => item.id === route.value);
      if (!book) return <div className="empty">没有找到这本书。</div>;
      return <BookPage book={book} reviews={reviews} session={session} onSaved={loadReviews} />;
    }

    return <Listing route={route} />;
  }, [route, reviews, session]);

  return (
    <>
      <header className="topbar">
        <a className="brand" href="#/">
          <span className="brand-mark">书</span>
          <span>分层书评</span>
        </a>
        <AuthPanel session={session} />
      </header>
      <main>{content}</main>
      {!isSupabaseConfigured ? (
        <div className="config-note">未配置 Supabase 环境变量，登录和评价落库不会生效。</div>
      ) : null}
    </>
  );
}

function HomePage() {
  const [query, setQuery] = useState("");

  function search(event: FormEvent) {
    event.preventDefault();
    window.location.hash = query.trim() ? `#/search/${encodeURIComponent(query.trim())}` : "#/";
  }

  return (
    <div className="page">
      <section className="home-search">
        <form className="search-panel" onSubmit={search}>
          <label htmlFor="search-input">搜索书名、作者或标签</label>
          <div className="search-row">
            <input
              id="search-input"
              placeholder="例如：投资理财 入门 信息密度高"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <button className="primary-btn" type="submit">
              搜索
            </button>
          </div>
          <div className="quick-hints">
            <span className="hint">投资理财入门</span>
            <span className="hint">社会与文化</span>
            <span className="hint">心理与关系</span>
            <span className="hint">学习与自我管理</span>
            <span className="hint">信息密度高</span>
          </div>
        </form>
      </section>

      <section className="section-grid">
        <div className="section">
          <div className="section-head">
            <h2>按分类开始</h2>
          </div>
          <div className="entry-grid">
            {categories.map((category) => (
              <a className="entry-card" href={`#/category/${category.id}`} key={category.id}>
                <div>
                  <p className="entry-title">{category.name}</p>
                  <p className="entry-meta">{category.description}</p>
                </div>
                <span className="count-badge">{books.filter((book) => book.category === category.id).length} 本</span>
              </a>
            ))}
          </div>
        </div>

        <div className="section">
          <div className="section-head">
            <h2>按阶段开始</h2>
          </div>
          <div className="entry-grid">
            {levels.map((level) => (
              <a className="entry-card" href={`#/level/${level.id}`} key={level.id}>
                <div>
                  <p className="entry-title">{level.name}</p>
                  <p className="entry-meta">{level.description}</p>
                </div>
                <span className="count-badge">{books.filter((book) => book.level === level.id).length} 本</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function Listing({ route }: { route: Extract<Route, { kind: "category" | "level" | "search" }> }) {
  let title = "";
  let list = [...books];

  if (route.kind === "category") {
    title = categoryName(route.value);
    list = list.filter((book) => book.category === route.value);
    if (route.secondary !== "all") list = list.filter((book) => book.level === route.secondary);
  }

  if (route.kind === "level") {
    title = levelName(route.value);
    list = list.filter((book) => book.level === route.value);
    if (route.secondary !== "all") list = list.filter((book) => book.category === route.secondary);
  }

  if (route.kind === "search") {
    const query = decodeURIComponent(route.value).toLowerCase();
    title = `搜索：${decodeURIComponent(route.value)}`;
    list = list.filter((book) =>
      [book.title, book.author, categoryName(book.category), levelName(book.level), ...book.tags]
        .join(" ")
        .toLowerCase()
        .includes(query),
    );
    if (route.secondary !== "all") list = list.filter((book) => book.level === route.secondary);
  }

  const filterItems =
    route.kind === "level"
      ? [{ id: "all", label: "全部分类" }, ...categories.map((category) => ({ id: category.id, label: category.name }))]
      : [{ id: "all", label: "全部阶段" }, ...levels.map((level) => ({ id: level.id, label: level.name }))];

  return (
    <div className="page">
      <div className="toolbar">
        <div className="listing-title">
          <p className="eyebrow">{route.kind === "category" ? "分类" : route.kind === "level" ? "阶段" : "搜索"}</p>
          <h1>{title}</h1>
        </div>
        <div className="filterbar">
          {filterItems.map((item) => (
            <a
              className={`chip ${item.id === route.secondary ? "active" : ""}`}
              href={`#/${route.kind}/${route.value}/${item.id}`}
              key={item.id}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
      {list.length ? (
        <div className="book-grid">
          {list.map((book) => (
            <a className="book-card" href={`#/book/${book.id}`} key={book.id}>
              <div className={`cover ${book.category}`}>{book.title}</div>
              <div className="book-info">
                <h3>{book.title}</h3>
                <p className="author">
                  {book.author} · {categoryName(book.category)}
                </p>
                <TagRow book={book} limit={4} />
                <p className="summary">{book.summary}</p>
              </div>
            </a>
          ))}
        </div>
      ) : (
        <div className="empty">没有匹配的书。可以换一个分类、阶段或关键词。</div>
      )}
    </div>
  );
}

function BookPage({
  book,
  reviews,
  session,
  onSaved,
}: {
  book: Book;
  reviews: ReviewRow[];
  session: Session | null;
  onSaved: () => Promise<void>;
}) {
  const scores = calculateScores(book, reviews);

  return (
    <div className="page detail">
      <aside className="detail-cover">
        <div className={`cover ${book.category}`}>{book.title}</div>
      </aside>
      <article>
        <header className="book-title">
          <p className="eyebrow">
            {categoryName(book.category)} · {levelName(book.level)}
          </p>
          <h1>{book.title}</h1>
          <p className="meta-line">{book.author}</p>
          <TagRow book={book} />
        </header>

        <section className="detail-section">
          <h2>分层评分</h2>
          <div className="score-grid">
            <ScoreCard label="入门读者" editorial={book.editorialScores.beginner} score={scores.beginner} />
            <ScoreCard label="进阶读者" editorial={book.editorialScores.intermediate} score={scores.intermediate} />
            <ScoreCard label="深入读者" editorial={book.editorialScores.expert} score={scores.expert} />
          </div>
        </section>

        <section className="detail-section">
          <h2>内容简介</h2>
          <p>{book.intro}</p>
        </section>

        <section className="detail-section">
          <h2>适合谁</h2>
          <p>{book.fit}</p>
        </section>

        <ReviewForm book={book} session={session} onSaved={onSaved} />
      </article>
    </div>
  );
}
