export default function Contact() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-4xl font-bold tracking-tight">Contact</h1>
      <p className="text-lg text-zinc-600 dark:text-zinc-400">
        Feel free to reach out. You can contact me at:
      </p>
      <ul className="list-disc pl-6 text-zinc-600 dark:text-zinc-400">
        <li>Email: your@email.com</li>
        <li>GitHub: github.com/jerfareza-nutmeg</li>
      </ul>
    </div>
  );
}
