"""
UAAS Blender 2.5D Cinema Stage Starter Template (Blender 3.6 / 4.x compatible).
Run headlessly: blender --background --python blender-stage-template.py -- --output /path/to/out.mp4
"""

import math
import os
import sys
import bpy


def configure_eevee(scene, width=1920, height=1080, fps=24, samples=16, frames=72):
    available_engines = {item.identifier for item in bpy.types.RenderSettings.bl_rna.properties["engine"].enum_items}
    if "BLENDER_EEVEE_NEXT" in available_engines:
        scene.render.engine = "BLENDER_EEVEE_NEXT"
    else:
        scene.render.engine = "BLENDER_EEVEE"

    scene.eevee.taa_render_samples = samples
    scene.render.resolution_x = width
    scene.render.resolution_y = height
    scene.render.resolution_percentage = 100
    scene.render.fps = fps
    scene.frame_start = 1
    scene.frame_end = frames
    scene.render.image_settings.file_format = "FFMPEG"
    scene.render.ffmpeg.format = "MPEG4"
    scene.render.ffmpeg.codec = "H264"
    scene.render.ffmpeg.constant_rate_factor = "MEDIUM"
    scene.render.ffmpeg.ffmpeg_preset = "GOOD"


def add_image_plane(name, image_path, location=(0.0, 0.0, 0.0), scale=2.0):
    bpy.ops.mesh.primitive_plane_add(size=scale, location=location, rotation=(math.radians(90), 0.0, 0.0))
    obj = bpy.context.active_object
    obj.name = name

    mat = bpy.data.materials.new(name=f"Mat_{name}")
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    links = mat.node_tree.links
    nodes.clear()

    out = nodes.new(type="ShaderNodeOutputMaterial")
    bsdf = nodes.new(type="ShaderNodeBsdfPrincipled")
    tex = nodes.new(type="ShaderNodeTexImage")
    if image_path and os.path.exists(image_path):
        tex.image = bpy.data.images.load(image_path)

    links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    links.new(tex.outputs["Alpha"], bsdf.inputs["Alpha"])
    links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])

    if hasattr(mat, "blend_method"):
        mat.blend_method = "BLEND"
    obj.data.materials.append(mat)
    return obj


def main():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    configure_eevee(scene)

    # Parse optional --output argument after "--"
    argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
    out_path = "/tmp/uaas_blender_test.mp4"
    if "--output" in argv:
        out_path = argv[argv.index("--output") + 1]
    scene.render.filepath = out_path

    # Camera with optical Depth of Field
    cam_data = bpy.data.cameras.new("UAAS_Camera")
    cam_data.lens = 50.0
    cam_data.dof.use_dof = True
    cam_data.dof.focus_distance = 5.0
    cam_data.dof.aperture_fstop = 2.8
    cam_obj = bpy.data.objects.new("UAAS_Camera", cam_data)
    scene.collection.objects.link(cam_obj)
    scene.camera = cam_obj
    cam_obj.location = (0.0, -5.0, 0.0)
    cam_obj.rotation_euler = (math.radians(90), 0.0, 0.0)

    # Subtle dolly-in keyframe
    cam_obj.keyframe_insert(data_path="location", frame=1)
    cam_obj.location = (0.25, -4.4, 0.08)
    cam_obj.keyframe_insert(data_path="location", frame=scene.frame_end)

    # Key + Rim 3D Lights
    key_data = bpy.data.lights.new("KeyLight", type="AREA")
    key_data.energy = 250.0
    key_obj = bpy.data.objects.new("KeyLight", key_data)
    scene.collection.objects.link(key_obj)
    key_obj.location = (3.0, -3.5, 3.0)

    bpy.ops.render.render(animation=True)


if __name__ == "__main__":
    main()
