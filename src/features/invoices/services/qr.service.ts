type ZatcaQrTag = 1 | 2 | 3 | 4 | 5;

type ZatcaQrData = {
  sellerName: string;
  vatNumber: string;
  timestamp: string;
  totalIncludingVat: number;
  vatAmount: number;
};

function encodeTag(tag: ZatcaQrTag, value: string) {
  const encodedValue = new TextEncoder().encode(value);
  const encoded = new Uint8Array(2 + encodedValue.length);

  encoded[0] = tag;
  encoded[1] = encodedValue.length;
  encoded.set(encodedValue, 2);

  return encoded;
}

export function buildZatcaQrPayload(data: ZatcaQrData) {
  const fields = [
    encodeTag(1, data.sellerName),
    encodeTag(2, data.vatNumber),
    encodeTag(3, data.timestamp),
    encodeTag(4, data.totalIncludingVat.toFixed(2)),
    encodeTag(5, data.vatAmount.toFixed(2)),
  ];
  const totalLength = fields.reduce((length, field) => length + field.length, 0);
  const payload = new Uint8Array(totalLength);
  let offset = 0;

  for (const field of fields) {
    payload.set(field, offset);
    offset += field.length;
  }

  return btoa(String.fromCharCode(...payload));
}
