export function MapSection() {
  return (
    <section className="py-20 bg-background" id="lokasi">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-accent font-medium text-sm uppercase tracking-wider">Lokasi</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-2 text-balance">
            7°59′32″LS 112°33′0″BT
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Dusun Jamuran, Desa Sukodadi, Kecamatan Wagir, Kabupaten Malang, Jawa Timur 65158
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="rounded-xl overflow-hidden shadow-lg border border-border">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d38985.90748873827!2d112.5317163701968!3d-8.001757318881051!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e78833759afb5e1%3A0x235bdefd73b464dc!2sSukodadi%2C%20Kec.%20Wagir%2C%20Kabupaten%20Malang%2C%20Jawa%20Timur!5e0!3m2!1sid!2sid!4v1766632705863!5m2!1sid!2sid"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Peta Lokasi KKM Unggulan"
              className="w-full"
            />
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 hover:bg-primary/20 text-primary hover:text-primary/80 transition-all duration-200 border border-primary/20 hover:border-primary/40 cursor-pointer"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
              <span className="text-sm font-medium">Perbatasan Desa</span>
            </a>
            <a
              href="https://maps.app.goo.gl/fcoXgiSSXHT9Xubc6"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 hover:bg-primary/20 text-primary hover:text-primary/80 transition-all duration-200 border border-primary/20 hover:border-primary/40 cursor-pointer"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
              <span className="text-sm font-medium">Greja Kristen Jawi Wetan</span>
            </a>
            <a
              href="https://maps.app.goo.gl/ZPzgtafe66dgGLaC8"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 hover:bg-primary/20 text-primary hover:text-primary/80 transition-all duration-200 border border-primary/20 hover:border-primary/40 cursor-pointer"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
              <span className="text-sm font-medium">Pura Dharmayasa</span>
            </a>
            <a
              href="https://maps.app.goo.gl/DmGmuaMTAxTh4hRw5"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 hover:bg-primary/20 text-primary hover:text-primary/80 transition-all duration-200 border border-primary/20 hover:border-primary/40 cursor-pointer"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
              <span className="text-sm font-medium">Posko KKM Unggulan</span>
            </a>
            <a
              href="https://maps.app.goo.gl/W4PHCM5xet74zEtz6"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 hover:bg-primary/20 text-primary hover:text-primary/80 transition-all duration-200 border border-primary/20 hover:border-primary/40 cursor-pointer"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
              <span className="text-sm font-medium">Target Kebun Jeruk</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
