"""Script Blender CLI exemple : crée un produit démonstrateur, un rendu PNG et un export GLB."""

from __future__ import annotations

from pathlib import Path

import bpy


def construire_scene(dossier_export: Path) -> None:
    """Nettoie la scène, crée un volume produit simple, éclaire et exporte PNG + GLB."""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.samples = 32
    scene.render.resolution_x = 1280
    scene.render.resolution_y = 720

    # Socle et objet démonstrateur (à remplacer par le produit réel)
    bpy.ops.mesh.primitive_cylinder_add(radius=1.4, depth=0.12, location=(0.0, 0.0, -0.06))
    socle = bpy.context.active_object
    socle.name = "Socle"

    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.0, 0.0, 0.55))
    corps = bpy.context.active_object
    corps.name = "Produit_Demo"
    corps.scale = (0.9, 0.6, 0.55)
    bpy.ops.object.modifier_add(type="BEVEL")
    corps.modifiers["Bevel"].width = 0.06
    corps.modifiers["Bevel"].segments = 4

    # Éclairage 3 points simplifié
    bpy.ops.object.light_add(type="AREA", location=(3.0, -3.0, 3.5))
    key = bpy.context.active_object
    key.data.energy = 250.0
    key.data.size = 2.0

    bpy.ops.object.light_add(type="AREA", location=(-3.0, -1.5, 2.0))
    fill = bpy.context.active_object
    fill.data.energy = 90.0
    fill.data.size = 3.0

    # Caméra
    bpy.ops.object.camera_add(location=(2.8, -2.8, 1.9))
    cam = bpy.context.active_object
    direction = corps.location - cam.location
    cam.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    scene.camera = cam

    dossier_export.mkdir(parents=True, exist_ok=True)
    scene.render.filepath = str(dossier_export / "demo_produit.png")
    bpy.ops.render.render(write_still=True)

    bpy.ops.export_scene.gltf(
        filepath=str(dossier_export / "demo_produit.glb"),
        export_format="GLB",
    )


if __name__ == "__main__":
    racine = Path(__file__).resolve().parents[3]
    construire_scene(racine / "code" / "3d" / "exports")
