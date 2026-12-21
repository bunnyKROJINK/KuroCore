using BepInEx;
using HarmonyLib;
using System;
using System.IO;
using System.Linq;
using System.Collections.Generic;

[BepInPlugin("io.kurocore.cotl","KuroCore","0.4.0")]
public sealed class Plugin : BaseUnityPlugin {
    const string Key = "io.kurocore.cotl";
    readonly string session = Guid.NewGuid().ToString("N");
    readonly Dictionary<Health,Health.CheatMode> saved = new Dictionary<Health,Health.CheatMode>();
    readonly Harmony harmony = new Harmony(Key);
    string dir, last = "0";
    bool? building;
    int requested, available = 15;
    static bool critical;
    float next;
    static void CriticalHit(ref float __result) {
        if (critical) __result = 100f;
    }
    void Awake() {
        dir = Path.Combine(Paths.ConfigPath,"KuroCore");
        Directory.CreateDirectory(dir);
        try {
            var target=AccessTools.Method(typeof(PlayerWeapon),"GetCritChance",Type.EmptyTypes);
            if(target==null || target.ReturnType!=typeof(float)) throw new MissingMethodException();
            harmony.Patch(target,postfix:new HarmonyMethod(typeof(Plugin),nameof(CriticalHit)));
        } catch(Exception e) { available &= ~4; Logger.LogWarning(e); }
    }
    void ReadCommand() {
        string path=Path.Combine(dir,"command");
        if(!File.Exists(path)) return;
        var cmd=File.ReadAllText(path).Split(' ');
        if(cmd.Length!=4 || cmd[0]!=session || cmd[1]==last) return;
        if(!long.TryParse(cmd[2],out var stamp) || Math.Abs(DateTimeOffset.UtcNow.ToUnixTimeSeconds()-stamp)>5) return;
        if(!int.TryParse(cmd[3],out var bits) || bits<0 || bits>15) return;
        requested=bits & available;
        last=cmd[1];
    }
    bool Invincible(bool enabled) {
        if(!enabled) {
            foreach(var pair in saved)
                if(pair.Key!=null && pair.Key.GodMode==Health.CheatMode.God) pair.Key.GodMode=pair.Value;
            saved.Clear();
            return false;
        }
        var players=PlayerFarming.players;
        if(players==null || players.Count==0 || players[0]==null || players[0].health==null) return false;
        var hp=players[0].health;
        if(!saved.ContainsKey(hp)) saved[hp]=hp.GodMode;
        hp.GodMode=Health.CheatMode.God;
        return hp.GodMode==Health.CheatMode.God;
    }
    bool Free(bool enabled) {
        var flag=AccessTools.Field(typeof(CheatConsole),"BuildingsFree");
        if(flag==null || !flag.IsStatic) throw new MissingFieldException();
        if(enabled) {
            if(!building.HasValue) building=(bool)flag.GetValue(null);
            flag.SetValue(null,true);
            return (bool)flag.GetValue(null);
        }
        if(building.HasValue) flag.SetValue(null,building.Value);
        building=null;
        return false;
    }
    bool Feed() {
        var followers=DataManager.Instance.Followers;
        if(followers==null) return false;
        foreach(var f in followers) {
            if(f==null) continue;
            if(f.Satiation<100f) f.Satiation=100f;
            if(f.Starvation>0f) f.Starvation=0f;
        }
        return true;
    }
    void Update() {
        if(UnityEngine.Time.realtimeSinceStartup<next) return;
        next=UnityEngine.Time.realtimeSinceStartup+.25f;
        try { ReadCommand(); } catch(IOException) {}
        int active=0;
        bool ready=PlayerFarming.players!=null && PlayerFarming.players.Count>0 && PlayerFarming.players[0]!=null;
        if(!ready) requested=0;
        try { if(Invincible((requested&1)!=0)) active|=1; } catch(Exception){available &= ~1;}
        try { if(Free((requested&2)!=0)) active|=2; } catch(Exception){available &= ~2;}
        critical=(requested&4)!=0;
        if(critical) active|=4;
        try { if((requested&8)!=0 && Feed()) active|=8; } catch(Exception){available &= ~8;}
        requested=active;
        try {
            File.WriteAllText(Path.Combine(dir,"status"),session+" "+last+" "+active+" "+(ready?available:0));
        } catch(IOException) {}
    }
    void OnDestroy() {
        critical=false;
        try { Invincible(false); Free(false); } finally { harmony.UnpatchSelf(); }
        File.Delete(Path.Combine(dir,"status"));
    }
}
