const icons = {
  web: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-7"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.6 2.7 3.9 5.7 3.9 9s-1.3 6.3-3.9 9c-2.6-2.7-3.9-5.7-3.9-9S9.4 5.7 12 3z" />
    </svg>
  ),
  data: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-7"
    >
      <path d="M5 20V11M12 20V4M19 20v-6" />
    </svg>
  ),
  ai: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-7"
    >
      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z" />
    </svg>
  ),
};

const colours = {
  web: 'bg-blue-soft text-blue-strong',
  data: 'bg-mint-soft text-mint-strong',
  ai: 'bg-lilac-soft text-lilac-strong',
};

export function IconsTile({
  label,
  items,
}: {
  label: string;
  items: { icon: keyof typeof icons; name: string }[];
}) {
  return (
    <div className="flex h-full flex-col items-center justify-center text-center">
      <ul className="flex gap-3" aria-hidden="true">
        {items.map((item) => (
          <li
            key={item.icon}
            className={`grid size-[60px] place-items-center rounded-full ${colours[item.icon]}`}
          >
            {icons[item.icon]}
          </li>
        ))}
      </ul>
      <p className="tile-label mt-5">{label}</p>
    </div>
  );
}
