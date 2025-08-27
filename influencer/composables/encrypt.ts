import forge from 'node-forge';

export const useEncrypt = () => {
	const encryptPayload = (publicKeyBase64: string) => {
		// 1. 공개키 로드
		const der = forge.util.decode64(publicKeyBase64);
		const asn1 = forge.asn1.fromDer(forge.util.createBuffer(der));
		const publicKey = forge.pki.publicKeyFromAsn1(asn1);

		// 2. AES 키 및 IV 생성 (16바이트 = 128비트)
		const aesKey = forge.random.getBytesSync(16);
		const iv = forge.random.getBytesSync(16);

		// 3. AES 키를 RSA로 암호화
		const encryptedKey = publicKey.encrypt(aesKey, 'RSAES-PKCS1-V1_5');

		// 5. Base64 인코딩
		const result = {
			encryptedKey: forge.util.encode64(encryptedKey),
			encryptedIv: forge.util.encode64(iv),
			iv: iv,
			aes: aesKey,
		};

		return result;
	};

	const encryptPlainText = (plaintext: string, aesKey: string, iv: string) => {
		const cipher = forge.cipher.createCipher('AES-CBC', aesKey);
		cipher.start({ iv });
		cipher.update(forge.util.createBuffer(forge.util.encodeUtf8(plaintext)));
		cipher.finish();
		const encryptedData = cipher.output.getBytes();
		return forge.util.encode64(encryptedData);
	};

	return { encryptPayload, encryptPlainText };
};
