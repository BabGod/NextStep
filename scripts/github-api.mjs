import {spawnSync} from 'node:child_process';
export function githubApi() {
  // Use the PC's supported Git credential helper; never print or persist its output.
  const credential=spawnSync('git',['credential','fill'],{
    input:'protocol=https\nhost=github.com\nusername=BabGod\n\n',encoding:'utf8',windowsHide:true,
    env:{...process.env,GIT_TERMINAL_PROMPT:'0',GCM_INTERACTIVE:'never',GCM_GUI_PROMPT:'0'},
  });
  if(credential.status!==0)throw Error('GitHub authentication is required on this PC.');
  const token=credential.stdout.split(/\r?\n/).find(line=>line.startsWith('password='))?.slice(9);
  if(!token)throw Error('GitHub credential helper did not return a usable credential.');
  return async function api(route,{method='GET',body,allowMissing=false}={}) {
    if(!route.startsWith('/')||route.startsWith('//'))throw Error('Expected a GitHub API path.');
    const response=await fetch('https://api.github.com'+route,{method,redirect:'error',signal:AbortSignal.timeout(30000),headers:{
      Authorization:'Bearer '+token,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2026-03-10','User-Agent':'NextStep-repository-setup',
      ...(body?{'Content-Type':'application/json'}:{}),
    },...(body?{body:JSON.stringify(body)}:{})});
    if(allowMissing&&response.status===404)return null;
    if(!response.ok)throw Error(`GitHub API returned HTTP ${response.status} for ${method} ${route}.`);
    return response.status===204?null:response.json();
  };
}
