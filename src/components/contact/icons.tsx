const paths = {
  github: "M9 19c-4 1.3-4-2-6-2.5M15 21v-3.5c0-1 .1-1.5-.5-2 2.800-.3 5.5-1.400 5.5-6a4.600 4.600 0 0 0-1.300-3.200 4.200 4.200 0 0 0-.1-3.200s-1.100-.3-3.500 1.300a12 12 0 0 0-6.200 0C6.500 2.800 5.400 3.100 5.400 3.100a4.200 4.200 0 0 0-.1 3.200A4.600 4.600 0 0 0 4 9.500c0 4.600 2.700 5.700 5.500 6-.6.5-.6 1-.5 2V21",
  linkedin: "M4 9h4v12H4zM6 3.500a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM11 9h4v2c.6-1.200 2-2.200 3.700-2.200 2.600 0 3.300 1.700 3.300 4.500V21h-4v-6.800c0-1.400-.3-2.400-1.600-2.400-1.600 0-1.900 1.200-1.900 2.600V21h-3.5z",
  email: "M3 5h18v14H3zM3 6l9 7 9-7",
  copy: "M9 9h11v11H9zM5 15H4V4h11v1",
  check: "M4 12l5 5L20 6",
  external: "M14 4h6v6M20 4l-9 9M18 14v6H4V6h6",
} as const;

export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}
