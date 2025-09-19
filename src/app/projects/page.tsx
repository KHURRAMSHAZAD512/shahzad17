import Image from "next/image";

export default function ProjectsPage() {
  return (
    <section>
      <h1>My Projects</h1>
      <div className="grid">
        <div className="card">
          <Image src="/khurram.jpg" alt="Project 1" width={100} height={100} />
          <h3>Project 1</h3>
          <p>A simple website with Next.js.</p>
        </div>
        <div className="card">
          <Image src="/khurram.jpg" alt="Project 2" width={100} height={100} />
          <h3>Project 2</h3>
          <p>A responsive gallery design.</p>
        </div>
      </div>
    </section>
  )
}
