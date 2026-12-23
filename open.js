
const form=document.forms[0],statusLine=form.querySelector("output"),submitButton=form.querySelector("button");submitButton.disabled=false;statusLine.value="签收后会响起生日歌";form.onsubmit=async e=>{e.preventDefault();let out=document.querySelector('output'),btn=document.querySelector('button');if(!form.querySelector('input').value.trim()){out.value='请先输入签收密码';return}btn.disabled=true;out.value='正在核对密码…'
try{if(!crypto.subtle||!window.DecompressionStream)throw Error('browser')
let bytes=new Uint8Array([126,121,234,254,157,225,51,55,145,150,8,137,70,98,149,163,3,161,130,228,117,185,67,234,186,126,31,2]),k=await crypto.subtle.importKey('raw',new TextEncoder().encode(location.hash.slice(1)+document.querySelector('input').value.trim()),'PBKDF2',false,['deriveKey']),key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:bytes.slice(0,16),iterations:600000,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['decrypt']);await crypto.subtle.decrypt({name:'AES-GCM',iv:new Uint8Array([173,152,141,87,192,70,114,147,16,45,28,197])},key,new Uint8Array([248,136,75,83,79,130,49,19,177,112,76,69,115,173,13,150]))
out.value='正在打开礼物… 0%';let ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),90000),dataBytes=new Uint8Array(4220992),n=0
try{let res=await fetch('./letter.bin',{signal:ctrl.signal});if(!res.ok)throw Error('download')
let reader=res.body.getReader()
while(true){let {done,value}=await reader.read();if(done)break;dataBytes.set(value,n);n+=value.length;out.value='正在打开礼物… '+Math.floor(n/dataBytes.length*100)+'%'}
if(n!==dataBytes.length)throw Error('download')}finally{clearTimeout(timer)}
out.value='正在展开花束…'
let data=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(16,28)},key,dataBytes),page=await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))).text()
page=page.replace('QUIETMODE',String(form.querySelector('label input').checked))
document.open()
window.getPostcards=async()=>{let b=new Uint8Array(await(await fetch('./cards.bin')).arrayBuffer());return new Response(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},key,b.slice(12)))}
document.write(page);document.close()
}catch(err){btn.disabled=false;out.value=err.name==='OperationError'?'密码或邀请链接不对，请重试':'加载中断，请用新版浏览器重试'}}
if(location.hash.length!==49){submitButton.disabled=true;statusLine.value='请使用完整邀请链接或扫描专属二维码'}
