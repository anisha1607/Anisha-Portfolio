import { Github, Linkedin } from "lucide-react";
import { site } from "@/content/site";
import { CopyEmail } from "./CopyEmail";

export function Footer() {
  return (
    <footer className="wrap pb-10 pt-20">
      <div className="tile flex flex-col items-start justify-between gap-5 bg-lav md:flex-row md:items-center">
        <div>
          <h2 className="text-3xl">Still here? Say hi.</h2>
          <p className="mt-1 text-mut">{site.openTo}.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <CopyEmail className="btn btn-primary" />
          <a className="btn" href={site.linkedin} target="_blank" rel="noreferrer">
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
          <a className="btn" href={site.github} target="_blank" rel="noreferrer">
            <Github className="h-4 w-4" /> GitHub
          </a>
        </div>
      </div>
      <p className="mt-6 text-center text-[13px] text-mut">
        {site.name} · {site.location} · No language models were harmed in the making of this site
      </p>
    </footer>
  );
}
