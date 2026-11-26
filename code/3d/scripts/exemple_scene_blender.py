"""Script Blender CLI : génère une 1re silhouette 3D paramétrique du dispositif vélo (Concept B)."""

from __future__ import annotations

import math
from pathlib import Path

import bpy


def _creer_materiau(
    nom: str,
    couleur: tuple[float, float, float, float],
    roughness: float = 0.4,
    metallic: float = 0.0,
    emission: tuple[float, float, float, float] | None = None,
    force_emission: float = 0.0,
) -> bpy.types.Material:
    mat = bpy.data.materials.new(name=nom)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    if bsdf is not None:
        bsdf.inputs["Base Color"].default_value = couleur
        bsdf.inputs["Roughness"].default_value = roughness
        bsdf.inputs["Metallic"].default_value = metallic
        if emission is not None and force_emission > 0.0:
            bsdf.inputs["Emission Color"].default_value = emission
            bsdf.inputs["Emission Strength"].default_value = force_emission
    return mat


def construire_scene(dossier_export: Path) -> None:
    """Construit la silhouette Concept B (tige de selle + collier + feu stop + pochette)."""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.samples = 48
    scene.render.resolution_x = 1280
    scene.render.resolution_y = 720

    mat_carbone = _creer_materiau("Carbone", (0.04, 0.04, 0.045, 1.0), roughness=0.35)
    mat_alu = _creer_materiau("Alu_Collier", (0.28, 0.30, 0.33, 1.0), roughness=0.28, metallic=0.85)
    mat_boitier = _creer_materiau("Boitier_ABS", (0.06, 0.06, 0.07, 1.0), roughness=0.45)
    mat_textile = _creer_materiau("Pochette_Cordura", (0.09, 0.095, 0.105, 1.0), roughness=0.85)
    mat_stop = _creer_materiau(
        "LED_Stop_Rouge",
        (0.8, 0.02, 0.02, 1.0),
        roughness=0.15,
        emission=(1.0, 0.05, 0.02, 1.0),
        force_emission=12.0,
    )
    mat_cligno = _creer_materiau(
        "LED_Cligno_Ambre",
        (0.95, 0.45, 0.0, 1.0),
        roughness=0.15,
        emission=(1.0, 0.5, 0.0, 1.0),
        force_emission=10.0,
    )
    mat_bat = _creer_materiau(
        "LED_Batterie_Vert",
        (0.05, 0.85, 0.25, 1.0),
        roughness=0.2,
        emission=(0.1, 1.0, 0.3, 1.0),
        force_emission=6.0,
    )

    # 1. Tube de selle Ø 31,6 mm incliné (contexte)
    bpy.ops.mesh.primitive_cylinder_add(radius=0.0158, depth=0.26, location=(-0.065, 0.0, 0.0))
    tige = bpy.context.active_object
    tige.name = "Tige_Selle"
    tige.rotation_euler = (0.0, math.radians(-17.0), 0.0)
    tige.data.materials.append(mat_carbone)

    # 2. Collier rigide sur la tige de selle
    bpy.ops.mesh.primitive_cylinder_add(radius=0.021, depth=0.026, location=(-0.068, 0.0, 0.02))
    collier = bpy.context.active_object
    collier.name = "Collier_Rigide"
    collier.rotation_euler = (0.0, math.radians(-17.0), 0.0)
    collier.data.materials.append(mat_alu)

    # 3. Bras support court et rigide
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(-0.038, 0.0, 0.02))
    bras = bpy.context.active_object
    bras.name = "Bras_Support"
    bras.scale = (0.045, 0.022, 0.014)
    bras.data.materials.append(mat_alu)

    # 4. Boîtier principal arrière (95 x 44 x 55 mm)
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.012, 0.0, 0.012))
    boitier = bpy.context.active_object
    boitier.name = "Boitier_Principal"
    boitier.scale = (0.055, 0.095, 0.044)
    bpy.ops.object.modifier_add(type="BEVEL")
    boitier.modifiers["Bevel"].width = 0.004
    boitier.modifiers["Bevel"].segments = 4
    boitier.data.materials.append(mat_boitier)

    # 5. Barre LED feu stop centrale
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.0405, 0.0, 0.012))
    feu_stop = bpy.context.active_object
    feu_stop.name = "Barre_LED_Stop"
    feu_stop.scale = (0.004, 0.052, 0.020)
    feu_stop.data.materials.append(mat_stop)

    # 6. Clignotants gauche / droite
    for nom, pos_y in (("Clignotant_Gauche", -0.036), ("Clignotant_Droite", 0.036)):
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.0405, pos_y, 0.012))
        cligno = bpy.context.active_object
        cligno.name = nom
        cligno.scale = (0.004, 0.013, 0.022)
        cligno.data.materials.append(mat_cligno)

    # 7. Témoin batterie 4 LED vertes sur le dessus
    for i in range(4):
        bpy.ops.mesh.primitive_cube_add(
            size=1.0,
            location=(0.018, -0.012 + i * 0.008, 0.0345),
        )
        led = bpy.context.active_object
        led.name = f"Temoin_Batterie_{i + 1}"
        led.scale = (0.005, 0.005, 0.002)
        led.data.materials.append(mat_bat)

    # 8. Module pochette amovible dessous (chambre à air + kit dépannage)
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(-0.005, 0.0, -0.038))
    pochette = bpy.context.active_object
    pochette.name = "Pochette_Amovible"
    pochette.scale = (0.085, 0.088, 0.052)
    bpy.ops.object.modifier_add(type="BEVEL")
    pochette.modifiers["Bevel"].width = 0.008
    pochette.modifiers["Bevel"].segments = 4
    pochette.data.materials.append(mat_textile)

    # Éclairage studio 3 points
    bpy.ops.object.light_add(type="AREA", location=(0.35, -0.35, 0.40))
    key = bpy.context.active_object
    key.data.energy = 12.0
    key.data.size = 0.45

    bpy.ops.object.light_add(type="AREA", location=(-0.30, 0.30, 0.25))
    fill = bpy.context.active_object
    fill.data.energy = 6.0
    fill.data.size = 0.6

    # Caméra 3/4 arrière
    bpy.ops.object.camera_add(location=(0.24, -0.22, 0.11))
    cam = bpy.context.active_object
    direction = boitier.location - cam.location
    cam.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    scene.camera = cam

    dossier_export.mkdir(parents=True, exist_ok=True)
    scene.render.filepath = str(dossier_export / "velo_stop_concept_b.png")
    bpy.ops.render.render(write_still=True)

    bpy.ops.export_scene.gltf(
        filepath=str(dossier_export / "velo_stop_concept_b.glb"),
        export_format="GLB",
    )


if __name__ == "__main__":
    racine = Path(__file__).resolve().parents[3]
    construire_scene(racine / "code" / "3d" / "exports")
