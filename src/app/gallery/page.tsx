import Image from "next/image";

export default function GalleryPage() {
  return (
    <section>
      <h1>Gallery</h1>
      <div className="grid">
        <Image src="/khurram.jpg" alt="Gallery 1" width={100} height={100}/>
        <Image src="/khurram.jpg" alt="Gallery 2" width={100} height={100}/>
        <Image src="/khurram.jpg" alt="Gallery 3" width={100} height={100}/>
      </div>
    </section>
  )
}
