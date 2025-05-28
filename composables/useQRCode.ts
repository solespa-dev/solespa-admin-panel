// composables/useQrCode.ts
import { ref } from 'vue';
import QRCode from 'qrcode';

export default (
  value: string | (() => string),
  options?: QRCode.QRCodeToDataURLOptions
) => {
  let _value = ref();
  const dataUrl = ref();

  if (_isFunction(value))
    watch(value, x => (_value.value = x), { immediate: true });
  else _value.value = value;

  watch(
    _value,
    async x => {
      try {
        dataUrl.value = await QRCode.toDataURL(x, options);
      } catch (err) {
        console.error('QR Code generation failed:', err);
        throw err;
      }
    },
    { immediate: true }
  );

  const print = (opts?: { label?: string }) => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      console.error('Failed to open print window');
      return;
    }

    const html = `<!DOCTYPE html>
      <html>
      <head>
        <title>Print QR Code</title>
        <style>
          body {
            margin: 0;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            height: 100vh;
            font-family: sans-serif;
          }
          img { max-width: 100%; height: auto;}
        </style>
      </head>
      <body>
        ${opts?.label ? `<h1>${opts?.label}</h1>` : ''}
        <img src="${dataUrl.value}" alt="QR Code" />
        <script>
          window.onload = function () {
            window.print();
            window.onafterprint = () => window.close();
          };
        </script>
      </body>
      </html>
    `;

    printWindow.document.write(html);
    printWindow.document.close();
  };

  const download = (filename: string, opts?: { label?: string }) => {
    const link = document.createElement('a');
    link.href = dataUrl.value;
    link.download = filename;
    link.click();
  };

  return { dataUrl, print, download };
};
