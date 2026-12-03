import subprocess,sys,json,os
V="C:/Users/Abid .H/Documents/YouTube Content/V09 - Buffett Fortune/"; J=json.load(open("full.json")); mode=sys.argv[1]
fc=""
for i,p in enumerate(J["plan"]):
    d="+".join(f"eq(n\,{x})" for x in p["drop"]) or "0"
    fc+=f"[{i}:v]setpts=PTS-STARTPTS,fps=30,tpad=stop_mode=clone:stop_duration=1,trim=end_frame={p['end']},select='not({d})',setpts=N/30/TB,setsar=1[v{i}];"
fc+="".join(f"[v{i}]" for i in range(14))+"concat=n=14:v=1:a=0[v];"
R="in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709"
fc+=f"[v]scale={'1280:720' if mode=='phone' else '3840:2160'}:flags=lanczos:{R},{'format=yuv420p' if mode=='phone' else 'unsharp=5:5:0.35:5:5:0,format=nv12'}[vo]"
open("fc.txt","w").write(fc)
c=["ffmpeg","-v","error","-stats","-y"]+[x for p in J["plan"] for x in("-i",V+f"Final Clips/Clip {p['n']:02d}.mp4")]+["-i","full_mix.wav","-/filter_complex","fc.txt","-map","[vo]","-map","14:a"]
c+=(["-c:v","h264_qsv","-global_quality","29","-c:a","aac","-b:a","128k"] if mode=="phone" else ["-c:v","h264_qsv","-preset","slow","-global_quality","15","-profile:v","high","-g","60","-c:a","aac","-b:a","320k"])
c+=["-r","30","-color_primaries","bt709","-color_trc","bt709","-colorspace","bt709","-color_range","tv","-ar","48000","-movflags","+faststart","-t",str(J["total"])]
c+=[V+"clips/phone/V09 - Full preview (phone).mp4" if mode=="phone" else V+"renders/V09 - Warren Buffett Is Dead (4K).mp4"]
print("exit",subprocess.run(c).returncode)
