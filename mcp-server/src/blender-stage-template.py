"""
UAAS Blender 2.5D Cinema Stage Template (Blender 3.6 / 4.x compatible).
Supports AgX/Filmic color management, 3-point lighting, multi-plane RGBA diorama
loading via optional --manifest JSON, Bezier ease-in-out camera moves, and
Audio-First Master Clock lip-sync JSON integration.

Run headlessly:
  blender --background --python blender-stage-template.py -- \
    --output /path/to/out.mp4 [--manifest /path/to/scene_manifest.json]
"""

import json
import math
import os
import sys
import bpy


def configure_eevee(scene, width=1920, height=1080, fps=24, samples=16, frames=72):
    available_engines = {
        item.identifier for item in bpy.types.RenderSettings.bl_rna.properties["engine"].enum_items
    }
    scene.render.engine = "BLENDER_EEVEE_NEXT" if "BLENDER_EEVEE_NEXT" in available_engines else "BLENDER_EEVEE"

    scene.eevee.taa_render_samples = samples
    scene.render.resolution_x = width
    scene.render.resolution_y = height
    scene.render.resolution_percentage = 100
    scene.render.fps = fps
    scene.frame_start = 1
    scene.frame_end = frames

    # Color Management: prefer AgX (Blender 4.x) with Filmic fallback to prevent highlight clipping
    view_settings = scene.view_settings
    available_transforms = {
        item.identifier for item in view_settings.bl_rna.properties["view_transform"].enum_items
    }
    if "AgX" in available_transforms:
        view_settings.view_transform = "AgX"
    elif "Filmic" in available_transforms:
        view_settings.view_transform = "Filmic"
    view_settings.exposure = 0.0

    # Broadcast-safe H.264 MP4 output
    scene.render.image_settings.file_format = "FFMPEG"
    scene.render.ffmpeg.format = "MPEG4"
    scene.render.ffmpeg.codec = "H264"
    scene.render.ffmpeg.constant_rate_factor = "HIGH"
    scene.render.ffmpeg.ffmpeg_preset = "GOOD"


def configure_world(scene, bg_color=(0.015, 0.02, 0.03, 1.0), strength=0.35):
    world = bpy.data.worlds.new("UAAS_World")
    scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    if bg:
        bg.inputs[0].default_value = bg_color
        bg.inputs[1].default_value = strength


def add_three_point_lights(scene):
    # 1. Warm Key Light (3200K–4500K feel)
    key_data = bpy.data.lights.new("KeyLight", type="AREA")
    key_data.energy = 260.0
    key_data.size = 2.5
    key_data.color = (1.0, 0.93, 0.85)
    key_obj = bpy.data.objects.new("KeyLight", key_data)
    scene.collection.objects.link(key_obj)
    key_obj.location = (3.0, -3.5, 3.0)
    key_obj.rotation_euler = (math.radians(55), 0.0, math.radians(35))

    # 2. Cool Tinted Fill Light (anti-muddy shadows)
    fill_data = bpy.data.lights.new("FillLight", type="AREA")
    fill_data.energy = 85.0
    fill_data.size = 4.0
    fill_data.color = (0.72, 0.84, 1.0)
    fill_obj = bpy.data.objects.new("FillLight", fill_data)
    scene.collection.objects.link(fill_obj)
    fill_obj.location = (-3.5, -2.5, 1.8)
    fill_obj.rotation_euler = (math.radians(65), 0.0, math.radians(-40))

    # 3. Crisp Back Rim Light (silhouette separation)
    rim_data = bpy.data.lights.new("RimLight", type="SPOT")
    rim_data.energy = 180.0
    rim_data.spot_size = math.radians(55)
    rim_data.color = (0.95, 0.97, 1.0)
    rim_obj = bpy.data.objects.new("RimLight", rim_data)
    scene.collection.objects.link(rim_obj)
    rim_obj.location = (-1.5, 3.5, 2.8)
    rim_obj.rotation_euler = (math.radians(-125), 0.0, math.radians(-20))


def add_image_plane(name, image_path, location=(0.0, 0.0, 0.0), scale=2.0, shadeless=False):
    bpy.ops.mesh.primitive_plane_add(
        size=scale, location=location, rotation=(math.radians(90), 0.0, 0.0)
    )
    obj = bpy.context.active_object
    obj.name = name

    mat = bpy.data.materials.new(name=f"Mat_{name}")
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    links = mat.node_tree.links
    nodes.clear()

    out = nodes.new(type="ShaderNodeOutputMaterial")
    tex = nodes.new(type="ShaderNodeTexImage")
    if image_path and os.path.exists(image_path):
        img = bpy.data.images.load(image_path)
        img.alpha_mode = "STRAIGHT"
        tex.image = img
        if img.size[1] > 0:
            aspect = img.size[0] / img.size[1]
            obj.scale = (aspect, 1.0, 1.0)

    if shadeless:
        transparent = nodes.new(type="ShaderNodeBsdfTransparent")
        emission = nodes.new(type="ShaderNodeEmission")
        mix = nodes.new(type="ShaderNodeMixShader")
        links.new(tex.outputs["Color"], emission.inputs["Color"])
        links.new(tex.outputs["Alpha"], mix.inputs["Fac"])
        links.new(transparent.outputs["BSDF"], mix.inputs[1])
        links.new(emission.outputs["Emission"], mix.inputs[2])
        links.new(mix.outputs["Shader"], out.inputs["Surface"])
    else:
        bsdf = nodes.new(type="ShaderNodeBsdfPrincipled")
        if "Roughness" in bsdf.inputs:
            bsdf.inputs["Roughness"].default_value = 0.85
        links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
        links.new(tex.outputs["Alpha"], bsdf.inputs["Alpha"])
        links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])

    if hasattr(mat, "blend_method"):
        mat.blend_method = "BLEND"
    obj.data.materials.append(mat)
    return obj


