"use client";
import Image from "next/image";
import { useReveal } from "@/hooks/useReveal";
export default function AboutMe() {
  const imgref = useReveal<HTMLImageElement>({ delay: 0.15 });
  const divref = useReveal<HTMLDivElement>({ delay: 0.2 });
  const div2ref = useReveal<HTMLParagraphElement>({ delay: 0.5 });
  return (
    <div>
      <Image
        ref={imgref}
        src="/images/img-logo.webp"
        className="w-24 h-24"
        width={96}
        height={96}
        alt=""
      />

      <div ref={divref} className="flex flex-col mt-6 gap-2">
        <h1 className="text-3xl font-medium "> Hi, I&apos;m Kuncoro</h1>
        <span className="text-xl font-normal">Fullstack Web Developer</span>
      </div>

      <div ref={div2ref} className="mt-6 flex flex-col gap-3">
        <p className=" text-abu-abu leading-tight text-lg">
          I'm a Fullstack Web Developer focused on building modern, fast
          websites that are easy to use. I graduated from Universitas Brawijaya
          with a diploma in Informatics Technology, and I hold a BNSP Junior Web
          Developer certification. <br />
        </p>
        <p className=" text-abu-abu leading-tight text-lg">
          I build landing pages, company profiles, website redesigns, and custom
          websites using React and Tailwind CSS, as well as fullstack web apps
          with Node.js, Express, and MySQL, including online payments and user
          authentication. To me, a good website isn't just about how it looks.
          It also has to perform well, work on every device, and have a clear
          purpose.
          <br />
        </p>
        <p className=" text-abu-abu leading-tight text-lg">
          I also use AI to speed up development without cutting corners on
          quality. I'm currently open to Fullstack Web Developer roles and
          freelance projects.
        </p>
      </div>
    </div>
  );
}
