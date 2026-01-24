interface HeadingProps {
	level: 1 | 2 | 3;
	children: React.ReactNode;
}

const styles = {
	1: "text-3xl font-bold mt-0 mb-6",
	2: "text-2xl font-semibold mt-10 mb-4",
	3: "text-xl font-semibold mt-8 mb-3",
};

export function Heading({ level, children }: HeadingProps) {
	const Tag = `h${level}` as const;

	return <Tag className={styles[level]}>{children}</Tag>;
}
