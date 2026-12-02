"""Private outbound-only worker, explicitly authorized accounts. Python 3.10+, stdlib only."""
from concurrent.futures import ThreadPoolExecutor, TimeoutError as FutureTimeout
import base64, datetime as dt, getpass, json, re, sys, time, uuid
from pathlib import Path
from urllib import request, parse, error

MODEL='qwen3-vl:4b-instruct'
OLLAMA='http://127.0.0.1:11434'
KEYS=('brand','model','variant','color','decoration')
PROMPT='Identify the miniature car. JSON: object_type (diecast_car, not_car, unknown), brand, model, variant (automotive trim), color (English), decoration (visible text). Unknown for uncertain fields. Do not infer edition, code or year. For non-cars use Unknown for car fields.'
SCHEMA={'type':'object','properties':{'object_type':{'type':'string','enum':['diecast_car','not_car','unknown']},**{k:{'type':'string'} for k in KEYS}},'required':['object_type',*KEYS],'additionalProperties':False}
class NoRedirect(request.HTTPRedirectHandler):
    def redirect_request(self,*args,**kwargs): return None
OPENER=request.build_opener(NoRedirect(),request.ProxyHandler({}))
def http(url,method='GET',body=None,headers=None,timeout=25):
    req=request.Request(url,data=None if body is None else json.dumps(body).encode(),headers={'Content-Type':'application/json',**(headers or {})},method=method)
    with OPENER.open(req,timeout=timeout) as response:
        raw=response.read(2_000_001)
        if len(raw)>2_000_000: raise ValueError('Respuesta demasiado grande')
        return json.loads(raw) if raw else None

def now(delta=0): return (dt.datetime.now(dt.timezone.utc)+dt.timedelta(seconds=delta)).isoformat()
def load_config(path):
    source=Path(path).read_text(encoding='utf-8-sig')
    def value(name):
        m=re.search(r'\b'+name+r'\s*=\s*[\'"]([^\'"]+)[\'"]',source)
        if not m: raise ValueError('Falta '+name)
        return m.group(1)
    url,key=value('SUPABASE_URL'),value('SUPABASE_KEY')
    if not re.fullmatch(r'https://[a-z0-9-]+\.supabase\.co/?',url) or not key.startswith('sb_publishable_'):
        raise ValueError('Se requiere URL Supabase HTTPS y clave sb_publishable_, nunca secret/service_role.')
    return url.rstrip('/'),key

class SessionExpired(Exception):
    """Authentication must be renewed interactively; never log token or response body."""

class Client:
    def __init__(self,url,key): self.url=url;self.key=key;self.token=None;self.refresh=None;self.expires=0;self.owner=None
    def auth(self,grant,body):
        data=http(self.url+'/auth/v1/token?grant_type='+grant,'POST',body,{'apikey':self.key})
        owner=str(uuid.UUID(data['user']['id'])) if data.get('user') else self.owner
        if self.owner and owner!=self.owner: raise ValueError('Cuenta cambió')
        self.owner=owner;self.token=data['access_token'];self.refresh=data['refresh_token'];self.expires=time.monotonic()+int(data.get('expires_in',3600))
    def call(self,table,method='GET',query=None,body=None,prefer=None):
        if time.monotonic()>self.expires-60:
            try:self.auth('refresh_token',{'refresh_token':self.refresh})
            except error.HTTPError as e:
                if e.code in (400,401,403):raise SessionExpired('Renovación de sesión rechazada') from None
                raise
        headers={'apikey':self.key,'Authorization':'Bearer '+self.token}
        if prefer: headers['Prefer']=prefer
        return http(self.url+'/rest/v1/'+table+'?'+parse.urlencode(query or {}),method,body,headers)
    def rpc(self,name,body=None):
        return self.call('rpc/dg74p2_'+name,'POST',body=body or {})
    def heartbeat(self,available):
        return self.rpc('heartbeat',{'p_token':self.worker_token,'p_available':available})

