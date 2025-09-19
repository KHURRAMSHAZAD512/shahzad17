import Image from "next/image";

export default function ServicesPage() {
  return (
    <section>
      <h1>Services</h1>
      <div className="grid">
        <div className="card">
          <Image src="/khurram.jpg" alt="Web Dev" width={100} height={100}/>
          <h3>Web Development</h3>
          <p>Building modern websites with Next.js.</p>
        </div>
        <div className="card">
          <Image src="/khurram.jpg" alt="UI Design" width={100} height={100}/>
          <h3>UI/UX Design</h3>
          <p>Clean and modern interface designs.</p>
        </div>
      </div>
    </section>
  )
}
