import { wedding } from '@/data/wedding';

/** Downloads the pre-made wedding invitation PDF to the guest's device. */
export function downloadWeddingPdf() {
  const link = document.createElement('a');
  link.href = wedding.invitationPdf;
  link.download = wedding.invitationPdfFilename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
