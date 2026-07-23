import Link from "next/link";

export default function Home() {
  return (
    <main className="container">
      <h1>StudyBuddy AI</h1>

      <p>
        Your AI-powered learning companion for smarter studying,
        note management, and personalized learning.
      </p>

      <div className="buttons">
        <Link href="/login">
          <button>Login</button>
        </Link>

        <Link href="/register">
          <button>Register</button>
        </Link>
      </div>
    </main>
  );
}