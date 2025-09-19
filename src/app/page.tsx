import Image from "next/image";

export default function HomePage() {
  return (
    <section>
      <h1> Welcome to My Portfolio</h1>
      <p>I am a passionate developer creating modern and simple websites.</p>
      <Image src="/khurram.jpg" alt="Profile" width={100} height={100} className="profile-pic"/>
    </section>
  )
}
