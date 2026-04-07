export function Map() {
  return (
    <div className="overflow-hidden rounded-2xl ring-1 ring-border/50">
      <iframe
        title="Localisation Canopées — Lespinasse"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d23140.0!2d1.3833!3d43.7167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12aebc5f44a72e4d%3A0x40845e76e2c6eb0!2s31150%20Lespinasse!5e0!3m2!1sfr!2sfr!4v1700000000000!5m2!1sfr!2sfr"
        className="h-72 w-full sm:h-80 lg:h-96"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
