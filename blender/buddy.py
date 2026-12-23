# Kiro: a small fluffy creature. Run: blender -b -P blender/buddy.py -- [pose ...]
import bpy, bmesh, math, os, sys
from mathutils import Vector

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "buddy")
POSES = ["idle", "blink", "talk", "wave", "cheer", "point", "think", "oops", "cover", "peek"]

def material(name, color, rough=0.8, sheen=0.0, emit=0.0, bump=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; b = nt.nodes["Principled BSDF"]
    def put(key, value):
        if key in b.inputs: b.inputs[key].default_value = value
    lin = tuple(((c / 255) / 12.92 if c / 255 <= 0.04045 else (((c / 255) + 0.055) / 1.055) ** 2.4) for c in color) + (1,)
    put("Base Color", lin); put("Roughness", rough)
    put("Sheen Weight", sheen); put("Sheen Roughness", 0.5); put("Sheen Tint", (1, 0.96, 0.92, 1))
    if emit: put("Emission Color", lin); put("Emission Strength", emit)
    if bump:
        noise = nt.nodes.new("ShaderNodeTexNoise"); noise.inputs["Scale"].default_value = 38
        bp = nt.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = bump; bp.inputs["Distance"].default_value = 0.04
        nt.links.new(noise.outputs["Fac"], bp.inputs["Height"]); nt.links.new(bp.outputs["Normal"], b.inputs["Normal"])
    return m

def ball(name, loc, scale, mat, rot=(0, 0, 0), fur=0, parent=None):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=5, radius=1.0)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth = True
    o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o)
    o.location, o.scale, o.rotation_euler = loc, scale, rot
    me.materials.append(mat)
    if fur:
        o.modifiers.new("fur", "PARTICLE_SYSTEM")
        s = o.particle_systems[0].settings
        s.type = "HAIR"; s.count = fur; s.hair_length = 0.055; s.child_type = "INTERPOLATED"
        s.rendered_child_count = 14; s.child_percent = 4
        s.roughness_2 = 0.025; s.roughness_endpoint = 0.02
        s.root_radius = 0.35; s.tip_radius = 0.05; s.radius_scale = 0.01; s.material = 1
    return o

def curve(points, radius, mat):
    cu = bpy.data.curves.new("line", "CURVE"); cu.dimensions = "3D"; cu.bevel_depth = radius; cu.use_fill_caps = True
    sp = cu.splines.new("BEZIER"); sp.bezier_points.add(len(points) - 1)
    for bp, p in zip(sp.bezier_points, points):
        bp.co = p; bp.handle_left_type = bp.handle_right_type = "AUTO"
    o = bpy.data.objects.new("line", cu); bpy.context.collection.objects.link(o); cu.materials.append(mat)
    return o

def front(x, z):  # y of the body surface at (x, z), so the face sits on it
    d = 1 - (x / 1.12) ** 2 - ((z - 1.12) / 1.02) ** 2
    return -0.98 * math.sqrt(max(d, 0.0))

