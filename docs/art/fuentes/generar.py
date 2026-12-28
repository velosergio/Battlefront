"""Generar el lote humano de ART-12 en una sesión de Blender sin interfaz."""
from math import pi, sin, cos
from pathlib import Path
import bpy

SOURCE = Path(__file__).resolve().parent
DEST = SOURCE.parents[2] / 'public/art/humanos'
DEST.mkdir(parents=True, exist_ok=True)


def begin():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.preferences.filepaths.save_version = 0
    for name, color in {
        'bando': (0.12, 0.85, 0.66), 'pizarra': (0.035, 0.08, 0.13),
        'acero': (0.55, 0.69, 0.76), 'laton': (1, 0.57, 0.14),
        'muro': (0.09, 0.23, 0.42), 'marfil': (1, 0.89, 0.64),
    }.items():
        mat = bpy.data.materials.new(name)
        shader = mat.node_tree.nodes.get('Principled BSDF')
        shader.inputs['Base Color'].default_value = (*color, 1)
        shader.inputs['Roughness'].default_value = 0.85


def pivot(name, xyz=(0, 0, 0), parent=None):
    obj = bpy.data.objects.new(name, None)
    bpy.context.collection.objects.link(obj)
    obj.empty_display_size = 0.06
    obj.parent = parent
    obj.location = xyz
    return obj


def piece(parent, xyz, size, material, bevel=0.025, tilt=0, turn=0):
    bpy.ops.mesh.primitive_cube_add(size=1)
    obj = bpy.context.object
    obj.name = material + '_pieza'
    obj.dimensions = size
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    obj.data.materials.append(bpy.data.materials[material])
    mod = obj.modifiers.new('Bisel', 'BEVEL')
    mod.width = bevel
    mod.segments = 1
    obj.parent = parent
    obj.location = xyz
    obj.rotation_euler = (0, tilt, turn)
    return obj


def export(name, animated=False):
    bpy.context.scene.frame_set(1)
    bpy.ops.wm.save_as_mainfile(filepath=str(SOURCE / (name + '.blend')), compress=True)
    bpy.ops.export_scene.gltf(
        filepath=str(DEST / (name + '.glb')), export_format='GLB',
        export_apply=True, export_yup=True, export_animations=animated,
        export_animation_mode='SCENE', export_frame_range=True,
    )


def barracks():
    begin()
    base, plates, crown = [pivot(n) for n in ('base', 'placas', 'remate')]
    piece(base, (0, 0, .08), (1.2, 1.2, .16), 'pizarra', .055)
    piece(base, (0, 0, .46), (1, 1.08, .64), 'muro', .06)
    piece(base, (.51, 0, .37), (.06, .49, .47), 'pizarra')
    piece(base, (0, 0, .8), (1.18, 1.24, .14), 'bando')
    piece(base, (0, 0, .91), (1.08, .85, .14), 'pizarra')
    piece(base, (0, 0, .99), (.77, .51, .06), 'bando')
    for d in (-1, 1):
        piece(base, (0, d*.48, .92), (1.14, .15, .16), 'acero')
        piece(base, (.46, d*.34, .45), (.14, .14, .62), 'acero')
        piece(plates, (0, d*.62, .62), (.88, .18, 1.1), 'muro')
        piece(plates, (.31, d*.51, 1.18), (.21, .4, .13), 'marfil')
        piece(plates, (-.28, d*.61, 1.17), (.17, .2, .09), 'laton')
        piece(crown, (.33, d*.49, 1.34), (.26, .24, .27), 'laton', .04)
    piece(crown, (.31, 0, 1.27), (.2, 1.19, .13), 'marfil')
    piece(crown, (-.1, 0, 1.15), (.4, .4, .22), 'laton', .05, turn=pi/4)
    piece(crown, (-.1, 0, 1.31), (.23, .23, .13), 'pizarra', turn=pi/4)
    export('barracon')


def infantry():
    begin()
    scene = bpy.context.scene
    scene.render.fps = 24
    scene.frame_start, scene.frame_end = 1, 25
    body = pivot('cuerpo', (0, 0, .5))
    piece(body, (0, 0, .05), (.32, .39, .35), 'muro', .055)
    piece(body, (0, 0, .32), (.4, .37, .34), 'acero', .07)
    piece(body, (.19, 0, .31), (.055, .32, .12), 'pizarra')
    piece(body, (-.02, 0, .5), (.44, .1, .12), 'bando')
    limbs = []
    for d in (-1, 1):
        hip = pivot('cadera', (0, d*.105, -.07), body)
        knee = pivot('rodilla', (0, 0, -.145), hip)
        piece(hip, (0, 0, -.07), (.14, .15, .17), 'muro')
        piece(knee, (.035, 0, -.09), (.21, .155, .1), 'pizarra')
        arm = pivot('hombro', (0, d*.28, .13), body)
        piece(arm, (0, 0, -.11), (.16, .16, .29), 'acero')
        piece(arm, (0, 0, 0), (.3, .18, .17), 'bando')
        if d == 1:
            piece(arm, (0, .12, -.12), (.39, .07, .43), 'laton')
            piece(arm, (0, .155, -.12), (.29, .05, .33), 'muro')
        else:
            piece(arm, (.24, 0, -.22), (.49, .067, .09), 'marfil', tilt=-.22)
            piece(arm, (.08, 0, -.25), (.07, .2, .07), 'laton')
        limbs.append((d, hip, knee, arm))
    for frame in range(1, 26):
        phase = (frame - 1) * pi / 12
        body.location.z = .5 - .024 * cos(phase)**2
        body.keyframe_insert('location', frame=frame)
        for d, hip, knee, arm in limbs:
            for joint, angle in ((hip, .42*d*cos(phase)), (knee, .55*max(0, d*sin(phase))),
                                 (arm, -.57*d*cos(phase))):
                joint.rotation_euler.y = angle
                joint.keyframe_insert('rotation_euler', frame=frame)
    export('infanteria', True)


if __name__ == '__main__':
    barracks()
    infantry()
