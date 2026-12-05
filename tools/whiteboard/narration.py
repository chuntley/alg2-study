"""Generate and cache the exact spoken cues locally before encoding the lesson."""
import base64
import hashlib
import json
import os
from pathlib import Path

from websockets.sync.client import connect

MODEL = 'gpt-realtime-2.1'
VOICE = 'marin'
KEY_FILE = Path(__file__).resolve().parents[2] / 'config/openai-api-key.txt'
CACHE = Path.home() / '.cache/alg2-tutor/narration'
DIRECTION = """Read the supplied script verbatim, including its questions, in American English.
You are a patient algebra tutor at a whiteboard with one student.
Use an easy conversational pace. Give the student a beat after a question.
Emphasize the factor or exponent that changes. Say the variable a as the letter A.
Deliver just the scripted passage; do not introduce it or add words."""


def api_key():
    key = os.environ.get('OPENAI_API_KEY', '').strip()
    if not key and KEY_FILE.is_file():
        key = KEY_FILE.read_text().strip()
    if not key:
        raise SystemExit(f'OpenAI narration needs OPENAI_API_KEY or a key in {KEY_FILE}.')
    return key


def narrate(text, key):
    digest = hashlib.sha256(json.dumps([MODEL, VOICE, DIRECTION, text]).encode()).hexdigest()
    CACHE.mkdir(exist_ok=True, parents=True)
    path = CACHE / f'{digest}.json'
    if path.exists():
        saved = json.loads(path.read_text())
        return base64.b64decode(saved['audio']), saved['transcript']
    chunks = []
    spoken = ''
    with connect(f'wss://api.openai.com/v1/realtime?model={MODEL}',
                 additional_headers={'Authorization': f'Bearer {key}'}) as socket:
        socket.send(json.dumps({'type': 'response.create', 'response': {
            'conversation': 'none', 'output_modalities': ['audio'],
            'audio': {'output': {'format': {'type': 'audio/pcm', 'rate': 24000}, 'voice': VOICE}},
            'instructions': DIRECTION,
            'input': [{'type': 'message', 'role': 'user',
                       'content': [{'type': 'input_text', 'text': text}]}]
        }}))
        while True:
            event = json.loads(socket.recv(timeout=120))
            kind = event['type']
            if kind == 'response.output_audio.delta':
                chunks.append(base64.b64decode(event['delta']))
            elif kind == 'response.output_audio_transcript.done':
                spoken = event['transcript'].strip()
            elif kind == 'error':
                raise RuntimeError(event['error'].get('message', 'Realtime speech error'))
            elif kind == 'response.done':
                if event['response']['status'] != 'completed' or not chunks or not spoken:
                    raise RuntimeError(f'Incomplete narration: {event["response"]["status"]}')
                break
    pcm = b''.join(chunks)
    cached = path.with_suffix(f'.{os.getpid()}.tmp')
    cached.write_text(json.dumps({'audio': base64.b64encode(pcm).decode(), 'transcript': spoken}))
    cached.replace(path)
    return pcm, spoken
