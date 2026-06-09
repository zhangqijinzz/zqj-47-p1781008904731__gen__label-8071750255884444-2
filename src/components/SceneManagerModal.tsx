import { useState } from "react"
import { X, Plus, Check, Trash2, ChevronRight } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import type { Scene } from "@/types"

const SCENE_ICON_OPTIONS = ["🌿", "🌸", "🌵", "🌳", "🌊", "🏔️", "🌻", "🍄", "🌺", "🌴", "🌾", "🍀", "🌱", "🪴", "🌷"]

interface DeleteConfirmProps {
  scene: Scene
  otherScenes: Scene[]
  plantCount: number
  onConfirm: (moveToSceneId?: string) => void
  onCancel: () => void
}

function DeleteConfirmModal({ scene, otherScenes, plantCount, onConfirm, onCancel }: DeleteConfirmProps) {
  const [selectedTargetId, setSelectedTargetId] = useState<string>(otherScenes[0]?.id || "")

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
      onClick={onCancel}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="w-full max-w-sm rounded-2xl p-5 pixel-border"
        style={{ backgroundColor: "#F5F0E8" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
            <Trash2 size={20} className="text-red-500" />
          </div>
          <div>
            <h3
              className="text-lg"
              style={{ fontFamily: "'ZCOOL QingKe HuangYou', cursive", color: "#B33A3A" }}
            >
              删除场景
            </h3>
            <p className="text-xs text-stone-400">{scene.icon} {scene.name}</p>
          </div>
        </div>

        {plantCount > 0 ? (
          <>
            <p className="text-sm text-stone-600 mb-3">
              该场景中有 <span className="font-bold text-red-600">{plantCount}</span> 株植物，
              请选择处理方式：
            </p>

            <div className="space-y-2 mb-4">
              {otherScenes.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSelectedTargetId(s.id)}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${
                    selectedTargetId === s.id
                      ? "border-green-500 bg-green-50"
                      : "border-stone-200 bg-white hover:border-green-300"
                  }`}
                >
                  <span className="text-xl">{s.icon}</span>
                  <div className="flex-1 text-left">
                    <p className="font-bold text-stone-700 text-sm">{s.name}</p>
                    <p className="text-xs text-stone-400">迁移到这个场景</p>
                  </div>
                  {selectedTargetId === s.id && (
                    <Check size={18} className="text-green-600" />
                  )}
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => onConfirm(selectedTargetId)}
                disabled={!selectedTargetId}
                className="flex-1 py-2.5 rounded-xl bg-green-600 text-white text-sm font-bold disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ fontFamily: "'ZCOOL QingKe HuangYou', cursive" }}
              >
                迁移并删除
              </button>
              <button
                onClick={() => onConfirm()}
                className="px-4 py-2.5 rounded-xl bg-red-500 text-white text-sm font-bold"
                style={{ fontFamily: "'ZCOOL QingKe HuangYou', cursive" }}
              >
                全部删除
              </button>
            </div>
          </>
        ) : (
          <>
            <p className="text-sm text-stone-500 mb-4">
              该场景为空，确定要删除吗？
            </p>
            <div className="flex gap-2">
              <button
                onClick={onCancel}
                className="flex-1 py-2.5 rounded-xl bg-stone-200 text-stone-600 text-sm font-bold"
                style={{ fontFamily: "'ZCOOL QingKe HuangYou', cursive" }}
              >
                取消
              </button>
              <button
                onClick={() => onConfirm()}
                className="flex-1 py-2.5 rounded-xl bg-red-500 text-white text-sm font-bold"
                style={{ fontFamily: "'ZCOOL QingKe HuangYou', cursive" }}
              >
                确认删除
              </button>
            </div>
          </>
        )}
      </motion.div>
    </motion.div>
  )
}

type EditorMode = "create" | "rename"

interface SceneEditorProps {
  mode: EditorMode
  editingScene?: Scene
  onSubmit: (name: string, icon: string) => void
  onCancel: () => void
}

function SceneEditor({ mode, editingScene, onSubmit, onCancel }: SceneEditorProps) {
  const [name, setName] = useState(editingScene?.name ?? "")
  const [icon, setIcon] = useState(editingScene?.icon ?? SCENE_ICON_OPTIONS[0])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
      onClick={onCancel}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="w-full max-w-sm rounded-2xl p-5 pixel-border"
        style={{ backgroundColor: "#F5F0E8" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h3
            className="text-lg"
            style={{ fontFamily: "'ZCOOL QingKe HuangYou', cursive", color: "#4A7C59" }}
          >
            {mode === "create" ? "✨ 创建新场景" : "✏️ 编辑场景"}
          </h3>
          <button onClick={onCancel} className="p-1 rounded-lg hover:bg-stone-200 transition-colors">
            <X size={18} className="text-stone-500" />
          </button>
        </div>

        <div className="mb-4">
          <label className="text-sm font-bold text-stone-600 block mb-2">选择图标</label>
          <div className="grid grid-cols-5 gap-2">
            {SCENE_ICON_OPTIONS.map((i) => (
              <button
                key={i}
                onClick={() => setIcon(i)}
                className={`h-12 rounded-xl text-2xl transition-all ${
                  icon === i
                    ? "bg-green-100 border-2 border-green-500"
                    : "bg-white border-2 border-stone-200 hover:border-green-300"
                }`}
              >
                {i}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-5">
          <label className="text-sm font-bold text-stone-600 block mb-2">场景名称</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="给场景取个名字..."
            autoFocus
            className="w-full px-3 py-2.5 rounded-xl border-2 border-stone-200 bg-white text-stone-700 focus:border-green-400 focus:outline-none transition-colors"
            style={{ fontFamily: "'Noto Sans SC', sans-serif" }}
          />
        </div>

        <button
          onClick={() => name.trim() && onSubmit(name.trim(), icon)}
          disabled={!name.trim()}
          className="w-full py-3 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all pixel-btn-primary text-white disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ fontFamily: "'ZCOOL QingKe HuangYou', cursive" }}
        >
          {mode === "create" ? (
            <><Plus size={20} /> 创建</>
          ) : (
            <><Check size={20} /> 保存</>
          )}
        </button>
      </motion.div>
    </motion.div>
  )
}

interface MovePlantModalProps {
  plantId: string
  plantName: string
  currentSceneId: string
  scenes: Scene[]
  onConfirm: (targetSceneId: string) => void
  onCancel: () => void
}

function MovePlantModal({ plantName, currentSceneId, scenes, onConfirm, onCancel }: MovePlantModalProps) {
  const [selectedSceneId, setSelectedSceneId] = useState("")
  const otherScenes = scenes.filter((s) => s.id !== currentSceneId)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
      onClick={onCancel}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="w-full max-w-sm rounded-2xl p-5 pixel-border"
        style={{ backgroundColor: "#F5F0E8" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h3
            className="text-lg"
            style={{ fontFamily: "'ZCOOL QingKe HuangYou', cursive", color: "#4A7C59" }}
          >
            🚚 迁移植物
          </h3>
          <button onClick={onCancel} className="p-1 rounded-lg hover:bg-stone-200 transition-colors">
            <X size={18} className="text-stone-500" />
          </button>
        </div>

        <p className="text-sm text-stone-600 mb-3">
          将 <span className="font-bold text-green-700">{plantName}</span> 迁移到以下场景：
        </p>

        {otherScenes.length === 0 ? (
          <div className="py-8 text-center">
            <p className="text-stone-400 text-sm">暂无其他场景，请先创建场景</p>
          </div>
        ) : (
          <div className="space-y-2 mb-4 max-h-60 overflow-y-auto">
            {otherScenes.map((s) => (
              <button
                key={s.id}
                onClick={() => setSelectedSceneId(s.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${
                  selectedSceneId === s.id
                    ? "border-green-500 bg-green-50"
                    : "border-stone-200 bg-white hover:border-green-300"
                }`}
              >
                <span className="text-xl">{s.icon}</span>
                <div className="flex-1 text-left">
                  <p className="font-bold text-stone-700 text-sm">{s.name}</p>
                  <p className="text-xs text-stone-400">
                    {s.environment.weather} · {s.environment.timeOfDay}
                  </p>
                </div>
                {selectedSceneId === s.id && (
                  <Check size={18} className="text-green-600" />
                )}
              </button>
            ))}
          </div>
        )}

        {otherScenes.length > 0 && (
          <button
            onClick={() => selectedSceneId && onConfirm(selectedSceneId)}
            disabled={!selectedSceneId}
            className="w-full py-3 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all pixel-btn-primary text-white disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ fontFamily: "'ZCOOL QingKe HuangYou', cursive" }}
          >
            <ChevronRight size={20} /> 迁移
          </button>
        )}
      </motion.div>
    </motion.div>
  )
}

export { DeleteConfirmModal, SceneEditor, MovePlantModal }

export default function SceneManagerModal() { return null }
