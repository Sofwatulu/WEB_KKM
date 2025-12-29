import Image from "next/image"
import Link from "next/link"
import { MapPin, Mail, LocateFixed, Home, Images, BookOpen, MessageSquare, BarChart3, Instagram, Music2 } from "lucide-react"

const quickLinks = [
  { href: "/", label: "Beranda", icon: Home },
  { href: "/galeri", label: "Galeri", icon: Images },
  { href: "/blog", label: "Blog", icon: BookOpen },
  { href: "/kontak", label: "Kontak", icon: MessageSquare },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
]

export function Footer() {
  
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Image
                src="/main/white.webp"
                alt="TERRAVERA"
                width={40}
                height={40}
                className="rounded-lg"
              />
              <span className="font-heading font-bold text-xl">TERRAVERA</span>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed mb-4">
              Kelompok KKM 250 "TERRAVERA" dalam program Kuliah Kerja Mahasiswa (KKM) Unggulan Fakultatif Sains dan Teknologi UIN Maulana Malik Ibrahim Malang.
            </p>
            <div className="flex items-center gap-4">
              <Link
                href="https://www.instagram.com/kkm250.terravera"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </Link>
              <Link
                href="https://www.tiktok.com/@kkm250.terravera"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-200"
                aria-label="TikTok"
              >
                <Music2 size={20} />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Navigasi</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => {
                const Icon = link.icon
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-200"
                    >
                      <Icon size={16} />
                      {link.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Contact */}
        <div>
        <h3 className="font-heading font-semibold text-lg mb-4">Kontak</h3>
        <ul className="space-y-3">
          <li className="flex items-start gap-3">
            <MapPin size={20} className="mt-0.5 flex-shrink-0" />
            <a
              href="https://maps.app.goo.gl/YRn6rg3hM7xiATZg6"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-foreground/80 hover:text-primary-foreground !no-underline"
            >
              Dusun Jamuran, Sukodadi, Wagir, Kabupaten Malang, Jawa Timur 65158
            </a>
          </li>

          <li className="flex items-center gap-3">
            <Mail size={20} className="flex-shrink-0" />
            <a
              href="mailto:kkm250.terravera@gmail.com"
              className="text-primary-foreground/80 hover:text-primary-foreground !no-underline"
            >
              kkm250.terravera@gmail.com
            </a>
          </li>

          <li className="flex items-center gap-3">
            <LocateFixed size={20} className="flex-shrink-0" />
            <a>
              7°59′32″LS 112°33′0″BT
            </a>
          </li>
        </ul>
      </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-primary-foreground/20 mt-8 pt-8">
          <p className="text-center text-primary-foreground/60">
            © {new Date().getFullYear()} TERRAVERA | All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