def recognize(image):
    if not isinstance(image,str) or len(image)>400000: raise ValueError('Imagen inválida')
    raw=base64.b64decode(image,validate=True)
    if not raw.startswith(b'\xff\xd8\xff') or not raw.endswith(b'\xff\xd9'): raise ValueError('Se requiere JPEG')
    outer=http(OLLAMA+'/api/generate','POST',{'model':MODEL,'prompt':PROMPT,'images':[image],'format':SCHEMA,'stream':False,'keep_alive':'2m','options':{'temperature':0,'num_ctx':4096,'num_predict':128}},timeout=300)
    if outer.get('done') is not True or outer.get('done_reason')=='length': raise ValueError('Respuesta incompleta')
    data=json.loads(outer['response'])
    if not isinstance(data,dict) or data.get('object_type') not in ('diecast_car','not_car','unknown'): raise ValueError('Formato inesperado')
    out={'object_type':data['object_type']}
    for k in KEYS:
        v=data.get(k,'');out[k]=v.strip()[:100] if isinstance(v,str) and not re.search(r'[\x00-\x1f]',v) else ''
    return out

def ready():
    tags=http(OLLAMA+'/api/tags',timeout=5)
    return any(m.get('name')==MODEL or m.get('model')==MODEL for m in tags.get('models',[]))

def process_one(c):
    job=c.rpc('claim',{'p_token':c.worker_token})
    if not job:return False
    jid=str(uuid.UUID(job['id']));claim=str(uuid.UUID(job['claim']))
    print('Analizando una solicitud autorizada…',flush=True)
    # Only the inference runs in a thread; authentication and heartbeat stay serialized.
    with ThreadPoolExecutor(max_workers=1) as pool:
        future=pool.submit(recognize,job.pop('image_b64'))
        while True:
            try:
                result=future.result(timeout=12);break
            except FutureTimeout:
                try:
                    if not c.heartbeat(True): print('Se perdió la reserva del servicio.',flush=True)
                except Exception: print('No se pudo actualizar disponibilidad.',flush=True)
            except Exception:
                result=None;break
    if c.rpc('finish',{'p_token':c.worker_token,'p_id':jid,'p_claim':claim,'p_result':result}):
        print('Solicitud terminada (resultado o error enviado).',flush=True)
    else: print('Solicitud caducada; no se publicó resultado.',flush=True)
    return True

def main():
    url,key=load_config(sys.argv[1] if len(sys.argv)>1 else Path(__file__).with_name('config.js'))
    c=Client(url,key);c.worker_token=str(uuid.uuid4())
    email=input('Correo de la cuenta administradora de Diecast Garage: ').strip();pw=getpass.getpass('Contraseña (no se guarda): ')
    try:c.auth('password',{'email':email,'password':pw})
    finally:del pw
    if not c.rpc('status').get('admin'):raise ValueError('Solo administrador')
    print('Sesión iniciada. IA compartida para cuentas autorizadas. Ctrl+C para detener.',flush=True)
    try:
        while True:
            try:
                try:available=ready()
                except Exception:available=False
                if not c.heartbeat(available):
                    print('Otro servicio activo o análisis reservado. Reintentando.',flush=True);time.sleep(15);continue
                if available:process_one(c)
                else:print('Ollama o modelo no disponible; esperando.',flush=True)
                time.sleep(10)
            except SessionExpired:
                print('Supabase rechazó la renovación de sesión. Por seguridad, reinicia este servicio e inicia sesión nuevamente. No se guardan contraseñas.',flush=True)
                break
            except error.HTTPError as e:
                print('Error HTTP',e.code,'(sin mostrar datos privados).',flush=True)
                if e.code in (401,403):break
                time.sleep(20)
            except (OSError,ValueError,KeyError):
                print('Conexión o respuesta no disponible; reintentando.',flush=True);time.sleep(20)
    except KeyboardInterrupt:pass
    finally:
        # A cancelled inference may still be running; the server lease expires independently.
        try:
            if time.monotonic()<c.expires-60:c.heartbeat(False)
        except Exception:pass
        print('Servicio detenido.')
if __name__=='__main__':
    try:main()
    except Exception as e:print('No se inició el servicio:',type(e).__name__,'HTTP '+str(e.code) if isinstance(e,error.HTTPError) else 'Revisa configuración e inicio de sesión.');sys.exit(1)