def build(pose):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    fluff = material("fluff", (255, 226, 205), 0.95, sheen=0.6, bump=0.35)
    belly = material("belly", (255, 241, 230), 0.95, sheen=0.6, bump=0.35)
    lilac = material("lilac", (170, 140, 250), 0.9, sheen=0.5, bump=0.25)
    eye = material("eye", (22, 16, 30), 0.08)
    white = material("white", (255, 255, 255), 0.3, emit=1.0)
    blush = material("blush", (255, 148, 150), 0.95, sheen=0.4, bump=0.3)
    dark = material("dark", (86, 52, 66), 0.6)
    stalk = material("stalk", (120, 100, 200), 0.6)
    glow = material("glow", (255, 205, 80), 0.3, emit=2.2)

    ball("body", (0, 0, 1.12), (1.12, 0.98, 1.02), fluff, fur=2600)
    for s in (-1, 1):  # round ears with lilac insides
        ball("ear", (0.70 * s, 0.05, 2.02), (0.30, 0.17, 0.33), fluff, (0, math.radians(28 * s), 0), fur=260)
        ball("inner", (0.71 * s, -0.11, 2.04), (0.17, 0.05, 0.20), lilac, (0, math.radians(28 * s), 0))
        ball("foot", (0.44 * s, -0.66, 0.20), (0.32, 0.38, 0.21), belly, fur=300)
        ball("cheek", (0.60 * s, front(0.60, 0.98) + 0.045, 0.98), (0.17, 0.05, 0.11), blush, (0, 0, math.radians(32 * s)))

    # glowing bud on a stalk (Kiro's light)
    curve([(0, 0, 2.08), (0.04, -0.02, 2.40), (0.24, -0.04, 2.52)], 0.028, stalk)
    ball("bud", (0.30, -0.04, 2.52), (0.14, 0.14, 0.14), glow)

    # arms: position and tilt per pose (x is mirrored for the left side)
    rest = ((1.08, -0.18, 0.86), 35)
    arms = {"wave": (rest, ((1.22, -0.25, 1.62), -40)),
            "cheer": (((1.18, -0.2, 1.75), -40), ((1.18, -0.2, 1.75), -40)),
            "point": (rest, ((1.36, -0.25, 1.28), 82)),
            "think": (rest, ((0.55, -0.95, 0.66), -55)),
            "cover": (((0.40, -1.02, 1.30), -32), ((0.40, -1.02, 1.30), -32)),
            "peek": (((0.40, -1.02, 1.30), -32), rest),
            "oops": (((1.04, -0.15, 0.70), 15), ((1.04, -0.15, 0.70), 15))}.get(pose, (rest, rest))
    for s, (loc, tilt) in zip((-1, 1), arms):
        ball("arm", (loc[0] * s, loc[1], loc[2]), (0.21, 0.21, 0.36), fluff, (0, math.radians(tilt * s), 0), fur=260)

    for s in (-1, 1):
        x, z = 0.36 * s, 1.30
        y = front(x, z)
        if pose in ("blink", "cheer"):  # closed, happy eyes
            curve([(x - 0.13, front(x - 0.13, z) - 0.06, z), (x, y - 0.075, z + 0.09), (x + 0.13, front(x + 0.13, z) - 0.06, z)], 0.026, eye)
        else:
            ball("eye", (x, y + 0.015, z), (0.135, 0.085, 0.17), eye)
            look = 0.02 if pose == "think" else 0.0
            ball("shine", (x + 0.045, y - 0.082, z + 0.062 + look), (0.040, 0.012, 0.048), white)
            ball("shine2", (x - 0.040, y - 0.074, z - 0.062), (0.018, 0.008, 0.020), white)

    ny = front(0, 1.10)
    ball("nose", (0, ny - 0.035, 1.12), (0.052, 0.035, 0.036), dark)
    mz = 0.96
    if pose in ("talk", "cheer", "wave"):
        ball("mouth", (0, front(0, mz) - 0.03, mz - 0.02), (0.10, 0.035, 0.09 if pose == "cheer" else 0.07), dark)
    elif pose == "oops":
        ball("mouth", (0, front(0, mz) - 0.03, mz - 0.02), (0.05, 0.03, 0.055), dark)
    else:
        curve([(-0.11, front(-0.11, mz) - 0.06, mz + 0.035), (0, front(0, mz) - 0.075, mz - 0.035), (0.11, front(0.11, mz) - 0.06, mz + 0.035)], 0.018, dark)

    sc = bpy.context.scene
    cam = bpy.data.cameras.new("cam"); cam.type = "ORTHO"; cam.ortho_scale = 3.35
    c = bpy.data.objects.new("cam", cam); sc.collection.objects.link(c); sc.camera = c
    c.location = (0, -8, 2.25); c.rotation_euler = (math.radians(83), 0, 0)
    def area(loc, energy, size, color):
        l = bpy.data.lights.new("a", "AREA"); l.energy = energy; l.size = size; l.color = color
        o = bpy.data.objects.new("a", l); sc.collection.objects.link(o); o.location = loc
        o.rotation_euler = (Vector((0, 0, 1.2)) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    area((-3.0, -3.5, 4.2), 170, 3.0, (1.0, 0.95, 0.9))
    area((3.5, -2.5, 2.0), 60, 4.0, (0.86, 0.9, 1.0))
    area((1.5, 3.0, 3.5), 130, 2.0, (1.0, 0.92, 0.85))
    w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True
    bg = w.node_tree.nodes["Background"]; bg.inputs["Color"].default_value = (0.9, 0.88, 0.95, 1); bg.inputs["Strength"].default_value = 0.45
    ball("floor", (0, -0.1, -0.02), (1.15, 0.8, 0.01), material("floor", (90, 70, 110), 1.0)).is_shadow_catcher = True

    sc.render.engine = "CYCLES"; sc.cycles.samples = 64; sc.cycles.use_denoising = True
    sc.render.film_transparent = True
    sc.view_settings.view_transform = "Standard"
    sc.render.resolution_x, sc.render.resolution_y = 420, 450
    sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_mode = "RGBA"
    sc.render.filepath = os.path.join(OUT, pose + ".png")
    bpy.ops.render.render(write_still=True)

args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
for p in (args or POSES):
    build(p)
