"use client";

import dynamic from "next/dynamic";
import { Card } from "@/components/ui/Card";
import { CardTitle, MetaText, Prose } from "@/components/ui/Typography";

function StageFallback({ heightClass }: { heightClass: string }) {
  return (
    <div
      className={`flex w-full items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-ornate)] bg-[var(--bg-void)] ${heightClass}`}
    >
      <span className="text-[length:var(--text-sm)] text-[var(--text-muted)]">
        Inicializando cena 3D WebGL...
      </span>
    </div>
  );
}

const RelicMedallion3D = dynamic(
  () => import("./RelicMedallion3D").then((mod) => mod.RelicMedallion3D),
  { ssr: false, loading: () => <StageFallback heightClass="h-[420px] sm:h-[480px]" /> }
);

const AbyssShaderStage3D = dynamic(
  () => import("./AbyssShaderStage3D").then((mod) => mod.AbyssShaderStage3D),
  { ssr: false, loading: () => <StageFallback heightClass="h-[400px] sm:h-[440px]" /> }
);

const WorldPortal3D = dynamic(
  () => import("./WorldPortal3D").then((mod) => mod.WorldPortal3D),
  { ssr: false, loading: () => <StageFallback heightClass="aspect-video" /> }
);

export function ThreeShowcaseSection() {
  return (
    <div className="flex flex-col gap-8">
      {/* 1. Medalhão 3D PBR da Árvore dos Reis Caídos */}
      <Card padding="lg" className="bg-[var(--bg-section)]">
        <div className="mb-6 flex flex-col gap-2">
          <CardTitle as="h3">
            Relíquia 3D PBR — Árvore dos Reis Caídos (Three.js + React Three Fiber)
          </CardTitle>
          <Prose muted>
            Medalhão metálico em relevo real (bumpMap + metalness PBR), anéis orbitais rúnicos,
            partículas 3D e luz de tocha pontual que acompanha o ponteiro em tempo real. Você
            também pode arrastar com o mouse para girar 360°.
          </Prose>
        </div>

        <RelicMedallion3D />
      </Card>

      {/* 2. Shader GLSL Dark Fantasy + Brasas 3D na GPU */}
      <Card padding="lg" className="bg-[var(--bg-section)]">
        <div className="mb-6 flex flex-col gap-2">
          <CardTitle as="h3">
            Shader GLSL na GPU — Névoa FBM Domain Warping + 260 Brasas 3D
          </CardTitle>
          <Prose muted>
            Efeito de abertura nível Awwwards gerado 100% por código na placa de vídeo (zero vídeo
            pesado para baixar). A fumaça escura e o ouro líquido reagem instantaneamente ao
            movimento do cursor.
          </Prose>
        </div>

        <AbyssShaderStage3D />
      </Card>

      {/* 3. Portal 3D com Distorção Líquida GLSL sobre Capturas do Jogo */}
      <Card padding="lg" className="bg-[var(--bg-section)]">
        <div className="mb-6 flex flex-col gap-2">
          <CardTitle as="h3">
            Portal de Cenário 3D — Vertex Displacement + Distorção Líquida GLSL
          </CardTitle>
          <Prose muted>
            Malha 3D subdividida (56×56 vértices) com deslocamento físico no eixo Z, ondulação
            líquida, leve aberração cromática nas bordas e iluminação especular seguindo o mouse
            sobre as capturas reais do jogo.
          </Prose>
        </div>

        <WorldPortal3D />
      </Card>

      {/* 4. Pipeline Plug-and-Play para Modelos .GLB do Blender */}
      <Card padding="lg" className="border-[var(--border-gold)] bg-[var(--bg-void)]">
        <div className="flex flex-col gap-3">
          <CardTitle as="h3">Pipeline pronto para modelos .glb do Blender</CardTitle>
          <Prose muted>
            Como você já tem o Blender instalado, qualquer modelo 3D da espada, elmo ou da própria
            Árvore dos Reis Caídos exportado em glTF/GLB pode ser colocado em{" "}
            <code className="text-[var(--accent-gold)]">public/assets/models/</code> e renderizado
            direto na mesma iluminação PBR. Antes de publicar, comprimimos via CLI gratuita:
          </Prose>
          <pre className="overflow-x-auto rounded-[var(--radius-md)] border border-[var(--border-ornate)] bg-[var(--bg-section)] p-4 text-[length:var(--text-sm)] text-[var(--accent-gold)]">
            <code>
              npx @gltf-transform/cli optimize modelo.glb modelo.opt.glb --compress draco
              --texture-compress webp --texture-size 2048
            </code>
          </pre>
          <MetaText>
            100% gratuito e open-source · sem dependência de Meshy ou APIs pagas.
          </MetaText>
        </div>
      </Card>
    </div>
  );
}