def set_bezier_easing(obj):
    if not obj.animation_data or not obj.animation_data.action:
        return
    for fcurve in obj.animation_data.action.fcurves:
        for kp in fcurve.keyframe_points:
            kp.interpolation = "BEZIER"
            kp.handle_left_type = "AUTO_CLAMPED"
            kp.handle_right_type = "AUTO_CLAMPED"


def attach_lipsync_mouth_planes(mouth_planes, lipsync_json_path, fps):
    """Keyframe visibility of closed/half/open mouth planes from uaas_audio_master_clock JSON."""
    if not lipsync_json_path or not os.path.exists(lipsync_json_path):
        return
    with open(lipsync_json_path, "r", encoding="utf-8") as fh:
        data = json.load(fh)
    for seg in data.get("segments", []):
        start_frame = max(1, int(round((seg.get("start_ms", 0) / 1000.0) * fps)) + 1)
        for offset, state in enumerate(seg.get("frames", [])):
            frame = start_frame + offset
            for key, obj in mouth_planes.items():
                hidden = key != state
                obj.hide_render = hidden
                obj.keyframe_insert(data_path="hide_render", frame=frame)


def main():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene

    argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
    out_path = "/tmp/uaas_blender_test.mp4"
    manifest_path = None
    if "--output" in argv:
        out_path = argv[argv.index("--output") + 1]
    if "--manifest" in argv:
        manifest_path = argv[argv.index("--manifest") + 1]

    manifest = {}
    if manifest_path and os.path.exists(manifest_path):
        with open(manifest_path, "r", encoding="utf-8") as fh:
            manifest = json.load(fh)

    width = int(manifest.get("width", 1920))
    height = int(manifest.get("height", 1080))
    fps = int(manifest.get("fps", 24))
    frames = int(manifest.get("frames", 72))
    samples = int(manifest.get("samples", 16))

    configure_eevee(scene, width=width, height=height, fps=fps, samples=samples, frames=frames)
    configure_world(scene)
    add_three_point_lights(scene)
    scene.render.filepath = out_path

    # Load 2.5D diorama layers from manifest (or create a clean fallback backdrop plane)
    mouth_planes = {}
    layers = manifest.get("layers", [])
    if layers:
        for layer in layers:
            obj = add_image_plane(
                name=layer.get("name", "Layer"),
                image_path=layer.get("path", ""),
                location=tuple(layer.get("location", (0.0, 0.0, 0.0))),
                scale=float(layer.get("scale", 2.0)),
                shadeless=bool(layer.get("shadeless", False)),
            )
            if layer.get("mouth_state") in ("closed", "half", "open"):
                mouth_planes[layer["mouth_state"]] = obj
    else:
        add_image_plane("Stage_Backdrop", "", location=(0.0, 4.0, 0.0), scale=6.0)

    if mouth_planes and manifest.get("lipsync_json"):
        attach_lipsync_mouth_planes(mouth_planes, manifest["lipsync_json"], fps)

    # Physical 3D Camera with Optical Depth of Field + Bezier Ease-In-Out Dolly
    cam_data = bpy.data.cameras.new("UAAS_Camera")
    cam_data.lens = float(manifest.get("camera_lens_mm", 50.0))
    cam_data.dof.use_dof = True
    cam_data.dof.focus_distance = float(manifest.get("focus_distance", 5.0))
    cam_data.dof.aperture_fstop = float(manifest.get("aperture_fstop", 2.8))
    cam_obj = bpy.data.objects.new("UAAS_Camera", cam_data)
    scene.collection.objects.link(cam_obj)
    scene.camera = cam_obj
    cam_obj.location = (0.0, -5.0, 0.0)
    cam_obj.rotation_euler = (math.radians(90), 0.0, 0.0)

    cam_obj.keyframe_insert(data_path="location", frame=1)
    cam_obj.location = (0.25, -4.4, 0.08)
    cam_obj.keyframe_insert(data_path="location", frame=scene.frame_end)
    set_bezier_easing(cam_obj)

    bpy.ops.render.render(animation=True)


if __name__ == "__main__":
    main()
