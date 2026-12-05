# Gera uma fala em MP3 com a voz neural da Microsoft (edge-tts, grátis, sem chave).
# Uso: python narrar.py saida.mp3 pt-BR-FranciscaNeural +6%   (o texto vem pela entrada padrão)
import sys, asyncio, edge_tts
saida, voz, ritmo = sys.argv[1], sys.argv[2], sys.argv[3]
texto = sys.stdin.buffer.read().decode('utf-8').strip()
asyncio.run(edge_tts.Communicate(texto, voz, rate=ritmo).save(saida))
