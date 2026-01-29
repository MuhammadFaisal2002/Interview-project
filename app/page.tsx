import Sidebar from '@/component/Sidebar';
import Navbar from '@/component/Nabar';

export default function Home() {
  return (
    <>
      <Sidebar />
      <Navbar />
      <main className="main-content">
        <h1>Dashboard Content</h1>
        <p>Your main content goes here...</p>
      </main>
    </>
  );
}
