import { useState } from 'react';
import styles from './BlogIndex.module.css';

export interface BlogIndexEntry {
	id: string;
	title: string;
	description: string;
	href: string;
	dateIso: string;
	dateLabel: string;
	year: string;
	section: string;
	wideImage: string;
	compactImage: string;
}

interface Props {
	posts: BlogIndexEntry[];
}

const CATEGORIES = ['Creative', 'Tech', 'Pop Culture', 'Self Thought'] as const;
const YEARS = ['2026', '2027'] as const;
const ALL_CATEGORIES = 'All';
const ALL_DATES = 'All dates';

export default function BlogIndex({ posts }: Props) {
	const [category, setCategory] = useState<string>(ALL_CATEGORIES);
	const [year, setYear] = useState<string>(ALL_DATES);

	const visiblePosts = posts.filter((post) => {
		const matchesCategory = category === ALL_CATEGORIES || post.section === category;
		const matchesYear = year === ALL_DATES || post.year === year;
		return matchesCategory && matchesYear;
	});

	return (
		<>
			<section className={styles.controls} aria-label="Filter articles">
				<div className={styles.chips} role="group" aria-label="Categories">
					{[ALL_CATEGORIES, ...CATEGORIES].map((option) => (
						<button
							key={option}
							type="button"
							className={styles.chip}
							aria-pressed={category === option}
							onClick={() => setCategory(option)}
						>
							{option}
						</button>
					))}
				</div>

				<div className={styles.selectWrap}>
					<label className={styles.srOnly} htmlFor="blog-date-filter">
						Filter by date
					</label>
					<select
						id="blog-date-filter"
						className={styles.select}
						value={year}
						onChange={(event) => setYear(event.target.value)}
					>
						<option value={ALL_DATES}>{ALL_DATES}</option>
						{YEARS.map((option) => (
							<option key={option} value={option}>
								{option}
							</option>
						))}
					</select>
					<svg
						className={styles.selectIcon}
						viewBox="0 0 12 12"
						width="10"
						height="10"
						fill="none"
						stroke="currentColor"
						strokeWidth="1.5"
						strokeLinecap="round"
						strokeLinejoin="round"
						aria-hidden="true"
					>
						<path d="M2.5 4.5 6 8l3.5-3.5" />
					</svg>
				</div>
			</section>

			<div className={styles.rule} aria-hidden="true" />

			<p className={styles.srOnly} aria-live="polite">
				{visiblePosts.length} {visiblePosts.length === 1 ? 'article' : 'articles'} shown
			</p>

			{visiblePosts.length === 0 ? (
				<p className={styles.empty}>No articles found for these filters.</p>
			) : (
				<ul className={styles.list}>
					{visiblePosts.map((post, index) => {
						const isCompact = index % 2 === 1;
						return (
							<li
								key={post.id}
								className={`${styles.item} ${isCompact ? styles.compact : styles.wide}`}
							>
								<a className={styles.card} href={post.href}>
									<div className={styles.imageWrap}>
										{(isCompact ? post.compactImage : post.wideImage) ? (
											<img
												className={styles.image}
												src={isCompact ? post.compactImage : post.wideImage}
												alt={post.title}
												loading={index < 2 ? 'eager' : 'lazy'}
												decoding="async"
											/>
										) : (
											<div className={styles.imagePlaceholder} aria-hidden="true" />
										)}
									</div>
									<div className={styles.copy}>
										<time className={styles.date} dateTime={post.dateIso}>
											{post.dateLabel}
										</time>
										<h2 className={styles.title}>{post.title}</h2>
										<p className={styles.description}>{post.description}</p>
									</div>
								</a>
							</li>
						);
					})}
				</ul>
			)}
		</>
	);
}
